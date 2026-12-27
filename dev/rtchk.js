// 阻止の確認: 通常射程の内と外、PIN・CX・混乱・妨害、MG の射程
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{S.scen=S.scen||{};S.scen.sel='S42';try{SSEL('S42');}catch(e){}await btEnsureGraph();await new Promise(r=>setTimeout(r,800));try{nmTvClose();}catch(e){}
  nmSuOpen('GER');nmSuAuto();try{nmSuClose();}catch(e){}nmSuOpen('USA');nmSuAuto();try{nmSuClose();}catch(e){}document.querySelectorAll('#nmSu').forEach(e=>e.remove());
  var G=S.savedGroups[S.scen.sel],ks=Object.keys(G),ge=ks.filter(k=>G[k].pickerNat==='GER'),us=ks.filter(k=>G[k].pickerNat==='USA');var gs=nmSuSide('GER'),ss=nmSuSide('USA');
  var O=BTG.nodes.filter(N=>N.og);var out=[];
  /* 開豁地のヘクス t と、そこから妨害なしの LOS が通る開豁地の敵ヘクスを距離ごとに探す */
  var t=null,cand={};for(var i=0;i<O.length&&!t;i++){var T0=O[i],c={};O.forEach(function(N){var d=btDist(T0.i,N.i);if(d<4||d>14||c[d])return;var l=btLOS(N.i,T0.i,true);if(l.ok&&!l.hind&&N.elev===T0.elev)c[d]=N.i;});if(c[6]&&c[7]&&c[10]&&c[11]){t=T0;cand=c;}}
  if(!t)return 'no hexes';
  var put=function(sd,k,n){var h=nmHexOfNode(n);S_LOS.friendHexes.length=0;S_LOS.enemyHexes.length=0;nmSideList(sd).push({boardId:h.boardId,col:h.col,row:h.row,veh:null,gun:null,tca:null,facing:null,grp:k});};
  var test=function(lbl,k,d,prep){var g=nmGeList(k);var items=g.items;prep&&prep(items);put(ss,k,cand[d]);var E1=nmRtEnemies(gs);var w=nmRtInter(t.i,E1);(items||[]).forEach(x=>{x.pinned=false;x.cx=false;x.broken=false;});out.push(lbl+' 距離'+d+': '+(w?'阻止あり('+w+')':'阻止なし')+' [射程'+(E1[0]&&E1[0].rng)+(E1[0]&&E1[0].why?' '+E1[0].why:'')+']');};
  var gi=function(k){return nmGeList(k).items.map(x=>x.label).join(' ')+' SW:'+(nmGeList(k).sw||[]).join(',');};
  out.push('米 '+us.map(k=>k+'='+gi(k)).join(' / '));
  var sq=us.find(k=>!(nmGeList(k).sw||[]).length&&nmGeList(k).items.some(x=>x.kind==='mmc'))||us[0];var mg=us.find(k=>(nmGeList(k).sw||[]).length)||us[0];
  [6,7].forEach(d=>test('6-6-6 だけ',sq,d));
  test('6-6-6 PIN',sq,6,it=>it.forEach(x=>x.pinned=true));test('6-6-6 CX',sq,6,it=>it.forEach(x=>x.cx=true));test('6-6-6 混乱',sq,6,it=>it.forEach(x=>x.broken=true));
  [10,11].forEach(d=>test('MG を持つ部隊',mg,d));
  /* 画面: 独の混乱した分隊が t にいて、米の 6-6-6 が距離6 */
  S_LOS.friendHexes.length=0;S_LOS.enemyHexes.length=0;var h1=nmHexOfNode(t.i),h2=nmHexOfNode(cand[6]);nmSideList(gs).push({boardId:h1.boardId,col:h1.col,row:h1.row,veh:null,gun:null,tca:null,facing:null,grp:ge[1]});nmSideList(ss).push({boardId:h2.boardId,col:h2.col,row:h2.row,veh:null,gun:null,tca:null,facing:null,grp:sq});
  nmGeList(ge[1]).items.forEach(x=>{if(x.kind==='mmc')x.broken=true;});Draw();window.__t=t.i;
  return out.join('\n')+'\n目標 '+t.nm;});
console.log(r);
await p.evaluate(async()=>{var gs=nmSuSide('GER');nmOpenMenuAt(window.__t);await new Promise(r=>setTimeout(r,500));nmRtOpen(window.__t,gs);});await p.waitForTimeout(1200);
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/rtchk-1.png'});
console.log(await p.evaluate(()=>{var C=nmRtCalc();return 'must='+C.must+' inter='+C.inter+' plans='+C.plans.map(x=>x.path.map(i=>BTG.nodes[i].nm).join('>')+'('+(x.inter||[]).length+')').join(' / ')+' low='+C.low.length;}));
console.log('ERR',E.length,E.join('\n'));await b.close();})();
