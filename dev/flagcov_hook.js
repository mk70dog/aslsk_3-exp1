// v1824: 設定(NM_ スイッチ)が実際に読まれたかを記録するフック
// 使い方: FLAGCOV_OUT=/tmp/cov_x.json node -r ./dev/flagcov_hook.js dev/smoke.js
//  ・playwright の newPage に初期スクリプトを入れ、window.NM_xxx を getter にして読まれた回数と場所(行)を数える
//  ・browser.close() の直前に結果を FLAGCOV_OUT へ書く
const Module=require('module'),fs=require('fs'),path=require('path');
const SRC=fs.readFileSync(path.resolve(__dirname,'../index.html'),'utf8');
const NAMES=(()=>{const all=new Set(SRC.match(/window\.NM_[A-Z0-9_]+/g).map(x=>x.slice(7)));
  const dec=new Set([...(SRC.match(/(?:var|let|const)\s+NM_[A-Z0-9_]+/g)||[]).map(x=>x.split(/\s+/)[1]),...(SRC.match(/,\s*NM_[A-Z0-9_]+\s*=/g)||[]).map(x=>x.replace(/[,=\s]/g,''))]);
  return [...all].filter(n=>!dec.has(n));})();
const INIT='('+function(NAMES){var R=window.__FC={};NAMES.forEach(function(n){var v,has=false;var r=R[n]={n:0,lines:{},set:0};
  Object.defineProperty(window,n,{configurable:true,enumerable:false,get:function(){r.n++;if(Object.keys(r.lines).length<6){var s=(new Error().stack||'').split('\n')[2]||'';var m=/index\.html:(\d+)/.exec(s);if(m)r.lines[m[1]]=(r.lines[m[1]]||0)+1;}return v;},set:function(x){r.set++;v=x;}});});}+')('+JSON.stringify(NAMES)+')';
const out=process.env.FLAGCOV_OUT||'/tmp/flagcov.json';
const orig=Module._load;
Module._load=function(req){const m=orig.apply(this,arguments);if(!/playwright$/.test(req)||m.__fcPatched)return m;m.__fcPatched=1;
  const L=m.chromium.launch.bind(m.chromium);m.chromium.launch=async function(){const b=await L.apply(null,arguments);const pages=[];
    const NP=b.newPage.bind(b);b.newPage=async function(){const p=await NP.apply(null,arguments);await p.addInitScript(INIT);pages.push(p);return p;};
    const C=b.close.bind(b);b.close=async function(){const agg={};for(const p of pages){try{const r=await p.evaluate(()=>window.__FC);for(const k in r){const a=agg[k]=agg[k]||{n:0,lines:{}};a.n+=r[k].n;Object.assign(a.lines,r[k].lines);}}catch(e){}}
      let prev={};try{prev=JSON.parse(fs.readFileSync(out,'utf8'));}catch(e){}for(const k in agg){const a=prev[k]=prev[k]||{n:0,lines:{}};a.n+=agg[k].n;Object.assign(a.lines,agg[k].lines);}
      fs.writeFileSync(out,JSON.stringify(prev));return C();};return b;};return m;};
