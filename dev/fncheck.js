// v1824: 黙って効かなくなる関数の検査(acorn で全 <script> を解析)
//  ① 同名の全体関数(後ろが勝ち、前が黙って無効) … 行の途中の宣言も対象
//  ② 全体関数の丸ごと差し替え(X=function… で前の X を呼ばない)
//     ・一時差し替え(中身が空で finally で戻す)は除外
//     ・既知のものは dev/fncheck_ok.json に登録(理由つき)
// 使い方: node dev/fncheck.js [--json]   → 新しい問題があれば exit 1
const fs=require('fs'),path=require('path');
const acorn=require('/opt/npm-tools/node_modules/acorn'),walk=require('/opt/npm-tools/node_modules/acorn-walk');
const SRC=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
const OK=JSON.parse(fs.readFileSync(path.resolve(__dirname,'fncheck_ok.json'),'utf8'));
const lineOf=i=>SRC.slice(0,i).split('\n').length;
const blocks=[];{const re=/<script>([\s\S]*?)<\/script>/g;let m;while((m=re.exec(SRC)))blocks.push({code:m[1],off:m.index+8});}
const decl={};// name -> [line]
const asts=blocks.map(b=>{const ast=acorn.parse(b.code,{ecmaVersion:'latest',sourceType:'script',allowReturnOutsideFunction:true});
  ast.body.forEach(n=>{if(n.type==='FunctionDeclaration')(decl[n.id.name]=decl[n.id.name]||[]).push(lineOf(b.off+n.start));});return ast;});
const isFn=n=>n&&/Function/.test(n.type);
// 関数の中で宣言された名前(入れ子の関数の中は除く)
const scopeCache=new Map();
function declsOf(fn){if(scopeCache.has(fn))return scopeCache.get(fn);const S=new Set();
  (fn.params||[]).forEach(p=>walk.full(p,x=>{if(x.type==='Identifier')S.add(x.name);}));
  if(fn.id&&fn.type!=='FunctionDeclaration')S.add(fn.id.name);
  const body=fn.body;const visit=(node)=>{if(!node||typeof node!=='object')return;if(Array.isArray(node)){node.forEach(visit);return;}
    if(node!==body&&isFn(node)){if(node.type==='FunctionDeclaration')S.add(node.id.name);return;}
    if(node.type==='VariableDeclarator')walk.full(node.id,x=>{if(x.type==='Identifier')S.add(x.name);});
    if(node.type==='CatchClause'&&node.param&&node.param.type==='Identifier')S.add(node.param.name);
    for(const k in node){if(k==='type'||k==='start'||k==='end')continue;const v=node[k];if(v&&typeof v==='object')visit(v);}};
  visit(body);scopeCache.set(fn,S);return S;}
const isLocal=(name,anc)=>anc.some(a=>isFn(a)&&declsOf(a).has(name));
const globals=new Set(Object.keys(decl));
const repl=[];
asts.forEach((ast,bi)=>{const off=blocks[bi].off;
  walk.ancestor(ast,{AssignmentExpression(n,_s,anc){if(n.operator!=='='||!isFn(n.right))return;let name=null;
    if(n.left.type==='Identifier'){name=n.left.name;if(isLocal(name,anc.slice(0,-1)))return;}
    else if(n.left.type==='MemberExpression'&&!n.left.computed&&n.left.object.type==='Identifier'&&n.left.object.name==='window')name=n.left.property.name;
    if(!name||!globals.has(name))return;
    const body=n.right.body;if(body.type==='BlockStatement'&&body.body.length===0)return;// 一時的な空差し替え
    // 前の値を持つ変数: スコープ内で var o=X / o=X / o=window.X
    const holders=new Set();const enc=anc.slice(0,-1).filter(isFn);const root=enc.length?enc[enc.length-1]:ast;
    walk.full(enc.length?enc[0]:ast,x=>{const isX=v=>v&&((v.type==='Identifier'&&v.name===name)||(v.type==='MemberExpression'&&!v.computed&&v.object.type==='Identifier'&&v.object.name==='window'&&v.property.name===name));
      if(x.type==='VariableDeclarator'&&x.id.type==='Identifier'&&isX(x.init))holders.add(x.id.name);
      if(x.type==='AssignmentExpression'&&x.left.type==='Identifier'&&isX(x.right))holders.add(x.left.name);});
    let calls=false;walk.full(n.right.body,x=>{if(x.type==='Identifier'&&holders.has(x.name))calls=true;});
    if(!calls)repl.push({name,line:lineOf(off+n.start)});}});});
const dups=Object.keys(decl).filter(k=>decl[k].length>1);
const newDup=dups.filter(k=>!(OK.dup||{})[k]);
const okR=OK.replace||{};const cnt={};repl.forEach(r=>cnt[r.name]=(cnt[r.name]||0)+1);
const newRep=Object.keys(cnt).filter(k=>!(k in okR)||okR[k].n<cnt[k]);
if(process.argv.includes('--json')){console.log(JSON.stringify({dups:dups.map(k=>({name:k,lines:decl[k]})),repl},null,1));process.exit(0);}
console.log((newDup.length?'✗ ':'○ ')+'同名関数 : '+(newDup.length?newDup.map(k=>k+'@'+decl[k].join('/')).join(', '):'なし')+(dups.length-newDup.length?' (登録済 '+(dups.length-newDup.length)+')':''));
console.log((newRep.length?'✗ ':'○ ')+'丸ごと差し替え : '+(newRep.length?newRep.map(k=>k+'@'+repl.filter(r=>r.name===k).map(r=>r.line).join('/')).join(', '):'新しいものなし')+' (登録済 '+Object.keys(okR).length+')');
process.exit(newDup.length||newRep.length?1:0);
