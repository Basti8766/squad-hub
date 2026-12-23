import {mk} from './load.mjs';
const db=await mk();
const O='11111111-1111-1111-1111-111111111111',ME='44444444-4444-4444-4444-444444444444',G='66666666-6666-6666-6666-666666666666';
async function as(uid,sql){await db.exec(`reset role; select set_config('test.uid','${uid}',false); select set_config('test.aal','aal2',false); set role authenticated;`);try{return JSON.stringify((await db.query(sql)).rows).slice(0,220)}catch(e){return 'ERR '+e.message.slice(0,90)}finally{await db.exec('reset role')}}
const ins=(p,d)=>`insert into docs(path,data) values('${p}','${JSON.stringify(d).replace(/'/g,"''")}') on conflict (path) do update set data=excluded.data`;
await db.exec('alter table storage.objects add column if not exists metadata jsonb; create table if not exists public.push_subs(uid uuid); create table if not exists public.cal_tokens(uid uuid);');
await db.query(`insert into auth.users values('${O}'),('${ME}'),('${G}') on conflict do nothing`);
await as(O,'select claim_owner()');
const P={chat_read:true,chat_write:true,members_view:true,wall_view:true,wall_post:true,wish:true,clips_view:true,clips_post:true,servers_view:true,todos:true,bot:true,moderate:false};
await as(O,ins('config/roles',{def:'guest',roles:[{id:'member',perms:P},{id:'guest',perms:{chat_read:true,chat_write:true}}]}));
await as(O,ins('assign/'+ME,{role:'member'}));await as(O,ins('assign/'+G,{role:'guest'}));
await as(O,ins('config/channels',{list:[{id:'allgemein',name:'a'}]}));
await as(ME,ins('profiles/'+ME,{tag:'Me'}));
for(let i=0;i<5;i++)await as(ME,ins('chat/m'+i,{by:ME,ch:'allgemein',text:'x'+i,t:1000+i}));
await as(O,ins('modnotes/n1',{by:O,about:ME,text:'geheim'}));
console.log(await as(ME,`select jsonb_path_query_array(b->0,'$[*].data.t') chat, jsonb_array_length(b->1) modnotes, jsonb_array_length(b->2) profiles from (select docs_batch('[{"p":"chat","o":"t","d":"desc","l":3},{"p":"modnotes"},{"p":"profiles","o":"tag","d":"asc","l":10}]'::jsonb) b) x`));
console.log('REST-Vergleich modnotes:',await as(ME,"select count(*) n from docs where parent='modnotes'"));
