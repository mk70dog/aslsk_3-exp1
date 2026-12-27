// ログ再現: 射撃 → 士気チェックを1つずつ。各チェックの後の画面
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:944,height:656}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{S.scen=S.scen||{};S.scen.sel='S42';try{SSEL('S42');}catch(e){}await btEnsureGraph();await new Promise(r=>setTimeout(r,800));try{nmTvClose();}catch(e){}
  nmSuOpen('GER');nmSuAuto();try{nmSuClose();}catch(e){}nmSuOpen('USA');nmSuAuto();try{nmSuClose();}catch(e){}document.querySelectorAll('#nmSu').forEach(e=>e.remove());
  var G=S.savedGroups[S.scen.sel],ks=Object.keys(G),ge=ks.filter(k=>G[k].pickerNat==='GER'),us=ks.filter(k=>G[k].pickerNat==='USA');var gs=nmSuSide('GER'),ss=nmSuSide('USA');
  S_LOS.friendHexes.length=0;S_LOS.enemyHexes.length=0;var put=function(sd,k,nm){var N=BTG.nodes.find(x=>x.nm===nm),h=nmHexOfNode(N.i);nmSideList(sd).push({boardId:h.boardId,col:h.col,row:h.row,veh:null,gun:null,tca:null,facing:null,grp:k});return N.i;};
  var a=put(gs,ge[0],'pG5'),t=put(ss,us[0],'pF5');S.turn=S.turn||{};Draw();window.__a=a;return 'ok '+ge[0]+'→'+us[0]+' '+nmGrpText(us[0]);});
console.log(r);
const hd=async(t)=>{const h=await p.evaluate(()=>{var b=document.querySelector('#btRm .rmBox');if(!b)return 'メニューなし';return (NM_RM_SUB||'-')+' | '+b.innerText.replace(/\s+/g,' ').slice(0,140);});console.log(t+': '+h);};
const clk=async(re)=>{const ok=await p.evaluate((re)=>{var R=new RegExp(re);var el=[...document.querySelectorAll('#btRm .rmIt, #btRm button')].filter(x=>R.test(x.innerText||''))[0];if(!el)return false;el.click();return true;},re);await p.waitForTimeout(700);return ok;};
await p.evaluate(()=>{nmOpenMenuAt(window.__a);});await p.waitForTimeout(800);await hd('menu');
console.log('攻撃',await clk('^\\s*攻撃\\s*$'));await hd('after 攻撃');
console.log('目標',await clk('部隊A\\(米\\)'));await hd('after 目標');
console.log('準備',await clk('^準備$'));await hd('after 準備');
await p.evaluate(()=>{nmMfDie(window.__a,'rd',5);nmMfDie(window.__a,'wd',2);});await p.waitForTimeout(700);await hd('dice');
console.log('判定',await clk('入れた目で判定する'));await p.waitForTimeout(1200);await p.evaluate(()=>{document.querySelectorAll('#nmResImg,[id*=ResImg]').forEach(e=>e.remove());});await hd('after 判定');
await p.evaluate(()=>{window.__k=0;});for(let k=0;k<6;k++){const ks=await p.evaluate(()=>{var b=[...document.querySelectorAll('#btRm button[onclick*="nmDsHPick"]')];var keys=[...new Set(b.map(x=>(x.getAttribute('onclick').match(/'(ds\d+)'/)||[])[1]))];return keys;});
  if(!ks.length){console.log('no MC buttons');await hd('final');await p.screenshot({path:'/tmp/mcF.png'});console.log(await p.evaluate(()=>JSON.stringify({mc:!!NM_MC,ll:NM_MC&&NM_MC.ll,sub:NM_RM_SUB})));break;}const k0=ks[0];
  await p.evaluate((k0)=>{var b=[...document.querySelectorAll('#btRm button[onclick*="nmDsHPick(this,\''+k0+'\','+(window.__k===0?11:7)+')"]')][0];window.__k=(window.__k||0)+1;if(b)b.click();else console.log('nobtn');},k0);await p.waitForTimeout(300);
  await p.evaluate((k0)=>{nmDsGo(k0);},k0);await p.waitForTimeout(900);await hd('MC '+(k+1)+' '+k0);if(k===0){console.log('受信:',await p.evaluate(()=>{try{var m=nmsPayloadMap();var P={map:m,scen:S.scen.sel,at:Date.now()+1000,lbl:{}};nmsApply(P,true);}catch(e){return 'err '+e;}var f=getFireState();return 'res='+!!f.res;}));await p.waitForTimeout(800);await p.evaluate(()=>{try{nmMfReopen(window.__a);}catch(e){}});await p.waitForTimeout(600);await hd('受信の後');}console.log(await p.evaluate(()=>JSON.stringify({mc:!!NM_MC,ll:NM_MC&&NM_MC.ll&&NM_MC.ll.length,res:NM_MC&&Object.keys(NM_MC.res||{}).length})));
  await p.screenshot({path:'/tmp/mc'+k+'.png'});}
console.log('ERR',E.length,E.join('\n'));await b.close();})();
