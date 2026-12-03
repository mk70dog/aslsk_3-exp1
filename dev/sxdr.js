// sample-sxdr: 支援火器の受け渡しの回収 dr を手で入れる
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
console.log(await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,n=N.findIndex(x=>x.nm==='vCC6');window.__n=n;var sd=nmSuSide('USA'),H=nmHexOfNode(n),slot=nmGeFreeSlot();nmGeAddCore(slot,'USA','mmc','5-3-6[G]');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});window.__s=slot;
 S.nmSwDrop={S20:[{b:H.boardId,c:H.col,r:H.row,nat:'GER',kind:'sw',id:'lmg38_ge',uid:null}]};delete S.nmAutoOff;Draw();var q=nmClientOfNode(n);NM_RM_HEX=Object.assign(losHexAtClient(q.x,q.y),{n:n});BT_RM_XY={x:300,y:150};nmSxOpen(n,sd);await new Promise(r=>setTimeout(r,500));
 var b=[...document.querySelectorAll('#btRm [onclick]')].filter(x=>/nmSxPick\(/.test(x.getAttribute('onclick')||''))[0];b.click();await new Promise(r=>setTimeout(r,2500));return JSON.stringify({recP:NM_SX&&NM_SX.recP,ad:nmAdOn(),txt:(document.getElementById('btRm')||{}).innerText,sub:NM_RM_SUB});}));
await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});await p.locator('#btRm').screenshot({path:'/tmp/sm/sxdr.png'});
console.log(await p.evaluate(async()=>{nmSxPickDr(window.__n||0,3);await new Promise(r=>setTimeout(r,400));return JSON.stringify({sw:nmGeList(window.__s).sw,drop:S.nmSwDrop.S20.length});}));
console.log(JSON.stringify(e));await b.close();})();
