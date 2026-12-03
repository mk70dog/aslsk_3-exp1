// sample-turnfwd: ターン表の受信は先の方を受け取る
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
console.log(await p.evaluate(()=>{var o={};S.turn={cur:5,half:1,phase:'rph',ended:false};S.nmAsTurnAt=1000;
 o.oldStale=nmTurnAccept({cur:4,half:0,phase:'pfph',at:5000});   // 2P の古い T4表(時刻は新しい) → 受け取らない
 o.forward=nmTurnAccept({cur:5,half:1,phase:'pfph',at:500});      // 時刻は古いが先 → 受け取る
 o.same=nmTurnAccept({cur:5,half:1,phase:'rph',at:2000});
 o.ver=appUpdVerNo('ASLSK3M-v12.1000');return JSON.stringify(o);}));console.log(e);await b.close();})();
