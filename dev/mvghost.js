// sample-mvghost: 試し移動の線を残して本番でなぞる
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
const q=await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(x=>x.nm===nm),n=id('vZ7');var sd='f',H=nmHexOfNode(n),slot=nmGeFreeSlot();nmGeAddCore(slot,'USA','mmc','6-6-7[E]');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});window.__n=n;window.__s=slot;Draw();await new Promise(r=>setTimeout(r,300));nmMvStart(n,sd);await new Promise(r=>setTimeout(r,500));nmMvTest();await new Promise(r=>setTimeout(r,300));return [nmClientOfNode(id('vAA7')),nmClientOfNode(id('vBB7')),nmClientOfNode(id('vBB8'))];});
for(const c of q){await p.mouse.click(c.x,c.y);await p.waitForTimeout(700);}
console.log('test used',await p.evaluate(()=>nmMvUsed()));
await p.evaluate(()=>{var b=[...document.querySelectorAll('#nmMvBar button')].filter(x=>/終える/.test(x.textContent))[0];b.click();});await p.waitForTimeout(700);
console.log('ghost',await p.evaluate(()=>JSON.stringify(NM_MVGHOST&&NM_MVGHOST.h)));
const clipOf=async()=>p.evaluate(()=>{var q=nmClientOfNode(window.__n);return {x:q.x-260,y:q.y-170,width:440,height:300};});
await p.evaluate(()=>document.querySelectorAll('.btToast,#btToast').forEach(x=>x.remove()));await p.screenshot({path:'/tmp/sm/gh1.png',clip:await clipOf()});var lc=await p.evaluate(()=>{var c=[...document.querySelectorAll('span')].filter(x=>x.textContent==='✕ 試しの線')[0];var r=c.parentNode.getBoundingClientRect();return {x:Math.max(0,r.x-8),y:Math.max(0,r.y-8),width:Math.min(500,r.width+16),height:r.height+16};});await p.screenshot({path:'/tmp/sm/ghleg.png',clip:lc});
console.log('menu',await p.evaluate(async()=>{var eh=nmSideList('f').filter(e=>e.grp===window.__s)[0];NM_SEL_EH=eh;NM_UNIT1='f';nmOpenMenuAt(window.__n);await new Promise(r=>setTimeout(r,500));var its=[...document.querySelectorAll('#btRm .rmIt')].map(x=>(x.textContent||'').trim().slice(0,8));return its.join(' | ');}));await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});await p.screenshot({path:'/tmp/sm/ghmenu.png'});await p.evaluate(()=>BtRmClose());
console.log('legend click',await p.evaluate(()=>{var c=[...document.querySelectorAll('span')].filter(x=>x.textContent==='✕ 試しの線')[0];if(!c)return 'nochip';var sv=NM_MVGHOST,g0=!!NM_MVGHOST;c.click();var g1=!!NM_MVGHOST;NM_MVGHOST=sv;Draw();return g0+'->'+g1;}));await p.evaluate(()=>{nmGhSave&&0;});
await p.evaluate(async()=>{nmMvStart(window.__n,'f');await new Promise(r=>setTimeout(r,500));});
await p.mouse.click(q[0].x,q[0].y);await p.waitForTimeout(700);
await p.evaluate(()=>document.querySelectorAll('.btToast,#btToast').forEach(x=>x.remove()));
await p.screenshot({path:'/tmp/sm/gh2.png',clip:await clipOf()});await p.locator('#nmMvBar').screenshot({path:'/tmp/sm/gh2bar.png'});
console.log('bar',await p.evaluate(()=>document.getElementById('nmMvBar').textContent.match(/試し[^✕]*/)[0]));
await p.mouse.click(q[1].x,q[1].y);await p.waitForTimeout(500);await p.mouse.click(q[2].x,q[2].y);await p.waitForTimeout(500);
console.log('bar2',await p.evaluate(()=>document.getElementById('nmMvBar').textContent.match(/試し[^✕]*/)[0]));
await p.evaluate(()=>nmMvEnd('stop'));console.log('after end',await p.evaluate(()=>NM_MVGHOST));
console.log(JSON.stringify(e));await b.close();})();
