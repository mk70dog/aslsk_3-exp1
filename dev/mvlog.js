// v1808: 移動の記録(臨機射撃)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
const q=await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(x=>x.nm===nm),n=id('vZ7');var sd='f',H=nmHexOfNode(n),slot=nmGeFreeSlot();nmGeAddCore(slot,'USA','smc','8-0');nmGeAddCore(slot,'USA','mmc','6-6-7[E]');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});window.__s=slot;Draw();await new Promise(r=>setTimeout(r,300));nmMvStart(n,sd);await new Promise(r=>setTimeout(r,500));return [nmClientOfNode(id('vAA7')),nmClientOfNode(id('vBB7')),nmClientOfNode(id('vCC6'))];});
for(const c of q){await p.mouse.click(c.x,c.y);await p.waitForTimeout(700);}
const clk=async (re)=>p.evaluate(r=>{var b=[...document.querySelectorAll('#btRm [onclick]')].filter(x=>new RegExp(r).test(x.textContent||''));var t=b[b.length-1];if(t)t.click();return b.length;},re);
const shot=async f=>{await p.waitForTimeout(500);await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';document.querySelectorAll('.btToast,#btToast').forEach(x=>x.remove());});await p.screenshot({path:'/tmp/sm/'+f});};
console.log(await p.evaluate(async()=>{nmMvEnd('stop');var eh=nmSideList('f').filter(e=>e.grp===window.__s)[0];var r=JSON.stringify(eh.st.mvRt);NM_SEL_EH=eh;NM_UNIT1='f';nmOpenMenuAt(nmNodeOfEh(eh));await new Promise(r=>setTimeout(r,500));return r;}));
console.log('menu',await clk('^移動の記録'));await shot('mvlog1.png');
console.log('fire',await p.evaluate(()=>{var b=[...document.querySelectorAll('#btRm [onclick]')].filter(x=>/^\s*🎯 ここで撃った\s*$/.test(x.textContent));b[0].click();return b.length;}),await p.evaluate(()=>{var eh=nmSideList('f').filter(e=>e.grp===window.__s)[0];var f=getFireState();return nmMlHx([eh.boardId,eh.col,eh.row])+' ffnam='+f.ffnam+' ffmo='+f.ffmo+' ret='+JSON.stringify(eh.st.ffRet);}));
await p.evaluate(async()=>{var eh=nmSideList('f').filter(e=>e.grp===window.__s)[0];NM_SEL_EH=eh;nmOpenMenuAt(nmNodeOfEh(eh));await new Promise(r=>setTimeout(r,500));});await shot('mvlog2.png');
console.log('back',await clk('に戻す'),await p.evaluate(()=>{var eh=nmSideList('f').filter(e=>e.grp===window.__s)[0];return nmMlHx([eh.boardId,eh.col,eh.row])+' ret='+JSON.stringify(eh.st.ffRet);}));
console.log(JSON.stringify(e));await b.close();})();
