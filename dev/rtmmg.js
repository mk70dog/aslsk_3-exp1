// 潰走で MMG を持って行くか(S42 米 部隊D: 9-1 6-6-6×2 MMG 4-10)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(async(mode)=>{S.scen=S.scen||{};S.scen.sel='S42';try{SSEL('S42');}catch(e){}await btEnsureGraph();await new Promise(r=>setTimeout(r,800));try{nmTvClose();}catch(e){}
  nmSuOpen('GER');nmSuAuto();try{nmSuClose();}catch(e){}nmSuOpen('USA');nmSuAuto();try{nmSuClose();}catch(e){}document.querySelectorAll('#nmSu').forEach(e=>e.remove());
  var G=S.savedGroups[S.scen.sel],ks=Object.keys(G),ge=ks.filter(k=>G[k].pickerNat==='GER'),us=ks.filter(k=>G[k].pickerNat==='USA');var gs=nmSuSide('GER'),ss=nmSuSide('USA');
  var k=us.find(k=>(nmGeList(k).sw||[]).length);if(mode==='noown'){var g0=nmGeActive(k);if(g0)g0.swOwner={};var s0=nmGeSaved(k);if(s0)s0.swOwner={};}var d=nmGeList(k);var out=['編成 '+k+': '+d.items.map(x=>x.pid+':'+x.label).join(' ')+' SW '+JSON.stringify(d.sw)+' 持ち主 '+JSON.stringify(d.own)];
  S_LOS.friendHexes.length=0;S_LOS.enemyHexes.length=0;var put=function(sd,k,nm){var N=BTG.nodes.find(x=>x.nm===nm),h=nmHexOfNode(N.i);nmSideList(sd).push({boardId:h.boardId,col:h.col,row:h.row,veh:null,gun:null,tca:null,facing:null,grp:k});return N.i;};
  var t=put(ss,k,'pA5');put(gs,ge[0],'pG6');
  d.items.forEach(x=>{if(x.kind==='mmc')x.broken=true;});if(mode==='all')d.items.forEach(x=>{x.broken=true;});Draw();
  nmRtOpen(t,ss);var C=nmRtCalc();out.push('潰走 '+C.br.map(x=>x.label).join(' ')+' 行き先 '+C.plans.map(x=>x.path.map(i=>BTG.nodes[i].nm).join('>')).join(' / '));
  var eq=nmRtEqOf(k,C.br);out.push('持って行く候補 '+JSON.stringify(eq));
  try{nmRtGo(t,0);}catch(e){out.push('err '+e);}await new Promise(r=>setTimeout(r,600));
  var all=S_LOS.enemyHexes.concat(S_LOS.friendHexes).filter(e=>e.grp);all.forEach(e=>{var g=nmGeList(e.grp);out.push(e.grp+'@'+BTG.nodes[btNodeOf(e.boardId,e.col,e.row)].nm+': '+g.items.map(x=>x.label+(x.broken?'(混乱)':'')).join(' ')+' SW '+JSON.stringify(g.sw)+' 持ち主 '+JSON.stringify(g.own));});
  return out.join('\n');},process.argv[2]||'');
console.log(r);console.log('ERR',E.length,E.join('\n'));await b.close();})();
