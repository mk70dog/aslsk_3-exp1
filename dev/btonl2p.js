const {chromium}=require('playwright');const path=require('path');
const STORE={};
(async()=>{const b=await chromium.launch();
const mk=async(role)=>{const ctx=await b.newContext({viewport:{width:1180,height:820},deviceScaleFactor:1});const p=await ctx.newPage();const E=[];p.on('pageerror',x=>E.push(role+' '+String(x).slice(0,200)));p.on('dialog',d=>d.accept());
 await ctx.addInitScript(()=>{try{localStorage.setItem('aslsk_fb_room','testroomabcdefghijkmnpq');}catch(e){}});
 await ctx.route(/firebasedatabase\.app/,async(route)=>{const r=route.request();if(r.method()==='PATCH'){const up=JSON.parse(r.postData()||'{}');Object.keys(up).forEach(k=>{if(up[k]===null)delete STORE[k];else STORE[k]=up[k];});return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(up)});}
   return route.fulfill({status:200,contentType:'application/json',body:JSON.stringify(STORE)});});
 await ctx.route(/identitytoolkit|securetoken/,route=>route.fulfill({status:200,contentType:'application/json',body:JSON.stringify({idToken:'t',refreshToken:'r',expiresIn:'3600',localId:'u'+role})}));
 await p.goto('file://'+path.resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(5000);
 await p.evaluate(()=>{try{nmFbStream=function(){};}catch(e){}NAVTAB('scen');BtAppJump('S25');});await p.waitForTimeout(4000);return {p,E};};
const A=await mk('A'),B=await mk('B');
const st=P=>P.p.evaluate(()=>({on:nmBoOn(),me:nmBoMe(),ctl:BT.onl&&BT.onl.ctl,seq:BT.onl&&BT.onl.seq,hold:nmBoHold(),blk:!!document.getElementById('nmBoBlk'),ph:BT.started?btPhId():'setup',turn:BT.turn,half:BT.half,log:(BT.log||[]).length}));
await A.p.evaluate(()=>BtOnlTog());await A.p.waitForTimeout(3000);
await B.p.evaluate(()=>BtOnlTog());await B.p.waitForTimeout(3000);
console.log('A',JSON.stringify(await st(A)));console.log('B',JSON.stringify(await st(B)));
await B.p.screenshot({path:'/tmp/bo_b1.png'});
// A edits state (simulate placement), then passes
await A.p.evaluate(()=>{BT.log.push({t:'Aの配置'});btSave();});await A.p.waitForTimeout(2500);
await B.p.waitForTimeout(2500);console.log('B log after A edit',JSON.stringify(await st(B)));
await A.p.evaluate(()=>BtOnlPass());await A.p.waitForTimeout(800);await B.p.waitForTimeout(3000);
console.log('A',JSON.stringify(await st(A)));console.log('B',JSON.stringify(await st(B)));
// B starts game: started, phase PFPh of GER (attacker) -> control should go to A
await B.p.evaluate(()=>{BT.log.push({t:'Bの配置'});BT.started=true;BT.turn=1;BT.half=0;BT.ph=1;btSave();});await B.p.waitForTimeout(3000);await A.p.waitForTimeout(2500);
console.log('A',JSON.stringify(await st(A)));console.log('B',JSON.stringify(await st(B)));
// A moves to DFPh -> control to B (defender)
await A.p.evaluate(()=>{var i=BT_PHASES.findIndex(p=>p[0]==='DFPh');BT.ph=i;btSave();});await A.p.waitForTimeout(3000);await B.p.waitForTimeout(2500);
console.log('A',JSON.stringify(await st(A)));console.log('B',JSON.stringify(await st(B)));
await A.p.screenshot({path:'/tmp/bo_a2.png'});await B.p.screenshot({path:'/tmp/bo_b2.png'});
console.log(A.E.concat(B.E));await b.close();})();
