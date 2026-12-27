// fix-tvsel: シナリオ選択の対戦記録で、プルダウンを開いている間に Draw されても作り直さない
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const p=await b.newPage({viewport:{width:1180,height:820}});const E=[];p.on('pageerror',x=>E.push('PAGE '+String(x).slice(0,300)));
await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);await p.evaluate(()=>NAVTAB('los'));await p.waitForTimeout(1500);
const r=await p.evaluate(async()=>{nmTvOpen('scen');await new Promise(r=>setTimeout(r,500));S.scen.viewRecords=true;S.scen.recSubView='input';Draw();await new Promise(r=>setTimeout(r,500));
  var b=document.getElementById('nmTvBody');var sel=b&&b.querySelector('select');if(!sel)return 'no select';sel.focus();var same1=false,same2=false;Draw();await new Promise(r=>setTimeout(r,300));same1=b.contains(sel)&&document.activeElement===sel;
  sel.blur();await new Promise(r=>setTimeout(r,300));same2=!b.contains(sel);return 'focus中に Draw → 残る:'+same1+' / 離れた後 作り直し:'+same2;});
console.log(r);console.log('ERR',E.length,E.join('\n'));await b.close();})();
