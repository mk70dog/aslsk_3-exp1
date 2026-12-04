// sample-gesm: 編成の画面の分割・合流 → 小窓を開くボタン
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:1000},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
const shot=async f=>{await p.waitForTimeout(500);await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});await p.screenshot({path:'/tmp/sm/'+f});};
const clk=async re=>p.evaluate(r=>{var b=[...document.querySelectorAll('#btRm [onclick]')].filter(x=>new RegExp(r).test((x.textContent||'').trim()));var t=b[b.length-1];if(t)t.click();return b.length;},re);
console.log(await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(n=>n.nm===nm),n=id('vZ8');var sd=nmSuSide('GER'),H=nmHexOfNode(n),a=nmGeFreeSlot();nmGeAddCore(a,'GER','mmc','4-6-7');nmGeAddCore(a,'GER','mmc','4-6-7');nmGeAddCore(a,'GER','mmc','5-4-8');nmGeSync(a);NM_GE={sd:sd,slot:a};try{nmGeSwAdd(n,'lmg38_ge');}catch(x){}var d=nmGeList(a);try{nmGeSwOwn(n,a,d.sw[0],d.items[0].pid);}catch(x){}NM_GE=null;try{btRmClose();}catch(x){}nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:a});
 NM_SEL_EH=nmSideList(sd).filter(e=>e.grp===a)[0];NM_UNIT1=sd;nmOpenMenuAt(n);await new Promise(r=>setTimeout(r,400));nmGeOpen(n,sd,a);await new Promise(r=>setTimeout(r,500));return /分割・合流/.test(document.getElementById('btRm').textContent);}));
await p.evaluate(()=>{var b=[...document.querySelectorAll('#btRm *')].filter(x=>/^分割・合流$/.test((x.textContent||'').trim()))[0];if(b)b.scrollIntoView();});await shot('gesm1.png');await p.evaluate(()=>{var b=document.querySelector('#btRm .rmBox');if(b)b.scrollTop=0;});await shot('gesm0.png');
console.log('open',await clk('^分割・合流'));await shot('gesm2.png');
console.log('back',await clk('^← 戻る'),await p.evaluate(()=>NM_GE&&!NM_GE.from&&/加える/.test(document.getElementById('btRm').textContent)));
console.log(JSON.stringify(e));await b.close();})();
