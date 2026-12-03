// sample-pldrop: 空のヘクスの配置パネル「武器」
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
console.log(await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,n=N.findIndex(x=>x.nm==='vZ8');var q=nmClientOfNode(n),H=losHexAtClient(q.x,q.y);NM_RM_HEX=Object.assign(H,{n:n});var sd=nmSuSide('GER');NM_PL.sd=sd;NM_PL.nat='GER';NM_PL.kind='sw';NM_RM_VEH=sd;BT_RM_XY={x:300,y:120};btRMenu(n);await new Promise(r=>setTimeout(r,500));
 var t=[...document.querySelectorAll('#btRm .plTile')];var o={tiles:t.map(x=>x.querySelector('.plNm')&&x.querySelector('.plNm').textContent).join('|')};var lmg=t.filter(x=>/LMG/.test(x.textContent))[0];if(lmg)lmg.click();await new Promise(r=>setTimeout(r,500));o.drop=JSON.stringify(S.nmSwDrop.S20);o.tiles2=[...document.querySelectorAll('#btRm .plTile')].map(x=>x.textContent.slice(0,30)).slice(0,3).join('|');return JSON.stringify(o);}));
await p.waitForTimeout(600);await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});await p.locator('#btRm').screenshot({path:'/tmp/sm/pldrop.png'});
console.log(await p.evaluate(async()=>{var t=[...document.querySelectorAll('#btRm .plTile.on')][0];t.click();await new Promise(r=>setTimeout(r,400));return 'after del '+JSON.stringify(S.nmSwDrop.S20);}));
console.log(JSON.stringify(e));await b.close();})();
