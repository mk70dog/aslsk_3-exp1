// v1809: 移動中に「ここで攻撃を受ける」→ 混乱を分けて移動を続ける
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,400)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
const q=await p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,id=nm=>N.findIndex(x=>x.nm===nm),n=id('vZ7');var sd='f',H=nmHexOfNode(n),slot=nmGeFreeSlot();nmGeAddCore(slot,'USA','smc','8-0');nmGeAddCore(slot,'USA','mmc','6-6-7[E]');nmGeAddCore(slot,'USA','mmc','6-6-7[E]');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});window.__s=slot;Draw();await new Promise(r=>setTimeout(r,300));nmMvStart(n,sd);await new Promise(r=>setTimeout(r,500));return [nmClientOfNode(id('vAA7')),nmClientOfNode(id('vBB7')),nmClientOfNode(id('vBB8'))];});
for(const c of q.slice(0,2)){await p.mouse.click(c.x,c.y);await p.waitForTimeout(700);}
const bc=async re=>p.evaluate(r=>{var b=[...document.querySelectorAll('#nmMvBar button')].filter(x=>new RegExp(r).test(x.textContent));if(b[0])b[0].click();return b.length;},re);
const shot=async f=>{await p.waitForTimeout(400);await p.evaluate(()=>document.querySelectorAll('.btToast,#btToast').forEach(x=>x.remove()));await p.locator('#nmMvBar').screenshot({path:'/tmp/sm/'+f});};
await shot('ma0.png');
console.log('atk',await bc('ここで攻撃を受ける'));await shot('ma1.png');
console.log('broken',await p.evaluate(()=>{var b=[...document.querySelectorAll('#nmMvBar button')].filter(x=>x.textContent==='混乱');b[1].click();return b.length;}));await shot('ma2.png');
const u0=await p.evaluate(()=>nmMvUsed());await p.mouse.click(q[2].x,q[2].y);await p.waitForTimeout(600);console.log('blocked tap',u0,await p.evaluate(()=>nmMvUsed()));
console.log('split',await bc('分けてここに残す'));await shot('ma3.png');
console.log(await p.evaluate(()=>nmSideList('f').filter(e=>e.grp).map(e=>nmGrpLbl(e.grp)+'@'+nmMlHx([e.boardId,e.col,e.row])+':'+nmGeList(e.grp).items.map(x=>x.label+(x.broken?'(混乱)':'')).join('/')+' mv='+(e.st&&e.st.mv)).join(' | ')));
console.log('go',await bc('移動を続ける'),await p.evaluate(()=>JSON.stringify({atk:NM_MOVE&&NM_MOVE.atk,rm:S_LOS.routeMode,rh:S_LOS.route.hexes.length})));await p.waitForTimeout(3500);await p.mouse.click(q[2].x,q[2].y);await p.waitForTimeout(700);console.log('used',await p.evaluate(()=>nmMvUsed()));
console.log('end',await bc('ここで止まる'),await p.evaluate(()=>nmSideList('f').filter(e=>e.grp).map(e=>nmGrpLbl(e.grp)+'@'+nmMlHx([e.boardId,e.col,e.row])).join(' | ')));
console.log(JSON.stringify(e));await b.close();})();
