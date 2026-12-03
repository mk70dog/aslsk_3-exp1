// sample-splmrg: 地図のメニューに「分割・合流」→ 専用の小窓
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:1000},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
const shot=async f=>{await p.waitForTimeout(500);await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});var r=await p.evaluate(()=>{var b=document.querySelector('#btRm');var c=[...b.querySelectorAll('*')].map(x=>x.getBoundingClientRect()).filter(q=>q.width>200&&q.width<700&&q.height>300)[0];return c?{x:c.x,y:c.y,width:c.width,height:c.height}:null;});await p.screenshot({path:'/tmp/sm/'+f,clip:r||undefined});};
const clk=async (re,k)=>p.evaluate(([r,k])=>{var b=[...document.querySelectorAll('#btRm [onclick]')].filter(x=>new RegExp(r).test(x.textContent||''));var t=b[b.length-1-(k||0)];if(t)t.click();return b.length;},[re,k||0]);
console.log(await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(n=>n.nm===nm),n=id('vZ8');
 var sd=nmSuSide('GER'),H=nmHexOfNode(n),a=nmGeFreeSlot();nmGeAddCore(a,'GER','smc','8-1');nmGeAddCore(a,'GER','mmc','4-6-7');nmGeAddCore(a,'GER','mmc','4-6-7');nmGeAddCore(a,'GER','mmc','4-6-7');nmGeSync(a);var L=nmGeList(a).items;L[1].pinned=true;L[3].broken=true;L[2].cx=true;NM_GE={sd:sd,slot:a};try{nmGeSwAdd(n,'lmg38_ge');}catch(x){}try{nmGeSwAdd(n,'mmg512_ge');}catch(x){}var d=nmGeList(a);try{nmGeSwOwn(n,a,d.sw[0],L[1].pid);}catch(x){}try{nmGeSwOwn(n,a,d.sw[1],L[2].pid);}catch(x){}NM_GE=null;try{btRmClose();}catch(x){}window.__sw=JSON.stringify(nmGeList(a).own);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:a});
 window.__a=a;window.__n=n;window.__sd=sd;NM_SEL_EH=nmSideList(sd).filter(e=>e.grp===a)[0];NM_UNIT1=sd;nmOpenMenuAt(n);await new Promise(r=>setTimeout(r,500));return window.__sw+' '+[...document.querySelectorAll('#btRm')].map(x=>/分割・合流/.test(x.textContent)).join();}));
await shot('splmrg0.png');
console.log('open',await clk('^分割・合流'));await shot('splmrg1.png');
console.log(await p.evaluate(()=>{var b=[...document.querySelectorAll('#btRm [onclick*="nmGeSplTog"]')];b[3].click();return b.length;}));await p.waitForTimeout(400);console.log(await p.evaluate(()=>{var b=[...document.querySelectorAll('#btRm [onclick*="nmGeSplTog"]')];b[2].click();return b.length;}));await shot('splmrg2.png');
console.log(await clk('^✓ 分ける'));await p.evaluate(()=>{var b=document.querySelector('#btRm');[...b.querySelectorAll('*')].forEach(x=>{if(x.scrollHeight>x.clientHeight+20)x.scrollTop=99999;});});await shot('splmrg3.png');
console.log(await p.evaluate(()=>nmAllAt(nmHexOfNode(window.__n),window.__sd).map(e=>nmGrpLbl(e.grp)+':'+nmGeList(e.grp).items.map(x=>x.label).join('/')).join(' | ')));
console.log(await clk('にまとめる$'));await shot('splmrg4.png');
console.log(await p.evaluate(()=>nmAllAt(nmHexOfNode(window.__n),window.__sd).map(e=>nmGrpLbl(e.grp)+':'+nmGeList(e.grp).items.map(x=>x.label).join('/')).join(' | ')));
console.log(JSON.stringify(e));await b.close();})();
