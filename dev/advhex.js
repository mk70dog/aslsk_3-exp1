// sample-advhex: 突撃の画面で入れるヘクスを地図に番号つきで(S42 独 部隊A J6 の隣に米)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1150,height:800}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{S.scen=S.scen||{};S.scen.sel='S42';try{SSEL('S42');}catch(e){}await btEnsureGraph();await new Promise(r=>setTimeout(r,800));try{nmTvClose();}catch(e){}
  nmSuOpen('GER');nmSuAuto();try{nmSuClose();}catch(e){}nmSuOpen('USA');nmSuAuto();try{nmSuClose();}catch(e){}document.querySelectorAll('#nmSu').forEach(e=>e.remove());
  var G=S.savedGroups[S.scen.sel],ks=Object.keys(G),ge=ks.filter(k=>G[k].pickerNat==='GER'),us=ks.filter(k=>G[k].pickerNat==='USA');var gs=nmSuSide('GER'),ss=nmSuSide('USA');
  S_LOS.friendHexes.length=0;S_LOS.enemyHexes.length=0;var put=function(sd,k,nm){var N=BTG.nodes.find(x=>x.nm===nm),h=nmHexOfNode(N.i);nmSideList(sd).push({boardId:h.boardId,col:h.col,row:h.row,veh:null,gun:null,tca:null,facing:null,grp:k});return N.i;};
  var a=put(gs,ge[0],'pJ6');put(ss,us[0],'pK6');Draw();await new Promise(r=>setTimeout(r,400));nmOpenMenuAt(a);await new Promise(r=>setTimeout(r,500));nmAdvOpen(a,gs);await new Promise(r=>setTimeout(r,900));
  var bx=document.querySelector('#btRm .rmBox'),R=bx.getBoundingClientRect();return JSON.stringify({q:nmClientOfNode(a),R:{t:R.top,b:R.bottom,l:R.left},top:bx.style.top,k:nmFzK(),sub:NM_RM_SUB});});
console.log(r);await p.waitForTimeout(800);
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-advhex.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
