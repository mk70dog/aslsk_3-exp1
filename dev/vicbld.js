// sample-vicbld: S25 の勝利条件「盤vの建物を4つ以上」を建物で数える
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{S.scen=S.scen||{};S.scen.sel='S25';try{SSEL('S25');}catch(e){}await btEnsureGraph();await new Promise(r=>setTimeout(r,800));
  nmSuOpen('GER');nmSuAuto();try{nmSuClose();}catch(e){}nmSuOpen('SOV');nmSuAuto();try{nmSuClose();}catch(e){}document.querySelectorAll('#nmSu').forEach(e=>e.remove());
  var G=S.savedGroups[S.scen.sel]||{},ks=Object.keys(G);var ge=ks.filter(k=>G[k].pickerNat==='GER'),so=ks.filter(k=>G[k].pickerNat==='SOV');
  var H=function(nm){var N=BTG.nodes.find(x=>x.nm===nm);return nmHexOfNode(N.i);};
  var gs=nmSuSide('GER'),ss=nmSuSide('SOV');S_LOS.friendHexes.length=0;S_LOS.enemyHexes.length=0;
  var put=function(sd,k,nm){var h=H(nm);nmSideList(sd).push({boardId:h.boardId,col:h.col,row:h.row,veh:null,gun:null,tca:null,facing:null,grp:k});};
  put(gs,ge[0],'vF7');put(gs,ge[1],'vK10');put(gs,ge[2],'vL9');put(gs,ge[3],'vL7');
  put(ss,so[0],'vM7');(nmGeList(so[0]).items||[]).forEach(x=>x.broken=true);put(ss,so[1],'vN9');put(ss,so[2],'vP7');
  S.nmVicCtrl=S.nmVicCtrl||{};S.nmVicCtrl.S25={vF7:ss,vK10:ss,vL9:ss,vL7:ss,vM7:ss,vN9:ss,vP7:ss};S.nmVicBld={};
  try{nmTvClose();}catch(e){}document.querySelectorAll('.toast,#toast,#btToast').forEach(e=>e.remove());nmVicUpd();Draw();await new Promise(r=>setTimeout(r,800));var n=BTG.nodes.find(x=>x.nm==='vH9').i;try{nmOpenMenuAt(n);}catch(e){}NM_RM_SUB='vic';btRmReopen(n);await new Promise(r=>setTimeout(r,800));var J=nmVicJudge();return JSON.stringify({lines:J.lines,ctrl:J.ctrl&&{have:J.ctrl.have,need:J.ctrl.need},gen:nmVicStGen(),bld:S.nmVicBld.S25});});
console.log(r);
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-vicbld-1.png'});
/* ソ連の混乱ユニットが M7 から出る → 独の L7 で L7/M7 も独の建物に */
const r2=await p.evaluate(async()=>{var ss=nmSuSide('SOV');var L=nmSideList(ss);L.splice(0,1);nmVicUpd();Draw();var n=BTG.nodes.find(x=>x.nm==='vH9').i;NM_RM_SUB='vic';btRmReopen(n);await new Promise(r=>setTimeout(r,600));var J=nmVicJudge();return JSON.stringify({lines:J.lines,gen:nmVicStGen()});});
console.log(r2);
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-vicbld-2.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
