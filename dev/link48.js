// S47 SSR4 → S48 引き継ぎの確認 (args: USA|ITA)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+path.resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);
const W=process.argv[2]||'USA';
await p.evaluate(()=>{SSEL('S47');S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);
await p.evaluate(async()=>{await btEnsureGraph();try{Draw();}catch(x){}});await p.waitForTimeout(3000);
console.log(await p.evaluate(()=>{var o=[];var mk=function(nat,lbl,sd,nm){var s=nmGeFreeSlot();nmGeAddCore(s,nat,'mmc',lbl);nmGeSync(s);var g=nmGeSaved(s);if(g&&g.pickerItems[0])g.pickerItems[0].broken=true;var N=BTG.nodes.filter(x=>x&&x.nm===nm)[0];var H=nmHexOfNode(BTG.nodes.indexOf(N));nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,grp:s,st:{pin:1}});o.push(nat+':'+s+'@'+nm);};
  var su=nmSuSide('USA')||'f',si=su==='f'?'e':'f';mk('USA','6-6-7[E]',su,'rM5');mk('USA','6-6-7[E]',su,'rN6');mk('ITA','3-4-6[1]',si,'rC3');Draw();return o.join(' ');}));
await p.evaluate(w=>nmLink47Do(w),W);await p.waitForTimeout(2500);
console.log(await p.evaluate(()=>{var sv=(S.savedGroups||{}).S48||{};var g=Object.keys(sv).map(k=>k+':'+sv[k].pickerNat+':'+(sv[k].pickerItems||[]).map(i=>i.label+(i.broken?'(混乱)':'')).join(','));var m=['f','e'].map(sd=>sd+'='+nmSideList(sd).map(e=>e.grp+'@'+e.boardId+e.col+','+e.row).join(','));return 'sel='+S.scen.sel+' groups '+g.join(' | ')+' map '+m.join(' ');}));
console.log('ERR',E.length,E.join('\n'));await b.close();})();
