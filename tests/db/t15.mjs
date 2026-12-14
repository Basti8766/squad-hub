import {mk} from './load.mjs';
const db=await mk();await db.exec('create table if not exists public.push_subs(id serial, uid uuid)');
const O='11111111-1111-1111-1111-111111111111',CA='22222222-2222-2222-2222-222222222222',MO='33333333-3333-3333-3333-333333333333',ME='44444444-4444-4444-4444-444444444444',MO2='55555555-5555-5555-5555-555555555555';
async function as(uid,sql){await db.exec(`reset role; select set_config('test.uid','${uid}',false); set role authenticated;`);try{return JSON.stringify((await db.query(sql)).rows).slice(0,80)}catch(e){return 'ERR '+e.message.slice(0,70)}finally{await db.exec('reset role')}}
const ins=(p,d)=>`insert into docs(path,data) values('${p}','${JSON.stringify(d).replace(/'/g,"''")}') on conflict (path) do update set data=excluded.data`;
await as(O,'select claim_owner()');
const ALL={chat_read:true,chat_write:true,moderate:true,edit_others:true,warn:true,timeout:true,remove_members:true,assign_roles:true,manage_roles:true,modnotes:true,purge_members:true};
const roles={def:'member',roles:[{id:'admin',name:'Admin',perms:ALL},{id:'co',name:'Co',perms:ALL},{id:'mod',name:'Mod',perms:ALL},{id:'member',name:'Mitglied',perms:{chat_read:true,chat_write:true}},{id:'guest',name:'Gast',perms:{}}]};
await as(O,ins('config/roles',roles));
for(const [u,r] of [[CA,'co'],[MO,'mod'],[ME,'member'],[MO2,'mod']]){await as(O,ins('assign/'+u,{role:r}));await db.query(ins('profiles/'+u,{tag:r+u.slice(0,2)}))}
await as(CA,ins('chat/ca1',{text:'co post',by:CA,ch:'allgemein',t:1}));await as(ME,ins('chat/me1',{text:'member post',by:ME,ch:'allgemein',t:1}));
console.log('Mod gibt Mitglied Admin-Rolle (fail):',await as(MO,ins('assign/'+ME,{role:'admin'})));
console.log('Mod gibt Mitglied Gast (ok):',await as(MO,ins('assign/'+ME,{role:'guest'})),await as(MO,ins('assign/'+ME,{role:'member'})));
console.log('Mod ändert Co-Rolle (fail):',await as(MO,ins('assign/'+CA,{role:'member'})));
console.log('Mod ändert anderen Mod (fail):',await as(MO,ins('assign/'+MO2,{role:'member'})));
console.log('Mod bannt Co (fail):',await as(MO,ins('banned/'+CA,{by:MO})));
console.log('Mod timeout Co (fail):',await as(MO,ins('timeouts/'+CA,{until:9e15,by:MO})));
console.log('Mod verwarnt Co (fail):',await as(MO,ins('warns/w1',{target:CA,by:MO,why:'x',t:1})));
console.log('Mod verwarnt Mitglied (ok):',await as(MO,ins('warns/w2',{target:ME,by:MO,why:'x',t:1})));
console.log('Mod löscht Co-Post (fail? 0 rows):',await as(MO,`delete from docs where path='chat/ca1' returning path`));
console.log('Mod löscht Mitglied-Post (ok):',await as(MO,`delete from docs where path='chat/me1' returning path`));
console.log('Mod bearbeitet Co-Post (fail):',await as(MO,`select merge_doc('chat/ca1','{"text":"gehackt","edited":1,"editedBy":"${MO}"}'::jsonb)`));
console.log('Co bearbeitet Mod-Rolle (ok):',await as(CA,ins('config/roles',{...roles,roles:roles.roles.map(r=>r.id==='mod'?{...r,name:'Moderator'}:r)})));
console.log('Co gibt sich Admin-Rechte über Co-Rolle (fail):',await as(CA,ins('config/roles',{...roles,roles:roles.roles.map(r=>r.id==='co'?{...r,perms:{...r.perms,backup:true}}:r)})));
console.log('Co schiebt Mod über Co (fail):',await as(CA,ins('config/roles',{...roles,roles:[roles.roles[0],roles.roles[2],roles.roles[1],...roles.roles.slice(3)]})));
console.log('Owner darf alles:',await as(O,ins('assign/'+CA,{role:'admin'})));
