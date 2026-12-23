(()=>{
const store=window.__store={};const admins=window.SEED_OWNER?['u-owner']:[];let sess=null;const ls=[];
const uidFor=e=>e.startsWith('owner')?'u-owner':e.startsWith('max')?'u-max':'u-new';
const parentOf=p=>p.includes('/')?p.slice(0,p.lastIndexOf('/')):'';
function exec(b){
  if(b.table==='site_admins')return{data:admins.map(uid=>({uid})),error:null};
  if(b.table!=='docs')return{data:null,error:{message:'no table'}};
  if(b.op==='insert'||b.op==='upsert'){const r=b.row;if(b.op==='insert'&&store[r.path])return{error:{message:'duplicate'}};store[r.path]={path:r.path,parent:parentOf(r.path),id:r.path.split('/').pop(),data:JSON.parse(JSON.stringify(r.data))};return{data:null,error:null}}
  const fv=(r,c)=>{if(c.startsWith('data->')){const ks=c.slice(6).split(/->>?/);let v=r.data;for(const k of ks)v=v==null?null:v[k];return c.includes('->>')&&v!=null&&typeof v!=='object'?String(v):v}return r[c]};
  let rows=Object.values(store).filter(r=>b.filters.every(([c,v])=>fv(r,c)===v)&&(b.preds||[]).every(f=>f(r,fv)));
  if(b.op==='delete'){rows.forEach(r=>delete store[r.path]);return{data:null,error:null}}
  if(b.ord){const f=b.ord[0].replace('data->','');rows.sort((x,y)=>((x.data[f]??0)-(y.data[f]??0))*(b.ord[1]?1:-1))}
  if(b.lim)rows=rows.slice(0,b.lim);
  rows=rows.map(r=>({id:r.id,path:r.path,parent:r.parent,created_at:new Date(r.data?.t||Date.now()).toISOString(),data:JSON.parse(JSON.stringify(r.data))}));
  return{data:b.single?(rows[0]||null):rows,error:null};
}
function from(table){const b={table,op:'select',filters:[],ord:null,lim:0,single:false,
  select(){return b},eq(c,v){b.filters.push([c,String(v)===v||c.startsWith('data->>')?String(v):v]);return b},in(c,vs){(b.preds=b.preds||[]).push((r,fv)=>vs.map(String).includes(String(fv(r,c))));return b},
  lt(c,v){(b.preds=b.preds||[]).push((r,fv)=>fv(r,c)!=null&&fv(r,c)<v);return b},gte(c,v){(b.preds=b.preds||[]).push((r,fv)=>fv(r,c)!=null&&fv(r,c)>=v);return b},
  ilike(c,v){const re=new RegExp('^'+v.replace(/[.*+?^${}()|[\]\\]/g,'\\$&').replace(/%/g,'.*')+'$','i');(b.preds=b.preds||[]).push((r,fv)=>re.test(fv(r,c)||''));return b},
  or(expr){const parts=expr.match(/[^,\[]+(\[[^\]]*\])?/g);(b.preds=b.preds||[]).push((r,fv)=>parts.some(t=>{const i1=t.indexOf('.'),i2=t.indexOf('.',i1+1);const c=t.slice(0,i1),op=t.slice(i1+1,i2),v=t.slice(i2+1);const val=fv(r,c);return op==='eq'?String(val)===v:op==='is'?val==null:op==='like'?new RegExp('^'+v.replace(/[.+?^${}()|\\]/g,'\\$&').replace(/\*/g,'.*')+'$').test(val||''):op==='cs'?Array.isArray(val)&&JSON.parse(v).every(x=>val.includes(x)):false}));return b},order(c,o){b.ord=[c,o?.ascending!==false];return b},limit(n){b.lim=n;return b},range(a,z){b.lim=z-a+1;return b},maybeSingle(){b.single=true;return b},
  insert(r){b.op='insert';b.row=r;return b},upsert(r){b.op='upsert';b.row=r;return b},delete(){b.op='delete';return b},
  then(res,rej){return Promise.resolve(exec(b)).then(res,rej)}};return b}
const MF=()=>window.__mfa||(window.__mfa={f:[],aal:'aal1',need:false});
const client={
  auth:{getSession:async()=>({data:{session:sess}}),onAuthStateChange(cb){ls.push(cb);return{data:{subscription:{unsubscribe(){}}}}},
    async signInWithPassword({email}){sess={user:{id:uidFor(email),email}};setTimeout(()=>ls.forEach(f=>f('SIGNED_IN',sess)));return{data:{session:sess},error:null}},
    async signUp(){return{data:{session:null},error:null}},async signOut(){sess=null;ls.forEach(f=>f('SIGNED_OUT',null));return{}},
    mfa:{async getAuthenticatorAssuranceLevel(){const M=MF();return{data:{currentLevel:M.aal,nextLevel:M.f.some(f=>f.status==='verified')?'aal2':M.aal}}},
      async listFactors(){const M=MF();return{data:{all:M.f,totp:M.f.filter(f=>f.status==='verified')}}},
      async enroll(){const M=MF(),f={id:'f'+M.f.length,status:'unverified'};M.f.push(f);return{data:{id:f.id,totp:{qr_code:'data:image/svg+xml;utf8,<svg xmlns="http://www.w3.org/2000/svg" width="10" height="10"/>',secret:'ABCDEFGH'}},error:null}},
      async challengeAndVerify({factorId,code}){const M=MF();if(code!=='123456')return{data:null,error:{message:'Invalid TOTP code entered'}};M.f.find(f=>f.id===factorId).status='verified';M.aal='aal2';return{data:{},error:null}},
      async unenroll({factorId}){const M=MF();M.f=M.f.filter(f=>f.id!==factorId);return{error:null}}},
    async resetPasswordForEmail(){return{error:null}},async updateUser(){return{error:null}},async signInWithOAuth(){return{error:{message:'Unsupported provider: provider is not enabled'}}}},
  from,
  async rpc(n,a){const DV=window.__dev||(window.__dev={list:[],cur:null});
    if(n==='game_new'){const id='g'+Math.random().toString(36).slice(2),u=sess.user.id;const g=a.kind==='ttt'?{b:'.........',x:u,o:a.opp||null,turn:'x',st:'open'}:a.kind==='rps'?{p:a.opp?[u,a.opp]:[u],chose:[],st:'open'}:{q:'Welche Farbe hat Pac-Man?',opts:['Rot','Gelb','Blau','Grün'],wrong:[],st:'open'};(window.__sec=window.__sec||{})[id]={a:1};store['chat/'+id]={path:'chat/'+id,parent:'chat',id,data:{sys:'game',kind:a.kind,text:'',by:u,ch:a.ch,g,t:Date.now()}};return{data:id,error:null}}
    if(n==='game_move'){const r=store['chat/'+a.gid],u=sess.user.id,d=r.data,g=d.g;if(g.st==='done')return{data:null,error:{message:'Das Spiel ist schon vorbei'}};
      if(d.kind==='ttt'){let sym=u===g.x?'x':(!g.o||g.o===u)?'o':null;if(!sym)return{data:null,error:{message:'Du spielst hier nicht mit'}};if(sym==='o')g.o=u;if(g.turn!==sym)return{data:null,error:{message:'Du bist nicht dran'}};const b=[...g.b];b[+a.mv]=sym;g.b=b.join('');g.turn=sym==='x'?'o':'x';
        for(const l of [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]])if(l.every(i=>g.b[i]===sym)){g.st='done';g.win=u}if(g.st!=='done'&&!g.b.includes('.')){g.st='done';g.win='draw'}}
      else if(d.kind==='quiz'){if(+a.mv===1){g.st='done';g.win=u;g.ans=1}else g.wrong=[...g.wrong,u]}
      else{if(!g.p.includes(u))g.p.push(u);g.chose.push(u);(g._s=g._s||{})[u]=a.mv;if(g.chose.length===2){g.st='done';g.pick={...g._s};g.win=g.pick[g.p[0]]===g.pick[g.p[1]]?'draw':g.p[0]}}
      return{data:g,error:null}}
    if(n==='daily_claim'){const u=sess.user.id,k='daily/'+u,t=new Date().toISOString().slice(0,10),o=store[k]?.data;if(o?.last===t)return{data:{...o,fresh:false},error:null};const d={last:t,streak:(o?.streak||0)+1,total:(o?.total||0)+1,best:Math.max(1,(o?.streak||0)+1)};store[k]={path:k,parent:'daily',id:u,data:d};return{data:{...d,fresh:true},error:null}}
    if(n==='activity_heat')return{data:[[1,20,5],[5,21,9],[6,15,2]],error:null};
    if(n==='burn_dm'){let c=0;for(const k in store)if(k.endsWith('/m/'+a.mid)&&store[k].data.burn){delete store[k];c++}return{data:c,error:null}}
    if(n==='docs_batch'){window.__batches=(window.__batches||0)+1;return{data:a.qs.map(q=>{let r=Object.values(store).filter(x=>x.parent===q.p);if(q.o){const v=x=>x.data?.[q.o]??null;r.sort((x,y)=>{const a=v(x),b=v(y);if(a===b)return 0;if(a===null)return 1;if(b===null)return -1;return (a<b?-1:1)*(q.d==='desc'?-1:1)})}return r.slice(0,q.l||1000).map(x=>({id:x.id,data:JSON.parse(JSON.stringify(x.data))}))}),error:null}}
    if(n==='bot_cmd'){const id='bot'+Math.random().toString(36).slice(2);const res=a.cmd==='dice'?(1+Math.floor(Math.random()*(+a.arg||6)))+'/'+(+a.arg||6):a.cmd==='coin'?'Kopf':sess.user.id;store['chat/'+id]={path:'chat/'+id,parent:'chat',id,data:{sys:'bot',text:'',by:sess.user.id,cmd:a.cmd,res,ch:a.ch,t:Date.now()}};return{data:res,error:null}}
    if(n==='poll_archive'){const out=Object.values(window.__store||{}).filter(d=>(d.parent==='chat'||d.parent==='threads')&&d.data?.poll&&d.data.poll.end&&d.data.poll.end<=Date.now()).map(d=>({path:d.path,data:d.data}));return{data:out,error:null}}
    if(n==='list_backups')return{data:[{id:2,t:new Date().toISOString(),n:321,size:2400000},{id:1,t:new Date(Date.now()-864e5).toISOString(),n:300,size:2300000}],error:null};
    if(n==='get_backup'){window.__bkGot=a.bid;return{data:{app:'Squad Hub',anzahl:321,docs:[]},error:null}}
    if(n==='xp_board'){const m={};for(const d of Object.values(window.__store||{})){const b=d.data?.by;if(!b||d.data.sys)continue;const pa=d.parent;const v=pa==='chat'?1:pa==='threads'||pa==='events'?5:['lfg','findtime','gallery'].includes(pa)?3:/^threads\/.+\/replies$/.test(pa)?2:0;if(v)m[b]=(m[b]||0)+v}return{data:m,error:null}}
    if(n==='dash_stats'){const days=[...Array(7)].map((_,i)=>{const d=new Date(Date.now()-(6-i)*864e5);return{d:d.toISOString().slice(0,10),msg:i*3,forum:i%3,users:1+i%2}});return{data:{days,newMembers:2,deleted:1,topCh:[{ch:'allgemein',n:12}],topUsers:[{id:'u-max',n:9}],storage:{bytes:123456789,files:42},mfa:[{id:Object.keys(window.__store||{}).find(k=>k.startsWith('profiles/'))?.split('/')[1]||'x',on:true},{id:'u-max',on:false}]},error:null}}
    if(n==='trust_device'){if(MF().aal!=='aal2')return{data:null,error:{message:'Nur direkt nach Eingabe des Codes möglich'}};const tok='tok'+Math.random().toString(36).slice(2);DV.list.unshift({id:'d'+DV.list.length,label:a.label,tok,created:new Date().toISOString(),expires:new Date(Date.now()+30*864e5).toISOString()});DV.cur=tok;return{data:tok,error:null}}
    if(n==='device_login'){const d=DV.list.find(x=>x.tok===a.token);if(d){DV.cur=d.tok;return{data:true,error:null}}return{data:false,error:null}}
    if(n==='my_devices')return{data:DV.list.map(d=>({id:d.id,label:d.label,created:d.created,expires:d.expires,current:d.tok===DV.cur})),error:null};
    if(n==='forget_device'){DV.list=a.dev?DV.list.filter(d=>d.id!==a.dev):[];return{data:true,error:null}}
    if(n==='mfa_needed')return{data:!!MF().need||(!!MF().ownerNeed&&admins.includes(sess.user.id)),error:null}
    if(n==='claim_owner'){if(!admins.length)admins.push(sess.user.id);return{data:admins.includes(sess.user.id)&&(!MF().ownerNeed||MF().aal==='aal2'),error:null}}
    if(n==='clear_chat'){let c=0;for(const k in store)if(k.startsWith('chat/')&&(store[k].data.ch||'allgemein')===a.ch){delete store[k];c++}return{data:c,error:null}}
    if(n==='clear_forum'){let c=0;const cat=a?.cat;const ids=Object.keys(store).filter(k=>k.startsWith('threads/')&&k.split('/').length===2&&(!cat||(store[k].data.cat||'')===cat)).map(k=>k.split('/')[1]);for(const k in store)if(ids.includes(k.split('/')[1])&&k.startsWith('threads/')){if(k.split('/').length===2)c++;delete store[k]}return{data:c,error:null}}
    if(n==='group_seen'){const r=store['groups/'+a.gid];if(r)r.data.seen={...(r.data.seen||{}),[sess.user.id]:a.t};return{data:null,error:null}}
    if(n==='leave_group'){const r=store['groups/'+a.gid];if(r){r.data.members=r.data.members.filter(x=>x!==sess.user.id);if(!r.data.members.length)delete store['groups/'+a.gid]}return{data:null,error:null}}
    if(n==='redeem_invite'){const r=store['invites/'+a.code];if(!r||r.data.revoked)return{data:null,error:{message:'Dieser Einladungslink ist ungültig'}};if(store['assign/'+sess.user.id])return{data:'schon',error:null};store['assign/'+sess.user.id]={path:'assign/'+sess.user.id,parent:'assign',id:sess.user.id,data:{role:r.data.role,via:a.code}};r.data.used=(r.data.used||0)+1;return{data:r.data.role,error:null}}
    if(n==='delete_dm_conv'){let c=0;const pre='inbox/'+sess.user.id+'/m/';for(const k in store)if(k.startsWith(pre)&&(store[k].data.from===a.peer||store[k].data.to===a.peer)){delete store[k];c++}return{data:c,error:null}}
    if(n==='purge_member'){const t=a.target;if(!store['banned/'+t])return{data:null,error:{message:'Nur entfernte Mitglieder können endgültig gelöscht werden'}};for(const k in store)if(k==='profiles/'+t||k==='assign/'+t||k==='banned/'+t||k.startsWith('inbox/'+t+'/'))delete store[k];return{data:true,error:null}}
    if(n==='cal_token'){if(!window.__cal||a?.renew)window.__cal='tok'+Math.random().toString(36).slice(2,8);return{data:window.__cal,error:null}}
    if(n==='delete_my_account'){const u=sess.user.id,t=store['profiles/'+u]?.data?.tag||'';if(t.toLowerCase()!==String(a.confirm_tag).toLowerCase())return{data:null,error:{message:'Der eingegebene Gamertag stimmt nicht'}};store['deleted/'+u]={path:'deleted/'+u,parent:'deleted',id:u,data:{tag:t,t:Date.now(),chat:Object.values(store).filter(r=>r.parent==='chat'&&r.data.by===u).length,threads:0,replies:0,status:'open'}};delete store['profiles/'+u];delete store['assign/'+u];window.__deleted=u;return{data:true,error:null}}
    if(n==='resolve_deleted'){const r=store['deleted/'+a.target];let c=0;if(a.purge)for(const k in store)if(store[k].parent==='chat'&&store[k].data.by===a.target){delete store[k];c++}r.data={...r.data,status:a.purge?'purged':'kept',removed:c,doneBy:sess.user.id};return{data:c,error:null}}
    if(n==='badge_stats'){const u=a.target,ch=Object.values(store).filter(r=>r.parent==='chat'&&r.data.by===u);return{data:{msgs:ch.length,react:ch.reduce((s,r)=>s+Object.values(r.data.re||{}).reduce((x,y)=>x+y.length,0),0),voice:0,night:0,early:0,polls:ch.filter(r=>r.data.poll).length,tpolls:0,threads:0,replies:0,events:0,lfg:Object.values(store).filter(r=>r.parent==='lfg'&&(r.data.joined||[]).includes(u)).length,org:0,days:400,rank:1,complete:false},error:null}}
    if(n==='automod_hit'){window.__amhit=(window.__amhit||0)+1;return{data:true,error:null}}
    if(n==='merge_doc'){const r=store[a.p];if(!r)return{error:{message:'not found'}};r.data={...r.data,...a.patch};return{data:null,error:null}}},
  storage:{from:()=>({upload:async(path,file)=>{window.__up={path,type:file.type,size:file.size};return{error:null}},getPublicUrl:id=>({data:{publicUrl:'data:image/gif;base64,R0lGODlhAQABAAAAACw='}}),
    createSignedUrls:async(paths,exp)=>{window.__signed=(window.__signed||0)+paths.length;return{data:paths.map(p=>({path:p,signedUrl:window.__signUrl?window.__signUrl(p):'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7#'+p})),error:null}}})},
  channel(){const c={on(){return c},subscribe(cb){cb&&cb('SUBSCRIBED');return c},presenceState(){return{a:[{uid:sess?.user.id}],b:[{uid:'u-max',typing:'allgemein'}]}},track(){},untrack(){window.__untracked=(window.__untracked||0)+1}};return c}
};
window.supabase={createClient:()=>client};
store['assign/u-max']={path:'assign/u-max',parent:'assign',id:'u-max',data:{role:'member'}};
store['profiles/u-max']={path:'profiles/u-max',parent:'profiles',id:'u-max',data:{tag:'Max',color:'#19b36b'}};
})();
