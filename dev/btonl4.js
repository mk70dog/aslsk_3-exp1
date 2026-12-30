const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:2});const E=[];p.on('pageerror',x=>E.push(String(x).slice(0,200)));p.on('dialog',d=>d.accept());
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(5000);
await p.evaluate(()=>{NAVTAB('scen');BtAppJump('S29');});await p.waitForTimeout(4000);
await p.evaluate(()=>{BT.app=null;BT.onl={on:1,ctl:'GER',seq:0};localStorage.setItem('aslsk_btonl_me','SOV');nmBoPush=function(){};nmBoPull=function(){};nmBoDraw();});await p.waitForTimeout(1000);
await p.screenshot({path:'/tmp/bo4.png'});
// click on map
const before=await p.evaluate(()=>BT.sel);await p.mouse.click(600,700);await p.waitForTimeout(400);
const r1=await p.evaluate(()=>({sel:BT.sel,cls:document.documentElement.classList.contains('nm-bowait')}));
await p.evaluate(()=>document.getElementById('nmFtMenuB').click());await p.waitForTimeout(600);const menu=await p.evaluate(()=>!!document.getElementById('nmFtMn'));
await p.evaluate(()=>{var m=document.getElementById('nmFtMn');if(m)m.remove();});
await p.evaluate(()=>{[...document.querySelectorAll('#nmBoBar button')].filter(x=>/操作をもらう/.test(x.textContent))[0].click();});await p.waitForTimeout(400);
const r2=await p.evaluate(()=>({ctl:BT.onl.ctl,hold:nmBoHold(),cls:document.documentElement.classList.contains('nm-bowait')}));
console.log(JSON.stringify({before,r1,menu,r2}),E);await b.close();})();
