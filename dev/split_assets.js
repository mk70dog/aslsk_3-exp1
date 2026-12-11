// v1864 起動を速くする: index.html の <script> の中の大きい文字列(画像・盤データ、4000文字以上)を assets_<hash>.js の ASL_A[] に移し、
// index.html 側は ASL_A[n] で参照する。assets は先頭の <script src> で読む。sw.js は assets を版と別のキャッシュに置き、変わった時だけ取り直す。
// 使い方(リポジトリのルートで): NODE_PATH=$(npm root -g) node dev/split_assets.js
//   2回目以降: 新しく足された大きい文字列があれば、今の assets に足して新しい assets_<hash>.js を作る(古いファイルは消す)。なければ何もしない。
const ts=require('typescript'),fs=require('fs'),path=require('path'),crypto=require('crypto');
const root=path.join(__dirname,'..'),P=f=>path.join(root,f),TH=4000;
let s=fs.readFileSync(P('index.html'),'utf8');
const tagRe=/<script src="(assets_[0-9a-f]{10}\.js)"><\/script>\n?/;
let cur=null,arr=[];const tm=s.match(tagRe);
if(tm){cur=tm[1];const a=fs.readFileSync(P(cur),'utf8');const sf=ts.createSourceFile('a.js',a,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
  const v=sf.statements[0].declarationList.declarations[0].initializer;v.elements.forEach(e=>arr.push(a.slice(e.getStart(sf),e.getEnd())));}
const base=arr.length,reps=[];
const re=/<script([^>]*)>([\s\S]*?)<\/script>/g;let m;
while((m=re.exec(s))){if(/src=/.test(m[1]))continue;const body=m[2],off=m.index+m[0].indexOf('>')+1;
  const sf=ts.createSourceFile('x.js',body,ts.ScriptTarget.Latest,true,ts.ScriptKind.JS);
  if((sf.parseDiagnostics||[]).length)throw new Error('JSの構文エラー: script at '+m.index);
  const visit=nd=>{if(nd.kind===ts.SyntaxKind.StringLiteral||nd.kind===ts.SyntaxKind.NoSubstitutionTemplateLiteral){const st=nd.getStart(sf),en=nd.getEnd();
      if(en-st>=TH&&!(nd.parent.kind===ts.SyntaxKind.PropertyAssignment&&nd.parent.name===nd)){reps.push([off+st,off+en]);return;}}
    ts.forEachChild(nd,visit);};visit(sf);}
if(!reps.length){console.log('新しい大きい文字列なし('+(cur||'assetsなし')+' '+arr.length+'個)');process.exit(0);}
reps.sort((a,b)=>b[0]-a[0]);
const add=[];reps.slice().reverse().forEach(r=>add.push(s.slice(r[0],r[1])));
let k=base+reps.length-1;for(const r of reps){s=s.slice(0,r[0])+'ASL_A['+k+']'+s.slice(r[1]);k--;}
arr=arr.concat(add);
const js='var ASL_A=[\n'+arr.join(',\n')+'\n];\n';
const name='assets_'+crypto.createHash('sha1').update(js).digest('hex').slice(0,10)+'.js';
fs.writeFileSync(P(name),js);
const tag='<script src="'+name+'"></script>\n';
if(tm)s=s.replace(tagRe,tag);else{const i=s.indexOf('<script');s=s.slice(0,i)+tag+s.slice(i);}
s=s.replace(/var NM_ASSET_NAME='[^']*',NM_ASSET_BYTES=\d+;/,"var NM_ASSET_NAME='"+name+"',NM_ASSET_BYTES="+Buffer.byteLength(js)+";"); // v1874: 読み込み画面(%)が使う名前
fs.writeFileSync(P('index.html'),s);
let w=fs.readFileSync(P('sw.js'),'utf8');w=w.replace(/var ASSET='[^']*';/,"var ASSET='./"+name+"';");fs.writeFileSync(P('sw.js'),w);
if(cur&&cur!==name){try{fs.unlinkSync(P(cur));}catch(e){}}
console.log('移した文字列 '+reps.length+'個 → '+name+'('+(js.length/1e6).toFixed(1)+'MB, 全'+arr.length+'個) / index.html '+(Buffer.byteLength(s)/1e6).toFixed(1)+'MB'+(cur&&cur!==name?' / 古い '+cur+' を消した':''));
