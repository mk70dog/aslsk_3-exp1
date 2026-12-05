// sample-newphoto: 国籍ごとの結果の写真
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820},deviceScaleFactor:1});const e=[];p.on('pageerror',x=>e.push(String(x.stack||x).slice(0,300)));
await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);
await p.evaluate(()=>{S.nmMode='judge';NAVTAB('los');});await p.waitForTimeout(3000);
const L=[['GER','任務成功'],['SOV','No Effect'],['USA','撃破'],['GBR','任務成功'],['ITA','外れ'],['FFR','撃破'],['POL','任務成功'],['SLO','No Effect'],['ALM','撃破'],['GER','走行不能']];
let i=0;for(const [n,t] of L){await p.evaluate(([n,t])=>{nmResImgShow({t:t,lb:'',nat:n});},[n,t]);await p.waitForTimeout(600);
 const bb=await p.evaluate(()=>{var r=document.getElementById('nmResImg').getBoundingClientRect();return {x:r.x,y:r.y,width:r.width,height:r.height};});await p.screenshot({path:'/tmp/sm/np'+(i++)+'.png',clip:bb});await p.evaluate(()=>{var m=document.getElementById('nmResImg');if(m)m.remove();});}
console.log(JSON.stringify(e));await b.close();})();
