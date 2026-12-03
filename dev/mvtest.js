// sample-mvtest: 移動の小窓の「テスト」
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
const q=await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(x=>x.nm===nm),n=id('vZ7');var sd='f',H=nmHexOfNode(n),slot=nmGeFreeSlot();nmGeAddCore(slot,'USA','mmc','6-6-7[E]');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});window.__s=slot;Draw();await new Promise(r=>setTimeout(r,300));nmMvStart(n,sd);await new Promise(r=>setTimeout(r,500));window.__pre=1;await new Promise(r=>setTimeout(r,300));return [nmClientOfNode(id('vAA7')),nmClientOfNode(id('vBB7'))];});
await p.locator('#nmMvBar').screenshot({path:'/tmp/sm/mvtest_pre.png'});await p.evaluate(()=>nmMvTest());await p.waitForTimeout(400);
for(const c of q){await p.mouse.click(c.x,c.y);await p.waitForTimeout(700);}
console.log(await p.evaluate(()=>{var pushed=0;var o0=nmsPush;var r={test:NM_MOVE&&NM_MOVE.test,used:nmMvUsed(),at:(function(){var eh=NM_MOVE.eh;return BTG.nodes[btNodeOf(eh.boardId,eh.col,eh.row)].nm;})()};nmGsSync({});return JSON.stringify(r);}));
await p.locator('#nmMvBar').screenshot({path:'/tmp/sm/mvtest_bar.png'});
const r=await p.evaluate(()=>{var eh=NM_MOVE.eh,q=nmClientOfNode(btNodeOf(eh.boardId,eh.col,eh.row));return {x:q.x-260,y:q.y-140,width:420,height:260};});await p.screenshot({path:'/tmp/sm/mvtest_map.png',clip:r});
console.log(await p.evaluate(()=>{var b=[...document.querySelectorAll('#nmMvBar button')].filter(x=>/終える\(元に戻す/.test(x.textContent))[0];b.click();var eh=nmSideList('f').filter(e=>e.grp===window.__s)[0];return 'after '+BTG.nodes[btNodeOf(eh.boardId,eh.col,eh.row)].nm+' move='+!!NM_MOVE+' st='+JSON.stringify(eh.st);}));
console.log(JSON.stringify(e));await b.close();})();
