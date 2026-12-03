const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+process.argv[2],{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
console.log(await p.evaluate(()=>typeof window.nmCasRed+' '+(typeof nmV20==='function'?JSON.stringify(nmV20()):'-')));
if(process.argv[4]){await p.evaluate(()=>{S.nmV20={dr:3,bal:0};if(!S.nmLoss)S.nmLoss={};S.nmLoss.S20=7;var al=nmSuSide('USA');nmV20Hills().slice(0,12).forEach(function(n){nmVicCtrl(BTG.nodes[n].nm,al);});nmFtBotFill();});await p.waitForTimeout(500);}
const r=await p.evaluate(()=>{var q=document.getElementById('nmFtBot').getBoundingClientRect();return {x:q.x,y:q.y-4,width:q.width,height:q.height+8};});
await p.screenshot({path:process.argv[3]+'_bar.png',clip:r});
await p.evaluate(()=>nmScnTxtPop('vic'));await p.waitForTimeout(600);await p.screenshot({path:process.argv[3]+'_pop.png'});
console.log(JSON.stringify(e));await b.close();})();
