// sample-vpelim: 部隊のユニット「除去」で VP に足す・下バーの VP をタップで − ＋
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
console.log(await p.evaluate(async()=>{S.nmV20={dr:2,bal:0};if(!S.nmLoss)S.nmLoss={};S.nmLoss.S20=1;await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(n=>n.nm===nm);
 var sd=nmSuSide('GER'),H=nmHexOfNode(id('vZ8')),slot=nmGeFreeSlot();nmGeAddCore(slot,'GER','mmc','4-6-7[1]');nmGeAddCore(slot,'GER','mmc','2-3-7[2](HS)');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});
 NM_GE={sd:sd,slot:slot};var it=nmRmGrpEditItems(id('vZ8'));var row=it.filter(x=>x.btns&&/4-6-7/.test(x.t))[0];var o={btns:row&&row.btns.map(b=>b[0]).join('|')};
 nmGeElim(id('vZ8'),0);o.vp1=S.nmLoss.S20;nmGeElim(id('vZ8'),0);o.vp2=S.nmLoss.S20;o.left=nmGeList(slot).items.length;nmFtBotFill();return JSON.stringify(o);}));
await p.waitForTimeout(500);
// グループ編集の行の見本
await p.evaluate(async()=>{var N=BTG.nodes,id=nm=>N.findIndex(n=>n.nm===nm);var sd=nmSuSide('GER'),H=nmHexOfNode(id('vAA4')),slot=nmGeFreeSlot();nmGeAddCore(slot,'GER','mmc','4-6-7[1]');nmGeAddCore(slot,'GER','smc','8-1');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});NM_GE={sd:sd,slot:slot};NM_RM_HEX=H;BT_RM_XY={x:300,y:120};NM_RM_SUB='grpedit';btRmReopen(id('vAA4'));});
await p.waitForTimeout(800);try{await p.evaluate(()=>{var b=document.getElementById('btRm');if(b)b.style.zIndex='2147483000';});await p.locator('#btRm').screenshot({path:'/tmp/sm/vpelim_ge.png'});}catch(x){console.log('ge',x.message)}
await p.evaluate(()=>{try{BtRmClose();}catch(e){}nmFtBotFill();});await p.waitForTimeout(400);
const r=await p.evaluate(()=>{var q=document.getElementById('nmFtBot').getBoundingClientRect();return {x:q.x,y:q.y-170,width:q.width,height:q.height+174};});
const vpEl=await p.evaluateHandle(()=>[...document.querySelectorAll('#nmFtBot [onclick*="nmVpPop"]')][0]);console.log('vpEl',!!(await vpEl.jsonValue!==undefined));
await p.evaluate(()=>{var el=document.querySelector('#nmFtBot [onclick*="nmVpPop"]');if(el)el.click();else console.log('no');});await p.waitForTimeout(400);
await p.evaluate(()=>{nmVpAdj(1);});await p.waitForTimeout(300);
console.log(await p.evaluate(()=>JSON.stringify({pop:!!document.getElementById('nmVpPop'),vp:S.nmLoss.S20})));
await p.screenshot({path:'/tmp/sm/vpelim_bar.png',clip:r});
console.log(JSON.stringify(e));await b.close();})();
