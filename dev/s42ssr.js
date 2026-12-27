// sample-s42ssr: S42 の SSR をわかりやすく
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
await p.evaluate(()=>{try{nmTvClose();}catch(e){}showSsrModal('S42');});await p.waitForTimeout(1000);
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-s42ssr.png'});
await p.evaluate(()=>{document.querySelectorAll('[id*=Modal],[id*=modal],.modal-popup').forEach(e=>e.remove());S.scen=S.scen||{};S.scen.sel='S42';try{nmTvClose();}catch(e){}try{nmScnTxtPop('ssr');}catch(e){console.log(e)}});await p.waitForTimeout(1000);
await p.screenshot({path:require('path').resolve(__dirname,'../samples')+'/sample-s42ssr-2.png'});
console.log('ERR',E.length,E.join('\n'));await b.close();})();
