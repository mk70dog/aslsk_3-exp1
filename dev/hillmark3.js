const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1600,height:1000}});const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+process.argv[2],{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);await p.evaluate(()=>{try{SSEL('S20');}catch(x){}});await p.waitForTimeout(4000);await p.evaluate(()=>{var o=document.getElementById('nmTv');if(o)o.remove();});
console.log(await p.evaluate(()=>{S_LOS.showVicHexes=true;var al=nmSuSide('USA');nmV20();['vAA3','vAA4','vBB3','vZ8','vAA5'].forEach(function(nm){nmVicCtrl(nm,al);});nmFtBotFill();Draw();return JSON.stringify(nmV20())+' vic='+!!curScen().vicHexes+' show='+S_LOS.showVicHexes;}));
for(const v of [1,2,3]){await p.evaluate((v)=>{window.NM_V20STY=v;Draw();},v);await p.waitForTimeout(900);await p.screenshot({path:'/tmp/shot/hm'+v+'.png',clip:{x:620,y:130,width:480,height:690}});}
console.log(JSON.stringify(e));await b.close();})();
