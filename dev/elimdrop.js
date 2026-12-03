// sample-elimdrop: 除去で武器をヘクスに残す
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
console.log(await p.evaluate(async()=>{S.nmV20={dr:2,bal:0};if(!S.nmLoss)S.nmLoss={};S.nmLoss.S20=1;await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(n=>n.nm===nm),n=id('vZ8');
 var sd=nmSuSide('GER'),H=nmHexOfNode(n),slot=nmGeFreeSlot();nmGeAddCore(slot,'GER','smc','7-0');nmGeAddCore(slot,'GER','mmc','4-3-6[C]');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});
 NM_GE={sd:sd,slot:slot};try{var it=nmRmGrpEditItems(n);var sw=it.filter(x=>/LMG 3-8/.test(x.t||'')&&x.f)[0];if(sw)eval(sw.f);}catch(x){return 'swadd '+x;}nmGeSync(slot);var d=nmGeList(slot);var o={sw:(d.sw||[]).join(','),own:JSON.stringify(d.own||{})};NM_GE=null;window.__s=slot;
 window.__shot=1;NM_SEL_EH=nmSideList(sd).filter(e=>e.grp===slot)[0];NM_UNIT1=sd;nmOpenMenuAt(n);await new Promise(r=>setTimeout(r,500));
 var c=()=>[...document.querySelectorAll('#btRm [onclick]')].filter(b=>/nmGrpElim/.test(b.getAttribute('onclick')||''));c()[0].click();await new Promise(r=>setTimeout(r,400));c()[0].click();await new Promise(r=>setTimeout(r,400));
 o.vp=S.nmLoss.S20;o.drop=JSON.stringify((S.nmSwDrop||{}).S20||[]);o.marker=nmSideList(sd).filter(e=>e.grp===slot).length;try{Draw();}catch(x){}return JSON.stringify(o);}));
await p.waitForTimeout(800);
const r=await p.evaluate(()=>{var N=BTG.nodes,n=N.findIndex(x=>x.nm==='vZ8'),q=nmClientOfNode(n);return {x:q.x-150,y:q.y-120,width:300,height:240};});
await p.evaluate(()=>{document.querySelectorAll('img').forEach(i=>{var r=i.getBoundingClientRect();if(r.width>150&&r.left<400&&r.top>300){var e=i;while(e.parentElement&&getComputedStyle(e).position!=='fixed')e=e.parentElement;e.style.display='none';}});try{BtRmClose();}catch(x){}});await p.waitForTimeout(300);r.x+=90;r.y+=50;r.width=160;r.height=140;await p.screenshot({path:'/tmp/sm/elimdrop.png',clip:r});console.log(JSON.stringify(e));await b.close();})();
