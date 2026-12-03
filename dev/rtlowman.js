// sample-rtlowman: 手で隣の匍匐ヘクスを1つタップ→匍匐後退として扱う
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1000,height:700},deviceScaleFactor:2});const Er=[];p.on('pageerror',x=>Er.push(String(x)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1000);
await p.evaluate(async()=>{try{localStorage.setItem('nmRtmPos',JSON.stringify({x:120,y:8}));localStorage.setItem('nmRtmPenPos',JSON.stringify({x:640,y:500}));}catch(e){}S.scen=S.scen||{};S.scen.sel='S24';for(var i=0;i<4;i++){try{Draw();}catch(e){}await new Promise(r=>setTimeout(r,1500));}await btEnsureGraph();nmRtmStart();});await p.waitForTimeout(800);
const OFF=process.argv[2]==='off';
console.log(await p.evaluate(async(OFF)=>{if(OFF)window.NM_RTLOWMAN=false;var N=BTG.nodes,id=nm=>N.findIndex(n=>n.nm===nm),w=ms=>new Promise(r=>setTimeout(r,ms));var tap=n=>{window.__H=nmHexOfNode(n);window.losHexAtClient=()=>window.__H;return nmRtmTap(1,1);};
 tap(id('vN7'));tap(id('vP9'));await w(200);nmRtmDecide();await w(800);nmRtmMode('r');var C=nmRtCalc();
 var lo=C.low.map(q=>q.to);var msgs=[];var oT=btToast;btToast=function(m){msgs.push(m);};NM_RTM.pick=null;tap(lo[0]);btToast=oT;try{Draw();}catch(e){}nmRtmBanner();var k=NM_RTM.pick;
 return JSON.stringify({low:lo.map(q=>N[q].nm),pick:k&&{to:N[k.to].nm,low:k.low,man:k.man,inter:k.inter.length},msgs,bn:(document.getElementById('nmRtmBn')||{}).innerText});},OFF));
await p.waitForTimeout(800);await p.evaluate(()=>{var b=document.getElementById('nmRtmBn');b.style.zIndex='2147483000';});await p.locator('#nmRtmBn').screenshot({path:'/tmp/sm/rtlowman'+(OFF?'_off':'')+'.png'});console.log('err',Er.length,Er.slice(0,2));await b.close();})();
