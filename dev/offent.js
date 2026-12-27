// sample-offent: 歩兵が動き始めた後でも「盤外から侵入」(S42 米 T1 西端から)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{S.scen=S.scen||{};S.scen.sel='S42';try{SSEL('S42');}catch(e){}await btEnsureGraph();await new Promise(r=>setTimeout(r,800));try{nmTvClose();}catch(e){}
  nmSuOpen('USA');nmSuAuto();try{nmSuClose();}catch(e){}document.querySelectorAll('#nmSu').forEach(e=>e.remove());
  var G=S.savedGroups[S.scen.sel]||{},us=Object.keys(G).filter(k=>G[k].pickerNat==='USA');var N0=BTG.nodes.find(x=>x.nm==='pA6');var h=nmHexOfNode(N0.i),sd=nmSuSide('USA');S_LOS.friendHexes.length=0;S_LOS.enemyHexes.length=0;
  nmSideList(sd).push({boardId:h.boardId,col:h.col,row:h.row,veh:null,gun:null,tca:null,facing:null,grp:us[0],mvOnce:1});Draw();await new Promise(r=>setTimeout(r,500));
  nmMvStart(N0.i,sd);await new Promise(r=>setTimeout(r,800));var c=function(nm){var N=BTG.nodes.find(x=>x.nm===nm);return nmClientOfNode(N.i);};return JSON.stringify({edge:nmOffEdge(N0.i),b6:c('pB6'),c6:c('pC6')});});
console.log(r);const R=JSON.parse(r);
await p.mouse.click(R.b6.x,R.b6.y);await p.waitForTimeout(800);await p.mouse.click(R.c6.x,R.c6.y);await p.waitForTimeout(900);
const u0=await p.evaluate(()=>nmMvUsed());
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-offent-1.png'});
await p.evaluate(()=>nmVmvOff());await p.waitForTimeout(900);
const u1=await p.evaluate(()=>nmMvUsed()+' route='+S_LOS.route.hexes.map(h=>h.moveCum).join(','));
console.log('used before',u0,'after',u1);
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-offent-2.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
