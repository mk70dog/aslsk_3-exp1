# ルール和訳 PDF → 文章ブロック(見出し/本文/例)→ dev/rb_data.js  (アプリのテイストで表示する用。画像は使わない)
import sys,json,unicodedata,logging
logging.disable(logging.WARNING)
import pdfplumber
pdf=sys.argv[1];out=sys.argv[2]
RAD=str.maketrans({'⻑':'長','⻨':'麦','⻘':'青','⻩':'黄','⻄':'西','⻝':'食','⻤':'鬼','⻭':'歯','⻯':'竜','⻲':'亀'})
N=lambda s:unicodedata.normalize('NFKC',s).translate(RAD)
blocks=[]
def flush(cur):
    if cur and ''.join(x[0] for x in cur['s']).strip():blocks.append(cur)
with pdfplumber.open(pdf) as P:
  for pi,pg in enumerate(P.pages):
    W,H=float(pg.width),float(pg.height)
    cols=[[],[]]
    for c in pg.chars:
        if c['top']<0.035*H or c['top']>0.96*H:continue
        cols[0 if pi==0 or (c['x0']+c['x1'])/2<0.5*W else 1].append(c)
    for col in cols:
        col.sort(key=lambda c:(round(c['top']/3),c['x0']))
        # 行にまとめる
        lines=[]
        for c in col:
            if lines and abs(c['top']-lines[-1]['top'])<3:lines[-1]['c'].append(c)
            else:lines.append({'top':c['top'],'c':[c]})
        cur=None;prev=None
        for ln in lines:
            cs=sorted(ln['c'],key=lambda c:c['x0'])
            sz=sum(c['size'] for c in cs)/len(cs)
            bold=lambda c:'Bold' in c['fontname']
            allb=all(bold(c) for c in cs if c['text'].strip())
            typ='h2' if sz>=9.5 and allb else 'h3' if sz>=8.7 and allb else 'ex' if sz<8.35 else 'p'
            segs=[]
            for c in cs:
                t=N(c['text']);b=bold(c) and typ=='p' or (bold(c) and typ=='ex')
                if segs and segs[-1][1]==b:segs[-1][0]+=t
                else:segs.append([t,b])
            txt=''.join(s[0] for s in segs)
            gap=(ln['top']-prev['top']) if prev else 99
            newp=(cur is None or typ!=cur['t'] or (typ in('h2','h3') and not (pi==0 and gap<sz*1.6)) or gap>sz*1.95 or (segs and segs[0][1] and gap>sz*1.3) or txt[:1] in '・•' or (len(txt)>2 and txt[0].isdigit() and ('. ' in txt[:5])))
            if newp:
                flush(cur);cur={'p':pi+1,'t':typ,'s':segs}
            else:
                for s in segs:
                    if cur['s'][-1][1]==s[1]:cur['s'][-1][0]+=s[0]
                    else:cur['s'].append(s)
            prev=ln
        flush(cur)
data=[[b['p'],b['t'],[[s[0],1] if s[1] else s[0] for s in b['s']]] for b in blocks]
js='window.NM_RLS='+json.dumps({'title':'ASLSK ルール日本語要約(原書 p1-33・ASLSK#4 2021/9/3 エラッタ反映)','b':data},ensure_ascii=False,separators=(',',':'))+';'
open(out,'w',encoding='utf-8').write(js)
print(len(data),'blocks',len(js.encode())//1024,'KB')
