const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const ctx=await b.newContext({viewport:{width:1180,height:820},hasTouch:true});
await ctx.addInitScript(()=>{try{localStorage.setItem('aslsk_mapsync_side','p1');}catch(e){}});
const p=await ctx.newPage();const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+process.argv[2],{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(3000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
for(const k of ['USA','GER']){
await p.evaluate((k)=>{try{S.nmJsLv='all';}catch(x){}nmMyNatSet(k);var m=document.getElementById('nmFtMn');if(m)m.remove();window.NM_JMCUR='game';nmFtMenu(document.querySelector('[onclick*="nmFtMenu"]'));},k);await p.waitForTimeout(600);
console.log(k,await p.evaluate(()=>JSON.stringify(nmSuNats().map(function(n){return n+':'+nmTurnRoleOf(n)+'/'+nmSuSide(n)+(nmSuOppNat(n)?'(相手)':'');}))));
const r=await p.evaluate(()=>{var m=document.getElementById('nmFtMn');var q=m.getBoundingClientRect();return {x:q.x,y:q.y,width:q.width,height:Math.min(q.height,560)};});
await p.screenshot({path:process.argv[3]+'_'+k+'.png',clip:r});}
console.log(JSON.stringify(e));await b.close();})();
