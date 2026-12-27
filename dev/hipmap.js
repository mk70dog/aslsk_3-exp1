// sample-hipmap: S42 の隠匿配置をマップで設定(モード・記録だけ・出す条件の案内)
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{S.scen=S.scen||{};S.scen.sel='S42';try{SSEL('S42');}catch(e){}await btEnsureGraph();await new Promise(r=>setTimeout(r,800));try{nmTvClose();}catch(e){}
  nmSuOpen('GER');nmSuAuto();try{nmSuClose();}catch(e){}nmSuOpen('USA');nmSuAuto();try{nmSuClose();}catch(e){}document.querySelectorAll('#nmSu').forEach(e=>e.remove());
  var G=S.savedGroups[S.scen.sel]||{},ks=Object.keys(G);var ge=ks.filter(k=>G[k].pickerNat==='GER'),us=ks.filter(k=>G[k].pickerNat==='USA');
  var H=function(nm){var N=BTG.nodes.find(x=>x.nm===nm);return nmHexOfNode(N.i);};var gs=nmSuSide('GER'),ss=nmSuSide('USA');S_LOS.friendHexes.length=0;S_LOS.enemyHexes.length=0;
  var put=function(sd,k,nm){var h=H(nm);nmSideList(sd).push({boardId:h.boardId,col:h.col,row:h.row,veh:null,gun:null,tca:null,facing:null,grp:k});};
  var bl=BTG.nodes.filter(N=>N.b==='p'&&N.bldgT&&N.c>=4).slice(0,3).map(N=>N.nm),gr=BTG.nodes.filter(N=>N.b==='p'&&/Grain|Orchard/.test(N.terr||'')&&N.c>=4)[0],op=BTG.nodes.filter(N=>N.b==='p'&&/Open/.test(N.terr||'')&&N.c>=5)[0];
  put(gs,ge[0],bl[0]);put(gs,ge[1],bl[1]);put(gs,ge[2],gr?gr.nm:bl[2]);put(gs,ge[3],op.nm);put(ss,us[0],'pB5');
  Draw();nmHipMOpen();await new Promise(r=>setTimeout(r,800));
  var c=function(nm){var N=BTG.nodes.find(x=>x.nm===nm);return nmClientOfNode(N.i);};return JSON.stringify({bl:bl,gr:gr&&gr.nm,op:op.nm,c0:c(bl[0]),c1:c(bl[1]),c3:c(op.nm)});});
console.log(r);const R=JSON.parse(r);
await p.mouse.click(R.c0.x,R.c0.y);await p.waitForTimeout(700);await p.mouse.click(R.c1.x,R.c1.y);await p.waitForTimeout(700);await p.mouse.click(R.c1.x,R.c1.y);await p.waitForTimeout(700);await p.mouse.click(R.c3.x,R.c3.y);await p.waitForTimeout(900);
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-hipmap-1.png'});
/* 米の部隊が隠匿のヘクスに入った(同期で見えた) */
console.log(await p.evaluate(async()=>{var R0=S_LOS.friendHexes.concat(S_LOS.enemyHexes).filter(e=>e.hip).map(e=>e.hip);var ss=nmSuSide('USA'),e0=nmSideList(ss)[0],t=nmSideList(nmSuSide('GER'))[0];e0.boardId=t.boardId;e0.col=t.col;e0.row=t.row;Draw();await new Promise(r=>setTimeout(r,700));return JSON.stringify(R0)+' alerts='+nmHipAlerts().length;}));
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-hipmap-2.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
