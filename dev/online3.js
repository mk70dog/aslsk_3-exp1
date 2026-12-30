const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const E=[];p.on('pageerror',x=>E.push(String(x).slice(0,300)));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(5000);
await p.evaluate(()=>{NAVTAB('scen');BtAppJump('S25');});await p.waitForTimeout(3000);
const q=await p.evaluate(async()=>{nmModeSet('online');localStorage.setItem('aslsk_mapsync_side','p1');S.nmMyNat={S25:'GER'};S.turn.phase='mph';NAVTAB('los');await btEnsureGraph();await new Promise(r=>setTimeout(r,1200));
 var V=[];BTG.nodes.forEach((x,i)=>{try{var c=nmClientOfNode(i);if(c&&c.x>350&&c.x<750&&c.y>300&&c.y<600)V.push([i,c.x,c.y]);}catch(e){}});var n=V[0][0];
 NM_RM_HEX=nmHexOfN(n);var s=nmGeFreeSlot();nmGeNew(n,'f',s,'GER');nmGeAdd(n,'GER','mmc','4-6-7');BtRmClose();Draw();await new Promise(r=>setTimeout(r,300));
 nmMvStart(n,'f');await new Promise(r=>setTimeout(r,300));var nb=(BTG.adj||BTG.nodes[n].nb||[]);var c=nmClientOfNode(n);
 // pick neighbours by distance
 var cand=V.filter(v=>{var d=Math.hypot(v[1]-c.x,v[2]-c.y);return d>40&&d<90;});return {n,c:[c.x,c.y],a:cand[0],b:cand[2]||cand[1],move:!!NM_MOVE,slot:s};});
console.log(JSON.stringify(q));
await p.mouse.click(q.a[1],q.a[2]);await p.waitForTimeout(800);
let r=await p.evaluate(()=>({out:NM_OLMV_OUT&&NM_OLMV_OUT.to,wait:!!NM_OLMV_WAIT,box:!!document.getElementById('nmOlMvW'),pos:NM_MOVE&&NM_MOVE.eh&&[NM_MOVE.eh.col,NM_MOVE.eh.row]}));console.log('step1',JSON.stringify(r));
await p.screenshot({path:'/tmp/ol5.png'});
await p.mouse.click(q.b[1],q.b[2]);await p.waitForTimeout(800);
r=await p.evaluate(()=>({out:NM_OLMV_OUT&&NM_OLMV_OUT.to,pos:NM_MOVE&&NM_MOVE.eh&&[NM_MOVE.eh.col,NM_MOVE.eh.row],route:S_LOS.route&&S_LOS.route.hexes.length}));console.log('blocked',JSON.stringify(r));
await p.evaluate(()=>nmOlMvRecv(null,{id:NM_OLMV_OUT.id,act:'pass',at:Date.now()}));await p.waitForTimeout(300);
await p.mouse.click(q.b[1],q.b[2]);await p.waitForTimeout(800);
r=await p.evaluate(()=>({out:NM_OLMV_OUT&&NM_OLMV_OUT.to,wait:!!NM_OLMV_WAIT,pos:NM_MOVE&&NM_MOVE.eh&&[NM_MOVE.eh.col,NM_MOVE.eh.row],rec:nmOlAll().map(e=>e.x).join(' / ')}));console.log('step2',JSON.stringify(r));
// defender
const d=await p.evaluate(async(q)=>{nmMvCancel();localStorage.setItem('aslsk_mapsync_side','p2');S.nmMyNat={S25:'SOV'};var tn=q.a[0];NM_RM_HEX=nmHexOfN(q.n);var s3=nmGeFreeSlot();nmGeNew(q.n,nmSuSide('SOV'),s3,'SOV');nmGeAdd(q.n,'SOV','mmc','4-4-7');BtRmClose();
 var mv={id:'mvT1',at:Date.now(),n:tn,toN:BTG.nodes[tn].nm,from:'X0',to:BTG.nodes[tn].nm.slice(1),lbl:'部隊A(独)',nat:'GER',used:2};nmOlMvRecv(mv,null);await new Promise(r=>setTimeout(r,300));
 var o={ask:!!document.getElementById('nmOlMvA'),R:NM_OLMV_IN&&NM_OLMV_IN.R.map(x=>x.lbl+':'+x.range)};return o;},q);
console.log('def',JSON.stringify(d));await p.screenshot({path:'/tmp/ol6.png'});
const d2=await p.evaluate(async()=>{if(NM_OLMV_IN){nmOlMvFire(0);await new Promise(r=>setTimeout(r,1500));}return {rep:JSON.stringify(NM_OLMV_REP),ij:!!document.getElementById('nmIj')||!!document.getElementById('btRm'),fire:!!NM_OLMV_FIRE};});
console.log('def2',JSON.stringify(d2));await p.screenshot({path:'/tmp/ol7.png'});console.log(E);await b.close();})();
