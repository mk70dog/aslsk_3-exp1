// v1901 白兵戦・KIA を SKルールブック(3.2.3・3.3.1・3.8・5.4)と照合
const {chromium}=require('playwright');(async()=>{const b=await chromium.launch();const p=await b.newPage();const E=[];p.on('pageerror',x=>E.push(String(x).slice(0,200)));await p.goto('file://'+require('path').resolve(__dirname,'../index.html'),{timeout:180000});await p.waitForTimeout(4000);
const r=await p.evaluate(()=>{const o=[],T=(n,a,e)=>o.push([JSON.stringify(a)===JSON.stringify(e),n,a]);
const q=(n,l,x)=>Object.assign({kind:/^\d+-\d[+-]?$|^\d+[-+]\d$/.test(l)&&!/^\d-\d-\d/.test(l)?'smc':'mmc',nat:n,label:l},x||{}),g='4-6-7[1]',v='4-4-7[1]',c='4-2-6[C]';
const F=(A,D,cx)=>{NM_CC=cx?{cx:cx}:null;const z=nmCCCalcL(A,D,'f');NM_CC=null;return z.drm;};
T('指揮官',F([q('GER',g),q('GER','9-2')],[q('SOV',v)]),-2);T('PIN指揮官は修正なし',F([q('GER',g),q('GER','9-2',{pinned:true})],[q('SOV',v)]),0);
T('PIN指揮官と統制の8-1',F([q('GER',g),q('GER','9-2',{pinned:true}),q('GER','8-1')],[q('SOV',v)]),-1);
T('CXが攻撃',F([q('GER',g,{cx:true})],[q('SOV',v)]),1);T('CXへの攻撃',F([q('GER',g)],[q('SOV',v,{cx:true})]),-1);T('手の CX と二重にならない',F([q('GER',g,{cx:true})],[q('SOV',v)],{f:true}),1);
T('全員混乱',F([q('GER',g)],[q('SOV',v,{broken:true})]),-2);T('混ざる目標: 全体は0',F([q('GER',g)],[q('SOV',v,{broken:true}),q('SOV',v)]),0);
{const R=(A,D,raw,cx)=>{NM_CC=cx?{cx:cx}:null;const z=nmCCCalcL(A,D,'f');NM_CC=null;const r=nmCCRes(z,raw);return r.mix?r.mix.map(m=>m.l+m.fin+m.res):r.res;},g2=[q('GER',g),q('GER',g)],mB=()=>[q('SOV',v,{broken:true}),q('SOV',v)],mC=()=>[q('SOV',v),q('SOV',v,{cx:true})];
T('8:8 除去#5 DR6: 混乱だけ除去',R(g2,mB(),6),['混乱4elim','修正なし6none']);T('DR7: 混乱だけ損耗',R(g2,mB(),7),['混乱5cas','修正なし7none']);T('DR5: 混乱は除去・統制は損耗',R(g2,mB(),5),['混乱3elim','修正なし5cas']);T('DR4: 両方除去',R(g2,mB(),4),['混乱2elim','修正なし4elim']);T('DR8: なし',R(g2,mB(),8),['混乱6none','修正なし8none']);
T('CXが混ざる DR5',R(g2,mC(),5),['CX4elim','修正なし5cas']);T('手の CX(相手全員)なら分けない',R(g2,mC(),5,{e:true}),'elim');T('混乱とCX DR6',R(g2,[q('SOV',v,{broken:true}),q('SOV',v,{cx:true})],6),['混乱4elim','CX5cas']);}
const S0=nmCvSides,I0=nmCCIts;const run=(U,vh,cfg)=>{U.forEach((x,i)=>x.pid=i+1);nmCvSides=()=>({H:null,vs:'e',P:{list:[],grp:'A'},vl:[vh],veh:vh});nmCCIts=()=>U.map((x,i)=>({x:x,slot:'A',i:i}));NM_CV=Object.assign({n:0,isd:'f',vk:0,use:{},done:{},hist:[],pa:{},ce:!!vh.ce,noPa:true,cvt:{},cvd:{w:{},t:{}}},cfg||{});U.forEach(x=>{NM_CV.cvt[x.pid]=1;NM_CV.pa[x.pid]={ok:true};});};
const pz=(x)=>Object.assign({veh:'afv_pz4h_ge',st:{},ce:false},x||{});const cnt=(U,vh,cfg)=>{run(U,vh||pz(),cfg);const K=nmCvSpCalc();return [K.d,K.drm];},atk=(U,vh)=>{run(U,vh||pz());U.forEach(x=>NM_CV.use[x.pid]=true);const R=nmCvCalc();return [R.ccv,R.drm];};
T('反撃 分隊 CCV5',cnt([q('SOV',v)]),[5,0]);T('反撃 混乱',cnt([q('SOV',v,{broken:true})]),[5,-2]);T('反撃 CX',cnt([q('SOV',v,{cx:true})]),[5,-1]);T('反撃 徴集兵',cnt([q('SOV',c)]),[4,0]);
T('反撃 8-1+分隊(PAATCと白兵戦の例 6)',cnt([q('SOV',v),q('SOV','8-1')]),[6,0]);T('反撃 指揮官だけ',cnt([q('SOV','8-1')]),[2,0]);
run([q('SOV',v)],pz());T('反撃 CMG 5:5=1:1 除去#5',[nmCvSpCalc().fp,nmCvSpCalc().kill],[5,5]);run([q('SOV',v),q('SOV','8-1')],pz());T('5:6=1:2 除去#4',nmCvSpCalc().kill,4);
T('歩兵→車両',atk([q('SOV',v)]),[5,0]);T('CXの歩兵→車両 +1',atk([q('SOV',v,{cx:true})]),[5,1]);T('全部故障 −1',atk([q('SOV',v)],pz({mgSt:{bmg:'mal',cmg:'mal',aamg:'mal'}})),[5,-1]);T('BMGが残れば0',atk([q('SOV',v)],pz({mgSt:{cmg:'mal'}})),[5,0]);T('SU-122 機関銃なし',atk([q('GER',g)],{veh:'afv_su122_sov',st:{},ce:false}),[5,-1]);
// 混在の画面
const mi=nmMxIts,mv=nmMxVehOf,mt=nmMxAmbTerrOk;const U=[q('SOV',v),q('SOV',v,{broken:true})];run(U,pz());nmMxIts=()=>U.map((x,i)=>({x:x,slot:'A',i:i}));nmMxVehOf=()=>pz();nmMxAmbTerrOk=()=>false;
const mx=t=>{NM_MX={n:0,turn:'e',sel:{Ve:1},tgt:t,done:{},amb:{on:false},ambS:null};const P=nmMxPrev();return [P.fp,P.d,P.kill,P.drm];};
T('混在 分隊=CCV5',mx(['1']),[5,5,5,0]);T('混在 混乱',mx(['2']),[5,5,5,-2]);{NM_MX.tgt=['1','2'];const P=nmMxPrev();T('混在 混ざる目標',[P.d,P.drm,P.mix.map(m=>m.d)],[10,0,[-2,0]]);o.push([true,'KIA',P.txt]);}nmMxIts=mi;nmMxVehOf=mv;nmMxAmbTerrOk=mt;NM_MX=null;nmCvSides=S0;nmCCIts=I0;NM_CV=null;
// KIA
const s=nmGeFreeSlot(),rd=Math.random;for(let k=0;k<3;k++)nmGeAddCore(s,'SOV','mmc',v);nmGeList(s).items[0].broken=true;nmGeList(s).items[1].broken=true;window.__r=()=>{};Math.random=()=>0.99;NM_MC={r:'1KIA',res:{}};nmMcKia(0,s,'__r');Math.random=rd;
const it=nmGeList(s).items;T('KIA: 残りは全員混乱',it.every(x=>x.broken),true);T('KIA: もう混乱=HS、統制=分隊のまま混乱',it.map(x=>/HS/.test(x.label)).sort(),it.length===2?(it.filter(x=>/HS/.test(x.label)).length===2?[true,true]:[false,true]):[]);o.push([true,'KIA',NM_MC.kiaDone]);
// 反映: 実際の編成で DR6(混乱だけ除去)・車両の攻撃
{const zz=nmGeList(s).items;while(zz.length)nmGeDelCore(s,0);const s2=s;nmGeAddCore(s2,'SOV','mmc',v);nmGeAddCore(s2,'SOV','mmc',v);const L=nmGeList(s2).items;L[0].broken=true;const lg=[];nmCcMixDo(L.map((x,i)=>({x:x,slot:s2,i:i})),nmCcMixRes(nmCcSplit(L).mix,6,5),null,lg);T('反映: 混乱だけ消える',nmGeList(s2).items.map(x=>!!x.broken),[false]);
while(nmGeList(s).items.length)nmGeDelCore(s,0);const s3=s;nmGeAddCore(s3,'SOV','mmc',v);nmGeAddCore(s3,'SOV','mmc',v);const M=nmGeList(s3).items;M[0].broken=true;nmCcMixDo(M.map((x,i)=>({x:x,slot:s3,i:i})),nmCcMixRes(nmCcSplit(M).mix,5,5),null,lg);T('反映: 混乱は除去・統制は HS',nmGeList(s3).items.map(x=>/HS/.test(x.label)),[true]);o.push([true,'KIA',lg.join('・')]);}
return o;});
r.forEach(x=>{if(!x[0]||x[1]==='KIA')console.log(x[0]?'--':'NG',x[1],JSON.stringify(x[2]));});console.log('OK',r.filter(x=>x[0]).length,'/',r.length,'ERR',E.length,E.join('|'));await b.close();})();
