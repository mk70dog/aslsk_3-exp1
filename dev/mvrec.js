// sample-mvrec: 移動中の武器の回収
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,500)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
const q=await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(x=>x.nm===nm),n=id('vZ7'),n2=id('vZ8');var sd=nmSuSide('USA'),H=nmHexOfNode(n),slot=nmGeFreeSlot();nmGeAddCore(slot,'USA','mmc','6-6-7[E]');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});window.__s=slot;
 var H2=nmHexOfNode(n2);S.nmSwDrop=S.nmSwDrop||{};S.nmSwDrop.S20=[{b:H2.boardId,c:H2.col,r:H2.row,nat:'GER',kind:'sw',id:'lmg38_ge',uid:null}];Draw();await new Promise(r=>setTimeout(r,300));nmMvStart(n,sd);await new Promise(r=>setTimeout(r,500));var c=nmClientOfNode(n2);return c;});
await p.mouse.click(q.x,q.y);await p.waitForTimeout(800);
console.log(await p.evaluate(()=>JSON.stringify({bar:!!document.getElementById('nmMvBar'),used:nmMvUsed(),txt:(document.getElementById('nmMvBar')||{}).innerText})));
await p.locator('#nmMvBar').screenshot({path:'/tmp/sm/mvrec1.png'});
await p.evaluate(()=>{nmMvRec(0);});await p.waitForTimeout(400);await p.locator('#nmMvBar').screenshot({path:'/tmp/sm/mvrec2.png'});
console.log(await p.evaluate(()=>{nmMvRecDr(3);return JSON.stringify({used:nmMvUsed(),sw:nmGeList(window.__s).sw,own:nmGeList(window.__s).own,drop:S.nmSwDrop.S20.length});}));
await p.waitForTimeout(500);await p.locator('#nmMvBar').screenshot({path:'/tmp/sm/mvrec3.png'});
console.log(JSON.stringify(e));await b.close();})();
