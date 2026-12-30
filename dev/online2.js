const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const E=[];p.on('pageerror',x=>E.push(String(x).slice(0,300)));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(5000);
await p.evaluate(()=>{NAVTAB('scen');BtAppJump('S25');});await p.waitForTimeout(3000);
const r=await p.evaluate(async()=>{nmModeSet('online');localStorage.setItem('aslsk_mapsync_side','p1');S.nmMyNat={S25:'GER'};NAVTAB('los');await btEnsureGraph();await new Promise(r=>setTimeout(r,1200));
 var V=[];BTG.nodes.forEach((x,i)=>{try{var c=nmClientOfNode(i);if(c&&c.x>300&&c.x<800&&c.y>250&&c.y<600)V.push(i);}catch(e){}});var n=V[0],n2=V[5];
 // 1) attacker side: an opponent group "相手A" on enemy side
 NM_RM_HEX=nmHexOfN(n);var s=nmGeFreeSlot();nmGeNew(n,'e',s,'SOV');nmGeAdd(n,'SOV','mmc','4-4-7');var eh=nmSideList('e').filter(e=>e.grp===s)[0];
 // rename slot to 相手A to simulate synced group
 var sc=S.scen.sel;S.savedGroups[sc]['相手A']=S.savedGroups[sc][s];delete S.savedGroups[sc][s];eh.grp='相手A';
 var it=[];nmMcSection(it,n,eh,'1MC','mf:test1','nmMfReopen');nmMcSection(it,n,eh,'1MC','mf:test1','nmMfReopen');
 var out={items:it.map(x=>x.t).join(' | ').replace(/<[^>]+>/g,''),q:JSON.stringify(nmOlMcPack()).slice(0,200)};
 // 2) defender side: own group at n2 named 'B'
 NM_RM_HEX=nmHexOfN(n2);var s2=nmGeFreeSlot();nmGeNew(n2,'f',s2,'GER');nmGeAdd(n2,'GER','mmc','4-6-7');nmGeAdd(n2,'GER','mmc','4-6-7');BtRmClose();
 nmOlMcRecv([{id:'mcX1',key:'k',at:Date.now(),n:n2,hex:BTG.nodes[n2].nm,slot:s2,lbl:nmGrpLbl(s2),r:'1MC',why:'射撃(防御): 部隊A(ソ) → 8FP +1 DR6 → 1MC'}]);await new Promise(r=>setTimeout(r,300));
 out.win=!!document.getElementById('nmOlMc');out.slot=s2;return out;});
console.log(JSON.stringify(r,null,1));await p.screenshot({path:'/tmp/ol3.png'});
const r2=await p.evaluate(async()=>{nmOlMcGo();await new Promise(r=>setTimeout(r,700));var t=(document.getElementById('btRm')||{}).innerText||'';return {pend:NM_OLMC_PEND.length,panel:t.replace(/\s+/g,' ').slice(0,300)};});
console.log(JSON.stringify(r2));await p.screenshot({path:'/tmp/ol4.png'});console.log(E);await b.close();})();
