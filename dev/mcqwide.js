// sample-mcqwide: 地図のメニューの士気チェックを横長で
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
const clk=async re=>p.evaluate(r=>{var b=[...document.querySelectorAll('#btRm [onclick]')].filter(x=>new RegExp(r).test((x.textContent||'').trim()));var t=b[b.length-1];if(t)t.click();return b.length;},re);
await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(n=>n.nm===nm),n=id('vZ8');var sd=nmSuSide('GER'),H=nmHexOfNode(n),a=nmGeFreeSlot();nmGeAddCore(a,'GER','smc','8-1');nmGeAddCore(a,'GER','mmc','4-6-7');nmGeSync(a);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:a});
 NM_SEL_EH=nmSideList(sd).filter(e=>e.grp===a)[0];NM_UNIT1=sd;nmOpenMenuAt(n);await new Promise(r=>setTimeout(r,400));});
console.log('mcq',await clk('^士気チェック\\(MC'));await p.waitForTimeout(600);
console.log(await p.evaluate(()=>document.getElementById('btRm').classList.contains('rmFull')));
await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});await p.screenshot({path:'/tmp/sm/mcqwide1.png'});
console.log('1mc',await clk('^1MC$'));await p.waitForTimeout(600);console.log(await p.evaluate(()=>document.getElementById('btRm')&&document.getElementById('btRm').classList.contains('rmFull')));await p.screenshot({path:'/tmp/sm/mcqwide2.png'});
console.log(JSON.stringify(e));await b.close();})();
