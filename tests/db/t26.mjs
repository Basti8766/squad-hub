import {mk} from './load.mjs';
const db=await mk();
const O='11111111-1111-1111-1111-111111111111',K='44444444-4444-4444-4444-444444444444',G='66666666-6666-6666-6666-666666666666',M='77777777-7777-7777-7777-777777777777';
async function as(uid,sql){await db.exec(`reset role; select set_config('test.uid','${uid}',false); select set_config('test.aal','aal2',false); set role authenticated;`);try{return JSON.stringify((await db.query(sql)).rows)}catch(e){return 'ERR '+e.message.slice(0,90)}finally{await db.exec('reset role')}}
const ins=(p,d)=>`insert into docs(path,data) values('${p}','${JSON.stringify(d).replace(/'/g,"''")}') on conflict (path) do update set data=excluded.data`;
await db.query(`insert into auth.users values('${O}'),('${K}'),('${G}'),('${M}') on conflict do nothing`);
await as(O,'select claim_owner()');
const P={chat_read:true,chat_write:true};
await as(O,ins('config/roles',{def:'guest',roles:[{id:'kart',perms:P},{id:'admin',perms:P},{id:'member',perms:P},{id:'guest',perms:P}]}));
await as(O,ins('assign/'+K,{role:'kart'}));await as(O,ins('assign/'+M,{role:'member'}));await as(O,ins('assign/'+G,{role:'guest'}));
await as(O,ins('config/channels',{list:[{id:'allgemein',roles:['member','admin']},{id:'adm',roles:['admin']},{id:'vor',roles:['guest']}]}));
for(const [n,u] of [['Kartoffel',K],['Mitglied',M],['Gast',G]])console.log(n,await as(u,"select private.ch_visible('allgemein') a, private.ch_visible('adm') adm, private.ch_visible('vor') v"));
