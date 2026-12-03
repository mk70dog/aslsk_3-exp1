// sample-ctrlman: 配置パネル「支配」・武器だけのカウンターを通常の大きさ
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,600)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
console.log(await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,n=N.findIndex(x=>x.nm==='vZ8'),n2=N.findIndex(x=>x.nm==='vAA4');
 var H2=nmHexOfNode(n2);S.nmSwDrop=S.nmSwDrop||{};S.nmSwDrop.S20=[{b:H2.boardId,c:H2.col,r:H2.row,nat:'GER',kind:'sw',id:'lmg38_ge',uid:null},{b:H2.boardId,c:H2.col,r:H2.row,nat:'GER',kind:'sw',id:'mmg512_ge',uid:null}];
 var q=nmClientOfNode(n),H=losHexAtClient(q.x,q.y);NM_RM_HEX=Object.assign(H,{n:n});var sd=nmSuSide('USA');NM_PL.sd=sd;NM_PL.kind='ctrl';NM_RM_VEH=sd;BT_RM_XY={x:300,y:120};btRMenu(n);await new Promise(r=>setTimeout(r,500));
 var o={before:nmVicCtrl('vZ8'),vh:JSON.stringify(nmVicHexes().filter(x=>x.n===n)),vh0:JSON.stringify(nmVicHexes()[0])};var t=[...document.querySelectorAll('#btRm .plTile')];o.tiles=t.map(x=>x.textContent.slice(0,14)).join('|');t[0].click();await new Promise(r=>setTimeout(r,400));o.after1=nmVicCtrl('vZ8');o.v20=JSON.stringify(nmV20().hill);return JSON.stringify(o);}));
await p.waitForTimeout(600);await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});await p.locator('#btRm').screenshot({path:'/tmp/sm/ctrl_panel.png'});
console.log(await p.evaluate(async()=>{var t=[...document.querySelectorAll('#btRm .plTile')];t[2].click();await new Promise(r=>setTimeout(r,400));var o={none:nmVicCtrl('vZ8'),hill:nmV20().hill};BtRmClose();Draw();return JSON.stringify(o);}));
await p.waitForTimeout(600);
await p.evaluate(()=>{[...document.querySelectorAll('body *')].forEach(el=>{if(getComputedStyle(el).position==='fixed'&&/MAP /.test(el.textContent||'')&&(el.textContent||'').length<400)el.remove();});});await p.waitForTimeout(300);
const r=await p.evaluate(()=>{var N=BTG.nodes,n=N.findIndex(x=>x.nm==='vAA4'),q=nmClientOfNode(n),n2=N.findIndex(x=>x.nm==='vZ8'),q2=nmClientOfNode(n2);var x0=Math.min(q.x,q2.x)-70,y0=Math.min(q.y,q2.y)-70;return {x:x0,y:y0,width:Math.abs(q.x-q2.x)+140,height:Math.abs(q.y-q2.y)+140};});
await p.screenshot({path:'/tmp/sm/ctrl_map.png',clip:r});console.log(JSON.stringify(e));await b.close();})();
