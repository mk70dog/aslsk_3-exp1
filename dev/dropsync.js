const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(3000);
console.log(await p.evaluate(()=>{var sc='S20';
 // 2P: 独の LMG を置いた状態
 S.nmSwDrop={S20:[{b:'v',c:28,r:5,nat:'GER',kind:'sw',id:'lmg38_ge',uid:null}]};S.nmSwDropGone={};var p2=JSON.parse(JSON.stringify({drop:nmDropIds(sc),dropGone:[]}));
 // 1P が受け取る
 S.nmSwDrop={S20:[]};S.nmSwDropGone={};nmDropMerge(sc,p2.drop,p2.dropGone);var a1=S.nmSwDrop.S20.length;
 // 1P が拾う
 var x=S.nmSwDrop.S20[0];nmDropGone(sc,x);S.nmSwDrop.S20.splice(0,1);var p1={drop:nmDropIds(sc),dropGone:S.nmSwDropGone.S20.slice()};
 // 2P がまだ古い(LMGあり)のを送ってきた → 1P は戻さない
 nmDropMerge(sc,p2.drop,p2.dropGone);var a2=S.nmSwDrop.S20.length;
 // 2P 側: 1P のデータを受け取る → 消える
 S.nmSwDrop={S20:p2.drop.slice()};S.nmSwDropGone={};nmDropMerge(sc,p1.drop,p1.dropGone);var a3=S.nmSwDrop.S20.length;
 return JSON.stringify({recv:a1,afterPickStale:a2,p2after:a3});}));console.log(e);await b.close();})();
