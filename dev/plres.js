// sample-plres: 配置パネルに「残留」
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,n=N.findIndex(x=>x.nm==='vZ8');window.__n=n;var q=nmClientOfNode(n),H=losHexAtClient(q.x,q.y);NM_RM_HEX=Object.assign(H,{n:n});NM_PL.kind='resid';NM_RM_VEH='f';BT_RM_XY={x:300,y:120};btRMenu(n);await new Promise(r=>setTimeout(r,500));});
const shot=async f=>{await p.waitForTimeout(500);await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});await p.screenshot({path:'/tmp/sm/'+f});};
await shot('plres1.png');
console.log(await p.evaluate(()=>{var b=[...document.querySelectorAll('#btRm .plTile')].filter(x=>/残留 4FP/.test(x.textContent))[0];b.click();return JSON.stringify(S_LOS.resid);}));
await p.waitForTimeout(600);await p.evaluate(()=>{var b=document.querySelector('#btRm .rmBox');if(b)b.scrollTop=0;});await shot('plres2.png');
console.log(await p.evaluate(()=>{var b=[...document.querySelectorAll('#btRm .plTile')].filter(x=>/残留を消す/.test(x.textContent))[0];b.click();return JSON.stringify(S_LOS.resid);}));
console.log(JSON.stringify(e));await b.close();})();
