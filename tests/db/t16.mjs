import {mk} from './load.mjs';
const db=await mk();
const O='11111111-1111-1111-1111-111111111111',A='22222222-2222-2222-2222-222222222222',M='33333333-3333-3333-3333-333333333333';
async function as(uid,sql){await db.exec(`reset role; select set_config('test.uid','${uid}',false); set role authenticated;`);try{return JSON.stringify((await db.query(sql)).rows)}catch(e){return 'ERR '+e.message.slice(0,60)}finally{await db.exec('reset role')}}
const ins=(p,d)=>`insert into docs(path,data) values('${p}','${JSON.stringify(d).replace(/'/g,"''")}')`;
await as(O,'select claim_owner()');
await as(O,ins('config/roles',{def:'member',roles:[{id:'adm',perms:{chat_read:true,maint_access:true}},{id:'member',perms:{chat_read:true}}]}));
await as(O,ins('assign/'+A,{role:'adm'}));await as(O,ins('assign/'+M,{role:'member'}));
await as(O,ins('chat/c1',{text:'x',by:O,ch:'allgemein',t:1}));
await db.query(ins('config/maint',{on:true}));
console.log('Admin-Rolle mit Recht:',await as(A,`select count(*) from docs where parent='chat'`),'Mitglied:',await as(M,`select count(*) from docs where parent='chat'`),'Owner:',await as(O,`select count(*) from docs where parent='chat'`));
