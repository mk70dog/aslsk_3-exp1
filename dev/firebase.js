// sample-firebase: Firebase を偽物(このスクリプトの中のデータ)にして、2台(2ページ)で地図の同期を試す
const {chromium}=require('playwright');
(async()=>{const b=await chromium.launch();const DB={};let wr=0,auth=0;
 const setPath=(path,val)=>{const seg=path.split('/').filter(Boolean);let o=DB;for(let i=0;i<seg.length-1;i++){o[seg[i]]=o[seg[i]]||{};o=o[seg[i]];}const k=seg[seg.length-1];if(val==null)delete o[k];else o[k]=val;};
 const getPath=(path)=>{let o=DB;for(const s of path.split('/').filter(Boolean)){if(!o||typeof o!=='object')return null;o=o[s];}return o===undefined?null:o;};
 const mk=async(name,role)=>{const ctx=await b.newContext({viewport:{width:1180,height:820}});const p=await ctx.newPage();const E=[];p.on('pageerror',x=>E.push(String(x).slice(0,300)));
  await p.route('https://identitytoolkit.googleapis.com/**',r=>{auth++;r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({idToken:'tok',refreshToken:'rt',expiresIn:'3600'})});});
  await p.route('https://securetoken.googleapis.com/**',r=>r.fulfill({status:200,contentType:'application/json',body:JSON.stringify({id_token:'tok',refresh_token:'rt',expires_in:'3600'})}));
  await p.route('https://fake-rtdb.example.com/**',async r=>{const u=new URL(r.request().url()),path=decodeURIComponent(u.pathname.replace(/\.json$/,'')),m=r.request().method(),h=r.request().headers();
   if(h.accept&&h.accept.indexOf('text/event-stream')>=0){return r.fulfill({status:200,headers:{'Content-Type':'text/event-stream','Access-Control-Allow-Origin':'*'},body:'retry: 500\nevent: put\ndata: '+JSON.stringify({path:'/',data:getPath(path)})+'\n\n'});}
   if(m==='PATCH'){const up=JSON.parse(r.request().postData()||'{}');Object.keys(up).forEach(k=>setPath(path+'/'+k,up[k]));wr++;return r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:'{}'});}
   if(m==='PUT'){setPath(path,JSON.parse(r.request().postData()||'null'));return r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:'{}'});}
   if(m==='OPTIONS')return r.fulfill({status:204,headers:{'Access-Control-Allow-Origin':'*','Access-Control-Allow-Methods':'GET,PUT,PATCH','Access-Control-Allow-Headers':'*'}});
   return r.fulfill({status:200,contentType:'application/json',headers:{'Access-Control-Allow-Origin':'*'},body:JSON.stringify(getPath(path))});});
  await p.route('https://api.github.com/**',r=>{r.fulfill({status:500,body:'github should not be called'});console.log(name,'!! GitHub 呼び出し',r.request().url());});
  await p.addInitScript((role)=>{try{localStorage.setItem('aslsk_fb_url','https://fake-rtdb.example.com');localStorage.setItem('aslsk_fb_key','AIzaTEST');localStorage.setItem('aslsk_fb_room','testroom1234567890abcdef');localStorage.setItem('aslsk_fb_on','1');localStorage.setItem('aslsk_mapsync_side',role);localStorage.setItem('aslsk_mapsync','auto');}catch(e){}},role);
  await p.goto('file://'+__dirname+'/../index.html',{timeout:180000});await p.waitForTimeout(4000);return {p,E};};
 const A=await mk('1P','p1'),B=await mk('2P','p2');
 for(const [X,role,nat,sd] of [[A,'p1','USA','f'],[B,'p2','GER','e']]){await X.p.evaluate(async([role,nat,sd])=>{S.nmMode='judge';NAVTAB('los');await new Promise(r=>setTimeout(r,2500));try{SSEL('S20');}catch(x){}await new Promise(r=>setTimeout(r,3000));try{nmSdAssign(nat,sd,true);}catch(e){console.log('sd',e);}S.nmJSync='all';try{var o=document.getElementById('nmTv');if(o)o.remove();}catch(e){}},[role,nat,sd]);}
 await A.p.waitForTimeout(1500);
 console.log('1P', await A.p.evaluate(()=>JSON.stringify({on:nmFbOn(),gc:GIST_CONFIGURED(),role:nmsRole(),mode:nmsMode(),live:NM_FB.live,err:NM_FB.err})));
 console.log('2P', await B.p.evaluate(()=>JSON.stringify({on:nmFbOn(),role:nmsRole(),mode:nmsMode()})));
 // 1P に部隊を置いて送る
 await A.p.evaluate(async()=>{await btEnsureGraph();var N=BTG.nodes,n=N.findIndex(x=>x.nm==='vZ8');var sd='f',H=nmHexOfNode(n),slot=nmGeFreeSlot();nmGeAddCore(slot,'USA','mmc','6-6-7[E]');nmGeSync(slot);nmSideList(sd).push({boardId:H.boardId,col:H.col,row:H.row,st:{},grp:slot});Draw();await new Promise(r=>setTimeout(r,300));await new Promise(r=>nmsPush(r));});
 console.log('DB files', JSON.stringify(Object.keys((DB.aslsk||{}).testroom1234567890abcdef||{})), 'writes',wr,'auth',auth);
 await B.p.waitForTimeout(2500);
 console.log('2P auto', await B.p.evaluate(async()=>{var e0=(S_LOS.enemyHexes||[]).length;await new Promise(r=>setTimeout(r,4000));return 'before '+e0+' after '+(S_LOS.enemyHexes||[]).length;}));
 console.log('grp', await B.p.evaluate(async()=>{try{nmGsSync({});}catch(e){return 'err '+e;}await new Promise(r=>setTimeout(r,3000));return JSON.stringify(Object.keys(nmFbGistJson().files));}));
 console.log('2P pull', await B.p.evaluate(async()=>{await new Promise(r=>nmsPull(true,r));return JSON.stringify({fb:NM_FB.n,live:NM_FB.live,status:NMS.status,msg:NMS.msg,files:Object.keys(nmFbGistJson().files),enemy:(S_LOS.enemyHexes||[]).length+'/'+(S_LOS.friendHexes||[]).length});}));
 const R=(DB.aslsk||{}).testroom1234567890abcdef||{};for(const k of Object.keys(R)){try{const j=JSON.parse(R[k].c);console.log('DB',k,'role',j.side,'scen',j.scen,'friend',(j.map&&j.map.friendHexes||[]).length,'enemy',(j.map&&j.map.enemyHexes||[]).length);}catch(e){console.log('DB',k,String(R[k].c).slice(0,80));}}
 console.log('2P log',await B.p.evaluate(()=>NM_DBG.buf.slice(-12).map(x=>typeof x==='string'?x:JSON.stringify(x)).join('\n')));
 console.log('1P log',await A.p.evaluate(()=>NM_DBG.buf.slice(-8).map(x=>typeof x==='string'?x:JSON.stringify(x)).join('\n')));
 console.log('errs',A.E.slice(0,3),B.E.slice(0,3));await b.close();})();
