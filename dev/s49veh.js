// fix-s49veh: S49 独軍車両 = IV号J(カード Pz IVJ)
const {chromium}=require('playwright');const path=require('path');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+path.resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(()=>{S.scen=S.scen||{};S.scen.sel='S49';var sc=SCN.filter(x=>x.id==='S49')[0];return JSON.stringify(sc.f.GER.u)+' | '+JSON.stringify(sc.f.USA.u[1]);});console.log(r);
await p.evaluate(()=>{try{nmScenView();}catch(e){console.log(String(e))}});await p.waitForTimeout(1500);
const t=await p.evaluate(()=>{var x=document.body.innerText;var i=x.indexOf('第11装甲師団)');return i<0?'none':x.slice(Math.max(0,i-200),i+80);});console.log('TXT',t);
await p.evaluate(()=>{var el=[...document.querySelectorAll('*')].filter(e=>e.children.length<3&&/第11装甲師団/.test(e.textContent)).pop();if(el)el.scrollIntoView({block:'start'});});await p.waitForTimeout(600);
await p.screenshot({path:path.resolve(__dirname,'../samples')+'/sample-s49veh.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
