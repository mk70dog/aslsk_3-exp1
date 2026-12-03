const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage();const e=[];p.on('pageerror',x=>e.push(String(x)));
await p.goto('file://'+process.argv[2],{timeout:180000});await p.waitForTimeout(4000);
console.log(await p.evaluate(()=>{var sw=(typeof SWT!=='undefined'?SWT:[]).filter(function(x){return /MMG 5-12/.test(x.lbl);})[0];var m={u1:sw};var out=[];
 [3,1,0].forEach(function(r){var g={id:1,ut:'squad',st:'good',fp:0,fpNoAF:0,af:false,sh:'normal',sw:['u1'],rofMode:true,swLong:{},range:r,pickerItems:[],swOwner:{},swExcluded:{}};try{out.push('距離'+r+': '+gEffFp(g,'PFPh',m,false,false,true)+'FP');}catch(x){out.push('err '+x);}});return (sw&&sw.lbl)+' '+out.join(' / ');}));
console.log(JSON.stringify(e));await b.close();})();
