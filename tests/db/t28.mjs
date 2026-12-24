import {mk} from './load.mjs';
const db=await mk();
const O='11111111-1111-1111-1111-111111111111',ME='44444444-4444-4444-4444-444444444444',G='66666666-6666-6666-6666-666666666666';
async function as(uid,sql){await db.exec(`reset role; select set_config('test.uid','${uid}',false); select set_config('test.aal','aal2',false); set role authenticated;`);try{return JSON.stringify((await db.query(sql)).rows).slice(0,220)}catch(e){return 'ERR '+e.message.slice(0,90)}finally{await db.exec('reset role')}}
const ins=(p,d)=>`insert into docs(path,data) values('${p}','${JSON.stringify(d).replace(/'/g,"''")}') on conflict (path) do update set data=excluded.data`;
await db.exec('alter table storage.objects add column if not exists metadata jsonb; create table if not exists public.push_subs(uid uuid); create table if not exists public.cal_tokens(uid uuid);');
await db.query(`insert into auth.users values('${O}'),('${ME}'),('${G}') on conflict do nothing`);
await as(O,'select claim_owner()');
const P={chat_read:true,chat_write:true,members_view:true,wall_view:true,wall_post:true,wish:true,clips_view:true,clips_post:true,servers_view:true,todos:true,bot:true,games_play:true,stats_view:true,dm:true};
await as(O,ins('config/roles',{def:'guest',roles:[{id:'member',perms:P},{id:'guest',perms:{chat_read:true,chat_write:true}}]}));
await as(O,ins('assign/'+ME,{role:'member'}));await as(O,ins('assign/'+G,{role:'guest'}));
await as(O,ins('config/channels',{list:[{id:'allgemein',name:'a'}]}));
await as(ME,ins('profiles/'+ME,{tag:'Me'}));
await db.exec("alter table docs disable trigger user");
await db.exec(`insert into docs(path,parent,data,created_at) values
 ('chat/gold','chat','{"sys":"game","g":{"st":"done"}}', now()-interval '40 days'),
 ('chat/gopen','chat','{"sys":"game","g":{"st":"open"}}', now()-interval '40 days'),
 ('chat/gnew','chat','{"sys":"game","g":{"st":"done"}}', now()-interval '2 days'),
 ('chat/normal','chat','{"text":"alt"}', now()-interval '400 days'),
 ('countdowns/c1','countdowns','{"title":"alt","at":"2020-01-01T10:00:00Z"}', now()),
 ('countdowns/c2','countdowns','{"title":"neu","at":"2099-01-01T10:00:00Z"}', now())`);
console.log(JSON.stringify((await db.query("select private.tidy_run() r")).rows));
console.log(JSON.stringify((await db.query("select string_agg(path,',' order by path) from docs where path like 'chat/%' or path like 'countdowns/%'")).rows));
console.log('direkt lesen game_secret:',await as(ME,"select count(*) from game_secret"));
