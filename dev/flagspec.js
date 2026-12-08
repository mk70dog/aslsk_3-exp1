// v1824: 設定(NM_ スイッチ)の仕様一覧と効き目の点検表を作る → dev/FLAGS.md
// 入力: /tmp/fz/covU.json(flagcov_hook で集めた「読まれたか」)、/tmp/fe/base.json・run_*.json(flageff のオン・オフ比較)
// 各スイッチについて: 読む場所(関数)・既定(書き方から)・説明(HANDOFF/コメント)・テストで読まれたか・切替で結果が変わったか
const fs=require('fs'),path=require('path');
const acorn=require('/opt/npm-tools/node_modules/acorn'),walk=require('/opt/npm-tools/node_modules/acorn-walk');
const SRC=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8'),HO=fs.readFileSync(path.resolve(__dirname,'../HANDOFF.md'),'utf8');
const rd=f=>{try{return JSON.parse(fs.readFileSync(f,'utf8'));}catch(e){return null;}};
const D=path.resolve(__dirname,'flagdata');const rd2=f=>rd(path.join(D,f));
const COV=rd2('covU.json')||{},BASE=rd2('base.json')||{read:{},out:{}};const EFF={};['run_0.json','run_39.json','run_78.json'].forEach(f=>Object.assign(EFF,rd2(f)||{}));
const RE=rd2('recheck_res.json')||{},NOTE=rd(path.join(__dirname,'flags_note.json'))||{};
{const ord=Object.keys(BASE.out).filter(k=>!k.endsWith('#fp'));const idx=k=>ord.indexOf(k.replace('#fp',''));
 for(const n in EFF){const e=EFF[n];const fr=Math.min(...(e.read||[]).map(p=>p==='load'?0:idx(p)).filter(i=>i>=0));let v=(e.diff||[]).filter(d=>idx(d)>=fr);
  // 画面の指紋(#fp)だけの差は、ときどき起きる揺れがあるので2回目(recheck)でも出たものだけ採る
  if(v.length&&v.every(d=>d.endsWith('#fp')||d==='_load')){const r=RE[n];v=r&&r.diff&&r.diff.length?v:[];}
  e.diff=v;}}
const lineOf=(()=>{const L=[0];for(let i=0;i<SRC.length;i++)if(SRC.charCodeAt(i)===10)L.push(i+1);return i=>{let lo=0,hi=L.length-1;while(lo<hi){const m=(lo+hi+1)>>1;if(L[m]<=i)lo=m;else hi=m-1;}return lo+1;};})();
const NAMES=(()=>{const all=new Set(SRC.match(/window\.NM_[A-Z0-9_]+/g).map(x=>x.slice(7)));
  const dec=new Set([...(SRC.match(/(?:var|let|const)\s+NM_[A-Z0-9_]+/g)||[]).map(x=>x.split(/\s+/)[1]),...(SRC.match(/,\s*NM_[A-Z0-9_]+\s*=/g)||[]).map(x=>x.replace(/[,=\s]/g,''))]);
  return [...all].filter(n=>!dec.has(n)).sort();})();
const NS=new Set(NAMES);
// 読む場所と、それを包む関数名
const uses={};NAMES.forEach(n=>uses[n]=[]);
const blocks=[];{const re=/<script>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(SRC)))blocks.push({code:m[1],off:m.index+8});}
const fnName=(a,anc,i)=>{if(a.type==='FunctionDeclaration')return a.id.name;const p=anc[i-1];if(!p)return null;
  if(p.type==='AssignmentExpression'){const l=p.left;return l.type==='Identifier'?l.name:(l.type==='MemberExpression'&&!l.computed?l.property.name:null);}
  if(p.type==='VariableDeclarator'&&p.id.type==='Identifier')return p.id.name;if(p.type==='Property'&&p.key)return p.key.name||p.key.value;return a.id?a.id.name:null;};
blocks.forEach(b=>{const ast=acorn.parse(b.code,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true});
  const hit=(name,node,anc,str)=>{if(!NS.has(name))return;const fns=[];for(let i=anc.length-1;i>=0;i--){if(/Function/.test(anc[i].type)){const f=fnName(anc[i],anc,i);fns.push(f||'(無名)');}}
    // 書き込みか
    const par=anc[anc.length-2];const isW=!str&&par&&par.type==='AssignmentExpression'&&par.left===node;uses[name].push({line:lineOf(b.off+node.start),fns,w:isW,str:!!str,obj:isW&&par.right.type==='ObjectExpression'});};
  walk.ancestor(ast,{MemberExpression(n,_s,anc){if(!n.computed&&n.object.type==='Identifier'&&n.object.name==='window'&&n.property.name)hit(n.property.name,n,anc);},
    Identifier(n,_s,anc){const p=anc[anc.length-2];if(p&&p.type==='MemberExpression'&&p.property===n&&!p.computed)return;hit(n.name,n,anc);},
    Literal(n,_s,anc){const pd=anc[anc.length-2];if(pd&&pd.type==='VariableDeclarator'&&/^APP_VERSION_HIST/.test(pd.id.name||''))return;if(typeof n.value==='string'){const m=n.value.match(/window\.NM_[A-Z0-9_]+|NM_[A-Z0-9_]+(?=\s*(?:[=!<>?&|)]))/g);if(m)m.forEach(x=>hit(x.replace('window.',''),n,anc,true));}},
    TemplateElement(n,_s,anc){const m=(n.value.raw||'').match(/window\.NM_[A-Z0-9_]+/g);if(m)m.forEach(x=>hit(x.slice(7),n,anc,true));}});});
const declared=new Set();blocks.forEach(b=>{(b.code.match(/(?:^|[;}\s])function\s+([\w$]+)\s*\(/gm)||[]).forEach(x=>declared.add(x.replace(/.*function\s+/,'').replace(/\s*\($/,'')));});
const refCount=n=>(SRC.match(new RegExp('\\b'+n.replace(/\$/g,'\\$')+'\\b','g'))||[]).length;
const defOf=n=>{if(new RegExp('window\\.'+n+'\\s*(?:!==|===)\\s*false').test(SRC))return 'オン';if(new RegExp('window\\.'+n+'\\s*(?:!==|===)\\s*0\\b').test(SRC))return 'オン(0で前)';if(new RegExp('window\\.'+n+'\\s*(?:===|!==|==|>|<)\\s*\\d').test(SRC))return '数値';return 'オフ';};
const descOf=n=>{{const mm=SRC.match(new RegExp('var APP_VERSION_HIST_v\\d+="([^"\\n]*\\b'+n+'\\b[^"\\n]{0,30})'));if(mm){const t=mm[1];const i=t.indexOf(n);return {src:'版の記録',t:(t.slice(0,90)+(i>150?' … '+t.slice(i-60,i+30):'')).replace(/\s+/g,' ')};}}const re=new RegExp('[^\\n]{0,160}\\b'+n+'\\b[^\\n]{0,40}');const m=HO.match(re);if(m){let t=m[0];const v=t.match(/v1?\d{3,4}[^。]*?(?=\b|$)/);return {src:'HANDOFF',t:t.replace(/\*\*/g,'').replace(/\s+/g,' ').trim().slice(-200)};}
  const u=uses[n].filter(x=>!x.w)[0]||uses[n][0];if(u){const ln=SRC.split('\n',u.line)[u.line-1]||'';const i=ln.indexOf(n);const seg=ln.slice(i,i+1500);const c=seg.match(/\/\*\s*(v\d+[^*]{0,160})\*\//)||ln.slice(Math.max(0,i-1500),i).match(/\/\*\s*(v\d+[^*]{0,160})\*\/(?![\s\S]*\/\*)/);if(c)return {src:'コメント',t:c[1].replace(/\s+/g,' ').trim()};}return {src:'-',t:''};};
const verOf=t=>{const m=(t||'').match(/v(1\d{3}|\d{3})/);return m?'v'+m[1]:'';};
const rows=NAMES.map(n=>{const U=uses[n],reads=U.filter(x=>!x.w);const fns=[...new Set(reads.map(x=>x.fns[0]||'(読み込み時)'))];
  const d=descOf(n);const cov=COV[n]&&COV[n].n>0,e=EFF[n];
  // 読む関数がどこからも呼ばれない(名前が1回しか出てこない)なら死んだ場所
  const dead=reads.length&&reads.every(x=>{const f=x.fns[0];return f&&f!=='(無名)'&&declared.has(f)&&refCount(f)<=1;});
  let st;if(!reads.length&&U.some(x=>x.obj))st='— 保管用(スイッチでない)';else if(!reads.length)st='✗ 読む所なし(書くだけ)';else if(dead)st='✗ 読む関数が呼ばれない';else if(e&&e.diff&&e.diff.length)st='○ 切替で変化';else if(e&&NOTE[n])st='・ 読まれるが条件外で差なし(理由確認済)';else if(e)st='△ 読まれるが変化なし';else if(cov)st='・ 読まれる(比較対象外)';else st='・ テストで通らない';
  return {n,note:NOTE[n]||'',def:defOf(n),ver:verOf(d.t),desc:d.t,dsrc:d.src,fns:fns.slice(0,3).join(','),lines:reads.slice(0,3).map(x=>x.line).join('/'),cov,eff:e?(e.diff||[]).join(','):'',flip:e?String(e.flip):'',st};});
const cnt={};rows.forEach(r=>cnt[r.st]=(cnt[r.st]||0)+1);
let md='# 設定スイッチ(NM_)の仕様一覧と効き目の点検\n\n自動生成: `node dev/flagspec.js`(元データ: dev/flagcov_hook.js でのテスト走行 + dev/flageff.js のオン・オフ比較)。生成日 '+new Date().toISOString().slice(0,10)+'\n\n';
md+='## 集計\n\n'+Object.keys(cnt).sort().map(k=>'- '+k+': '+cnt[k]).join('\n')+'\n\n';
md+='判定の意味:\n- ○ 切替で変化: オン・オフで決まった操作の結果(判定・LOS・画面)が変わった = 効いている\n- ・ 読まれるが条件外で差なし: 読まれたが、その場面の条件(シナリオ・兵器・メニューを開くなど)がそろわず差が出ない。理由は備考に確認済み\n- △ 読まれるが変化なし: 操作中にスイッチは読まれたが結果が同じ。条件がそろわない場面だった可能性もある → 要確認\n- ・ 読まれる(比較対象外): 自己対戦などで読まれた(効いている可能性が高い)が、オン・オフ比較の操作には入っていない\n- ・ テストで通らない: 今のテスト操作では通らない画面・場面。壊れているとは限らない\n- — 保管用: スイッチではなく値の入れ物\n- ✗: 書く所しかない/読む関数がどこからも呼ばれない = 効いていない\n\n';
md+='## 一覧\n\n| スイッチ | 既定 | 判定 | 切替で変わった所 | 読む関数(行) | 版 | 効くはずの所(出典) | 備考 |\n|---|---|---|---|---|---|---|---|\n';
const order=['✗','△','・','○','—'];rows.sort((a,b)=>order.indexOf(a.st[0])-order.indexOf(b.st[0])||a.n.localeCompare(b.n));
rows.forEach(r=>{md+='| '+r.n+' | '+r.def+' | '+r.st+' | '+(r.eff||'')+' | '+(r.fns||'')+' ('+r.lines+') | '+r.ver+' | '+(r.desc||'').replace(/\|/g,'/').slice(0,160)+(r.dsrc!=='-'?' ('+r.dsrc+')':'')+' | '+(r.note||'')+' |\n';});
fs.writeFileSync(path.resolve(__dirname,'FLAGS.md'),md);fs.writeFileSync('/tmp/fe/flags_rows.json',JSON.stringify(rows));console.log(cnt);
