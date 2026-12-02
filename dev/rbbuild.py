# ルール和訳 PDF → 文章ブロック(見出し/本文/例)+図版・表の切り抜き(webp) → window.NM_RLS
# 使い方: python3 dev/rbbuild.py 元.pdf 出力.js
import sys,json,unicodedata,logging,subprocess,glob,os,io,base64
logging.disable(logging.WARNING)
import pdfplumber
from PIL import Image
pdf=sys.argv[1];out=sys.argv[2];DPI=150
RAD=str.maketrans({'⻑':'長','⻨':'麦','⻘':'青','⻩':'黄','⻄':'西','⻝':'食','⻤':'鬼','⻭':'歯','⻯':'竜','⻲':'亀'})
N=lambda s:unicodedata.normalize('NFKC',s).translate(RAD)
tmp='/tmp/rbimg';os.makedirs(tmp,exist_ok=True)
for f in glob.glob(tmp+'/*'):os.remove(f)
subprocess.run(['pdftoppm','-r',str(DPI),'-png',pdf,tmp+'/p'],check=True)
pngs=sorted(glob.glob(tmp+'/p-*.png'))
def ov(a,b):return a[0]<b[2] and b[0]<a[2] and a[1]<b[3] and b[1]<a[3]
def union(rs,ty=2):
    rs=[list(r) for r in rs];ch=True
    while ch:
        ch=False
        for i in range(len(rs)):
            for j in range(i+1,len(rs)):
                a,b=rs[i],rs[j]
                if ov([a[0]-2,a[1]-ty,a[2]+2,a[3]+ty],b):
                    rs[i]=[min(a[0],b[0]),min(a[1],b[1]),max(a[2],b[2]),max(a[3],b[3])];rs.pop(j);ch=True;break
            if ch:break
    return rs
blocks=[];imgs=[];tot=0
def flush(cur):
    if cur and (cur['t']=='img' or ''.join(x[0] for x in cur['s']).strip()):blocks.append(cur)
with pdfplumber.open(pdf) as P:
  for pi,pg in enumerate(P.pages):
    W,H=float(pg.width),float(pg.height);page=Image.open(pngs[pi]).convert('RGB');sc=page.width/W
    # 図版: 画像+それを囲む灰色の枠
    figs=[[x['x0'],x['top'],x['x1'],x['bottom']] for x in pg.images]
    frames=[[r['x0'],r['top'],r['x1'],r['bottom']] for r in pg.rects if not r['fill'] and (r['x1']-r['x0'])>0.15*W and (r['bottom']-r['top'])>0.05*H]
    figs=union(figs+[f for f in frames if any(ov(f,g) for g in figs)]) if pi>0 else []
    # 表: 塗りのセルが4つ以上つながったもの
    cells=[[r['x0'],r['top'],r['x1'],r['bottom']] for r in pg.rects if r['fill'] and (r['x1']-r['x0'])>0.05*W and (r['bottom']-r['top'])>0.015*H]
    tabs=[list(x.bbox) for x in pg.find_tables() if (x.bbox[3]-x.bbox[1])>=0.05*H]
    tabs=union(tabs)
    figs=[f for f in figs if not any(ov(f,t) for t in tabs)]
    # 線で描いた図(図形が3つ以上並ぶもの): 近くの塗りの帯(見出し行)も含めて切り抜く
    ex=figs+tabs
    sh=[[o['x0'],o['top'],o['x1'],o['bottom']] for o in pg.curves if 0.03*W<(o['x1']-o['x0'])<0.3*W and (o['bottom']-o['top'])>0.02*H]
    sh=[v for v in sh if not any(ov(v,e) for e in ex) and v[1]>0.035*H and v[3]<0.96*H]
    vf=[]
    for v in sh:
        for o in vf:
            if ov([o[0]-0.04*W,o[1]-0.04*W,o[2]+0.04*W,o[3]+0.04*W],v):o[:4]=[min(o[0],v[0]),min(o[1],v[1]),max(o[2],v[2]),max(o[3],v[3])];o[4]+=1;break
        else:vf.append(v+[1])
    for o in [o for o in vf if o[4]>=6]:
        r=o[:4]
        for q in pg.rects:
            if q['fill'] and not any(ov([q['x0'],q['top'],q['x1'],q['bottom']],t) for t in tabs) and q['x0']>=r[0]-3 and q['x1']<=r[2]+3 and (r[1]-0.02*H)<q['bottom']<=r[1]+2:r[1]=min(r[1],q['top'])
        figs.append(r)
    regs=[('img',f) for f in figs]+[('tab',t) for t in tabs]
    # 文字
    cols=[[],[]];inreg=collections_d={}
    for c in pg.chars:
        if c['top']<0.035*H or c['top']>0.96*H:continue
        cx,cy=(c['x0']+c['x1'])/2,(c['top']+c['bottom'])/2
        hit=None
        for k,(t,r) in enumerate(regs):
            if r[0]-1<=cx<=r[2]+1 and r[1]-1<=cy<=r[3]+1:hit=k;break
        if hit is not None:
            if regs[hit][0]=='tab':inreg.setdefault(hit,[]).append(c)
            elif regs[hit][0]=='img':inreg.setdefault(hit,[]).append(c)
            continue
        cols[0 if pi==0 or cx<0.5*W else 1].append(c)
    items=[[],[]]
    for k,(t,r) in enumerate(regs):
        crop=page.crop((int(r[0]*sc)-4,int(r[1]*sc)-4,int(r[2]*sc)+4,int(r[3]*sc)+4))
        b=io.BytesIO();crop.save(b,'WEBP',quality=68,method=6);d=b.getvalue();tot+=len(d)
        cs=sorted(inreg.get(k,[]),key=lambda c:(round(c['top']/3),c['x0']));txt=N(''.join(c['text'] for c in cs))
        imgs.append('data:image/webp;base64,'+base64.b64encode(d).decode())
        col=0 if ((r[0]+r[2])/2<0.5*W or (r[0]<0.45*W and r[2]>0.55*W)) else 1
        items[col].append(('R',r[1],{'p':pi+1,'t':'img','s':[[txt,False]],'i':len(imgs)-1,'w':round((r[2]-r[0])/(0.45*W),2)}))
    for ci,col in enumerate(cols):
        col.sort(key=lambda c:(round(c['top']/3),c['x0']))
        lines=[]
        for c in col:
            if lines and abs(c['top']-lines[-1]['top'])<3:lines[-1]['c'].append(c)
            else:lines.append({'top':c['top'],'c':[c]})
        for ln in lines:items[ci].append(('L',ln['top'],ln))
    for ci in (0,1):
        cur=None;prev=None;ptxt=''
        for kind,top,o in sorted(items[ci],key=lambda x:x[1]):
            if kind=='R':flush(cur);cur=None;prev=None;blocks.append(o);continue
            ln=o;cs=sorted(ln['c'],key=lambda c:c['x0'])
            sz=sum(c['size'] for c in cs)/len(cs)
            bold=lambda c:'Bold' in c['fontname']
            allb=all(bold(c) for c in cs if c['text'].strip())
            typ='h2' if sz>=9.5 and allb else 'h3' if sz>=8.7 and allb else 'ex' if sz<8.35 else 'p'
            segs=[]
            for c in cs:
                t=N(c['text']);b=bold(c) and typ in('p','ex')
                if segs and segs[-1][1]==b:segs[-1][0]+=t
                else:segs.append([t,b])
            txt=''.join(s[0] for s in segs)
            gap=(ln['top']-prev['top']) if prev else 99
            newp=(cur is None or typ!=cur['t'] or (typ in('h2','h3') and not (pi==0 and gap<sz*1.6)) or gap>sz*1.95 or (segs and segs[0][1] and (gap>sz*2.2 or ptxt.endswith('。'))) or txt[:1] in '・•' or (len(txt)>2 and txt[0].isdigit() and ('. ' in txt[:5])))
            if newp:flush(cur);cur={'p':pi+1,'t':typ,'s':segs}
            else:
                for s in segs:
                    if cur['s'][-1][1]==s[1]:cur['s'][-1][0]+=s[0]
                    else:cur['s'].append(s)
            prev=ln;ptxt=txt
        flush(cur)
# 段組・ページをまたいで続く段落をつなぐ
mg=[]
for b in blocks:
    if mg and b['t'] in('p','ex') and mg[-1]['t']==b['t']:
        pt=''.join(x[0] for x in mg[-1]['s']).rstrip();nt=''.join(x[0] for x in b['s']).lstrip()
        if pt and pt[-1] not in '。)」:' and nt and nt[0] not in '・•' and not (len(nt)>2 and nt[0].isdigit() and '. ' in nt[:5]):
            for s2 in b['s']:
                if mg[-1]['s'][-1][1]==s2[1]:mg[-1]['s'][-1][0]+=s2[0]
                else:mg[-1]['s'].append(s2)
            continue
    mg.append(b)
blocks=mg
def enc(b):
    r=[b['p'],b['t'],[[s[0],1] if s[1] else s[0] for s in b['s']]]
    if b['t']=='img':r+= [b['i'],min(b['w'],2.2)]
    return r
data=[enc(b) for b in blocks]
js='window.NM_RLS='+json.dumps({'title':'ASLSK ルール日本語要約(原書 p1-33・ASLSK#4 2021/9/3 エラッタ反映)','b':data,'img':imgs},ensure_ascii=False,separators=(',',':'))+';'
open(out,'w',encoding='utf-8').write(js)
print(len(data),'blocks',len(imgs),'imgs',tot//1024,'KB img',len(js.encode())//1024,'KB js')
