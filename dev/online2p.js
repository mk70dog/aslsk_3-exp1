const {chromium}=require('playwright');const path=require('path');
const STORE={};const LOG=[];
function deepSet(obj,up){Object.keys(up).forEach(k=>{if(up[k]===null)delete obj[k];else obj[k]=up[k];});}
(async()=>{const b=await chromium.launch();
const mk=async(role,nat)=>{const ctx=await b.newContext({viewport:{width:1180,height:820}});const p=await ctx.newPage();const E=[];p.on('pageerror',x=>E.push(role+' '+String(x).slice(0,200)));p.on('dialog',d=>d.accept());
 await ctx.addInitScript(([role])=>{try{localStorage.setItem('aslsk_fb_room','testroomabcdefghijkmnpq');localStorage.setItem('aslsk_mapsync_side',role);localStorage.setItem('aslsk_dbg','1');}catch(e){}},[role]);
 await ctx.route(/firebasedatabase\.app/,async(route)=>{const r=route.request();const m=r.method();if(m==='PATCH'){const up=JSON.parse(r.postData()||'{}');deepSet(STORE,up);LOG.push(role+' PATCH '+Object.keys(up).join(','));return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(up)});}
   return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(STORE)});});
 await ctx.route(/identitytoolkit|securetoken/,route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({idToken:'t',refreshToken:'r',expiresIn:'3600',localId:'u'+role})}));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(5000);
 await p.evaluate(()=>{NAVTAB('scen');BtAppJump('S25');});await p.waitForTimeout(3000);
 await p.evaluate(async([nat])=>{try{nmFbStream=function(){};}catch(e){}nmModeSet('online');S.nmMyNat={S25:nat};NAVTAB('los');await btEnsureGraph();},[nat]);await p.waitForTimeout(1500);
 return {p,E,ctx};};
const A=await mk('p1','GER'),B=await mk('p2','SOV');
const st=async(P)=>P.p.evaluate(()=>({fb:nmFbOn(),mode:nmModeNow(),sync:nmsMode(),role:nmsRole(),my:nmMyNatNow(),f:S_LOS.friendHexes.length,e:S_LOS.enemyHexes.length,turn:nmOlTurnLbl()+S.turn.phase,rec:nmOlAll().length}));
console.log('A',JSON.stringify(await st(A)));console.log('B',JSON.stringify(await st(B)));
// place units: A at node na, B at node nb 2-3 hexes away with LOS
const nodes=await A.p.evaluate(()=>{var V=[];BTG.nodes.forEach((x,i)=>{try{var c=nmClientOfNode(i);if(c&&c.x>350&&c.x<750&&c.y>300&&c.y<600)V.push([i,c.x,c.y,x.nm]);}catch(e){}});return V;});
const na=nodes[0];const nb=nodes.filter(v=>{const d=Math.hypot(v[1]-na[1],v[2]-na[2]);return d>150&&d<260;})[0];
console.log('na',na,'nb',nb);
await A.p.evaluate(([n])=>{NM_RM_HEX=nmHexOfN(n);var s=nmGeFreeSlot();nmGeNew(n,nmSuSide('GER'),s,'GER');nmGeAdd(n,'GER','mmc','4-6-7');nmGeAdd(n,'GER','smc','8-1');BtRmClose();Draw();},[na[0]]);
await B.p.evaluate(([n])=>{NM_RM_HEX=nmHexOfN(n);var s=nmGeFreeSlot();nmGeNew(n,nmSuSide('SOV'),s,'SOV');nmGeAdd(n,'SOV','mmc','4-4-7');BtRmClose();Draw();},[nb[0]]);
await A.p.waitForTimeout(15000);
console.log('A',JSON.stringify(await st(A)));console.log('B',JSON.stringify(await st(B)));
console.log('Blog',await B.p.evaluate(()=>nmDbgText().split('\n').filter(l=>/同期|編成/.test(l)).slice(-12).join('\n')));console.log('Bsides',await B.p.evaluate(()=>JSON.stringify({f:S_LOS.friendHexes.map(e=>e.grp+'@'+e.col+','+e.row),e:S_LOS.enemyHexes.map(e=>e.grp+'@'+e.col+','+e.row)})));
// phase: A advances to mph
await A.p.evaluate(()=>{S.turn.cur=1;S.turn.half=0;S.turn.phase='pfph';S.nmAsTurnAt=Date.now();window.NM_OL_TEST_NOCONF=1;});await A.p.waitForTimeout(1500);await A.p.evaluate(()=>nmOlNext());await A.p.waitForTimeout(9000);
console.log('A',JSON.stringify(await st(A)));console.log('B',JSON.stringify(await st(B)));
// A moves 1 hex toward B
const step=nodes.filter(v=>{const d=Math.hypot(v[1]-na[1],v[2]-na[2]);const d2=Math.hypot(v[1]-nb[1],v[2]-nb[2]);return d>40&&d<90&&d2<Math.hypot(na[1]-nb[1],na[2]-nb[2]);})[0];
await A.p.evaluate(([n])=>{nmMvStart(n,nmSuSide('GER'));},[na[0]]);await A.p.waitForTimeout(500);
const c=await A.p.evaluate(([n])=>{var c=nmClientOfNode(n);return [c.x,c.y];},[step[0]]);await A.p.mouse.click(c[0],c[1]);await A.p.waitForTimeout(800);
console.log('A move',JSON.stringify(await A.p.evaluate(()=>({out:NM_OLMV_OUT&&NM_OLMV_OUT.to,wait:!!NM_OLMV_WAIT}))));
await B.p.waitForTimeout(9000);
console.log('B ask',JSON.stringify(await B.p.evaluate(()=>({ask:!!document.getElementById('nmOlMvA'),R:NM_OLMV_IN&&NM_OLMV_IN.R.map(x=>x.lbl+':'+x.range),pass:JSON.stringify(NM_OLMV_REP)}))));
await B.p.screenshot({path:'/tmp/t2p_b1.png'});
// B fires: open judgment then send MC request on A's unit
const bf=await B.p.evaluate(async()=>{if(!NM_OLMV_IN)return 'no ask';nmOlMvFire(0);await new Promise(r=>setTimeout(r,1500));var tn=BTG.nodes.findIndex(x=>x.nm===NM_OLMV_FIRE&&NM_OLMV_FIRE.to);var te=nmSideList('f').concat(nmSideList('e')).filter(e=>/^相手/.test(e.grp||''))[0];if(!te)return 'no enemy grp';var n=btNodeOf(te.boardId,te.col,te.row);var it=[];nmMcSection(it,n,te,'1MC','mf:t2p','nmMfReopen');return 'sent '+te.grp+'@'+te.col+','+te.row+' '+JSON.stringify(nmOlMcPack()).slice(0,120);});
console.log('B fire',bf);await B.p.waitForTimeout(9000);
console.log('A mc',JSON.stringify(await A.p.evaluate(()=>({win:!!document.getElementById('nmOlMc'),pend:NM_OLMC_PEND.length,waitbox:(document.getElementById('nmOlMvW')||{}).innerText}))));
await A.p.screenshot({path:'/tmp/t2p_a1.png'});
const am=await A.p.evaluate(async()=>{var o=NM_OLMC_PEND[0];if(!o)return 'none';nmOlMcGo();await new Promise(r=>setTimeout(r,800));var slot=o.slot,n=BTG.nodes.findIndex(x=>x.nm===o.hex);try{nmMcSet(n,slot,0,7,'nmMcqRe');}catch(e){return 'err '+e;}await new Promise(r=>setTimeout(r,500));return (S.log[0]||{}).x;});
console.log('A rolled',String(am).replace(/<[^>]+>/g,''));
await B.p.evaluate(()=>{try{nmIjClose();}catch(e){}BtRmClose();nmOlMvDone();});await A.p.waitForTimeout(10000);
console.log('A after done',JSON.stringify(await A.p.evaluate(()=>({wait:!!NM_OLMV_WAIT,state:NM_OLMV_OUT&&NM_OLMV_OUT.state}))));
const recA=await A.p.evaluate(()=>nmOlAll().map(e=>e.t+' '+e.nat+' '+e.x).join('\n')),recB=await B.p.evaluate(()=>nmOlAll().map(e=>e.t+' '+e.nat+' '+e.x).join('\n'));
console.log('--- recA\n'+recA+'\n--- recB\n'+recB);
console.log('B grp of A:',await B.p.evaluate(()=>JSON.stringify(Object.keys(S.savedGroups.S25||{}).map(k=>k+':'+(S.savedGroups.S25[k].pickerItems||[]).map(x=>x.label+(x.broken?'(混乱)':'')+(x.pinned?'(PIN)':'')).join(',')))));
console.log('errors',A.E.concat(B.E));console.log(LOG.length,'patches');await b.close();})();
