import {mk} from './load.mjs';
const db=await mk();
const O='11111111-1111-1111-1111-111111111111',ME='44444444-4444-4444-4444-444444444444';
async function as(uid,sql){await db.exec(`reset role; select set_config('test.uid','${uid}',false); select set_config('test.aal','aal2',false); set role authenticated;`);try{return JSON.stringify((await db.query(sql)).rows).slice(0,200)}catch(e){return 'ERR '+e.message.slice(0,90)}finally{await db.exec('reset role')}}
const ins=(p,d)=>`insert into docs(path,data) values('${p}','${JSON.stringify(d).replace(/'/g,"''")}') on conflict (path) do update set data=excluded.data`;
await db.query(`insert into auth.users values('${O}'),('${ME}') on conflict do nothing`);
await as(O,'select claim_owner()');
await as(O,ins('config/roles',{def:'member',roles:[{id:'member',perms:{chat_read:true,chat_write:true,backup:false}}]}));
await as(O,ins('assign/'+ME,{role:'member'}));
await as(O,ins('config/channels',{list:[{id:'allgemein',name:'a'}]}));
// 49 Nachrichten -> Level 1, dann 50. -> Level 2
for(let i=0;i<49;i++)await as(ME,ins('chat/m'+i,{text:'x'+i,by:ME,ch:'allgemein',t:i}));
const lv=async()=>JSON.stringify((await db.query(`select lvl from private.levels where uid='${ME}'`)).rows);
console.log('Level nach 49 (1):',await lv(),'Meldungen:',(await db.query("select count(*) n from docs where data->>'sys'='levelup'")).rows[0].n);
await as(ME,ins('chat/m49',{text:'x49',by:ME,ch:'allgemein',t:49}));
console.log('Level nach 50 (2):',await lv());
console.log('Meldung im Chat:',JSON.stringify((await db.query("select path,data->>'lvl' l,data->>'ch' ch from docs where data->>'sys'='levelup'")).rows));
await as(O,ins('config/levelup',{on:false}));
for(let i=50;i<200;i++)await as(ME,ins('chat/m'+i,{text:'x'+i,by:ME,ch:'allgemein',t:i}));
console.log('Abgeschaltet: Level (3), weiterhin 1 Meldung:',await lv(),(await db.query("select count(*) n from docs where data->>'sys'='levelup'")).rows[0].n);
console.log('Mitglied darf Einstellung nicht (ERR):',await as(ME,ins('config/levelup',{on:true})));
// Sicherung
await db.query(ins(`inbox/${ME}/m/d1`,{from:O,text:'geheim'}));
console.log('Sicherung:',JSON.stringify((await db.query('select private.backup_run() n')).rows));
for(let i=0;i<8;i++)await db.query('select private.backup_run()');
console.log('Nur 7 behalten:',JSON.stringify((await db.query('select count(*) n from private.backups')).rows));
console.log('DM nicht enthalten:',JSON.stringify((await db.query("select (data::text like '%geheim%') drin from private.backups limit 1")).rows));
console.log('Liste als Mitglied (ERR):',await as(ME,'select list_backups()'));
const l=await as(O,'select jsonb_array_length(list_backups()) n');console.log('Liste als Owner:',l);
const id=(await db.query('select max(id) i from private.backups')).rows[0].i;
console.log('Download als Owner:',await as(O,`select (get_backup(${id})->>'anzahl')::int > 200 ok`));
console.log('Direktzugriff Tabelle (ERR):',await as(O,'select count(*) from private.backups'));
