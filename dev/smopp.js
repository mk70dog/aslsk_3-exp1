// v1812: 相手の部隊は分割・合流を出さない・空の相手の部隊の印を出さない
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:1000}});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);
console.log(await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(n=>n.nm===nm),n=id('vZ8'),H=nmHexOfNode(n),sd=nmSuSide('GER');
 var sc=S.scen.sel;S.savedGroups[sc]=S.savedGroups[sc]||{};S.savedGroups[sc]['相手A']={pickerNat:'GER',pickerItems:[{nat:'GER',kind:'mmc',label:'4-6-7',pid:1},{nat:'GER',kind:'mmc',label:'4-6-7',pid:2}],sw:[],swOwner:{}};
 nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:'相手A'});nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:'相手B'});
 var at=nmAllAt(H,sd).map(e=>e.grp);NM_SEL_EH=nmAllAt(H,sd)[0];NM_UNIT1=sd;nmOpenMenuAt(n);await new Promise(r=>setTimeout(r,500));var t=document.getElementById('btRm').textContent;
 return 'at='+at.join(',')+' menu分割='+/分割・合流/.test(t)+' 相手のiPad='+/相手の iPad で分割/.test(t)+' svg='+(nmGrpSVG(nmSideList(sd).filter(e=>e.grp==='相手B')[0],{x:0,y:0})==='');}));
console.log(JSON.stringify(e));await b.close();})();
