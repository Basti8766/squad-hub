/* Squad Hub – App-Logik (aus index.html ausgelagert) */
{
const $=s=>document.querySelector(s);
const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const pad=n=>String(n).padStart(2,'0');
const dk=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const COLORS=['#a3172d','#2e6bd6','#19b36b','#f28c00','#8a5cf6','#e5484d','#163a7a','#c99a00','#ff2bd6','#00b8d9','#f5c518','#5b6478'];
const BANNERS=['','linear-gradient(135deg,#a3172d,#163a7a)','linear-gradient(135deg,#ff2bd6,#2e6bd6)','linear-gradient(135deg,#f5c518,#f28c00)','linear-gradient(135deg,#19b36b,#0b5d3b)','linear-gradient(135deg,#8a5cf6,#1b1040)','linear-gradient(135deg,#00b8d9,#06263a)','repeating-linear-gradient(45deg,#222 0 14px,#333 14px 28px)','radial-gradient(circle at 30% 40%,#f5c518 0 18%,transparent 19%),linear-gradient(135deg,#2e9cff,#0b5d8f)'];
const bannerCss=p=>p?.banner?null:(BANNERS[+p?.bnr||0]||'');
const PLATS=['PC','PlayStation','Xbox','Switch','Mobile'];
const EMO=['👍','👎','❤️','😂','🤣','😮','😢','😡','🔥','🎉','💯','👀','🙏','💀','🤝','🎮','🦆'];
const EMOJI_SET='🦆 😀 😃 😄 😁 😆 😅 🤣 😂 🙂 😉 😊 😇 🥰 😍 🤩 😘 😋 😛 😜 🤪 😎 🤓 🥳 😏 😒 🙄 😬 😌 😔 😪 😴 🤒 🤕 🤢 🤮 🥵 🥶 😵 🤯 🤠 😕 😟 🙁 😮 😯 😲 😳 🥺 😢 😭 😱 😖 😣 😞 😓 😩 😫 🥱 😤 😡 😠 🤬 😈 💀 💩 🤡 👻 👽 🤖 👋 👌 ✌️ 🤞 🤟 🤘 👈 👉 👆 👇 👍 👎 👏 🙌 🤝 🙏 💪 ❤️ 🧡 💛 💚 💙 💜 🖤 💔 💯 💥 🔥 ✨ ⭐ 🎉 🎊 🏆 🥇 🎮 🕹️ 👾 🎯 🎲 ♟️ 🖥️ 🎧 🍕 🍔 🍟 🌭 🍿 🍺 🍻 ☕ 🥤 ⚽ 🏀 🚀 💤 👀 ✅ ❌ ❓ ❗'.split(' ');
const PERMS=[['chat_read','Chat lesen'],['chat_write','Im Chat schreiben'],['polls','Abstimmungen erstellen'],['dm','Direktnachrichten schreiben'],['mention_all','@alle und @Rolle erwähnen'],['react','Reagieren'],['upload_images','Bilder hochladen'],['voice','Sprachnachrichten senden'],['forum_read','Forum lesen'],['forum_new','Neue Themen erstellen'],['forum_reply','Im Forum antworten'],['lfg','Mitspieler-Brett nutzen'],['games_view','Spiele ansehen'],['stats_view','Statistik ansehen'],['bookmarks','Lesezeichen nutzen'],['rules_view','Regeln ansehen'],['view_archive','Archive ansehen'],['events_view','Kalender sehen'],['events_create','Termine erstellen'],['members_view','Mitgliederliste sehen'],['pin','Beiträge anpinnen'],['edit_others','Beiträge anderer bearbeiten'],['moderate','Beiträge anderer löschen'],['timeout','Timeout vergeben'],['warn','Verwarnungen geben'],['modnotes','Mod-Notizen'],['clear_chat','Chat-Kanal leeren'],['clear_forum','Forum leeren'],['announce','Ankündigungen schreiben'],['manage_channels','Kanäle verwalten'],['assign_roles','Rollen zuweisen'],['manage_roles','Rollen & Rechte bearbeiten'],['remove_members','Mitglieder entfernen'],['purge_members','Mitglieder endgültig löschen'],['reports','Meldungen bearbeiten'],['manage_rules','Regeln bearbeiten'],['view_log','Protokoll sehen'],['invite','Einladungen erstellen'],['emojis','Crew-Emojis verwalten'],['backup','Datensicherung herunterladen'],['maint_access','Zugang im Wartungsmodus'],['mfa_required','Zwei-Faktor-Anmeldung ist Pflicht'],['groups_create','Gruppenchats erstellen'],['schedule','Nachrichten planen'],['links','Links posten'],['gifs','GIFs senden'],['chat_threads','Threads im Chat nutzen'],['nick_change','Gamertag ändern'],['avatar','Profilbild hochladen'],['see_lastseen','„Zuletzt online“ anderer sehen'],['slow_bypass','Slowmode ignorieren'],['automod_bypass','Automod ignorieren'],['automod_config','Automod einstellen'],['warns_delete','Verwarnungen löschen'],['polls_close','Fremde Umfragen beenden'],['events_edit','Fremde Termine bearbeiten'],['manage_groles','Spielrollen verwalten'],['manage_autoroles','Auto-Rollen verwalten'],['manage_welcome','Willkommensnachricht bearbeiten'],['maint_toggle','Wartungsmodus schalten'],['site_settings','Seiteneinstellungen (Name, Logo)'],['deleted_manage','Gelöschte Konten bearbeiten'],['gallery_view','Galerie ansehen'],['gallery_post','In die Galerie hochladen'],['dashboard_view','Admin-Dashboard sehen'],['wiki_view','Wiki lesen'],['wiki_edit','Wiki bearbeiten'],['releases_view','Release-Countdown sehen'],['releases_edit','Releases eintragen'],['sessions_view','Session-Log sehen'],['sessions_post','Sessions eintragen'],['stickers_use','Sticker senden'],['stickers_manage','Sticker verwalten'],['wall_view','Pinnwände ansehen'],['wall_post','Auf Pinnwände schreiben'],['wish','Wunschliste nutzen'],['clips_view','Clips ansehen'],['clips_post','Clips posten'],['servers_view','Server-Infos sehen'],['servers_edit','Server-Infos bearbeiten'],['todos','To-dos nutzen'],['countdown_edit','Event-Countdowns erstellen'],['bot','Enten-Bot nutzen'],['games_play','Mini-Spiele im Chat spielen']];
const PGROUPS=[['Chat',['chat_read','chat_write','chat_threads','react','upload_images','gifs','stickers_use','voice','polls','links','schedule','dm','groups_create','mention_all','bot','games_play']],['Profil',['nick_change','avatar','see_lastseen','wall_view','wall_post']],['Forum',['forum_read','forum_new','forum_reply']],['Bereiche',['events_view','events_create','members_view','lfg','games_view','gallery_view','gallery_post','wiki_view','wiki_edit','releases_view','releases_edit','sessions_view','sessions_post','wish','clips_view','clips_post','todos','servers_view','servers_edit','countdown_edit','stats_view','bookmarks','rules_view']],['Moderation',['pin','edit_others','events_edit','moderate','polls_close','timeout','warn','warns_delete','modnotes','clear_chat','clear_forum','reports','announce','view_archive','slow_bypass','automod_bypass','automod_config']],['Verwaltung',['dashboard_view','manage_channels','assign_roles','manage_roles','manage_groles','manage_autoroles','remove_members','purge_members','deleted_manage','manage_rules','manage_welcome','view_log','invite','emojis','stickers_manage','backup','maint_toggle','site_settings','maint_access','mfa_required']]];
const PNAME=Object.fromEntries(PERMS.map(([k,l])=>[k,l]));
const ADMIN_PERMS=['reports','manage_rules','announce','manage_channels','assign_roles','manage_roles','remove_members','purge_members','view_log','invite','emojis','warn','backup'];
const ALL=Object.fromEntries(PERMS.map(p=>[p[0],true]));
const BASIC={chat_read:true,forum_read:true,events_view:true,members_view:true};
const MEMBER={...BASIC,chat_write:true,polls:true,dm:true,react:true,upload_images:true,forum_new:true,forum_reply:true,events_create:true,lfg:true,games_view:true,stats_view:true,bookmarks:true,rules_view:true};
const DEFAULT_CFG={def:'member',roles:[{id:'mod',name:'Moderator',color:'#19b36b',perms:ALL},{id:'member',name:'Mitglied',color:'#2e9cff',perms:MEMBER},{id:'guest',name:'Gast',color:'#6b8583',perms:BASIC}]};
const DEFAULT_CH=[{id:'allgemein',name:'allgemein',roles:[]}];

let db=null,user=null,assets=null,room=null,me=null,isOwner=false,isAdmin=false,adminIds=new Set(),session=null,gMode='login',gMsg='';
let rawProfiles={},profiles={},banned={},assigns={},cfg=DEFAULT_CFG,channels=DEFAULT_CH,ann=null;
let msgs=[],threads=[],replies=[],events=[],logs=[],online=new Set(),accNames={};
let curThread=null,unsubReplies=null,curCh='allgemein',selDay=null;
let draft=structuredClone(DEFAULT_CFG),draftDirty=false,chDraft=structuredClone(DEFAULT_CH),chDirty=false;
let formDirty=false,pColor=COLORS[0],pAvatar=null,pBnr=0,pBanner=null,entered=false,profLoaded=false,gateState='';
const files={chat:null,nt:null,rp:null,dm:null};
const picked=new Set();
let memF='alle',openCh=new Set(),openRoles=new Set(),admTab='';try{admTab=localStorage.getItem('sh-admtab')||''}catch(_){};if(['verwarnungen','meldungen'].includes(admTab))admTab='moderation';else if(['einladungen'].includes(admTab))admTab='mitglieder';else if(admTab==='daten')admTab='system';
let stickers=[],wikis=[],releases=[],sessions=[],lvlCfg={},gameRoles=[],lfgs=[],findtimes=[],badgeCache={},automod={},maint={},warnsLoaded=false,crewEmo=[],warns=[],warnCfg={},modnotes=[],lastSeen={},busySet=new Set(),peerRe={},thExtra={},curTh=null;
let timeouts={},scheds=[],autoRules=[],site={},showArch=false,openGames=new Set();try{site=JSON.parse(localStorage.getItem('sh-site')||'{}')}catch(_){}
let gInvMsg='',profId=null,forumCats=[],curCat='',groups=[],dmGroup=null,invites=[];
let prefs={mutedCh:[],mutedUsers:[]},revealed=new Set(),reports=[],repPath=null;
const isMutedU=id=>(prefs.mutedUsers||[]).includes(id),isMutedCh=id=>(prefs.mutedCh||[]).includes(id);
let rules=null,welcome=null,replyTo=null,desktop=null,notifOk=false,seenMsg=null,seenDm=null;
const WEL_DEF='Willkommen in der Crew, {name}!';
let reads={},readsLoaded=false,readsTimer=0,dms=[],dmPeer=null,peers=[],onlineKey='',typingOn=false,typingTimer=0,chatQ='',forumQ='',editPath=null;
let calMonth=(()=>{const d=new Date();return new Date(d.getFullYear(),d.getMonth(),1)})();
try{curCh=localStorage.getItem('sh-ch')||'allgemein'}catch(_){}
try{entered=sessionStorage.getItem('sh-entered')==='1'}catch(_){}

const newId=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8);
const when=t=>{const d=new Date(t),n=new Date();return d.toDateString()===n.toDateString()?d.toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}):d.toLocaleString('de-DE',{day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'})};
const roleOf=id=>{const rid=assigns[id]?.role||cfg.def;return cfg.roles.find(r=>r.id===rid)||null};
const WRITE_P=new Set(['chat_write','forum_new','forum_reply','dm','polls','events_create','upload_images','voice']);
const timedOut=id=>{const t=timeouts[id];return !!t&&(t.until||0)>Date.now()&&!adminIds.has(id)};
const roleRank=rid=>{const i=cfg.roles.findIndex(r=>r.id===rid);return i<0?999:i};
const userRank=id=>adminIds.has(id)?-1:roleRank(roleOf(id)?.id);
const myRank=()=>isAdmin?-1:userRank(me);
const outr=id=>isAdmin||(!!id&&myRank()<userRank(id));
let viewAs=null,pTarget=null,authUser=null,deletedMap={},delShowDone=false;
const vAdmin=()=>viewAs?adminIds.has(viewAs):isAdmin;
const can=p=>{if(viewAs){const u=viewAs;return adminIds.has(u)||(!banned[u]&&!!roleOf(u)?.perms?.[p]&&!(WRITE_P.has(p)&&timedOut(u)))}return isAdmin||(!!me&&!banned[me]&&!!roleOf(me)?.perms?.[p]&&!(WRITE_P.has(p)&&timedOut(me)))};
const hhmm=t=>{const d=new Date(t);return `${pad(d.getHours())}:${pad(d.getMinutes())}`};
const whenUntil=t=>{const d=new Date(t),td=new Date();return dk(d)===dk(td)?hhmm(t)+' Uhr':dk(d)===dk(new Date(Date.now()+864e5))?'morgen '+hhmm(t)+' Uhr':d.toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'numeric'})+' '+hhmm(t)+' Uhr'};
const todayMD=()=>{const d=new Date();return `${pad(d.getMonth()+1)}-${pad(d.getDate())}`};
const isBday=id=>!!rawProfiles[id]?.bday&&rawProfiles[id].bday===todayMD()&&isMemberId(id);
const siteName=()=>site.name||'Squad Hub';
const canAdm=()=>ADMIN_PERMS.some(can);
const isMemberId=id=>adminIds.has(id)||(!!assigns[id]&&!banned[id]);
const syncProfiles=()=>{profiles={};for(const id in rawProfiles)if(!banned[id]&&isMemberId(id))profiles[id]=rawProfiles[id]};
const nameOf=id=>rawProfiles[id]?.tag||(deletedMap[id]?'Gelöschtes Mitglied ('+deletedMap[id].tag+')':'')||banned[id]?.tag||accNames[id]||((!id||id===me||assigns[id]||adminIds.has(id)||banned[id])?'Neuer Spieler':'Gelöschtes Mitglied');
const colorOf=id=>rawProfiles[id]?.color||'#6b8583';
const isAway=p=>!!p&&(p.awayEnd?p.awayEnd>Date.now():p.awayUntil?p.awayUntil>=dk(new Date()):!!p.away);
const awayTxt=p=>isAway(p)?`Abwesend${p.awayEnd?' bis '+whenUntil(p.awayEnd):p.awayUntil?' bis '+new Date(p.awayUntil+'T12:00').toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'numeric'}):''}${p.away?' – '+p.away:''}`:'';
const av=(id,big)=>{const p=rawProfiles[id],c=`av${big?' big':''}`;return `<span data-prof="${esc(id)}" class="avw${frameOf(id)?' fr-'+frameOf(id):''}${isAway(p)?' away':(id===me&&myStatus()==='invisible')||invOn(id)?' on inv':online.has(id)?(busySet.has(id)?' on busy':' on'):''}"${isAway(p)?` title="${esc(awayTxt(p))}"`:''}>${p?.avatar?`<img class="${c}" ${bsrc(p.avatar)} alt="">`:`<span class="${c}" style="background:${esc(colorOf(id))}">${esc(nameOf(id).slice(0,1).toUpperCase())}</span>`}</span>`};
const badge=id=>badge0(id)+(isBday(id)?' <span class="cake" title="Hat heute Geburtstag">🎂</span>':'');
/* Lesbare Schrift auf frei gewählten Rollenfarben (Kontrast nach WCAG) */
const inkOn=hex=>{const m=/^#?([0-9a-f]{6})$/i.exec(String(hex||''));if(!m)return'#fff';const v=[0,2,4].map(i=>{const c=parseInt(m[1].slice(i,i+2),16)/255;return c<=.03928?c/12.92:((c+.055)/1.055)**2.4}),L=.2126*v[0]+.7152*v[1]+.0722*v[2];return (L+.05)/.05>1.05/(L+.05)?'#111':'#fff'};
const badge0=id=>{if(deletedMap[id]&&!rawProfiles[id])return '';if(adminIds.has(id)&&!assigns[id])return '<span class="rb" style="background:#163a7a">Admin</span>';const r=roleOf(id);return r?`<span class="rb" style="background:${esc(r.color)};color:${inkOn(r.color)}">${esc(r.name)}</span>`:''};
const pic=aid=>aid?`<img class="pic" ${bsrc(aid)} alt="Geteiltes Bild" loading="lazy" data-zoom>`:'';
const status=t=>$('#status').textContent=t||'';
const docs=s=>s.docs.map(d=>({id:d.id??d.ref?.id,...d.data()}));
const need=()=>{if(!db||!me){status('Bitte melde dich zuerst an.');return false}return true};
const fail=e=>{const m=String(e?.message||e||'');console.warn(e);status(/Failed to fetch|NetworkError|Load failed|network|ERR_INTERNET/i.test(m)||!navigator.onLine?'Keine Verbindung zum Server. Prüfe dein Internet und versuch es nochmal.':/JWT expired|refresh token|session/i.test(m)?'Deine Anmeldung ist abgelaufen. Lade die Seite neu.':/duplicate key|already exists/i.test(m)?'Das gibt es schon.':/unsupported_type|mime type|not supported/i.test(m)?'Dieses Dateiformat geht nicht. Erlaubt sind PNG, JPG, GIF und WebP.':/exceeded|too large|maximum allowed size/i.test(m)?'Die Datei ist zu groß (höchstens 10 MB).':/row-level security|permission|denied|forbid|JWT/i.test(m)?'Dafür fehlt dir die Berechtigung.':/[äöüß]|Keine Berechtigung|Nur die eigene|Fremde|Umfrage|Autor/.test(m)?m:'Das hat nicht geklappt. Versuch es nochmal.')};
const log=(act,target,detail)=>{if(db&&me)db.doc('log/'+newId()).set({t:Date.now(),by:me,act,target:target||'',detail:detail||''}).catch(()=>{})};
const chRestr=c=>!!(c?.roles?.length||c?.users?.length),chSees=(c,id)=>!chRestr(c)||adminIds.has(id)||rolesReach(c.roles,id)||(c.users||[]).includes(id);
const rolesReach=(rs,id)=>{const ur=userRank(id);return (rs||[]).some(r=>{const k=roleRank(r);return k<999&&k>=ur})};
const chVisible=c=>vAdmin()||chSees(c,viewAs||me);
const canArch=()=>can('view_archive');
const visCh=()=>channels.filter(c=>chVisible(c)&&(!c.archived||canArch()));

/* =====================================================
   Supabase-Anbindung
   ===================================================== */
const CFG=window.SQUADHUB_CONFIG||{};
const sbConfigured=!!(CFG.supabaseUrl&&CFG.supabaseKey&&!/DEIN/i.test(CFG.supabaseUrl+CFG.supabaseKey));
const sb=sbConfigured&&window.supabase?window.supabase.createClient(CFG.supabaseUrl,CFG.supabaseKey,{auth:{flowType:'pkce',persistSession:true,detectSessionInUrl:true}}):null;
const parentOf=p=>p.includes('/')?p.slice(0,p.lastIndexOf('/')):'';
const INSERT_ONLY=/^(log|inbox|reports)\//;
const watchers=new Set();
function mkWatcher(key,fetcher,fn,err){const w={...key,t:0,busy:false,again:false,
  async run(){if(w.busy){w.again=true;return}w.busy=true;try{fn(await fetcher())}catch(e){console.warn(e);err&&err(e)}w.busy=false;if(w.again){w.again=false;w.run()}},
  schedule(ms=120){clearTimeout(w.t);w.t=setTimeout(()=>w.run(),ms)}};watchers.add(w);w.run();return()=>{watchers.delete(w);clearTimeout(w.t)}}
function touch(path){const par=parentOf(path);if(par==='chat'&&typeof refreshOlder==='function')refreshOlder(path);for(const w of watchers)if(w.path===path||w.parent===par)w.schedule()}
/* Eine einzelne Änderung einspielen (aus dem Live-Kanal oder nach eigenem Speichern) */
const ownW=new Map();
/* Live-Meldung kurz nach eigenem Speichern: frisch holen statt evtl. veralteten Stand einspielen */
function liveApply(ev,path,d,remote){if(remote&&Date.now()-(ownW.get(path)||0)<5000){liveFetch(path);return}const par=parentOf(path),id=path.split('/').pop();
  if(ev!=='DELETE'&&(d===undefined||d===null)){liveFetch(path);return}
  if(par==='chat'){for(const ch in older){const j=older[ch].findIndex(m=>m.id===id);if(j<0)continue;if(ev==='DELETE')older[ch].splice(j,1);else older[ch][j]={id,...d};if(ch===curCh)renderChatKeep()}}
  for(const w of watchers)if(w.path===path||w.parent===par){if(!w.patch||!w.patch(ev,id,d))w.schedule()}}
const liveQ=new Map();let liveQT=0;
function liveFetch(path){liveQ.set(path,1);clearTimeout(liveQT);liveQT=setTimeout(async()=>{const ps=[...liveQ.keys()];liveQ.clear();
  try{const {data,error}=await sb.from('docs').select('path,data').in('path',ps);if(error)throw error;const got=new Map(data.map(r=>[r.path,r.data]));
    for(const p of ps)liveApply(got.has(p)?'UPDATE':'DELETE',p,got.get(p))}catch(e){console.warn(e);ps.forEach(touch)}},60)}
function refreshAll(){for(const w of watchers)w.schedule(200)}
function sbDoc(path){
  const get=async()=>{const data=await docFetch(path);return{exists:!!data,id:path.split('/').pop(),data:()=>data?data.data:undefined}};
  return{get,
    async set(v){if(viewAs)throw new Error('Vorschau: In der Ansicht als andere Person wird nichts gespeichert.');amCheck(path,v);const row={path,data:v};const {error}=INSERT_ONLY.test(path)?await sb.from('docs').insert(row):await sb.from('docs').upsert(row,{onConflict:'path'});if(error)throw error;ownW.set(path,Date.now());liveApply('UPSERT',path,v)},
    async update(v){if(viewAs)throw new Error('Vorschau: In der Ansicht als andere Person wird nichts gespeichert.');const {error}=await sb.rpc('merge_doc',{p:path,patch:v});if(error)throw error;ownW.set(path,Date.now());liveFetch(path)},
    async delete(){if(viewAs)throw new Error('Vorschau: In der Ansicht als andere Person wird nichts gespeichert.');const {error}=await sb.from('docs').delete().eq('path',path);if(error)throw error;ownW.set(path,Date.now());liveApply('DELETE',path)},
    onSnapshot(fn,err){const id=path.split('/').pop();return mkWatcher({path,patch(ev,_,d){fn({exists:ev!=='DELETE',id,data:()=>ev==='DELETE'?undefined:d});return true}},get,fn,err)}};
}
/* Gebündeltes Laden: viele Listen- und Einzelabfragen, die gleichzeitig starten, gehen als eine Anfrage raus */
const collQ=[],docQ=new Map();let collT=0,docT=0,batchOff=false;
function collFetch(p,ord,lim){if(batchOff)return Promise.reject(new Error('aus'));return new Promise((res,rej)=>{collQ.push({q:{p,o:ord?.[0]||null,d:ord?.[1]||'asc',l:lim},res,rej});if(!collT)collT=setTimeout(flushColl,12)})}
async function flushColl(){collT=0;const b=collQ.splice(0,60);if(collQ.length)collT=setTimeout(flushColl,0);if(!b.length)return;
  try{const {data,error}=await sb.rpc('docs_batch',{qs:b.map(x=>x.q)});if(error)throw error;b.forEach((x,i)=>x.res(data?.[i]||[]))}catch(e){if(/docs_batch|PGRST202|function/i.test(e?.message||e?.code||''))batchOff=true;b.forEach(x=>x.rej(e))}}
function docFetch(path){return new Promise((res,rej)=>{const l=docQ.get(path)||[];l.push({res,rej});docQ.set(path,l);if(!docT)docT=setTimeout(flushDocs,12)})}
async function flushDocs(){docT=0;const m=new Map(docQ);docQ.clear();const ps=[...m.keys()];
  for(let i=0;i<ps.length;i+=80){const part=ps.slice(i,i+80);try{const {data,error}=await sb.from('docs').select('path,data').in('path',part);if(error)throw error;const got=new Map((data||[]).map(r=>[r.path,r.data]));
    for(const p of part)for(const w of m.get(p))w.res(got.has(p)?{data:got.get(p)}:null)}catch(e){for(const p of part)for(const w of m.get(p))w.rej(e)}}}
function sbCollection(path){let ord=null,lim=1000;
  const get=async()=>{let data;try{data=await collFetch(path,ord,lim)}catch(_){let q=sb.from('docs').select('id,data').eq('parent',path);if(ord)q=q.order('data->'+ord[0],{ascending:ord[1]!=='desc',nullsFirst:false});const r=await q.limit(lim);if(r.error)throw r.error;data=r.data}
    return{docs:data.map(r=>({id:r.id,data:()=>r.data})),metadata:{fromCache:false}}};
  const q={orderBy(f,d){ord=[f,d||'asc'];return q},limit(n){lim=n;return q},where(){return q},get,onSnapshot(fn,err){
    /* Gezielte Live-Updates: Änderungen aus dem Live-Kanal direkt einspielen statt die ganze Liste neu zu laden */
    let rows=null;const snap=()=>({docs:rows.map(r=>({id:r.id,data:()=>r.data})),metadata:{fromCache:false}});
    const val=d=>{const v=d?.[ord[0]];return v==null?null:v},cmp=(a,b)=>{const x=val(a.data),y=val(b.data);if(x===y)return 0;if(x===null)return 1;if(y===null)return -1;const c=x<y?-1:1;return ord[1]==='desc'?-c:c};
    const fetcher=async()=>{const r=await get();rows=r.docs.map(d=>({id:d.id,data:d.data()}));return r};
    return mkWatcher({parent:path,patch(ev,id,d){if(!rows)return false;rows=rows.filter(r=>r.id!==id);if(ev!=='DELETE'){rows.push({id,data:d});if(ord)rows.sort(cmp);if(rows.length>lim)rows=rows.slice(0,lim)}fn(snap());return true}},fetcher,fn,err)}};return q;
}
/* Bilder & Sprachnachrichten liegen privat – die Seite holt sich kurzlebige Links (1 h) */
const BLANK='data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
const blobCache=new Map(),blobQ=new Set();let blobT=0;
function blobUrl(id){if(!sb||!id)return'';const c=blobCache.get(id);if(c&&c.exp>Date.now())return c.url;blobQ.add(id);if(!blobT)blobT=setTimeout(signBlobs,0);return''}
async function signBlobs(){blobT=0;const ids=[...blobQ];blobQ.clear();
  for(let i=0;i<ids.length;i+=100){const part=ids.slice(i,i+100);
    try{const {data,error}=await sb.storage.from('uploads').createSignedUrls(part,3600);if(error)throw error;const got=new Set();
      for(const r of data||[]){got.add(r.path);blobCache.set(r.path,r.signedUrl?{url:r.signedUrl,exp:Date.now()+3300e3}:{url:'',exp:Date.now()+120e3})}
      for(const id of part)if(!got.has(id))blobCache.set(id,{url:'',exp:Date.now()+120e3})}
    catch(e){console.warn('Links',e);for(const id of part)blobCache.set(id,{url:'',exp:Date.now()+30e3})}}
  patchBlobs()}
function patchBlobs(){for(const el of document.querySelectorAll('[data-bnblob]')){const c=blobCache.get(el.dataset.bnblob);if(c?.url&&!el.style.backgroundImage)el.style.backgroundImage=`url('${c.url}')`}
  for(const el of document.querySelectorAll('[data-blob]')){const c=blobCache.get(el.dataset.blob);if(!c?.url||el.getAttribute('src')===c.url)continue;
  if(el.tagName==='AUDIO'?el.paused:(el.getAttribute('src')===BLANK||!el.complete||!el.naturalWidth))el.src=c.url}}
const bsrc=(id,audio)=>{const u=blobUrl(id);return `${u||!audio?`src="${esc(u||BLANK)}" `:''}data-blob="${esc(id)}"`};
function setBlob(el,id){el.dataset.blob=id;el.src=blobUrl(id)||BLANK}
setInterval(()=>{const soon=Date.now()+5*60e3;for(const el of document.querySelectorAll('[data-blob]')){const id=el.dataset.blob,c=blobCache.get(id);if(c&&c.exp<soon){blobCache.delete(id);blobUrl(id)}}},4*60e3);
const sbAssets={async upload(file){const ext=(file.name.split('.').pop()||'png').toLowerCase().replace(/[^a-z0-9]/g,'').slice(0,5)||'png';const path=`${me}/${Date.now().toString(36)}-${Math.random().toString(36).slice(2,8)}.${ext}`;
  const {error}=await sb.storage.from('uploads').upload(path,file,{contentType:file.type,upsert:false});if(error)throw error;return{id:path}}};
function sbRoom(){const ch=sb.channel('lobby',{config:{presence:{key:me}}});let state={uid:me,typing:'',st:'online'},cbs=[],live=false,tracked=false;
  const push=()=>{if(!live)return;if(state.st==='invisible'){if(tracked){ch.untrack();tracked=false}}else{ch.track(state);tracked=true}};
  ch.on('presence',{event:'sync'},()=>{const ps=Object.values(ch.presenceState()).flat();for(const f of cbs)f(ps)});
  ch.subscribe(st=>{if(st==='SUBSCRIBED'){live=true;push()}});
  return{onPeers(f){cbs.push(f)},presence(patch){const n={...state,...patch};if(JSON.stringify(n)===JSON.stringify(state)&&tracked===(n.st!=='invisible'))return;state=n;push()}};
}
const authErr=e=>{const m=String(e?.message||e);
  if(/Invalid login/i.test(m))return 'E-Mail oder Passwort stimmt nicht.';
  if(/Email not confirmed/i.test(m))return 'Bitte bestätige zuerst deine E-Mail (Link im Postfach).';
  if(/already registered|already been registered/i.test(m))return 'Für diese E-Mail gibt es schon ein Konto. Melde dich an.';
  if(/Password should be|weak/i.test(m))return 'Das Passwort ist zu schwach (mindestens 8 Zeichen).';
  if(/rate limit|too many/i.test(m))return 'Zu viele Versuche. Warte kurz und versuch es nochmal.';
  if(/provider is not enabled|Unsupported provider/i.test(m))return 'Diese Anmeldeart ist noch nicht eingerichtet.';
  if(/Failed to fetch|NetworkError|Load failed|network/i.test(m)||!navigator.onLine)return 'Keine Verbindung zum Server. Prüfe dein Internet und versuch es nochmal.';
  if(/should be different|same password/i.test(m))return 'Das neue Passwort ist dasselbe wie das alte.';
  if(/Signups not allowed|signup.*disabled/i.test(m))return 'Neue Registrierungen sind gerade nicht möglich.';
  if(/invalid.*email|email.*invalid|Unable to validate email/i.test(m))return 'Diese E-Mail-Adresse ist ungültig.';
  if(/expired|invalid.*(link|token)|otp/i.test(m))return 'Der Link ist abgelaufen oder ungültig. Fordere einen neuen an.';
  if(/[äöüß]/.test(m))return m;
  console.warn(m);return 'Das hat nicht geklappt. Versuch es nochmal.';};

async function shrinkImage(file,max=1600){
  if(!/^image\/(jpeg|png|webp)$/.test(file.type)||typeof createImageBitmap!=='function')return file;
  let bmp;try{bmp=await createImageBitmap(file)}catch(_){return file}
  const sc=Math.min(1,max/Math.max(bmp.width,bmp.height));if(sc===1&&file.size<350e3){bmp.close?.();return file}
  const c=document.createElement('canvas');c.width=Math.max(1,Math.round(bmp.width*sc));c.height=Math.max(1,Math.round(bmp.height*sc));
  const x=c.getContext('2d');x.drawImage(bmp,0,0,c.width,c.height);bmp.close?.();
  const enc=t=>new Promise(r=>c.toBlob(r,t,0.82));
  let blob=await enc('image/webp');
  if(!blob||blob.type!=='image/webp'){const c2=document.createElement('canvas');c2.width=c.width;c2.height=c.height;const x2=c2.getContext('2d');x2.fillStyle='#fff';x2.fillRect(0,0,c2.width,c2.height);x2.drawImage(c,0,0);blob=await new Promise(r=>c2.toBlob(r,'image/jpeg',0.82))}
  if(!blob||blob.size>=file.size)return file;
  const ext=blob.type==='image/webp'?'webp':'jpg';return new File([blob],(file.name.replace(/\.[^.]+$/,'')||'bild')+'.'+ext,{type:blob.type})}
/* Bild zuschneiden (quadratisch, rund angezeigt) */
function cropImage(file){return new Promise(async res=>{
  let img;try{img=await createImageBitmap(file)}catch(_){try{img=await new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=URL.createObjectURL(file)})}catch(__){res(file);return}}
  const W=img.width,H=img.height,dlg=$('#cropDlg'),cv=$('#cropCv'),ctx=cv.getContext('2d'),zoom=$('#cropZoom');
  const S=cv.width,base=S/Math.min(W,H);let z=1,cx=W/2,cy=H/2;
  const clamp=()=>{const half=S/(2*base*z);cx=Math.min(Math.max(cx,half),W-half);cy=Math.min(Math.max(cy,half),H-half)};
  const draw=()=>{clamp();const k=base*z;ctx.fillStyle='#000';ctx.fillRect(0,0,S,S);ctx.drawImage(img,S/2-cx*k,S/2-cy*k,W*k,H*k);
    ctx.save();ctx.fillStyle='rgba(0,0,0,.55)';ctx.beginPath();ctx.rect(0,0,S,S);ctx.arc(S/2,S/2,S/2-2,0,Math.PI*2,true);ctx.fill('evenodd');ctx.strokeStyle='rgba(255,255,255,.9)';ctx.lineWidth=2;ctx.beginPath();ctx.arc(S/2,S/2,S/2-2,0,Math.PI*2);ctx.stroke();ctx.restore()};
  zoom.value=1;draw();dlg.hidden=false;
  const pts=new Map();let last=null,pinch=null;
  const pos=e=>{const r=cv.getBoundingClientRect();return {x:(e.clientX-r.left)*S/r.width,y:(e.clientY-r.top)*S/r.height}};
  const down=e=>{cv.setPointerCapture(e.pointerId);pts.set(e.pointerId,pos(e));last=pos(e);if(pts.size===2){const [a,b]=[...pts.values()];pinch={d:Math.hypot(a.x-b.x,a.y-b.y),z}}};
  const move=e=>{if(!pts.has(e.pointerId))return;const p=pos(e);pts.set(e.pointerId,p);
    if(pts.size===2&&pinch){const [a,b]=[...pts.values()];z=Math.min(4,Math.max(1,pinch.z*Math.hypot(a.x-b.x,a.y-b.y)/pinch.d));zoom.value=z;draw();return}
    if(last){cx-=(p.x-last.x)/(base*z);cy-=(p.y-last.y)/(base*z);last=p;draw()}};
  const up=e=>{pts.delete(e.pointerId);pinch=null;last=pts.size?[...pts.values()][0]:null};
  const wheel=e=>{e.preventDefault();z=Math.min(4,Math.max(1,z*(e.deltaY<0?1.1:1/1.1)));zoom.value=z;draw()};
  const zin=()=>{z=+zoom.value;draw()};
  const done=async ok=>{cv.removeEventListener('pointerdown',down);cv.removeEventListener('pointermove',move);cv.removeEventListener('pointerup',up);cv.removeEventListener('pointercancel',up);cv.removeEventListener('wheel',wheel);zoom.removeEventListener('input',zin);$('#cropOk').onclick=$('#cropNo').onclick=null;dlg.hidden=true;
    if(!ok){res(null);return}
    const O=512,o=document.createElement('canvas');o.width=o.height=O;const k=O/(S/(base*z))*1;const sz=S/(base*z);
    o.getContext('2d').drawImage(img,cx-sz/2,cy-sz/2,sz,sz,0,0,O,O);img.close?.();
    let b=await new Promise(r=>o.toBlob(r,'image/webp',0.85));if(!b||b.type!=='image/webp')b=await new Promise(r=>o.toBlob(r,'image/jpeg',0.88));
    res(b?new File([b],'avatar.'+(b.type==='image/webp'?'webp':'jpg'),{type:b.type}):file)};
  cv.addEventListener('pointerdown',down);cv.addEventListener('pointermove',move);cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);cv.addEventListener('wheel',wheel,{passive:false});zoom.addEventListener('input',zin);
  $('#cropOk').onclick=()=>done(true);$('#cropNo').onclick=()=>done(false);
})}
async function upload(file,max=1600){
  if(!assets)throw new Error('Bilder hochladen ist hier nicht verfügbar.');
  if(!file.type.startsWith('image/'))throw Object.assign(new Error('Bitte nur Bilder auswählen.'),{code:'unsupported_type'});
  status('Bild wird vorbereitet …');const f=await shrinkImage(file,max);
  status('Bild wird hochgeladen …');
  const r=await assets.upload(f);status('');return r.id;
}

/* ---------- Login ---------- */
function setGate(state,html){if(gateState===state)return;gateState=state;$('#gate').hidden=false;$('#gBody').innerHTML=html;const f=$('#gBody input');if(f&&!('ontouchstart' in window))f.focus()}
const isMember=()=>isAdmin||(!!me&&!!assigns[me]&&!banned[me]);
const logoutLink=`<button type="button" class="glink" data-logout>Abmelden</button>`;
function loginHTML(){
  const m=gMode,email=esc(sessionStorage.getItem('sh-mail')||'');
  if(m==='newpw')return `<p>Wähle ein neues Passwort.</p><form id="gPw"><input type="password" id="gNewPw" minlength="8" required placeholder="Neues Passwort (mind. 8 Zeichen)" autocomplete="new-password" aria-label="Neues Passwort"><button>Passwort speichern</button></form><p class="gerr" id="gErr">${esc(gMsg)}</p>`;
  const title=m==='signup'?'Konto erstellen':m==='reset'?'Passwort zurücksetzen':'Anmelden';
  return `<p><b>${title}</b></p>
  <form id="gAuth"><input type="email" id="gMail" required placeholder="E-Mail" autocomplete="email" aria-label="E-Mail" value="${email}">
  ${m==='reset'?'':`<input type="password" id="gPass" minlength="${m==='signup'?8:1}" required placeholder="${m==='signup'?'Passwort (mind. 8 Zeichen)':'Passwort'}" autocomplete="${m==='signup'?'new-password':'current-password'}" aria-label="Passwort">`}
  <button>${m==='signup'?'Registrieren':m==='reset'?'Link zum Zurücksetzen senden':'Anmelden'}</button></form>
  <p class="gerr" id="gErr">${esc(gMsg)}</p>
  <div style="display:flex;gap:6px;flex-wrap:wrap;justify-content:center">${m!=='login'?'<button type="button" class="glink" data-gmode="login">Zur Anmeldung</button>':''}${m!=='signup'?'<button type="button" class="glink" data-gmode="signup">Neu hier? Konto erstellen</button>':''}${m!=='reset'?'<button type="button" class="glink" data-gmode="reset">Passwort vergessen?</button>':''}</div>
  ${m==='reset'?'':`<div class="gor">oder</div>
  <button type="button" class="oauth" data-oauth="discord"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M20.3 4.4A19.6 19.6 0 0 0 15.4 3l-.6 1.3a18 18 0 0 0-5.6 0L8.6 3a19.6 19.6 0 0 0-4.9 1.5C.6 9.1-.3 13.7.1 18.2a19.8 19.8 0 0 0 6 3l1.3-2.1a12.8 12.8 0 0 1-2-1l.5-.4a14 14 0 0 0 12.2 0l.5.4c-.6.4-1.3.7-2 1l1.3 2.1a19.7 19.7 0 0 0 6-3c.5-5.2-.8-9.8-3.6-13.8ZM8.3 15.4c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Zm7.4 0c-1.2 0-2.2-1.1-2.2-2.4s1-2.4 2.2-2.4 2.2 1.1 2.2 2.4-1 2.4-2.2 2.4Z"/></svg>Mit Discord anmelden</button>
  <button type="button" class="oauth" data-oauth="google"><svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true"><path fill="#fff" d="M21.6 12.2c0-.7-.1-1.4-.2-2H12v3.8h5.4a4.6 4.6 0 0 1-2 3v2.5h3.2c1.9-1.7 3-4.3 3-7.3Z"/><path fill="#fff" opacity=".85" d="M12 22c2.7 0 5-.9 6.6-2.4l-3.2-2.5c-.9.6-2 1-3.4 1-2.6 0-4.8-1.8-5.6-4.1H3.1v2.6A10 10 0 0 0 12 22Z"/><path fill="#fff" opacity=".7" d="M6.4 14c-.2-.6-.3-1.3-.3-2s.1-1.4.3-2V7.4H3.1a10 10 0 0 0 0 9.2L6.4 14Z"/><path fill="#fff" opacity=".55" d="M12 6c1.5 0 2.8.5 3.8 1.5l2.9-2.9A10 10 0 0 0 3.1 7.4L6.4 10C7.2 7.7 9.4 6 12 6Z"/></svg>Mit Google anmelden</button>`}`;
}
function updateGate(){
  if(!sb){setGate('nocfg',`<p><b>Noch nicht eingerichtet</b></p><p>Trag in <b>config.js</b> die Adresse und den Schlüssel deines Supabase-Projekts ein. Die Anleitung steht in der README.</p>`);return}
  if(!session){setGate('login:'+gMode+':'+gMsg,loginHTML());return}
  if(gMode==='newpw'){setGate('newpw:'+gMsg,loginHTML());return}
  if(mfaGate){setGate('mfa:'+mfaGate.mode+':'+(mfaGate.qr?1:0),mfaGateHTML());return}
  if(!me||!profLoaded){setGate('loading',`<div class="spin" role="status" aria-label="Lädt"></div><p>Lobby wird geladen …</p>`);return}
  $('#logoutBtn').hidden=false;
  if(banned[me]&&!isAdmin){setGate('ban',`<p>Du wurdest aus der Crew entfernt.</p><p class="gsmall">Wende dich an einen Admin.</p>${logoutLink}`);return}
  if(!rawProfiles[me]){setGate('new',`<p>Willkommen! Wähle deinen Gamertag, um loszulegen.</p><form id="gForm"><input id="gTag" maxlength="24" required placeholder="Dein Gamertag" aria-label="Gamertag" autocomplete="nickname"><button>Weiter</button></form><p class="gerr" id="gErr"></p>${logoutLink}`);return}
  if(!isMember()){setGate('wait',`<div class="gme">${av(me,true)}<div style="text-align:start"><div class="gsmall">Angemeldet als</div><b>${esc(nameOf(me))}</b></div></div><p><b>Fast geschafft!</b> Ein Admin muss dich noch freischalten. Sobald das passiert ist, geht es hier automatisch weiter.</p><form id="gInv" class="ginv"><input id="gInvCode" maxlength="200" placeholder="Einladungslink oder -code" aria-label="Einladungslink oder -code" autocomplete="off"><button>Einlösen</button></form><p class="gerr" id="gErr">${esc(gInvMsg)}</p>${logoutLink}`);return}
  if(rules?.text&&!isAdmin&&rawProfiles[me].rulesOk!==rules.v){setGate('rules:'+rules.v,`<p><b>Bitte lies die Crew-Regeln</b></p><div class="rulesbox">${esc(rules.text)}</div><button type="button" id="gRules">Ich akzeptiere die Regeln</button><p class="gerr" id="gErr"></p>`);return}
  if(entered){$('#gate').hidden=true;gateState='in';return}
  setGate('hi:'+nameOf(me)+':'+(roleOf(me)?.id||'')+':'+(rawProfiles[me]?.avatar||''),`<div class="gme">${av(me,true)}<div style="text-align:start"><div class="gsmall">Angemeldet als</div><b>${esc(nameOf(me))}</b> ${badge(me)}</div></div><button type="button" id="gEnter">Lobby betreten</button>${logoutLink}`);
}
function enter(){entered=true;try{sessionStorage.setItem('sh-entered','1')}catch(_){};$('#gate').hidden=true;gateState='in'}
async function logout(){try{sessionStorage.removeItem('sh-entered')}catch(_){};await sb?.auth.signOut({scope:'local'}).catch(()=>{});location.hash='';location.reload()}
$('#logoutBtn').addEventListener('click',logout);
$('#gate').addEventListener('click',async e=>{
  if(e.target.closest('[data-logout]')){logout();return}
  const gm=e.target.closest('[data-gmode]');if(gm){const m=$('#gMail')?.value;if(m)try{sessionStorage.setItem('sh-mail',m)}catch(_){};gMode=gm.dataset.gmode;gMsg='';updateGate();return}
  const oa=e.target.closest('[data-oauth]');if(oa){const {error}=await sb.auth.signInWithOAuth({provider:oa.dataset.oauth,options:{redirectTo:location.origin+location.pathname}});if(error){gMsg=authErr(error);updateGate()}return}
  if(e.target.closest('#gRules')){try{await db.doc('profiles/'+me).update({rulesOk:rules.v});enter()}catch(err){$('#gErr').textContent='Das hat nicht geklappt. Versuch es nochmal.'}return}
  if(e.target.closest('#gEnter'))enter();
  if(e.target.closest('#gMfaStart')){const b=e.target.closest('#gMfaStart');b.disabled=true;try{const r=await mfaEnroll();mfaGate={...mfaGate,...r};gateState='';updateGate()}catch(err){$('#gErr').textContent=mfaErr(err);b.disabled=false}}
  if(e.target.closest('[data-reload]'))location.reload();
});
$('#gate').addEventListener('submit',async e=>{e.preventDefault();const f=e.target,btn=f.querySelector('button');btn.disabled=true;
  if(f.id==='gInv'){const raw=$('#gInvCode').value.trim(),code=(raw.match(/invite=([A-Za-z0-9]+)/)?.[1]||raw).replace(/[^A-Za-z0-9]/g,'');
    if(code){try{await redeemInvite(code);gInvMsg='';gateState='';updateGate()}catch(err){gInvMsg=String(err?.message||'Das hat nicht geklappt.');$('#gErr').textContent=gInvMsg}}btn.disabled=false;return}
  try{
    if(f.id==='gAuth'){
      const email=$('#gMail').value.trim(),pw=$('#gPass')?.value||'';try{sessionStorage.setItem('sh-mail',email)}catch(_){}
      if(gMode==='signup'){await pwOk(pw);const {data,error}=await sb.auth.signUp({email,password:pw,options:{emailRedirectTo:location.origin+location.pathname}});if(error)throw error;
        if(!data.session){gMode='login';gMsg='Fast fertig! Wir haben dir eine E-Mail geschickt. Klick auf den Link darin und melde dich dann an.';updateGate()}}
      else if(gMode==='reset'){const {error}=await sb.auth.resetPasswordForEmail(email,{redirectTo:location.origin+location.pathname});if(error)throw error;gMode='login';gMsg='Wenn es ein Konto gibt, ist der Link unterwegs. Schau in dein Postfach.';updateGate()}
      else{const {error}=await sb.auth.signInWithPassword({email,password:pw});if(error)throw error}
    }else if(f.id==='gMfa'){const code=$('#gMfaCode').value.replace(/\D/g,'');const {error}=await sb.auth.mfa.challengeAndVerify({factorId:mfaGate.factorId,code});if(error)throw Object.assign(new Error('Der Code stimmt nicht oder ist abgelaufen. Nimm den aktuellen aus der App.'),{mfa:1});
      if($('#gMfaRem')?.checked)await devRemember();
      const done=mfaDone;mfaGate=null;mfaDone=null;gateState='';updateGate();done?.()
    }else if(f.id==='gPw'){await pwOk($('#gNewPw').value);const {error}=await sb.auth.updateUser({password:$('#gNewPw').value});if(error)throw error;gMode='login';gMsg='';gateState='';updateGate()}
    else if(f.id==='gForm'){const tag=$('#gTag').value.trim();if(!tag)return;
      await db.doc('profiles/'+me).set({tag,name:'',games:'',handle:'',bio:'',playing:'',plats:[],color:COLORS[Math.floor(Math.random()*COLORS.length)],t:Date.now(),...(rules?.text?{rulesOk:0}:{})})}
  }catch(err){gMsg=err?.mfa||err?.pwned?err.message:authErr(err);const el=$('#gErr');if(el)el.textContent=gMsg;if(err?.pwned)gMsg=''}
  finally{btn.disabled=false}
});

/* ---------- Routing ---------- */
const VIEW_PERM={mitspieler:'lfg',chat:'chat_read',forum:'forum_read',nachrichten:'dm',lesezeichen:'bookmarks',kalender:'events_view',mitglieder:'members_view',spieler:'members_view',spiele:'games_view',galerie:'gallery_view',wiki:'wiki_view',statistik:'stats_view',regeln:'rules_view'};
const viewOk=v=>!VIEW_PERM[v]||can(VIEW_PERM[v]);
const VIEW_ORDER=['einstellungen','start','chat','forum','mitspieler','nachrichten','kalender','mitglieder','spiele','galerie','wiki','statistik','lesezeichen','erwaehnungen','benachrichtigungen','profil'];
function navGates(){for(const a of document.querySelectorAll('#nav a')){const v=a.getAttribute('href').slice(1);if(VIEW_PERM[v]&&v!=='regeln')a.hidden=!viewOk(v)}setTimeout(paintNavGroups,0);
  $('#onl').style.pointerEvents=viewOk('mitglieder')?'':'none';
  const want=wantedView();if(curView()&&curView()!==want)route()}
const VIEWS=['einstellungen','start','chat','forum','mitspieler','nachrichten','benachrichtigungen','lesezeichen','erwaehnungen','spiele','galerie','wiki','spieler','kalender','mitglieder','statistik','profil','regeln','verwaltung'];
function wantedView(){const h=location.hash.slice(1)||'start',th=h.startsWith('thread-'),pid=h.startsWith('spieler-');
  let v=th?'forum':pid?'spieler':(VIEWS.includes(h)&&h!=='spieler'?h:'chat');
  if(v==='verwaltung'&&!canAdm())v='chat';
  if(me&&!viewOk(v))v=VIEW_ORDER.find(viewOk)||'profil';
  return v}
function route(){
  const h=location.hash.slice(1)||'chat';
  const th=h.startsWith('thread-')?h.slice(7):null;
  profId=h.startsWith('spieler-')?h.slice(8):null;
  if(h.startsWith('nachricht-')){openMsgLink(h.slice(10));return}
  let v=wantedView();if(v!=='chat')chNL={k:null};
  for(const s of document.querySelectorAll('main section'))s.hidden=s.id!=='v-'+v;
  for(const a of document.querySelectorAll('#nav a'))a.getAttribute('href')==='#'+(v==='spieler'?'mitglieder':v)?a.setAttribute('aria-current','page'):a.removeAttribute('aria-current');
  $('#forumList').hidden=!!th;$('#forumThread').hidden=!th;
  if(th!==curThread)openThread(th);
  if(v==='chat')scrollLog(true);
  if(v==='nachrichten'){renderDms();const l=$('#dmLog');l._stick=true;requestAnimationFrame(()=>l.scrollTop=l.scrollHeight)}
  if(v==='statistik')renderStats();
  if(v==='benachrichtigungen')renderNotif();
  if(v==='spieler')renderProfile();
  if(v==='lesezeichen')renderBookmarks();
  if(v==='erwaehnungen'){mentions=null;renderMentions()}
  if(v==='spiele')renderGames();
  if(v==='galerie')renderGallery();
  if(v==='start')renderStart();
  if(v==='wiki')renderWiki();
  if(v==='spiele')renderGTab();
  if(v==='statistik'||v==='spieler'||v==='mitglieder')loadXP();
  if(v==='mitspieler')renderLfg();
  if(v==='spieler'&&profId)loadBadges(profId);
  $('#mTitle').textContent=NAMES[v]||'';
  markSeen();
}
addEventListener('hashchange',route);
const NAMES={spieler:'Profil',lesezeichen:'Lesezeichen',spiele:'Spiele',galerie:'Galerie',wiki:'Wiki',start:'Start',chat:'Chat',forum:'Forum',nachrichten:'Nachrichten',benachrichtigungen:'Benachrichtigungen',kalender:'Kalender',mitglieder:'Mitglieder',statistik:'Statistik',profil:'Mein Profil',einstellungen:'Einstellungen',regeln:'Regeln',verwaltung:'Verwaltung'};
function setMenu(o){$('#side').classList.toggle('open',o);$('#scrim').hidden=!o;$('#menuBtn').setAttribute('aria-expanded',String(o));$('#menuBtn').setAttribute('aria-label',o?'Menü schließen':'Menü öffnen')}
$('#menuBtn').addEventListener('click',()=>setMenu(!$('#side').classList.contains('open')));
$('#scrim').addEventListener('click',()=>setMenu(false));
$('#nav').addEventListener('click',e=>{if(e.target.closest('a'))setMenu(false)});
addEventListener('keydown',e=>{if(e.key==='Escape')setMenu(false)});
function updMenuDot(){$('#menuDot').hidden=['chatDot','mentDot','forumDot','dmDot','repDot','notifDot'].every(id=>$('#'+id).hidden)}

/* ---------- Gates ---------- */
function gates(){
  const show=(lk,wrap,ok)=>{$(lk).hidden=ok;$(wrap).style.display=ok?'':'none'};
  show('#lkChat','#chatWrap',can('chat_read'));
  show('#lkForum','#forumList',can('forum_read'));$('#forumThread').style.display=can('forum_read')?'':'none';
  show('#lkCal','#calWrap',can('events_view'));
  show('#lkMembers','#membersWrap',can('members_view'));
  show('#lkStats','#statsWrap',can('stats_view'));
  $('#navRules').hidden=!rules?.text||!can('rules_view');navGates();$('#secRules').hidden=!can('manage_rules');$('#secWelcome').hidden=!can('manage_welcome');
  const up=!!assets&&can('upload_images');
  $('#chatForm').hidden=!can('chat_write')||!curCh;$('#chatImgL').hidden=!up;$('#pollBtn').hidden=!can('polls');
  for(const b of document.querySelectorAll('[data-mic]'))b.hidden=!(canRec()&&can('voice')&&assets);
  $('#grpNew').hidden=!can('groups_create');$('#pAvUp').hidden=!can('avatar');
  for(const b of document.querySelectorAll('.gifbtn'))b.hidden=!(GKEY&&can('gifs')&&(b.dataset.gifFor==='chat'?can('chat_write'):can('dm')));
  $('#schedBtn').hidden=!can('chat_write')||!can('schedule');renderToBan();
  $('#newBtn').hidden=!can('forum_new');$('#clearForum').hidden=!can('clear_forum');$('#clearCh').hidden=!can('clear_chat');$('#ntImgL').hidden=!up;
  $('#replyForm').hidden=!can('forum_reply');$('#rpImgL').hidden=!up;
  $('#evBtn').hidden=!can('events_create');
  $('#pAvCtl').hidden=!assets;
  $('#navAdmin').hidden=!canAdm();
  $('#secAnn').hidden=!can('announce');$('#secEmoji').hidden=!can('emojis');$('#secWarnCfg').hidden=!can('warn');$('#secSite').hidden=!can('site_settings');$('#secAuto').hidden=!can('manage_autoroles');$('#secCats').hidden=!can('manage_channels');$('#secInv').hidden=!can('invite');$('#secBackup').hidden=!can('backup');$('#secReports').hidden=!can('reports');$('#secWarns').hidden=!can('warn');$('#secCh').hidden=!can('manage_channels');$('#secRoles').hidden=!can('manage_roles');
  $('#secDash').hidden=!can('dashboard_view');$('#secStk').hidden=!can('stickers_manage');$('#secLvl').hidden=!can('site_settings');$('#secAssign').hidden=!can('assign_roles');$('#secBanned').hidden=!(can('remove_members')||can('purge_members'));$('#secLog').hidden=!can('view_log');
  $('#pForm').hidden=!!(banned[me]&&!isAdmin);
  if(location.hash==='#verwaltung'&&!canAdm())location.hash='chat';
  renderAdmTabs();
}
const ATABS=[['uebersicht','Übersicht'],['mitglieder','Mitglieder'],['moderation','Moderation'],['rollen','Rollen & Rechte'],['kanaele','Kanäle & Forum'],['inhalte','Inhalte'],['system','Einstellungen'],['protokoll','Protokoll']];
function renderAdmTabs(){
  const secs=[...document.querySelectorAll('.admin [data-tab]')];
  const avail=ATABS.filter(([t])=>secs.some(x=>x.dataset.tab===t&&!x.hidden));
  if(!avail.find(([t])=>t===admTab))admTab=avail[0]?.[0]||'';
  const pending=can('assign_roles')?Object.keys(rawProfiles).filter(id=>!assigns[id]&&!banned[id]&&!adminIds.has(id)).length:0;
  const openRep=can('reports')?reports.filter(x=>x.status==='open').length:0;
  const delOpen=can('deleted_manage')?Object.values(deletedMap).filter(d=>d.status==='open').length:0;
  const cnt={mitglieder:pending+delOpen,moderation:openRep};
  $('#admTabs').innerHTML=avail.map(([t,l])=>`<button type="button" role="tab" aria-selected="${t===admTab}" class="${t===admTab?'on':''}" data-atab="${t}">${l}${cnt[t]?` <span class="ndot n">${cnt[t]}</span>`:''}</button>`).join('');
  $('#admTabs').hidden=avail.length<2;
  for(const x of secs)x.classList.toggle('act',x.dataset.tab===admTab);
  if(admTab==='uebersicht')renderDash();
  if(admTab==='system'){renderLvlCfg();loadAutoBk()}
}
function renderDash(){if(!$('#dashKpi')||!can('dashboard_view'))return;renderDash2();
  const memb=Object.keys(rawProfiles).filter(id=>(assigns[id]||adminIds.has(id))&&!banned[id]),on=memb.filter(id=>online.has(id)).length;
  const pending=can('assign_roles')?Object.keys(rawProfiles).filter(id=>!assigns[id]&&!banned[id]&&!adminIds.has(id)).length:0;
  const openRep=can('reports')?reports.filter(x=>x.status==='open').length:0;
  const delOpen=can('deleted_manage')?Object.values(deletedMap).filter(d=>d.status==='open').length:0;
  const wAct=can('warn')?new Set(memb.filter(id=>activeWarns(id).length)).size:null;
  const day=new Date();day.setHours(0,0,0,0);const today=msgs.filter(m=>(m.t||0)>=day.getTime()).length;
  const tOut=Object.entries(timeouts||{}).filter(([,v])=>(v?.until||0)>Date.now()).length;
  const k=(n,l,go,w)=>`<${go?`button type="button" data-goto="${go}"`:'div'} class="kpi${w?' warn':''}"><b>${n}</b><span>${l}</span></${go?'button':'div'}>`;
  $('#dashKpi').innerHTML=k(memb.length,'Mitglieder',can('assign_roles')||can('remove_members')?'mitglieder':'')+k(on,'gerade online')+k(today,'Chat-Nachrichten heute')
    +(can('assign_roles')?k(pending,'warten auf Freischaltung','mitglieder',pending>0):'')+(can('reports')?k(openRep,'offene Meldungen','moderation',openRep>0):'')
    +(wAct!==null?k(wAct,`mit Verwarnung · ${tOut} im Timeout`,'moderation'):'');
  const todo=[];
  if(pending)todo.push([`<b>${pending}</b> ${pending===1?'Person wartet':'Personen warten'} auf Freischaltung`,'mitglieder','Freischalten']);
  if(openRep)todo.push([`<b>${openRep}</b> ${openRep===1?'offene Meldung':'offene Meldungen'}`,'moderation','Ansehen']);
  if(delOpen)todo.push([`<b>${delOpen}</b> gelöschte ${delOpen===1?'Konto':'Konten'}: Beiträge behalten oder löschen?`,'mitglieder','Entscheiden']);
  if(isOwner&&!mfaFactor)todo.push(['Zwei-Faktor-Anmeldung ist noch nicht eingerichtet','#profil','Einrichten']);
  $('#dashTodo').innerHTML=todo.length?todo.map(([t,go,b])=>`<div class="drow"><span class="dt">${t}</span><button type="button" class="ghost sm" data-goto="${esc(go)}">${b}</button></div>`).join(''):'<p class="meta" style="margin:0">✓ Alles erledigt.</p>';
  const st=[];const yes=(c,a,b)=>c?`<span style="color:#e5a50a;font-weight:700">${a}</span>`:`<span class="meta">${b}</span>`;
  if(can('maint_toggle'))st.push(['Wartungsmodus',yes(!!maint.on,'An','Aus'),'system']);
  if(can('announce'))st.push(['Ankündigung',yes(!!ann?.text,'Wird angezeigt','Keine'),'inhalte']);
  if(rules)st.push(['Crew-Regeln',rules?.text?`<span class="meta">Version ${esc(String(rules.v||1))}</span>`:'<span class="meta">Keine</span>','inhalte']);
  if(can('invite'))st.push(['Einladungslinks',`<span class="meta">${invites.filter(i=>!i.revoked).length} aktiv</span>`,'mitglieder']);
  st.push(['Zwei-Faktor (du)',mfaFactor?'<span style="color:#19b36b;font-weight:700">Aktiv</span>':'<span class="meta">Nicht eingerichtet</span>','#profil']);
  $('#dashStatus').innerHTML=st.map(([l,v,go])=>`<div class="drow"><span class="dt">${l}</span>${v}<button type="button" class="ghost sm" data-goto="${esc(go)}" aria-label="${esc(l)} öffnen">›</button></div>`).join('');
  $('#dashLogWrap').hidden=!can('view_log');
  if(can('view_log'))$('#dashLog').innerHTML=logs.length?[...logs].sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,8).map(l=>`<div class="lrow"><span class="meta">${esc(when(l.t))}</span> · <b>${esc(nameOf(l.by))}</b> ${esc(l.act)}${l.target?` <b>${esc(nameOf(l.target))}</b>`:''}${l.detail?' '+esc(l.detail):''}</div>`).join(''):'<p class="empty">Noch keine Einträge.</p>';
}
$('#secDash').addEventListener('click',e=>{const g=e.target.closest('[data-goto]');if(!g)return;const t=g.dataset.goto;if(t.startsWith('#')){location.hash=t.slice(1);return}
  admTab=t;try{localStorage.setItem('sh-admtab',admTab)}catch(_){};renderAdmTabs();scrollTo({top:0})});
$('#admTabs').addEventListener('click',e=>{const b=e.target.closest('[data-atab]');if(!b)return;admTab=b.dataset.atab;try{localStorage.setItem('sh-admtab',admTab)}catch(_){};renderAdmTabs()});

/* ---------- Header, Ankündigung, Online ---------- */
const STATI={online:['🟢','Online',''],busy:['⛔','Beschäftigt','Keine Push-Meldungen und Töne'],invisible:['⚫','Unsichtbar','Du wirkst offline, kein „schreibt …“']};
const myStatus=()=>STATI[prefs.status]?prefs.status:'online';
function renderWho(){
  const st=myStatus();
  $('#who').innerHTML=me?`<button type="button" class="whobtn" data-stmenu aria-haspopup="true" title="Status ändern">${av(me)}<span><span style="display:block">${esc(rawProfiles[me]?nameOf(me):'Noch kein Profil')}</span><span class="meta" style="font-weight:400">${STATI[st][0]} ${STATI[st][1]}</span></span></button><div class="mmenu card" id="stMenu" hidden>${Object.entries(STATI).map(([k,[i,l,h]])=>`<button type="button" class="del" data-st="${k}">${i} ${l}${h?`<span class="meta" style="display:block;font-weight:400">${h}</span>`:''}</button>`).join('')}</div>`:'';
  $('#who').style.position='relative';
  $('#hintProfile').hidden=!me||!!rawProfiles[me];
  $('#onl').textContent=Math.max(online.size,me?1:0)+' online';
}
function renderAnn(){
  let dis='';try{dis=localStorage.getItem('sh-ann')||''}catch(_){}
  const show=!!ann?.text&&String(ann.t)!==dis;
  $('#ann').hidden=!show;if(show)$('#annText').textContent=ann.text;if(me)renderNotif();
  if(can('announce')&&document.activeElement!==$('#annIn'))$('#annIn').value=ann?.text||'';
}
$('#annClose').addEventListener('click',()=>{try{localStorage.setItem('sh-ann',String(ann?.t))}catch(_){};$('#ann').hidden=true});

/* ---------- Reaktionen & Aktionen ---------- */
const emoLbl=k=>{const m=/^:(.+):$/.exec(k),e=m&&crewEmo.find(x=>x.n===m[1]);return e?`<img class="cemo" ${bsrc(e.img)} alt="${esc(k)}">`:esc(k)};
const moreMenu=inner=>`<span class="more"><button type="button" class="mbtn" data-more aria-label="Weitere Aktionen" aria-haspopup="true" aria-expanded="false">⋯</button><span class="mmenu card" hidden>${inner}</span></span>`;
function closeMenus(except){for(const m of document.querySelectorAll('.more.open'))if(m!==except){m.classList.remove('open');m.querySelector('.mmenu').hidden=true;m.querySelector('[data-more]')?.setAttribute('aria-expanded','false')}}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-more]');
  if(b){const m=b.closest('.more'),mm=m.querySelector('.mmenu'),open=mm.hidden;closeMenus(m);mm.hidden=!open;m.classList.toggle('open',open);b.setAttribute('aria-expanded',String(open));
    if(open&&!mm.classList.contains('down')){const r=b.getBoundingClientRect();mm.classList.toggle('below',r.top<260)}return}
  const inMenu=e.target.closest('.mmenu');
  if(inMenu){const btn=e.target.closest('button');if(btn&&btn.dataset.armed!=='1')setTimeout(()=>{if(btn.dataset.armed!=='1')closeMenus()},0);return}
  closeMenus()});
addEventListener('keydown',e=>{if(e.key==='Escape')closeMenus()});
function acts(path,o,{pin,edit,reply,rep,nodel,fwd,bm,thread}={}){
  const r=o.re||{},mine=o.by===me;
  const keys=[...EMO.filter(e=>r[e]),...Object.keys(r).filter(k=>!EMO.includes(k))].filter(e=>Array.isArray(r[e])&&r[e].length);
  const chips=keys.map(e=>`<button type="button" class="rx${r[e].includes(me)?' me':''}" data-rx="${esc(e)}"${can('react')?'':' disabled'}>${emoLbl(e)} ${r[e].length}</button>`).join('');
  const add=can('react')?`<button type="button" class="rx" data-rxo aria-label="Reaktion hinzufügen">+</button><span class="pick" hidden>${EMO.map(e=>`<button type="button" class="rx" data-rx="${e}">${e}</button>`).join('')}${crewEmo.map(e=>`<button type="button" class="rx" data-rx=":${esc(e.n)}:" title=":${esc(e.n)}:">${emoLbl(':'+e.n+':')}</button>`).join('')}</span>`:'';
  const pn=pin&&can('pin')?`<button type="button" class="del" data-pin>${o.pinned?'lösen':'anpinnen'}</button>`:'';
  const rp=reply&&can('chat_write')?`<button type="button" class="del" data-reply>antworten</button>`:'';
  const rpt=rep&&!mine&&me?`<button type="button" class="del" data-report>melden</button>`:'';
  const ed=edit&&(mine||(can('edit_others')&&outr(o.by)))?`<button type="button" class="del" data-edit>bearbeiten</button>`:'';
  const dl=!nodel&&(mine||(can('moderate')&&outr(o.by)))?`<button type="button" class="del" data-del data-owner="${esc(o.by)}">löschen</button>`:'';
  const fw=(fwd&&(can('dm')||can('chat_write'))?`<button type="button" class="del" data-fwd>weiterleiten</button>`:'')+(path.startsWith('chat/')?`<button type="button" class="del" data-copylink>🔗 Link kopieren</button>`:'');
  const bk=bm&&me&&can('bookmarks')?`<button type="button" class="del" data-bm>${isBm(path)?'🔖 gemerkt':'merken'}</button>`:'';
  const tb=thread&&can('chat_read')&&(can('chat_threads')||msgs.some(x=>x.th===o.id))?`<button type="button" class="del" data-thstart>💬 Im Thread antworten</button>`:'';
  const myp=path.startsWith('chat/')&&me?`<button type="button" class="del" data-mypin>${isMyPin(path)?'📌 für mich lösen':'📌 für mich anpinnen'}</button>`:'';
  const trb=o.text&&!o.sys&&!(o.burn&&o.from!==me)?`<button type="button" class="del" data-tr>🌐 übersetzen</button>`:'';
  const menu=tb+rp+fw+bk+myp+pn+trb+ed+dl+rpt;
  return `<div class="acts" data-path="${esc(path)}">${chips}${add}${menu?moreMenu(menu):''}</div>`;
}
function byPath(path){const p=path.split('/');if(p[0]==='chat')return msgs.find(m=>m.id===p[1])||Object.values(older).flat().find(m=>m.id===p[1]);if(p[0]==='threads'&&p.length===2)return threads.find(t=>t.id===p[1]);if(p[0]==='threads')return replies.find(r=>r.id===p[3]);if(p[0]==='events')return events.find(e=>e.id===p[1]);if(p[0]==='inbox')return dms.find(d=>d.id===p[3]);if(p[0]==='groups')return gMsgs.find(m=>m.id===p[3])}
function mergedRe(d){const out={};for(const src of [d.re||{},peerRe[d.id]||{}])for(const k in src){out[k]=[...new Set([...(out[k]||[]),...(src[k]||[])])]}return out}

document.addEventListener('click',async e=>{
  const z=e.target.closest('[data-zoom]');if(z){if(z.dataset.spoil!==undefined&&z.classList.contains('spoil')){z.classList.remove('spoil');z.nextElementSibling?.remove();return}$('#lbImg').src=z.src;$('#lb').hidden=false;return}
  if(e.target.closest('#lb')){$('#lb').hidden=true;return}
  const row=e.target.closest('.acts');if(!row)return;
  const path=row.dataset.path,o=byPath(path);
  if(e.target.closest('[data-rxo]')){const pk=row.querySelector('.pick');pk.hidden=!pk.hidden;return}
  const rb=e.target.closest('[data-rx]');
  if(rb&&o&&can('react')){const em=rb.dataset.rx,re={};for(const k in (o.re||{}))re[k]=[...(o.re[k]||[])];const a=re[em]||[];re[em]=a.includes(me)?a.filter(x=>x!==me):[...a,me];if(!re[em].length)delete re[em];try{await db.doc(path).update({re})}catch(err){fail(err)}return}
  if(e.target.closest('[data-pin]')&&o&&can('pin')){try{await db.doc(path).update({pinned:!o.pinned});log(o.pinned?'hat einen Beitrag gelöst von':'hat einen Beitrag angepinnt von',o.by)}catch(err){fail(err)}return}
  if(e.target.closest('[data-edit]')&&o&&(o.by===me||can('edit_others'))){openEdit(path,o);return}
  if(e.target.closest('[data-report]')&&o){openReport(path,o);return}
  if(e.target.closest('[data-fwd]')&&o){openFwd(o);return}
  if(e.target.closest('[data-copylink]')&&o){copyMsgLink(o.id);closeMenus();return}
  if(e.target.closest('[data-thstart]')&&o){openChTh(o.id);return}
  if(e.target.closest('[data-bm]')&&o){toggleBm(path,o);return}
  if(e.target.closest('[data-reply]')&&o){replyTo={id:o.id,by:o.by,text:(o.text||o.poll?.q||'Bild').slice(0,90)};$('#replyText').textContent=`Antwort an ${nameOf(o.by)}: ${replyTo.text}`;$('#replyBar').hidden=false;$('#chatIn').focus();return}
  const d=e.target.closest('[data-del]');
  if(d){if(!d.dataset.armed){d.dataset.armed=1;d.textContent='wirklich löschen?';setTimeout(()=>{d.dataset.armed='';d.textContent='löschen'},3000);return}
    try{await db.doc(path).delete();if(d.dataset.owner!==me)log('hat einen Beitrag gelöscht von',d.dataset.owner);if(path.split('/').length===2&&path.startsWith('threads/'))location.hash='forum'}catch(err){fail(err)}}
});

/* ---------- Anhänge ---------- */
for(const k of ['chat','nt','rp','dm']){
  $('#'+k+'Img').addEventListener('change',e=>{const f=e.target.files[0];e.target.value='';if(!f)return;if(!f.type.startsWith('image/')){status('Bitte nur Bilder auswählen.');return}files[k]=f;$('#'+k+'AttN').textContent='Bild: '+f.name;$('#'+k+'Att').hidden=false});
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-unatt]');if(!b)return;const k=b.dataset.unatt;files[k]=null;$('#'+k+'Att').hidden=true});
const clearAtt=k=>{files[k]=null;$('#'+k+'Att').hidden=true;const sp=$('#'+k+'Spoil');if(sp)sp.checked=false};

/* ---------- Chat ---------- */
function scrollLog(force){const l=$('#log');if(force)l._stick=true;requestAnimationFrame(()=>l.scrollTop=l.scrollHeight)}
/* Unten bleiben, wenn Bilder erst nach dem Anzeigen geladen werden und den Verlauf länger machen */
for(const sel of ['#log','#dmLog','#thLog']){const l=$(sel);if(!l)continue;l._stick=true;
  l.addEventListener('scroll',()=>{l._stick=l.scrollHeight-l.scrollTop-l.clientHeight<80},{passive:true});
  const pin=()=>{if(l._stick&&l.offsetParent)l.scrollTop=l.scrollHeight};
  l.addEventListener('load',pin,true);l.addEventListener('loadedmetadata',pin,true);
  if('ResizeObserver' in window){const ro=new ResizeObserver(pin);new MutationObserver(()=>{ro.disconnect();for(const c of l.children)ro.observe(c)}).observe(l,{childList:true})}}
function renderChannels(){
  const vc=visCh();if(!vc.find(c=>c.id===curCh))curCh=(vc.find(c=>!c.archived)||vc[0])?.id||'';
  const cur=vc.find(c=>c.id===curCh),arch=vc.filter(c=>c.archived),showA=showArch||!!cur?.archived;
  $('#chbar').innerHTML=vc.filter(c=>!c.archived||showA).map(c=>{const n=c.id===curCh&&curView()==='chat'?0:unreadCh(c);const mn=n&&readsLoaded?msgs.filter(m=>(m.ch||'allgemein')===c.id&&mentionsMe(m)&&m.t>(reads['ch:'+c.id]||0)).length:0;return `<button type="button" class="chp${c.id===curCh?' on':''}${c.archived?' arch':''}" data-ch="${esc(c.id)}">${c.archived?'🔒 ':''}${c.color?`<span class="cdot" style="background:${esc(c.color)}"></span>`:''}# ${esc(c.name)}${isMutedCh(c.id)?' <span class="meta">(stumm)</span>':''}${c.id!==curCh&&getDraft('ch:'+c.id)?' <span title="Entwurf">✏️</span>':''}${n?` <span class="cnt">${mn?'@':''}${n>99?'99+':n}</span>`:''}</button>`}).join('');
  chDraftKey=syncDraft($('#chatIn'),curCh?'ch:'+curCh:null,chDraftKey);
  $('#chatForm').hidden=!can('chat_write')||!curCh;
  if(arch.length)$('#chbar').insertAdjacentHTML('beforeend',`<button type="button" class="chp${showA?' on':''}" data-arch aria-pressed="${showA}">🔒 Archiv (${arch.length})</button>`);
  $('#chbar').hidden=vc.length<2;
  $('#chatCard').classList.toggle('archived',!!cur?.archived);$('#archNote').hidden=!cur?.archived;renderSlow();
  const c=vc.find(x=>x.id===curCh);$('#chatCard').style.borderTop=c?.color?`3px solid ${c.color}`:'';$('#chatIn').placeholder=c?`Nachricht an #${c.name} …`:'Kein Kanal verfügbar';
}
$('#chbar').addEventListener('click',e=>{if(e.target.closest('[data-arch]')){showArch=!showArch;if(!showArch&&channels.find(c=>c.id===curCh)?.archived)curCh='';renderChannels();renderChat();return}const b=e.target.closest('[data-ch]');if(!b)return;stopTyping();curCh=b.dataset.ch;shown[curCh]=PAGE;try{localStorage.setItem('sh-ch',curCh)}catch(_){};renderChannels();renderChat();renderTyping();scrollLog(true)});
function fmt(text){
  let h=esc(text).replace(/(https?:\/\/[^\s<]+[^\s<.,;:!?)\]])/g,u=>`<a href="${u}" target="_blank" rel="noopener noreferrer">${u}</a>`)
    .replace(/\|\|(.+?)\|\|/g,'<span class="spoiler" tabindex="0" role="button" aria-label="Spoiler, antippen zum Anzeigen">$1</span>');const tags=Object.values(profiles).map(p=>p.tag).filter(Boolean).sort((a,b)=>b.length-a.length);
  h=h.replace(/:([a-z][a-z0-9_]{1,23}):/gi,(m0,n)=>{const e=crewEmo.find(x=>x.n.toLowerCase()===n.toLowerCase());return e?`<img class="cemo" ${bsrc(e.img)} alt=":${esc(e.n)}:" title=":${esc(e.n)}:">`:m0});
  const extra=['alle',...cfg.roles.map(r=>r.name),...gameRoles.map(g=>g.name)].filter(Boolean);tags.push(...extra);
  if(!tags.length)return h;const my=(rawProfiles[me]?.tag||'').toLowerCase();
  const re=new RegExp('@('+tags.map(t=>esc(t).replace(/[.*+?^${}()|[\]\\]/g,'\\$&')).join('|')+')','gi');
  return h.replace(re,(m0,t)=>`<span class="ment${t.toLowerCase()===esc(my).toLowerCase()?' me':''}">@${t}</span>`);
}
const rxName=n=>new RegExp('(^|\\s)@'+n.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\wäöüß])','i');
function groupMen(text,ch){const out={ids:[],all:false,roles:[],groles:[]};if(!text)return out;
  const c=channels.find(x=>x.id===(ch||curCh)),sees=id=>!c||chSees(c,id);
  for(const g of gameRoles){if(g.name&&rxName(g.name).test(text)){out.groles.push(g.id);for(const id in profiles)if(id!==me&&sees(id)&&(rawProfiles[id]?.groles||[]).includes(g.id))out.ids.push(id)}}
  if(!can('mention_all')){out.ids=[...new Set(out.ids)];return out}
  if(/(^|\s)@alle(?![\wäöüß])/i.test(text)){out.all=true;for(const id in profiles)if(id!==me&&sees(id))out.ids.push(id)}
  for(const r of cfg.roles){if(!r.name)continue;const re=new RegExp('(^|\\s)@'+r.name.replace(/[.*+?^${}()|[\]\\]/g,'\\$&')+'(?![\\wäöüß])','i');if(re.test(text)){out.roles.push(r.id);for(const id in profiles)if(id!==me&&sees(id)&&roleOf(id)?.id===r.id)out.ids.push(id)}}
  out.ids=[...new Set(out.ids)];return out}
function findMen(text){const lo=(text||'').toLowerCase(),out=[];for(const id in profiles){const t=profiles[id].tag;if(t&&id!==me&&lo.includes('@'+t.toLowerCase()))out.push(id)}return out}
const YTRE=/(?:youtube\.com\/(?:watch\?(?:[^\s#]*&)?v=|shorts\/|live\/)|youtu\.be\/)([A-Za-z0-9_-]{11})/;
const ytT={},ytAsk=new Set();
function ytTitle(id){if(ytT[id]||ytAsk.has(id))return;ytAsk.add(id);fetch('https://noembed.com/embed?url='+encodeURIComponent('https://www.youtube.com/watch?v='+id)).then(r=>r.json()).then(j=>{if(j?.title){ytT[id]=j.title;for(const el of document.querySelectorAll(`[data-ytt="${id}"]`))el.textContent=j.title}}).catch(()=>{})}
function linkCard(text){if(!text)return '';const m=String(text).replace(/\|\|.+?\|\|/g,'').match(/https?:\/\/[^\s<>"']+/);if(!m)return '';const url=m[0].replace(/[.,;:!?)\]]+$/,'');
  const y=url.match(YTRE);if(y){ytTitle(y[1]);return `<button type="button" class="yt" data-yt="${y[1]}" aria-label="YouTube-Video abspielen"><img src="https://i.ytimg.com/vi/${y[1]}/hqdefault.jpg" alt="" loading="lazy"><span class="play" aria-hidden="true">▶</span><span class="ytt" data-ytt="${y[1]}">${esc(ytT[y[1]]||'YouTube')}</span></button>`}
  let host='';try{host=new URL(url).hostname.replace(/^www\./,'')}catch(_){return ''}
  const tw=/(^|\.)twitch\.tv$/.test(host);
  return `<a class="lcard${tw?' tw':''}" href="${esc(url)}" target="_blank" rel="noopener noreferrer"><span class="lic" aria-hidden="true">${tw?'▶':esc(host.slice(0,1).toUpperCase())}</span><span style="min-width:0"><b>${tw?'Twitch':esc(host)}</b><span class="meta">${esc(url.replace(/^https?:\/\//,'').slice(0,60))}</span></span></a>`}
const dayLbl=t=>{const d=new Date(t),k=dk(d);if(k===dk(new Date()))return 'Heute';if(k===dk(new Date(Date.now()-864e5)))return 'Gestern';return d.toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'short',...(d.getFullYear()!==new Date().getFullYear()?{year:'numeric'}:{})})};
let chNL={k:null},dmNL={k:null};const NLINE='<div class="newline" role="separator"><span>Neue Nachrichten</span></div>';
const withDays=(list,render)=>{let last='',h='';for(const m of list){const k=m.t?dk(new Date(m.t)):last;if(k!==last){h+=`<div class="dsep"><span>${esc(dayLbl(m.t))}</span></div>`;last=k}h+=render(m)}return h};
const DK='sh-draft:',getDraft=k=>{try{return localStorage.getItem(DK+k)||''}catch(_){return ''}},setDraft=(k,v)=>{try{v?localStorage.setItem(DK+k,v):localStorage.removeItem(DK+k)}catch(_){}};
let chDraftKey=null,dmDraftKey=null;
function syncDraft(inp,key,cur){if(key===cur)return cur;if(cur)setDraft(cur,inp.value);inp.value=key?getDraft(key):'';return key}
const fmtDur=s=>`${Math.floor(s/60)}:${pad(s%60)}`;
function media(o){let h='';
  if(o.stk){const st=stickers.find(x=>x.n===o.stk);h+=st?`<img class="stk" ${bsrc(st.img)} alt="Sticker :${esc(st.n)}:" title=":${esc(st.n)}:" loading="lazy">`:`<span class="meta">[Sticker :${esc(o.stk)}:]</span>`}
  if(o.img)h+=o.spoil?`<span class="spwrap"><img class="pic spoil" ${bsrc(o.img)} alt="Spoiler-Bild" loading="lazy" data-zoom data-spoil><span class="splbl">Spoiler – antippen</span></span>`:pic(o.img);
  if(o.gif&&/^https:\/\/(media\d*|i)\.giphy\.com\//.test(o.gif))h+=`<img class="pic" src="${esc(o.gif)}" alt="GIF" loading="lazy">`;
  if(o.audio)h+=`<audio class="voice" controls preload="none" ${bsrc(o.audio,1)}></audio>${o.dur?`<span class="vdur">🎤 Sprachnachricht · ${fmtDur(o.dur)}</span>`:''}`;
  return h}
document.addEventListener('click',e=>{
  const sp=e.target.closest('.spoiler');if(sp){sp.classList.toggle('show');return}
  const y=e.target.closest('[data-yt]');if(y){const f=document.createElement('iframe');f.className='ytf';f.src=`https://www.youtube-nocookie.com/embed/${y.dataset.yt}?autoplay=1`;f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.allowFullscreen=true;f.title='YouTube-Video';y.replaceWith(f)}});
document.addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.classList?.contains('spoiler')){e.preventDefault();e.target.classList.toggle('show')}});
const mentionsMe=m=>m.by!==me&&!isMutedU(m.by)&&((m.men||[]).includes(me)||m.reply?.by===me);
const editedTag=o=>o.edited?` · <span class="edited">bearbeitet${o.editedBy&&o.editedBy!==o.by?' von '+esc(nameOf(o.editedBy)):''}</span>`:'';
const mutedHTML=id=>`<div class="mutedmsg"><button type="button" data-reveal="${esc(id)}">Beitrag einer stummgeschalteten Person – anzeigen</button></div>`;
function msgHTML(m){
  if(isMutedU(m.by)&&!revealed.has(m.id))return mutedHTML(m.id);
  if(m.sys==='anniv')return `<div class="sys" id="m-${esc(m.id)}">🎉 <b>${esc(nameOf(m.by))}</b> ist heute seit ${+m.years===1?'einem Jahr':esc(String(m.years))+' Jahren'} in der Crew! Glückwunsch! 🦆<div class="meta">${esc(when(m.t))}</div>${acts('chat/'+m.id,m)}</div>`;
  if(m.sys==='game')return gameHtml(m);
  if(m.sys==='bot')return `<div class="sys" id="m-${esc(m.id)}">🦆 <b>${esc(nameOf(m.by))}</b> ${botText(m)}<div class="meta">${esc(when(m.t))}</div>${acts('chat/'+m.id,m)}</div>`;
  if(m.sys==='bday')return `<div class="sys" id="m-${esc(m.id)}">🎂 Heute hat <b>${esc(nameOf(m.by))}</b> Geburtstag! Alles Gute! 🎉<div class="meta">${esc(when(m.t))}</div>${acts('chat/'+m.id,m)}</div>`;
  if(m.sys==='release')return `<div class="sys" id="m-${esc(m.id)}">🎮 Heute erscheint <b>${esc(m.title||'')}</b>${m.pl?' ('+esc(m.pl)+')':''}! 🎉<div class="meta">${esc(when(m.t))}</div>${acts('chat/'+m.id,m)}</div>`;
  if(m.sys==='levelup')return `<div class="sys" id="m-${esc(m.id)}">🎉 <b>${esc(nameOf(m.by))}</b> hat <span class="lvl">Level ${esc(String(m.lvl||''))}</span> erreicht!<div class="meta">${esc(when(m.t))}</div>${acts('chat/'+m.id,m)}</div>`;
  if(m.sys==='welcome')return `<div class="sys" id="m-${esc(m.id)}">${esc((welcome?.text||WEL_DEF).split('{name}').join(nameOf(m.by)))}<div class="meta">${esc(when(m.t))}</div>${acts('chat/'+m.id,m)}</div>`;
  return `<div class="msg${m.by===me?' mine':''}${mentionsMe(m)?' mentme':''}" id="m-${esc(m.id)}">${av(m.by)}<div class="bub"><div class="meta">${m.pinned?'<span class="pintag">Angepinnt</span> · ':''}<span class="nml" data-prof="${esc(m.by)}"${roleOf(m.by)?.color?` style="color:${esc(roleOf(m.by).color)}"`:''}>${esc(nameOf(m.by))}</span> ${badge(m.by)} · ${esc(when(m.t))}${editedTag(m)}${m.sched?' · <span class="edited">geplant</span>':''}</div>${m.fwd?`<div class="fwdl">↪ Weitergeleitet von ${esc(nameOf(m.fwd.by))}</div>`:''}${m.reply?`<button type="button" class="quote" data-jumpq="${esc(m.reply.id)}"><b>${esc(nameOf(m.reply.by))}</b> ${esc(m.reply.text)}</button>`:''}${m.text?`<div class="txt">${fmt(m.text)}</div>`:''}${m.poll?pollHTML(m):''}${media(m)}${linkCard(m.text)}${thSum(m)}${acts('chat/'+m.id,m,{pin:!m.th,edit:!m.poll&&!m.audio&&!m.gif,reply:!m.th,rep:true,fwd:true,bm:true,thread:!m.th})}</div></div>`}
$('#log').addEventListener('click',e=>{const q=e.target.closest('[data-jumpq]');if(q)jump(q.dataset.jumpq)});
$('#replyX').addEventListener('click',()=>{replyTo=null;$('#replyBar').hidden=true});
/* Erwähnungs-Vorschläge */
function mentQuery(){const i=$('#chatIn'),v=i.value.slice(0,i.selectionStart??i.value.length),m=v.match(/@([^\s@]{0,24})$/);return m?m[1]:null}
function renderMentBox(){const q=mentQuery(),box=$('#mentBox');if(q===null){box.hidden=true;return}
  const hits=Object.entries(profiles).filter(([id,p])=>id!==me&&(p.tag||'').toLowerCase().startsWith(q.toLowerCase())).slice(0,6);
  const grp=[...(can('mention_all')?['alle',...cfg.roles.map(r=>r.name)]:[]),...gameRoles.map(g=>g.name)].filter(n=>n&&n.toLowerCase().startsWith(q.toLowerCase())).slice(0,5);
  box.hidden=!hits.length&&!grp.length;box.innerHTML=grp.map(n=>`<button type="button" data-mtag="${esc(n)}"><span class="av" style="background:var(--field)">📢</span>${esc(n==='alle'?'alle (jeder im Kanal)':gameRoles.some(g=>g.name===n)?n+' (Spieler)':n+' (Rolle)')}</button>`).join('')+hits.map(([id,p])=>`<button type="button" data-mtag="${esc(p.tag)}">${av(id)}${esc(p.tag)}</button>`).join('')}
$('#chatIn').addEventListener('input',()=>{renderMentBox();if(chDraftKey)setDraft(chDraftKey,$('#chatIn').value)});
$('#chatIn').addEventListener('keydown',e=>{if(e.key==='Escape')$('#mentBox').hidden=true});
$('#mentBox').addEventListener('click',e=>{const b=e.target.closest('[data-mtag]');if(!b)return;const i=$('#chatIn'),pos=i.selectionStart??i.value.length,before=i.value.slice(0,pos).replace(/@([^\s@]{0,24})$/,'@'+b.dataset.mtag+' ');i.value=before+i.value.slice(pos);$('#mentBox').hidden=true;i.focus();i.setSelectionRange(before.length,before.length)});
const pollClosed=p=>!!p.end&&Date.now()>=p.end;
function endsIn(t){const m=Math.round((t-Date.now())/60e3);if(m<60)return `endet in ${Math.max(1,m)} Min.`;if(m<1440)return `endet in ${Math.round(m/60)} Std.`;const d=new Date(t);return `endet am ${d.toLocaleDateString('de-DE',{day:'numeric',month:'numeric'})} um ${pad(d.getHours())}:${pad(d.getMinutes())}`}
const voterNames=ids=>{if(!ids.length)return '';const n=ids.map(nameOf);return `<span class="pvn">${esc(n.slice(0,3).join(', '))}${n.length>3?' +'+(n.length-3):''}</span>`};
const pollFlags=p=>[p.anon?'🕶️ anonym':'',p.hidden?'🙈 Ergebnis nach Ende':''].filter(Boolean).join(' · ');
function pollHTML(m){
  const p=m.poll,v=m.votes||{},n=Object.keys(v).length,mv=v[me],cl=pollClosed(p),hide=p.hidden&&!cl;
  const counts=(p.opts||[]).map((_,i)=>Object.values(v).filter(x=>x===i).length),top=Math.max(0,...counts);
  const winners=top?(p.opts||[]).filter((_,i)=>counts[i]===top):[];
  const info=cl?`<span class="pend">Beendet</span> · ${!winners.length?'Keine Stimmen':winners.length>1?'Unentschieden: '+winners.map(esc).join(', '):'Gewinner: '+esc(winners[0])}`:`${p.end?esc(endsIn(p.end))+' · ':''}${mv!==undefined?'nochmal tippen nimmt deine Stimme zurück':''}`;
  const endBtn=!cl&&(m.by===me||can('polls_close'))?` <button type="button" class="del" data-pend="${esc(m.id)}">jetzt beenden</button>`:'';
  return `<div class="poll" data-poll="${esc(m.id)}"><b>${esc(p.q)}</b>${pollFlags(p)?`<span class="meta">${pollFlags(p)}</span>`:''}${(p.opts||[]).map((o,i)=>{const c=counts[i],pc=n?Math.round(c*100/n):0;return `<button type="button" class="popt${mv===i?' me':''}${cl&&top&&c===top?' win':''}" data-vote="${i}"${cl?' disabled':''}><span class="pbar" style="width:${hide?0:pc}%"></span><span class="pl">${esc(o)}${!p.anon&&!hide?voterNames(Object.keys(v).filter(u=>v[u]===i)):''}</span><span class="pc">${hide?(mv===i?'✓':''):pc+'% · '+c}</span></button>`}).join('')}<div class="meta">${n} ${n===1?'Stimme':'Stimmen'}${hide?' · Ergebnis kommt nach dem Ende':info?' · '+info:''}${endBtn}</div></div>`;
}
const SKEL='<div class="skel" aria-label="Lädt" role="status"><i></i><i></i><i></i><i></i></div>';let chatReady=false,forumReady=false;
function renderChat(){renderMyPins();
  const l=$('#log'),atBottom=l.scrollHeight-l.scrollTop-l.clientHeight<80;if(!chatReady&&!viewAs){l.innerHTML=SKEL;return}
  const vis=new Set(visCh().map(c=>c.id));
  if(sActive()){
    const q=chatQ.toLowerCase(),ok=m=>vis.has(m.ch||'allgemein')&&sfMatch(m)&&(!q||[m.text,m.poll?.q,...(m.poll?.opts||[]),nameOf(m.by)].join(' ').toLowerCase().includes(q));
    const loc=[...msgs,...Object.values(older).flat()].filter(ok);
    const seen=new Set(),res=[...loc,...(srvHits.key===sKey()?srvHits.list:[])].filter(m=>ok(m)&&!seen.has(m.id)&&seen.add(m.id)).sort((a,b)=>b.t-a.t).slice(0,100);
    $('#pinned').hidden=true;
    l.innerHTML=res.length?`<p class="meta" style="margin:0">${res.length} Treffer</p>`+res.map(m=>{const c=channels.find(x=>x.id===(m.ch||'allgemein'));return `<button type="button" class="sres card" data-goto="${esc(m.id)}" data-gch="${esc(m.ch||'allgemein')}"><span class="meta">#${esc(c?.name||'allgemein')} · ${esc(nameOf(m.by))} · ${esc(when(m.t))}</span><br>${esc(m.text||m.poll?.q||'Bild')}</button>`}).join(''):'<p class="empty">Keine Treffer.</p>';
    return;
  }
  const all=chanMsgs(curCh),n=shown[curCh]||PAGE,list=all.slice(-n),more=all.length>n||(!noMore[curCh]&&!allLoaded);
  if(chNL.k!==curCh||(!chNL.ok&&readsLoaded))chNL={k:curCh,ok:readsLoaded,t:readsLoaded?(reads['ch:'+curCh]||0):0};
  const lineAt=chNL.t?list.find(m=>m.t>chNL.t&&m.by!==me&&!m.sys)?.id:null;
  const h0=l.scrollHeight,t0=l.scrollTop;
  l.innerHTML=list.length?(more?`<div class="loadold"><button type="button" class="ghost sm" data-older>${loadingOlder?'Lädt …':'Ältere Nachrichten laden'}</button></div>`:'')+withDays(list,m=>(m.id===lineAt?NLINE:'')+msgHTML(m)):(curCh?`<p class="empty">Noch keine Nachrichten in diesem Kanal.${can('chat_write')?' Sag Hallo!':''}</p>`:'<p class="empty">🔒 Für dich ist noch kein Kanal freigegeben. Frag eine Moderatorin oder einen Moderator.</p>');
  renderThreadPanel();
  if(keepScroll){l.scrollTop=l.scrollHeight-h0+t0;keepScroll=false;renderSlow();markSeen();return}
  const pins=list.filter(m=>m.pinned);
  $('#pinned').hidden=!pins.length;
  $('#pinned').innerHTML=`<span class="pintag">Angepinnt</span>`+pins.slice(-3).map(m=>`<button type="button" data-jump="${esc(m.id)}">${esc(nameOf(m.by))}: ${esc(m.text||m.poll?.q||'Bild')}</button>`).join('');
  if(atBottom)scrollLog();
  markSeen();
}
/* Ältere Nachrichten */
const PAGE=50,MAIN_LIMIT=400,older={},shown={},noMore={};let loadingOlder=false,keepScroll=false,allLoaded=false;
function chanMsgs(ch){const live=msgs.filter(m=>(m.ch||'allgemein')===ch&&!m.th),ids=new Set(live.map(m=>m.id));return [...(older[ch]||[]).filter(m=>!ids.has(m.id)&&!m.th),...live].sort((a,b)=>a.t-b.t)}
async function fetchChat({ch,before,after,q,by,limit=PAGE}){
  let qq=sb.from('docs').select('id,data').eq('parent','chat');
  if(ch)qq=ch==='allgemein'?qq.or('data->>ch.eq.allgemein,data->>ch.is.null'):qq.eq('data->>ch',ch);
  if(before)qq=qq.lt('data->>t',String(Math.floor(before)));
  if(after)qq=qq.gte('data->>t',String(Math.floor(after)));
  if(q)qq=qq.ilike('data->>text','%'+q.replace(/[%_\\,()*]/g,' ')+'%');
  if(by)qq=qq.eq('data->>by',by);
  const {data,error}=await qq.order('data->t',{ascending:false}).limit(limit);if(error)throw error;
  return data.map(r=>({id:r.id,...r.data}))}
function addOlder(ch,list){const have=new Set([...(older[ch]||[]),...msgs].map(m=>m.id));older[ch]=[...(older[ch]||[]),...list.filter(m=>!have.has(m.id)&&(m.ch||'allgemein')===ch)].sort((a,b)=>a.t-b.t)}
async function loadOlder(){const ch=curCh;if(loadingOlder||!ch)return;const all=chanMsgs(ch),n=shown[ch]||PAGE;
  if(all.length>n){shown[ch]=n+PAGE;keepScroll=true;renderChat();return}
  if(noMore[ch]||allLoaded||!sb)return;
  loadingOlder=true;renderChatKeep();
  try{const list=await fetchChat({ch,before:all[0]?.t||Date.now()});addOlder(ch,list);if(list.length<PAGE)noMore[ch]=true;shown[ch]=n+list.length}catch(err){fail(err)}
  loadingOlder=false;if(curCh===ch)renderChatKeep()}
const renderChatKeep=()=>{keepScroll=true;renderChat()};
async function copyMsgLink(id){const u=location.origin+location.pathname+'#nachricht-'+id;
  try{await navigator.clipboard.writeText(u);status('Link kopiert ✓')}catch(_){prompt('Link zur Nachricht:',u)}setTimeout(()=>status(''),2500)}
async function openMsgLink(id){if(!me||!db){setTimeout(()=>openMsgLink(id),400);return}
  let m=findMsg(id);if(!m){try{const s=await db.doc('chat/'+id).get();if(s.exists)m={id,...s.data()}}catch(_){}}
  if(!m){history.replaceState(null,'','#chat');route();status('Diese Nachricht gibt es nicht mehr oder du kannst sie nicht sehen.');return}
  if(m.th){history.replaceState(null,'','#chat');route();if(m.ch)curCh=m.ch;renderChannels();renderChat();openChTh(m.th);return}
  history.replaceState(null,'','#chat');route();goToMsg(id,m.ch||'allgemein',m.t)}
async function goToMsg(id,ch,t){const hit=findMsg(id);if(hit?.th){if(ch)curCh=ch;location.hash='chat';renderChannels();renderChat();openChTh(hit.th);return}
  if(ch)curCh=ch;location.hash='chat';renderChannels();
  if(!chanMsgs(curCh).some(m=>m.id===id)&&t&&sb){try{const list=await fetchChat({ch:curCh,after:t,limit:1000});addOlder(curCh,list)}catch(err){console.warn(err)}}
  const all=chanMsgs(curCh),i=all.findIndex(m=>m.id===id);if(i>=0)shown[curCh]=Math.max(shown[curCh]||PAGE,all.length-i+5);
  renderChat();setTimeout(()=>{if(!document.getElementById('m-'+id))status('Diese Nachricht gibt es nicht mehr.');jump(id)},150)}
function refreshOlder(path){const id=path.split('/')[1];for(const ch in older){const i=older[ch].findIndex(m=>m.id===id);if(i<0)continue;
  db?.doc(path).get().then(s=>{const j=older[ch].findIndex(m=>m.id===id);if(j<0)return;if(s.exists)older[ch][j]={id,...s.data()};else older[ch].splice(j,1);if(ch===curCh)renderChatKeep()}).catch(()=>{})}}
/* Threads */
const thReplies=id=>{const seen=new Set(),out=[];for(const m of [...msgs,...Object.values(older).flat(),...(thExtra[id]||[])])if(m.th===id&&!seen.has(m.id)){seen.add(m.id);out.push(m)}return out.sort((a,b)=>a.t-b.t)};
function thSum(m){if(m.th)return '';const r=thReplies(m.id);if(!r.length)return '';const l=r[r.length-1];return `<button type="button" class="thsum" data-thopen="${esc(m.id)}">💬 ${r.length} ${r.length===1?'Antwort':'Antworten'} · zuletzt ${esc(when(l.t))}</button>`}
const findMsg=id=>[...msgs,...Object.values(older).flat(),...(srvHits.list||[]),...Object.values(thExtra).flat()].find(m=>m.id===id);
async function openChTh(id){curTh=id;$('#thPanel').hidden=false;closeMenus();$('#thIn').value=getDraft('th:'+id);renderThreadPanel();
  if(!findMsg(id)&&db){try{const s=await db.doc('chat/'+id).get();if(s.exists)thExtra[id]=[{id,...s.data()},...(thExtra[id]||[])]}catch(_){}}
  if(sb){try{const {data}=await sb.from('docs').select('id,data').eq('parent','chat').eq('data->>th',id).order('data->t',{ascending:true}).limit(500);thExtra[id]=[...(thExtra[id]||[]).filter(m=>m.id===id),...(data||[]).map(r=>({id:r.id,...r.data}))]}catch(err){console.warn(err)}}
  renderThreadPanel();setTimeout(()=>{const l=$('#thLog');l.scrollTop=l.scrollHeight;$('#thIn').focus()},50)}
function closeThread(){if(curTh)setDraft('th:'+curTh,$('#thIn').value);curTh=null;$('#thPanel').hidden=true}
function renderThreadPanel(){if(!curTh)return;const root=findMsg(curTh),l=$('#thLog'),atB=l.scrollHeight-l.scrollTop-l.clientHeight<60;
  const c=root&&channels.find(x=>x.id===(root.ch||'allgemein'));$('#thCh').textContent=c?'#'+c.name:'';
  $('#thRoot').innerHTML=root?`<div class="meta"><span class="nml" data-prof="${esc(root.by)}">${esc(nameOf(root.by))}</span> · ${esc(when(root.t))}</div>${root.text?`<div class="txt">${fmt(root.text)}</div>`:''}${media(root)}`:'<p class="meta">Nachricht wird geladen …</p>';
  const r=thReplies(curTh);l.innerHTML=r.length?withDays(r,msgHTML):'<p class="empty">Noch keine Antworten. Schreib die erste!</p>';
  $('#thForm').hidden=!can('chat_write')||!can('chat_threads')||!!c?.archived;if(atB)l.scrollTop=l.scrollHeight}
$('#thClose').addEventListener('click',closeThread);
document.addEventListener('click',e=>{const b=e.target.closest('[data-thopen]');if(b)openChTh(b.dataset.thopen)});
$('#thIn').addEventListener('input',()=>{if(curTh)setDraft('th:'+curTh,$('#thIn').value)});
$('#thForm').addEventListener('submit',async e=>{e.preventDefault();const v=$('#thIn').value.trim(),root=findMsg(curTh);if(!v||!root||!need()||!can('chat_write'))return;
  const ch=root.ch||'allgemein',part=[root.by,...thReplies(curTh).map(m=>m.by),...findMen(v)];let men=[...new Set(part)].filter(id=>id&&id!==me&&isMemberId(id));
  if(men.length>15&&!can('mention_all'))men=men.slice(0,15);
  const btn=$('#thForm button:not([type])');btn.disabled=true;
  try{await db.doc('chat/'+newId()).set({text:v,by:me,t:Date.now(),ch,th:curTh,men});$('#thIn').value='';setDraft('th:'+curTh,'');requestAnimationFrame(()=>{const l=$('#thLog');l.scrollTop=l.scrollHeight})}catch(err){fail(err)}
  btn.disabled=false});
function jump(id){const el=document.getElementById('m-'+id);if(!el)return;el.scrollIntoView({block:'center',behavior:'smooth'});el.classList.add('hl');setTimeout(()=>el.classList.remove('hl'),1600)}
let srvHits={key:'',list:[]},srvT=0;
const sf={by:'',ch:'',kind:'',days:0};
const sActive=()=>!!(chatQ||sf.by||sf.ch||sf.kind||sf.days);
const sKey=()=>JSON.stringify([chatQ,sf]);
const sfSince=()=>{if(!sf.days)return 0;const d=new Date();d.setHours(0,0,0,0);return d.getTime()-(sf.days-1)*864e5};
const sfMatch=m=>!m.sys&&!m.th&&(!sf.by||m.by===sf.by)&&(!sf.ch||(m.ch||'allgemein')===sf.ch)&&(!sf.days||(m.t||0)>=sfSince())&&(!sf.kind||(sf.kind==='img'?!!(m.img||m.gif):sf.kind==='link'?/https?:\/\/|www\./i.test(m.text||''):sf.kind==='poll'?!!m.poll:true));
function runSrv(){clearTimeout(srvT);if(!sActive()||!sb)return;if(chatQ&&chatQ.length<2&&!sf.by&&!sf.ch&&!sf.kind&&!sf.days)return;const key=sKey();
  srvT=setTimeout(async()=>{try{let list=await fetchChat({q:chatQ||undefined,ch:sf.ch||undefined,by:sf.by||undefined,after:sfSince()||undefined,limit:sf.kind?300:100});if(key===sKey()){srvHits={key,list};renderChat()}}catch(err){console.warn(err)}},350)}
function renderSf(){const by=$('#sfBy'),c=$('#sfCh');
  by.innerHTML='<option value="">Von allen</option>'+Object.entries(profiles).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||'')).map(([id,p])=>`<option value="${esc(id)}">${esc(p.tag)}</option>`).join('');by.value=sf.by;
  c.innerHTML='<option value="">In allen Kanälen</option>'+visCh().map(x=>`<option value="${esc(x.id)}">#${esc(x.name)}</option>`).join('');c.value=sf.ch;
  const n=[sf.by,sf.ch,sf.kind,sf.days].filter(Boolean).length;$('#sfBtn').textContent=n?'⚲ '+n:'⚲';$('#sfBtn').classList.toggle('on',!!n)}
$('#sfBtn').addEventListener('click',()=>{const r=$('#sfRow');r.hidden=!r.hidden;$('#sfBtn').setAttribute('aria-expanded',String(!r.hidden));if(!r.hidden)renderSf()});
for(const [id,k] of [['#sfBy','by'],['#sfCh','ch'],['#sfKind','kind'],['#sfDays','days']])$(id).addEventListener('change',e=>{sf[k]=k==='days'?+e.target.value:e.target.value;renderSf();renderChat();runSrv();if(!sActive())scrollLog(true)});
$('#sfReset').addEventListener('click',()=>{Object.assign(sf,{by:'',ch:'',kind:'',days:0});$('#sfKind').value='';$('#sfDays').value='0';renderSf();renderChat();scrollLog(true)});
$('#chatSearch').addEventListener('input',e=>{chatQ=e.target.value.trim();renderChat();if(!sActive()){scrollLog(true);return}runSrv()});
$('#log').addEventListener('click',e=>{const b=e.target.closest('[data-goto]');if(!b)return;const hit=[...msgs,...Object.values(older).flat(),...srvHits.list].find(m=>m.id===b.dataset.goto);chatQ='';$('#chatSearch').value='';goToMsg(b.dataset.goto,b.dataset.gch,hit?.t)});
$('#log').addEventListener('click',e=>{if(e.target.closest('[data-older]'))loadOlder()});
$('#log').addEventListener('scroll',()=>{const l=$('#log');if(l.scrollTop<40&&!chatQ&&!loadingOlder&&curView()==='chat'){const all=chanMsgs(curCh);if(all.length>(shown[curCh]||PAGE)||(!noMore[curCh]&&!allLoaded))loadOlder()}},{passive:true});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-vote]');if(!b||!need())return;const m=msgs.find(x=>x.id===b.closest('[data-poll]').dataset.poll);if(!m||pollClosed(m.poll))return;
  const i=+b.dataset.vote,votes={...(m.votes||{})};if(votes[me]===i)delete votes[me];else votes[me]=i;try{await db.doc('chat/'+m.id).update({votes})}catch(err){fail(err)}});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-pend]');if(!b)return;const m=msgs.find(x=>x.id===b.dataset.pend);if(!m||!(m.by===me||can('moderate')))return;
  if(!b.dataset.armed){b.dataset.armed=1;b.textContent='wirklich beenden?';setTimeout(()=>{b.dataset.armed='';b.textContent='jetzt beenden'},3000);return}
  try{await db.doc('chat/'+m.id).update({poll:{...m.poll,end:Date.now()}})}catch(err){fail(err)}});
setInterval(()=>{if(curView()==='chat'&&msgs.some(m=>m.poll?.end&&(m.ch||'allgemein')===curCh&&m.poll.end>Date.now()-60e3))renderChat()},30000);
$('#pollBtn').addEventListener('click',()=>{$('#pollForm').hidden=!$('#pollForm').hidden;if(!$('#pollForm').hidden)$('#pollQ').focus()});
$('#pollCancel').addEventListener('click',()=>{$('#pollForm').hidden=true});
$('#pollAdd').addEventListener('click',()=>{const n=$('#pollOpts').children.length;if(n>=6){$('#pollMsg').textContent='Höchstens 6 Optionen.';return}$('#pollOpts').insertAdjacentHTML('beforeend',`<input data-po maxlength="80" placeholder="Option ${n+1}" aria-label="Option ${n+1}">`);$('#pollOpts').lastElementChild.focus()});
$('#pollForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('polls'))return;const q=$('#pollQ').value.trim(),opts=[...$('#pollOpts').querySelectorAll('[data-po]')].map(i=>i.value.trim()).filter(Boolean);
  if(!q||opts.length<2){$('#pollMsg').textContent='Mindestens zwei Optionen.';return}
  try{await db.doc('chat/'+newId()).set({text:'',poll:{q,opts,...($('#pollAnon').checked?{anon:true}:{}),...($('#pollHide').checked?{hidden:true}:{}),...(+$('#pollDur').value?{end:Date.now()+(+$('#pollDur').value)}:{})},votes:{},by:me,t:Date.now(),ch:curCh});$('#pollForm').reset();$('#pollOpts').innerHTML='<input data-po maxlength="80" placeholder="Option 1" aria-label="Option 1"><input data-po maxlength="80" placeholder="Option 2" aria-label="Option 2">';$('#pollForm').hidden=true;$('#pollMsg').textContent='';scrollLog(true)}catch(err){fail(err)}});

/* ---------- Emoji-Auswahl ---------- */
let emoTarget=null;
function renderEmojiPanel(){const stkOk=stickers.length&&can('stickers_use')&&['chatIn','thIn','dmIn'].includes(emoTarget);
  $('#emojiPanel').innerHTML=(stkOk?`<span class="crew">Sticker</span>`+stickers.map(st=>`<button type="button" class="stkb" data-stk="${esc(st.n)}" aria-label="Sticker :${esc(st.n)}: senden" title=":${esc(st.n)}:"><img ${bsrc(st.img)} alt=""></button>`).join(''):'')+(crewEmo.length?`<span class="crew">Crew</span>`+crewEmo.map(e=>`<button type="button" data-emo=":${esc(e.n)}: " aria-label=":${esc(e.n)}:" title=":${esc(e.n)}:">${emoLbl(':'+e.n+':')}</button>`).join('')+'<span class="crew">Standard</span>':'')+EMOJI_SET.map(e=>`<button type="button" data-emo="${e}" aria-label="${e}">${e}</button>`).join('')}
renderEmojiPanel();
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-emo-for]');
  if(t){const p=$('#emojiPanel');if(!p.hidden&&emoTarget===t.dataset.emoFor){p.hidden=true;return}emoTarget=t.dataset.emoFor;renderEmojiPanel();p.hidden=false;
    const r=t.getBoundingClientRect(),pw=p.offsetWidth,ph=p.offsetHeight;let x=Math.min(Math.max(8,r.left),innerWidth-pw-8),y=r.top-ph-6;if(y<8)y=r.bottom+6;p.style.left=x+'px';p.style.top=y+'px';return}
  const sk=e.target.closest('[data-stk]');if(sk){$('#emojiPanel').hidden=true;sendSticker(emoTarget,sk.dataset.stk);return}
  const b=e.target.closest('[data-emo]');
  if(b){const i=document.getElementById(emoTarget);if(i){const st=i.selectionStart??i.value.length,en=i.selectionEnd??st;i.setRangeText(b.dataset.emo,st,en,'end');i.dispatchEvent(new Event('input',{bubbles:true}));i.focus()}return}
  if(!e.target.closest('#emojiPanel'))$('#emojiPanel').hidden=true;
});
addEventListener('keydown',e=>{if(e.key==='Escape')$('#emojiPanel').hidden=true});
addEventListener('resize',()=>{$('#emojiPanel').hidden=true});

/* ---------- Tippt gerade ---------- */
function stopTyping(){if(!typingOn)return;typingOn=false;clearTimeout(typingTimer);try{room?.presence({uid:me,typing:''})}catch(_){}}
$('#chatIn').addEventListener('input',()=>{if(!room||!me)return;if(!$('#chatIn').value){stopTyping();return}if(!typingOn){typingOn=true;try{room.presence({uid:me,typing:curCh})}catch(_){}}clearTimeout(typingTimer);typingTimer=setTimeout(stopTyping,4000)});
function renderTyping(){const n=[...new Set(peers.filter(p=>p.typing===curCh&&p.uid!==me).map(p=>p.uid))].map(nameOf);$('#typing').textContent=!n.length?'':n.length===1?`${n[0]} tippt gerade …`:n.length===2?`${n[0]} und ${n[1]} tippen gerade …`:'Mehrere tippen gerade …'}

/* ---------- Bearbeiten ---------- */
function openEdit(path,o){editPath=path;const isT=/^threads\/[^/]+$/.test(path);$('#editTitleL').hidden=!isT;const vc=visCats();$('#editCatL').hidden=!isT||!vc.length;if(isT&&vc.length)$('#editCat').innerHTML='<option value="">Ohne Kategorie</option>'+vc.map(c=>`<option value="${esc(c.id)}"${o.cat===c.id?' selected':''}>${esc(c.name)}</option>`).join('');$('#editTitle').value=isT?(o.title||''):'';$('#editT').textContent=isT?'Thema bearbeiten':o.by===me?'Bearbeiten':`Beitrag von ${nameOf(o.by)} bearbeiten`;$('#editIn').value=path.startsWith('chat/')?(o.text||''):(o.body||'');$('#editDlg').hidden=false;(isT?$('#editTitle'):$('#editIn')).focus()}
const closeEdit=()=>{$('#editDlg').hidden=true;editPath=null};
$('#editCancel').addEventListener('click',closeEdit);
$('#editDlg').addEventListener('click',e=>{if(e.target.id==='editDlg')closeEdit()});
$('#editForm').addEventListener('submit',async e=>{e.preventDefault();if(!editPath)return;const o=byPath(editPath),v=$('#editIn').value.trim(),isT=/^threads\/[^/]+$/.test(editPath),title=$('#editTitle').value.trim();
  if(!o||!(o.by===me||can('edit_others'))||(!v&&!o.img&&!isT)||(isT&&!title))return;
  const patch={[editPath.startsWith('chat/')?'text':'body']:v,edited:Date.now(),editedBy:me,...(isT?{title}:{}),...(isT&&!$('#editCatL').hidden&&($('#editCat').value||'')!==(o.cat||'')?{cat:$('#editCat').value}:{})};
  try{await db.doc(editPath).update(patch);if(o.by!==me)log('hat einen Beitrag bearbeitet von',o.by);closeEdit()}catch(err){fail(err)}});

/* ---------- Ungelesen ---------- */
const curView=()=>document.querySelector('main section:not([hidden])')?.id.slice(2);
const unreadCh=c=>readsLoaded&&!isMutedCh(c.id)?msgs.filter(m=>(m.ch||'allgemein')===c.id&&!m.th&&m.by!==me&&!isMutedU(m.by)&&m.t>(reads['ch:'+c.id]||0)).length:0;
const unreadTh=t=>readsLoaded&&(t.last||t.t)>(reads['th:'+t.id]||0)&&(t.lastBy?t.lastBy!==me:t.by!==me);
function markRead(k,t){if(!t||!readsLoaded||!me||(reads[k]||0)>=t)return;reads={...reads,[k]:t};clearTimeout(readsTimer);readsTimer=setTimeout(()=>db?.doc('data/users/'+me+'/reads').set(reads).catch(()=>{}),1200);renderChannels();renderDots()}
function markSeen(){if(document.hidden||!me)return;const v=curView();
  if(v==='chat'&&!chatQ){const l=msgs.filter(m=>(m.ch||'allgemein')===curCh);if(l.length)markRead('ch:'+curCh,l[l.length-1].t)}
  if(v==='forum'&&curThread){const t=threads.find(x=>x.id===curThread);if(t){markRead('th:'+t.id,t.last||t.t)}}
  if(v==='nachrichten'&&dmPeer)markDmSeen();if(v==='nachrichten'&&dmGroup)markGroupSeen();}
const mentCount=()=>readsLoaded?msgs.filter(m=>mentionsMe(m)&&visCh().some(c=>c.id===(m.ch||'allgemein'))&&m.t>(reads['ch:'+(m.ch||'allgemein')]||0)).length:0;
function renderDots(){
  const mc=can('chat_read')?mentCount():0;$('#mentDot').hidden=!mc;$('#mentDot').textContent='@'+mc;
  const cu=can('chat_read')&&visCh().some(c=>unreadCh(c)>0);$('#chatDot').hidden=!cu;
  $('#forumDot').hidden=!(can('forum_read')&&threads.some(unreadTh));
  const dn=dms.filter(d=>d.to===me&&!dmSeen(d)).length+groups.filter(gUnread).length;$('#dmDot').hidden=!dn;$('#dmDot').textContent=dn>99?'99+':dn;
  $('#chatDot').hidden=!cu||!!mc;
  document.title=(dn+mc?`(${dn+mc}) `:'')+(cu?'• ':'')+siteName();
  try{if('setAppBadge' in navigator){const n=dn+mc;n?navigator.setAppBadge(n).catch(()=>{}):navigator.clearAppBadge().catch(()=>{})}}catch(_){}
  try{dn+mc?navigator.setAppBadge?.(dn+mc):navigator.clearAppBadge?.()}catch(_){}
  updMenuDot();renderNotif();
}
document.addEventListener('visibilitychange',markSeen);

$('#pinned').addEventListener('click',e=>{const b=e.target.closest('[data-jump]');if(b)jump(b.dataset.jump)});
$('#chatForm').addEventListener('submit',async e=>{e.preventDefault();const v=$('#chatIn').value.trim();if((!v&&!files.chat)||!need()||!can('chat_write')||!curCh)return;
  if(!files.chat&&BOT_RE.test(v)){if(await botCmd(v)){$('#chatIn').value='';setDraft('ch:'+curCh,'')}return}
  if(!files.chat&&GAME_RE.test(v)){if(await gameCmd(v)){$('#chatIn').value='';setDraft('ch:'+curCh,'')}return}
  const btn=$('#chatSend');btn.disabled=true;stopTyping();
  if(!$('#schedRow').hidden&&$('#schedAt').value){const at=new Date($('#schedAt').value).getTime();
    if(!(at>Date.now()+30e3)){status('Bitte wähle einen Zeitpunkt in der Zukunft.');btn.disabled=false;return}
    if(files.chat){status('Bilder können nicht geplant werden. Entferne das Bild oder sende sofort.');btn.disabled=false;return}
    try{const gm=groupMen(v,curCh);await db.doc('scheduled/'+newId()).set({by:me,kind:'chat',ch:curCh,text:v,men:[...new Set([...findMen(v),...gm.ids])],at,t:Date.now()});$('#chatIn').value='';setDraft('ch:'+curCh,'');$('#schedRow').hidden=true;$('#schedAt').value='';status(`Geplant für ${whenUntil(at)} ✓`);setTimeout(()=>status(''),4000)}catch(err){fail(err)}
    btn.disabled=false;return}
  try{const img=files.chat?await upload(files.chat):null;const men=findMen(v);if(replyTo&&replyTo.by!==me&&!men.includes(replyTo.by))men.push(replyTo.by);
    const gm=groupMen(v,curCh);for(const id of gm.ids)if(!men.includes(id))men.push(id);
    await db.doc('chat/'+newId()).set({text:v,by:me,t:Date.now(),ch:curCh,men,...(gm.all?{menAll:true}:{}),...(gm.roles.length?{menRoles:gm.roles}:{}),...(gm.groles.length?{menG:gm.groles}:{}),...(img?{img,...($('#chatSpoil').checked?{spoil:true}:{})}:{}),...(replyTo?{reply:replyTo}:{})});$('#chatIn').value='';setDraft('ch:'+curCh,'');clearAtt('chat');replyTo=null;$('#replyBar').hidden=true;$('#mentBox').hidden=true;status('');scrollLog(true)}catch(err){fail(err)}
  btn.disabled=false});

/* ---------- Forum ---------- */
function renderThreads(){
  if(!forumReady){$('#threads').innerHTML=SKEL;return}
  const q=forumQ.toLowerCase();
  renderCatbar();
  const list=[...threads].filter(t=>(!t.archived||canArch())&&(curCat==='__arch'?t.archived:!t.archived&&(!curCat||(t.cat||'')===curCat))&&(!q||[t.title,t.body,nameOf(t.by)].join(' ').toLowerCase().includes(q))).sort((a,b)=>(b.pinned?1:0)-(a.pinned?1:0));
  $('#threads').innerHTML=list.length?list.map(t=>`<a class="card thread" href="#thread-${esc(t.id)}">${av(t.by)}<div style="flex:1"><h3>${t.pinned?'<span class="pintag">Angepinnt</span> ':''}${t.archived?'🔒 ':''}${catTag(t.cat)}${t.poll?'📊 ':''}${esc(t.title)}${unreadTh(t)&&t.id!==curThread?' <span class="ndot" aria-label="neu"></span>':''}</h3><div class="meta">${esc(nameOf(t.by))} · zuletzt aktiv ${esc(when(t.last||t.t))}</div></div></a>`).join(''):`<p class="empty">${q?'Keine Treffer.':(can('forum_new')?'Noch keine Themen. Starte das erste!':'Noch keine Themen.')}</p>`;
}
const postHTML=(p,path,op)=>isMutedU(p.by)&&!revealed.has(p.id)?`<div class="card" style="padding:6px 14px">${mutedHTML(p.id)}</div>`:`<div class="card post${op?' op':''}">${av(p.by)}<div style="flex:1"><div class="meta"><span class="nml" data-prof="${esc(p.by)}">${esc(nameOf(p.by))}</span> ${badge(p.by)} · ${esc(when(p.t))}${editedTag(p)}</div>${p.body?`<div class="body">${fmt(p.body)}</div>`:''}${op?'<!--tpoll-->':''}${media(p)}${linkCard(p.body)}${acts(path,p,{pin:op,edit:!op,rep:true,nodel:op,bm:true})}</div></div>`;
$('#forumSearch').addEventListener('input',e=>{forumQ=e.target.value.trim();renderThreads()});
function renderThread(){
  if(!curThread)return;
  const t=threads.find(x=>x.id===curThread);
  $('#tTitle').textContent=t?t.title:'Thema wird geladen …';
  $('#forumThread').classList.toggle('archived',!!t?.archived);$('#tArchNote').hidden=!t?.archived;
  $('#tActs').innerHTML=t?`${(t.by===me||can('moderate'))&&canArch()?`<button type="button" class="ghost sm" data-tarch>${t.archived?'Wiederherstellen':'Archivieren'}</button>`:''}${!t.archived&&(t.by===me||can('edit_others'))?'<button type="button" class="ghost sm" data-tedit>Thema bearbeiten</button>':''}${(t.by===me||can('moderate'))?'<button type="button" class="ghost sm danger" data-tdel>Thema löschen</button>':''}`:'';
  $('#tOp').innerHTML=t?postHTML(t,'threads/'+t.id,true).replace('<!--tpoll-->',t.poll?tpollHTML(t):''):'';
  $('#tTitle').innerHTML=t?catTag(t.cat)+esc(t.title):'Thema wird geladen …';
  $('#replies').innerHTML=replies.map(r=>postHTML(r,`threads/${curThread}/replies/${r.id}`)).join('');
  markSeen();
}
$('#tActs').addEventListener('click',async e=>{const t=threads.find(x=>x.id===curThread);if(!t)return;
  if(e.target.closest('[data-tarch]')){try{await db.doc('threads/'+t.id).update({archived:!t.archived});log(t.archived?'hat ein Thema wiederhergestellt':'hat ein Thema archiviert','',`„${t.title.slice(0,60)}“`)}catch(err){fail(err)}return}
  if(e.target.closest('[data-tedit]')){openEdit('threads/'+t.id,t);return}
  const b=e.target.closest('[data-tdel]');if(!b)return;
  if(!b.dataset.armed){b.dataset.armed=1;b.textContent='Wirklich löschen? Antworten gehen mit';setTimeout(()=>{b.dataset.armed='';b.textContent='Thema löschen'},3500);return}
  try{await db.doc('threads/'+t.id).delete();if(t.by!==me)log('hat ein Thema gelöscht von',t.by,`„${(t.title||'').slice(0,60)}“`);location.hash='forum'}catch(err){fail(err)}});
function openThread(id){
  curThread=id;replies=[];if(unsubReplies){unsubReplies();unsubReplies=null}
  renderThread();
  if(id&&db)unsubReplies=db.collection(`threads/${id}/replies`).orderBy('t').limit(300).onSnapshot(s=>{replies=docs(s);renderThread()},()=>status('Antworten konnten nicht geladen werden.'));
}
$('#newBtn').addEventListener('click',()=>{$('#newForm').hidden=false;const vc=visCats();$('#ntCat').hidden=!vc.length;$('#ntCat').innerHTML='<option value="">Ohne Kategorie</option>'+vc.map(c=>`<option value="${esc(c.id)}"${c.id===curCat?' selected':''}>${esc(c.name)}</option>`).join('');$('#ntPollBtn').hidden=!can('polls');$('#ntTitle').focus()});
$('#ntCancel').addEventListener('click',()=>{$('#newForm').hidden=true;clearAtt('nt');resetTPoll()});
$('#newForm').addEventListener('submit',async e=>{e.preventDefault();const title=$('#ntTitle').value.trim();if(!title||!need()||!can('forum_new'))return;const id=newId(),t=Date.now();
  let poll=null;if(!$('#ntPoll').hidden){const q=$('#tpQ').value.trim(),opts=[...$('#tpOpts').querySelectorAll('[data-tpo]')].map(i=>i.value.trim()).filter(Boolean);if(q||opts.length){if(!q||opts.length<2){status('Die Umfrage braucht eine Frage und mindestens zwei Optionen.');return}const dur=+$('#tpDur').value;poll={q,opts,multi:$('#tpMulti').checked,...($('#tpAnon').checked?{anon:true}:{}),...($('#tpHide').checked?{hidden:true}:{}),...(dur?{end:t+dur}:{})}}}
  const cat=$('#ntCat').hidden?'':$('#ntCat').value;
  try{const img=files.nt?await upload(files.nt):null;await db.doc('threads/'+id).set({title,body:$('#ntBody').value.trim(),by:me,t,last:t,lastBy:me,...(img?{img}:{}),...(cat?{cat}:{}),...(poll?{poll,votes:{}}:{})});$('#ntTitle').value='';$('#ntBody').value='';clearAtt('nt');resetTPoll();$('#newForm').hidden=true;status('');location.hash='thread-'+id}catch(err){fail(err)}});
$('#replyForm').addEventListener('submit',async e=>{e.preventDefault();const v=$('#replyIn').value.trim();if((!v&&!files.rp)||!curThread||!need()||!can('forum_reply'))return;const t=Date.now();
  try{const img=files.rp?await upload(files.rp):null;await db.doc(`threads/${curThread}/replies/${newId()}`).set({body:v,by:me,t,...(img?{img}:{})});$('#replyIn').value='';clearAtt('rp');db.doc('threads/'+curThread).update({last:t,lastBy:me}).catch(()=>{})}catch(err){fail(err)}});

/* ---------- Kalender ---------- */
const REP={w:'Jede Woche',['2w']:'Alle 2 Wochen',m:'Jeden Monat'};
function occs(from,to){const out=[];
  for(const e of events){
    if(!e.repeat){if(e.start>=from&&e.start<to)out.push({...e,occ:''});continue}
    const s=new Date(e.start);for(let i=0;i<800;i++){const d=new Date(s);if(e.repeat==='w')d.setDate(s.getDate()+7*i);else if(e.repeat==='2w')d.setDate(s.getDate()+14*i);else d.setMonth(s.getMonth()+i);
      const t=d.getTime();if(t>=to)break;if(t>=from){const k=dk(d);out.push({...e,start:t,occ:k,rsvp:e.rs?.[k]||{}})}}
  }
  return out.sort((a,b)=>a.start-b.start)}
const RSL={yes:'Dabei',maybe:'Vielleicht',no:'Nein'};
let openEv=new Set();
function remSel(e){const o=prefs.remEv?.[e.id],v=o===undefined?'':!o.length?'none':String(o[0]);
  return `<label class="evrem">Erinnerung <select data-evrem="${esc(e.id)}" aria-label="Erinnerung für diesen Termin"><option value="">Standard (${esc(myLeads().map(leadLbl).join(', ')||'keine')})</option><option value="none"${v==='none'?' selected':''}>Keine Erinnerung</option>${LEADS.map(([L,l])=>`<option value="${L}"${v===String(L)?' selected':''}>${L?'nur '+l+' vorher':'nur beim Start'}</option>`).join('')}</select></label>`}
const isW=v=>typeof v==='string'&&v.startsWith('w:');
function evHTML(e){
  const d=new Date(e.start),rs=e.rsvp||{},who=v=>Object.keys(rs).filter(u=>rs[u]===v),yes=who('yes'),key=e.id+(e.occ||''),past=e.start<Date.now()-3*3600e3,hm=`${pad(d.getHours())}:${pad(d.getMinutes())}`;
  return `<details class="card ev${past?' past':''}" data-evk="${esc(key)}"${openEv.has(key)?' open':''}><summary><span class="evd"><b>${d.getDate()}</b><span>${esc(d.toLocaleDateString('de-DE',{month:'short'}))}</span></span>
  <span class="evm"><b>${esc(e.title)}</b><span class="meta">${esc(d.toLocaleDateString('de-DE',{weekday:'short'}))} · ${hm}${e.game?' · '+esc(e.game):''}${e.repeat?' · ↻':''}</span></span>
  ${rs[me]?`<span class="evme ${isW(rs[me])?'maybe':rs[me]}">${isW(rs[me])?'Warteliste':RSL[rs[me]]}</span>`:''}<span class="evn" title="Zusagen">✓ ${yes.length}${e.limit?'/'+e.limit:''}</span></summary>
  <div class="evb"><div class="meta">${esc(d.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'}))}, ${hm} Uhr${e.game?' · '+esc(e.game):''} · von ${esc(nameOf(e.by))}${e.repeat?' · '+esc(REP[e.repeat]||''):''}${e.changed?` · <span class="edited">geändert${e.changedBy&&e.changedBy!==e.by?' von '+esc(nameOf(e.changedBy)):''}</span>`:''}</div>
  ${e.desc?`<div class="body" style="margin:0">${esc(e.desc)}</div>`:''}
  <div class="rsvp" data-ev="${esc(e.id)}" data-occ="${esc(e.occ||'')}">${[['yes','Dabei'],['maybe','Vielleicht'],['no','Nein']].map(([v,l])=>{const iw=v==='yes'&&isW(rs[me]),full=v==='yes'&&e.limit&&yes.length>=e.limit&&rs[me]!=='yes';return `<button type="button" data-rs="${v}" class="${rs[me]===v||iw?'on':''}">${iw?'Auf Warteliste':full?'Warteliste':l} ${v==='yes'?yes.length+(e.limit?'/'+e.limit:''):who(v).length}</button>`}).join('')}</div>
  ${(()=>{const wl=Object.keys(rs).filter(u=>isW(rs[u])).sort((a,b)=>rs[a].slice(2)-rs[b].slice(2));return wl.length?`<div class="evwait">⏳ Warteliste: ${wl.map(u=>esc(nameOf(u))).join(', ')}${wl.includes(me)?` · du bist Platz ${wl.indexOf(me)+1}`:''}</div>`:''})()}
  ${yes.length?`<div class="avs" aria-label="Dabei">${yes.map(u=>av(u)).join('')}</div>`:''}
  <div class="bar">${past?'':remSel(e)}<button type="button" class="ghost sm" data-ics="${esc(e.id)}">📅 In Kalender</button>${(e.by===me||can('events_edit'))?`<button type="button" class="ghost sm" data-evedit="${esc(e.id)}">Bearbeiten</button>`:''}${(e.by===me||can('moderate'))?`<span class="acts" data-path="events/${esc(e.id)}" style="margin:0"><button type="button" class="del" data-del data-owner="${esc(e.by)}">${e.repeat?'Ganze Serie löschen':'Termin löschen'}</button></span>`:''}</div></div></details>`;
}
function renderCal(){if($('#wzBox')?.open)renderWZ();
  const y=calMonth.getFullYear(),mo=calMonth.getMonth();
  $('#calTitle').textContent=calMonth.toLocaleDateString('de-DE',{month:'long',year:'numeric'});
  const first=(new Date(y,mo,1).getDay()+6)%7,days=new Date(y,mo+1,0).getDate(),byDay={},today=dk(new Date());
  for(const e of occs(new Date(y,mo,1).getTime(),new Date(y,mo+1,1).getTime())){const k=dk(new Date(e.start));byDay[k]=(byDay[k]||0)+1}
  for(const id in profiles){const b=profiles[id].bday;if(b&&+b.slice(0,2)===mo+1){const k=`${y}-${b}`;byDay[k]=(byDay[k]||0)+1}}
  let h='';for(let i=0;i<first;i++)h+='<span></span>';
  for(let d=1;d<=days;d++){const k=`${y}-${pad(mo+1)}-${pad(d)}`;h+=`<button type="button" class="day${k===today?' today':''}${k===selDay?' sel':''}" data-day="${k}" aria-label="${d}.${mo+1}.${byDay[k]?' – '+byDay[k]+' Termin(e)':''}">${d}${byDay[k]?'<i></i>':''}</button>`}
  $('#calGrid').innerHTML=h;
  $('#calAll').hidden=!selDay;
  if($('#calList').contains(document.activeElement)&&document.activeElement.tagName==='SELECT')return;
  const bdHTML=md=>Object.entries(profiles).filter(([,p])=>p.bday===md).map(([id])=>`<div class="card bdrow" style="padding:8px 12px">🎂 <b>${esc(nameOf(id))}</b> hat Geburtstag</div>`).join('');
  if(selDay){const sd=new Date(selDay+'T00:00'),list=occs(sd.getTime(),new Date(sd.getFullYear(),sd.getMonth(),sd.getDate()+1).getTime()),bd=bdHTML(selDay.slice(5));
    $('#calListTitle').textContent='Termine am '+new Date(selDay+'T12:00').toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'long'});
    $('#calList').innerHTML=bd+(list.length?list.map(evHTML).join(''):bd?'':'<p class="empty">Keine Termine an diesem Tag.</p>');return}
  $('#calListTitle').textContent='Termine';
  const now=Date.now(),wk=new Date();wk.setHours(0,0,0,0);wk.setDate(wk.getDate()+((8-wk.getDay())%7||7));
  const up=occs(now-3*3600e3,now+60*86400e3),week=up.filter(e=>e.start<wk.getTime()),later=up.filter(e=>e.start>=wk.getTime()).slice(0,25),past=occs(now-30*86400e3,now-3*3600e3).reverse().slice(0,20);
  const grp=(t,l)=>l.length?`<h4 class="evg">${t}</h4>${l.map(evHTML).join('')}`:'';
  const soon=[];for(let i=0;i<14;i++){const d=new Date(now+i*864e5),md=`${pad(d.getMonth()+1)}-${pad(d.getDate())}`;for(const id in profiles)if(profiles[id].bday===md)soon.push(`${esc(nameOf(id))} (${i===0?'heute':i===1?'morgen':esc(d.toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'numeric'}))})`)}
  const bdLine=soon.length?`<div class="card bdrow" style="padding:8px 12px">🎂 Bald Geburtstag: ${soon.join(', ')}</div>`:'';
  $('#calList').innerHTML=bdLine+(week.length||later.length?grp('Diese Woche',week)+grp('Später',later):'<p class="empty">Keine kommenden Termine.</p>')+(past.length?`<details class="evpast"${openEv.has('__past')?' open':''}><summary>Vergangen (${past.length})</summary>${past.map(evHTML).join('')}</details>`:'');
}
$('#calList').addEventListener('toggle',e=>{const d=e.target;if(!d.matches?.('details'))return;const k=d.dataset.evk||(d.classList.contains('evpast')?'__past':'');if(k)d.open?openEv.add(k):openEv.delete(k)},true);
$('#calList').addEventListener('change',e=>{const s=e.target.closest('[data-evrem]');if(!s||!me)return;const id=s.dataset.evrem,re={...(prefs.remEv||{})};
  if(s.value==='')delete re[id];else re[id]=s.value==='none'?[]:[+s.value];prefs={...prefs,remEv:re};savePrefs();s.blur();renderCal();renderRemind()});
$('#calPrev').addEventListener('click',()=>{calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()-1,1);renderCal()});
$('#calNext').addEventListener('click',()=>{calMonth=new Date(calMonth.getFullYear(),calMonth.getMonth()+1,1);renderCal()});
$('#calAll').addEventListener('click',()=>{selDay=null;renderCal()});
$('#calGrid').addEventListener('click',e=>{const b=e.target.closest('[data-day]');if(!b)return;selDay=selDay===b.dataset.day?null:b.dataset.day;renderCal()});
$('#calList').addEventListener('click',async e=>{const b=e.target.closest('[data-rs]');if(!b||!need()||!can('events_view'))return;const box=b.closest('[data-ev]'),id=box.dataset.ev,occ=box.dataset.occ,ev=events.find(x=>x.id===id);if(!ev)return;
  const cur={...((occ?ev.rs?.[occ]:ev.rsvp)||{})},v=b.dataset.rs;
  if(cur[me]===v||(v==='yes'&&isW(cur[me])))delete cur[me];
  else if(v==='yes'&&ev.limit&&Object.values(cur).filter(x=>x==='yes').length>=ev.limit)cur[me]='w:'+Date.now();
  else cur[me]=v;
  try{await db.doc('events/'+id).update(occ?{rs:{...(ev.rs||{}),[occ]:cur}}:{rsvp:cur})}catch(err){fail(err)}});
$('#evBtn').addEventListener('click',()=>{evEdit=null;$('#evForm').reset();$('#evTime').value='20:00';$('#evSave').textContent='Termin speichern';$('#evForm').hidden=false;$('#evDate').value=selDay||dk(new Date());$('#evTitle').focus()});
$('#evCancel').addEventListener('click',()=>{$('#evForm').hidden=true;evEdit=null});
let evEdit=null;
$('#calList').addEventListener('click',e=>{
  const ic=e.target.closest('[data-ics]');if(ic){const ev=events.find(x=>x.id===ic.dataset.ics);if(ev)downloadIcs(ev);return}
  const b=e.target.closest('[data-evedit]');if(!b)return;const ev=events.find(x=>x.id===b.dataset.evedit);if(!ev||!(ev.by===me||can('events_edit')))return;
  evEdit=ev.id;const d=new Date(ev.start);$('#evTitle').value=ev.title||'';$('#evDate').value=dk(d);$('#evTime').value=`${pad(d.getHours())}:${pad(d.getMinutes())}`;$('#evGame').value=ev.game||'';$('#evRep').value=ev.repeat||'';$('#evDesc').value=ev.desc||'';$('#evLimit').value=ev.limit||'';
  $('#evSave').textContent='Änderungen speichern';$('#evForm').hidden=false;$('#evForm').scrollIntoView({block:'start',behavior:'smooth'});$('#evTitle').focus()});
const icsEsc=t=>String(t||'').replace(/\\/g,'\\\\').replace(/;/g,'\\;').replace(/,/g,'\\,').replace(/\r?\n/g,'\\n');
const icsLocal=ms=>{const d=new Date(ms);return `${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}T${pad(d.getHours())}${pad(d.getMinutes())}00`};
function downloadIcs(ev){
  const stamp=new Date().toISOString().replace(/[-:]/g,'').replace(/\.\d{3}/,''),rr={w:'FREQ=WEEKLY',['2w']:'FREQ=WEEKLY;INTERVAL=2',m:'FREQ=MONTHLY'}[ev.repeat];
  const L=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Squad Hub//DE','CALSCALE:GREGORIAN','METHOD:PUBLISH',
    'BEGIN:VTIMEZONE','TZID:Europe/Berlin','BEGIN:DAYLIGHT','TZOFFSETFROM:+0100','TZOFFSETTO:+0200','TZNAME:CEST','DTSTART:19700329T020000','RRULE:FREQ=YEARLY;BYMONTH=3;BYDAY=-1SU','END:DAYLIGHT','BEGIN:STANDARD','TZOFFSETFROM:+0200','TZOFFSETTO:+0100','TZNAME:CET','DTSTART:19701025T030000','RRULE:FREQ=YEARLY;BYMONTH=10;BYDAY=-1SU','END:STANDARD','END:VTIMEZONE',
    'BEGIN:VEVENT',`UID:${ev.id}@squad-hub`,`DTSTAMP:${stamp}`,`DTSTART;TZID=Europe/Berlin:${icsLocal(ev.start)}`,`DTEND;TZID=Europe/Berlin:${icsLocal(ev.start+2*3600e3)}`,
    `SUMMARY:${icsEsc(ev.title)}`,`DESCRIPTION:${icsEsc([ev.game?'Spiel: '+ev.game:'',ev.desc||'','Squad Hub: '+location.origin+location.pathname+'#kalender'].filter(Boolean).join('\n'))}`,
    ...(rr?['RRULE:'+rr]:[]),'BEGIN:VALARM','ACTION:DISPLAY','DESCRIPTION:'+icsEsc(ev.title),'TRIGGER:-PT15M','END:VALARM','END:VEVENT','END:VCALENDAR'];
  const blob=new Blob([L.join('\r\n')+'\r\n'],{type:'text/calendar;charset=utf-8'}),a=document.createElement('a');
  a.href=URL.createObjectURL(blob);a.download=(ev.title||'Termin').replace(/[^\p{L}\p{N} _.-]/gu,'').trim().slice(0,60)+'.ics';document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000)}
const shiftKey=(k,days)=>{const d=new Date(k+'T12:00');d.setDate(d.getDate()+days);return dk(d)};
$('#evForm').addEventListener('submit',async e=>{e.preventDefault();if(!need())return;const start=new Date(`${$('#evDate').value}T${$('#evTime').value||'20:00'}`).getTime();if(!start)return;
  if(evEdit){const ev=events.find(x=>x.id===evEdit);if(!ev||!(ev.by===me||can('events_edit')))return;const rep=$('#evRep').value,now=Date.now();
    const patch={title:$('#evTitle').value.trim(),game:$('#evGame').value.trim(),desc:$('#evDesc').value.trim(),start,repeat:rep||null,limit:+$('#evLimit').value||null,edited:now,editedBy:me};
    const days=Math.round((new Date(dk(new Date(start))+'T12:00')-new Date(dk(new Date(ev.start))+'T12:00'))/864e5);
    if(rep&&!ev.repeat)patch.rs={[dk(new Date(start))]:ev.rsvp||{}};
    else if(!rep&&ev.repeat)patch.rsvp=ev.rs?.[dk(new Date(ev.start))]||{};
    else if(rep&&days)patch.rs=Object.fromEntries(Object.entries(ev.rs||{}).map(([k,v])=>[shiftKey(k,days),v]));
    if(start!==ev.start){patch.changed=now;patch.changedBy=me}
    try{await db.doc('events/'+ev.id).update(patch);if(ev.by!==me)log('hat einen Termin bearbeitet von',ev.by,`„${patch.title.slice(0,60)}“`);evEdit=null;$('#evForm').reset();$('#evTime').value='20:00';$('#evForm').hidden=true;selDay=dk(new Date(start));calMonth=new Date(new Date(start).getFullYear(),new Date(start).getMonth(),1);openEv.add(ev.id+(rep?dk(new Date(start)):''));renderCal();status('Termin gespeichert.');setTimeout(()=>status(''),3000)}catch(err){fail(err)}
    return}
  if(!can('events_create'))return;
  try{await db.doc('events/'+newId()).set({title:$('#evTitle').value.trim(),game:$('#evGame').value.trim(),desc:$('#evDesc').value.trim(),start,by:me,t:Date.now(),...(+$('#evLimit').value?{limit:+$('#evLimit').value}:{}),...($('#evRep').value?{repeat:$('#evRep').value,rs:{[dk(new Date(start))]:{[me]:'yes'}}}:{rsvp:{[me]:'yes'}})});
    $('#evForm').reset();$('#evTime').value='20:00';$('#evForm').hidden=true;selDay=dk(new Date(start));calMonth=new Date(new Date(start).getFullYear(),new Date(start).getMonth(),1);renderCal()}catch(err){fail(err)}});

/* ---------- Mitglieder ---------- */
const toBtn=id=>can('timeout')&&id!==me&&!adminIds.has(id)&&outr(id)?(timedOut(id)?`<button type="button" class="del" data-tooff="${esc(id)}">Timeout aufheben</button>`:`<button type="button" class="del" data-to="${esc(id)}">Timeout</button>`):'';
const toInfo=id=>timedOut(id)?`<div class="away">⏳ Timeout bis ${esc(whenUntil(timeouts[id].until))}${timeouts[id].why?' – '+esc(timeouts[id].why):''}</div>`:'';
const rmBtn=id=>can('remove_members')&&id!==me&&!adminIds.has(id)&&outr(id)?`<button type="button" class="del" data-rm="${esc(id)}" style="justify-self:start">Mitglied entfernen</button>`:'';
function card(id,p){
  const games=(p.games||'').split(',').map(s=>s.trim()).filter(Boolean);
  const bnU=p.banner?blobUrl(p.banner):'',bnC=bannerCss(p);
  return `<div class="card pcard" style="border-top:4px solid ${esc(p.color||'var(--line)')}">${p.banner?`<div class="pban mban" ${bnU?`style="background-image:url('${esc(bnU)}')"`:''} data-bnblob="${esc(p.banner)}"></div>`:bnC?`<div class="pban mban" style="background:${bnC}"></div>`:''}<div class="row">${av(id,true)}<div><h3 class="nml" data-prof="${esc(id)}">${esc(p.tag)}</h3>${badge(id)}${lvlChip(id)}${warnBadge(id)}${p.name?`<div class="meta">${esc(p.name)}</div>`:''}${invTxt(id)?`<div class="lastseen">${esc(invTxt(id))}</div>`:''}${lastTxt(id)?`<div class="lastseen">${esc(lastTxt(id))}</div>`:''}</div></div>
  ${isAway(p)?`<div class="away">${esc(awayTxt(p))}</div>`:p.playing?`<div class="playing">Spielt gerade: ${esc(p.playing)}</div>`:''}${toInfo(id)}
  ${games.length?`<div class="chips">${games.map(g=>`<span class="chip">${esc(g)}</span>`).join('')}</div>`:''}
  ${(p.plats||[]).length?`<div class="meta">${esc(p.plats.join(' · '))}</div>`:''}
  ${availToday(p)?`<div class="meta">🕗 Heute: ${esc(availToday(p))}</div>`:''}${accHTML(p)}${p.handle?`<div class="meta">${esc(p.handle)}</div>`:''}
  ${p.bio?`<div>${esc(p.bio)}</div>`:''}
  <div class="bar">${id!==me&&me?`<button type="button" class="ghost" data-mute="${esc(id)}" style="min-height:38px">${isMutedU(id)?'Stumm aufheben':'Stummschalten'}</button>`:''}${can('dm')&&id!==me?`<button type="button" class="ghost" data-dmto="${esc(id)}" style="min-height:38px">Nachricht senden</button>`:''}${toBtn(id)}${warnBtn(id)}${rmBtn(id)}</div></div>`;
}
let memPF='';
function renderMembers(){
  let list=Object.entries(profiles).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||''));
  for(const b of document.querySelectorAll('#memPF [data-mpf]')){b.classList.toggle('on',b.dataset.mpf===memPF);b.setAttribute('aria-pressed',b.dataset.mpf===memPF)}
  if(memPF==='heute'){list=list.filter(([,p])=>availToday(p)).sort((a,b)=>(a[1].avail[new Date().getDay()][0]||'').localeCompare(b[1].avail[new Date().getDay()][0]||''));
    if(!list.length){$('#count').textContent='';$('#members').innerHTML='<p class="empty">Für heute hat niemand eine Zeit eingetragen. Trag deine unter „Mein Profil“ ein!</p>';return}}
  const isOn=id=>online.has(id)||invOn(id),on=list.filter(([id])=>isOn(id)),off=list.filter(([id])=>!isOn(id));
  $('#count').textContent=list.length?`${list.length} ${list.length===1?'Mitglied':'Mitglieder'} · ${on.length} online`:'';
  $('#members').innerHTML=list.length?(on.length?`<h3 class="subh">Online – ${on.length}</h3><div class="grid">${on.map(([i,p])=>card(i,p)).join('')}</div>`:'')+(off.length?`<h3 class="subh">Offline – ${off.length}</h3><div class="grid">${off.map(([i,p])=>card(i,p)).join('')}</div>`:''):'<p class="empty">Noch hat niemand ein Profil angelegt.</p>';
}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-rm]');
  if(b){if(!can('remove_members'))return;
    if(!b.dataset.armed){b.dataset.armed=1;b.textContent='Wirklich entfernen?';setTimeout(()=>{b.dataset.armed='';b.textContent='Mitglied entfernen'},3000);return}
    const id=b.dataset.rm;
    try{await db.doc('banned/'+id).set({by:me,t:Date.now(),tag:rawProfiles[id]?.tag||''});await db.doc('profiles/'+id).delete().catch(()=>{});await db.doc('assign/'+id).delete().catch(()=>{});picked.delete(id);log('hat entfernt:',id)}catch(err){fail(err)}
    return}
  const u=e.target.closest('[data-unban]');
  if(u&&can('remove_members')){try{await db.doc('banned/'+u.dataset.unban).delete();log('hat wieder aufgenommen:',u.dataset.unban)}catch(err){fail(err)}}
  const pg=e.target.closest('[data-purge]');
  if(pg&&can('purge_members')&&sb){if(!armed(pg,'Endgültig löschen','Wirklich endgültig löschen? Das geht nicht rückgängig',4500))return;
    const id=pg.dataset.purge,nm=nameOf(id);disarm(pg,'Endgültig löschen');pg.disabled=true;
    try{const {error}=await sb.rpc('purge_member',{target:id});if(error)throw error;delete banned[id];log('hat endgültig gelöscht:','',nm);status(`${nm} wurde endgültig gelöscht.`);setTimeout(()=>status(''),4000);renderBanned();refreshAll()}catch(err){pg.disabled=false;fail(err)}}
});

/* ---------- Profil ---------- */
$('#pPlats').innerHTML=PLATS.map(p=>`<label><input type="checkbox" value="${p}">${p}</label>`).join('');
$('#pColors').innerHTML=COLORS.map(c=>`<button type="button" style="background:${c}" data-c="${c}" aria-label="Farbe ${c}" aria-pressed="false"></button>`).join('');
function paintAv(){
  for(const b of $('#pColors').children)b.setAttribute('aria-pressed',b.dataset.c===pColor);
  const l=($('#pTag').value||'?').slice(0,1).toUpperCase();
  $('#pAv').innerHTML=pAvatar?`<img class="av big" ${bsrc(pAvatar)} alt="Dein Profilbild">`:`<span class="av big" style="background:${esc(pColor)}">${esc(l)}</span>`;
  $('#pAvDel').hidden=!pAvatar;
}
paintAv();
function fillForm(){
  const p=rawProfiles[pid()];if(!p||formDirty)return;
  renderAccEd(p.acc||{});renderAvailEd(p.avail||{});$('#pTag').value=p.tag||'';{const lk=!!p.tag&&!can('nick_change')&&!isAdmin;$('#pTag').readOnly=lk;$('#pTag').title=lk?'Deine Rolle darf den Gamertag nicht ändern':''}$('#pName').value=p.name||'';$('#pGames').value=p.games||'';$('#pHandle').value=p.handle||'';$('#pBio').value=p.bio||'';$('#pPlaying').value=p.playing||'';$('#pAway').value=p.away||'';$('#pAwayUntil').value=p.awayUntil||'';
  {const sel=$('#pAwayDur');sel.querySelector('[value=keep]')?.remove();if(p.awayEnd&&p.awayEnd>Date.now()){sel.insertAdjacentHTML('afterbegin',`<option value="keep">bis ${esc(whenUntil(p.awayEnd))} (aktuell)</option>`);sel.value='keep'}else sel.value=p.awayUntil&&p.awayUntil>=dk(new Date())?'date':'';$('#pAwayUntilL').hidden=sel.value!=='date'}
  {const [bm,bd]=(p.bday||'-').split('-');$('#pBdD').value=bd?String(+bd):'';$('#pBdM').value=bm?String(+bm):''}
  pLib=libOf(p).map(g=>({...g}));renderLibEd();
  for(const c of $('#pPlats').querySelectorAll('input'))c.checked=(p.plats||[]).includes(c.value);
  renderPGroles();
  pColor=p.color||COLORS[0];pAvatar=p.avatar||null;pBnr=+p.bnr||0;pBanner=p.banner||null;paintAv();paintBnr();paintFrameSel();
}
$('#pColors').addEventListener('click',e=>{const b=e.target.closest('[data-c]');if(!b)return;pColor=b.dataset.c;formDirty=true;paintAv()});
$('#pForm').addEventListener('input',e=>{if(e.target.id==='pAvIn')return;formDirty=true;$('#saved').textContent='';paintAv()});
$('#pAvIn').addEventListener('change',async e=>{const f0=e.target.files[0];e.target.value='';if(!f0)return;
  if(!f0.type.startsWith('image/')){$('#pAvMsg').textContent='Bitte nur Bilder auswählen.';return}
  const f=await cropImage(f0);if(!f)return;$('#pAvMsg').textContent='Lädt hoch …';
  try{pAvatar=await upload(f,512);formDirty=true;paintAv();$('#pAvMsg').textContent='Hochgeladen. Jetzt „Profil speichern“ tippen.'}catch(err){$('#pAvMsg').textContent=err?.code==='unsupported_type'?String(err.message):'Hochladen hat nicht geklappt.';status('')}});
$('#pAvDel').addEventListener('click',()=>{pAvatar=null;formDirty=true;paintAv();$('#pAvMsg').textContent='Jetzt „Profil speichern“ tippen.'});
$('#pForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||(banned[me]&&!isAdmin))return;const tag=$('#pTag').value.trim();if(!tag)return;
  const target=pid(),base={...(rawProfiles[target]||{})};delete base.avatar;
  const dur=$('#pAwayDur').value;let awayEnd=null,awayUntil='';
  if(dur==='date')awayUntil=$('#pAwayUntil').value;else if(dur==='keep')awayEnd=base.awayEnd||null;else if(dur==='morgen'){const d=new Date();d.setDate(d.getDate()+1);d.setHours(8,0,0,0);awayEnd=d.getTime()}else if(dur)awayEnd=Date.now()+(+dur)*60e3;
  const bD=+$('#pBdD').value,bM=+$('#pBdM').value;delete base.awayEnd;
  const data={...base,tag,away:$('#pAway').value.trim(),awayUntil,...(awayEnd?{awayEnd}:{}),bday:bD&&bM?`${pad(bM)}-${pad(bD)}`:'',lib:pLib,name:$('#pName').value.trim(),playing:$('#pPlaying').value.trim(),games:pLib.map(g=>g.n).join(', '),handle:$('#pHandle').value.trim(),avail:readAvail(),acc:Object.fromEntries([...$('#pAccs').querySelectorAll('[data-acc]')].map(i=>[i.dataset.acc,i.value.trim()]).filter(([,v])=>v)),bio:$('#pBio').value.trim(),color:pColor,bnr:pBnr,frame:$('#pFrame')?.value||'auto',banner:pBanner||'',plats:[...$('#pPlats').querySelectorAll('input:checked')].map(c=>c.value),groles:[...$('#pGroles').querySelectorAll('input:checked')].map(c=>c.value),t:Date.now(),...(pAvatar?{avatar:pAvatar}:{})};
  try{await db.doc('profiles/'+target).set(data);formDirty=false;$('#saved').textContent='Gespeichert ✓';$('#pAvMsg').textContent='';if(target!==me)log('hat das Profil bearbeitet von',target)}catch(err){fail(err)}});

/* ---------- Handy: Verlauf an Bildschirmhöhe anpassen ---------- */
function fitLog(sel,card){const el=$(sel),c=$(card);if(!el||!c||!el.offsetParent)return;
  if(innerWidth>700){el.style.height='';return}
  const vh=innerHeight,top=el.getBoundingClientRect().top+scrollY,below=c.getBoundingClientRect().bottom-el.getBoundingClientRect().bottom;
  const mn=c.closest('main'),extra=mn?Math.max(0,mn.getBoundingClientRect().bottom-c.getBoundingClientRect().bottom+(parseFloat(getComputedStyle(mn).marginBottom)||0)+(parseFloat(getComputedStyle(document.body).paddingBottom)||0)):12;
  const h=Math.max(200,Math.floor(vh-top-below-extra-2));if(Math.abs((parseFloat(el.style.height)||0)-h)>2){const atB=el.scrollHeight-el.scrollTop-el.clientHeight<40;el.style.height=h+'px';if(atB)el.scrollTop=el.scrollHeight}}
function fitLogs(){fitLog('#log','#chatCard');fitLog('#dmLog','#convCard')}
let fitT=0;const fitSoon=()=>{cancelAnimationFrame(fitT);fitT=requestAnimationFrame(()=>{fitLogs();setTimeout(fitLogs,120)})};
let lastIW=innerWidth,lastIH=innerHeight;
addEventListener('resize',()=>{const ae=document.activeElement,typing=ae&&/^(INPUT|TEXTAREA)$/.test(ae.tagName);
  /* Tastatur auf/zu: Höhe nicht ändern, sonst springt alles */
  if(typing&&innerWidth===lastIW&&innerHeight<lastIH)return;lastIW=innerWidth;lastIH=innerHeight;fitSoon()});
addEventListener('hashchange',fitSoon);
for(const [inp,log] of [['#chatIn','#log'],['#dmIn','#dmLog']])$(inp).addEventListener('focus',()=>{if(innerWidth>700)return;setTimeout(()=>{const l=$(log);l.scrollTop=l.scrollHeight},350)});
new ResizeObserver(()=>{const ae=document.activeElement;if(innerWidth<=700&&ae&&/^(INPUT|TEXTAREA)$/.test(ae.tagName)&&innerHeight<lastIH)return;fitSoon()}).observe(document.body);


/* ==================== Batch 12 ==================== */
/* ---------- Spiele-Rollen ---------- */
const grChip=g=>`<span class="gchip" style="background:${esc(g.color||'#7c5cff')}">@${esc(g.name)}</span>`;
let grDraft=null;
function renderGR(){const sec=$('#secGRoles');sec.hidden=!can('manage_groles');if(sec.hidden)return;if(!grDraft)grDraft=structuredClone(gameRoles);
  $('#grList').innerHTML=grDraft.length?grDraft.map(g=>`<div class="bar" data-gr="${esc(g.id)}">${grChip(g)}<span class="meta">${Object.values(rawProfiles).filter(p=>(p.groles||[]).includes(g.id)).length} Mitglieder</span><span style="flex:1"></span><button type="button" class="ghost sm" data-grdel>✕</button></div>`).join(''):'<p class="meta" style="margin:0">Noch keine Spiele-Rollen.</p>'}
async function saveGR(){try{await db.doc('config/gameroles').set({list:grDraft});gameRoles=structuredClone(grDraft);$('#grMsg').textContent='Gespeichert ✓';setTimeout(()=>$('#grMsg').textContent='',2000)}catch(err){fail(err)}}
$('#grAdd').addEventListener('click',()=>{const n=$('#grName').value.trim().replace(/^@/,'').replace(/\s+/g,' ');if(!n)return;if(!/^[\wäöüÄÖÜß.\- ]{2,24}$/.test(n)){$('#grMsg').textContent='2–24 Zeichen: Buchstaben, Zahlen, Leerzeichen, - und _.';return}
  if([...grDraft,...cfg.roles].some(g=>(g.name||'').toLowerCase()===n.toLowerCase())||n.toLowerCase()==='alle'){$('#grMsg').textContent='Den Namen gibt es schon.';return}
  grDraft.push({id:newId(),name:n,color:$('#grColor').value});$('#grName').value='';renderGR();saveGR();log('hat eine Spiele-Rolle angelegt:',null,'@'+n)});
$('#grList').addEventListener('click',e=>{const b=e.target.closest('[data-grdel]');if(!b)return;if(!armed(b,'✕','Löschen?',3000))return;const id=b.closest('[data-gr]').dataset.gr;grDraft=grDraft.filter(g=>g.id!==id);renderGR();saveGR()});
function renderPGroles(){const w=$('#pGrWrap');w.hidden=!gameRoles.length;if(w.hidden||formDirty)return;const cur=rawProfiles[pid()]?.groles||[];
  $('#pGroles').innerHTML=gameRoles.map(g=>`<label><input type="checkbox" value="${esc(g.id)}"${cur.includes(g.id)?' checked':''}><span class="cdot" style="background:${esc(g.color||'#7c5cff')};width:10px;height:10px;border-radius:50%;display:inline-block"></span>${esc(g.name)}</label>`).join('')}

/* ---------- Abzeichen ---------- */
const BADGES=[
 {k:'msgs',e:'💬',n:'Plaudertasche',lv:[10,100,1000],d:'Nachrichten im Chat'},
 {k:'react',e:'❤️',n:'Beliebt',lv:[25,250],d:'Reaktionen bekommen'},
 {k:'voice',e:'🎤',n:'Funker',lv:[10],d:'Sprachnachrichten'},
 {k:'night',e:'🦉',n:'Nachteule',lv:[10],d:'Nachrichten zwischen 0 und 5 Uhr'},
 {k:'early',e:'🐓',n:'Frühaufsteher',lv:[10],d:'Nachrichten zwischen 5 und 8 Uhr'},
 {k:'threads',e:'📝',n:'Themenstarter',lv:[5,25],d:'eigene Forenthemen'},
 {k:'replies',e:'🧠',n:'Helfer',lv:[25,100],d:'Antworten im Forum'},
 {k:'events',e:'🎮',n:'Dabei',lv:[5,25,100],d:'Zusagen zu Events'},
 {k:'lfg',e:'🤝',n:'Teamplayer',lv:[10],d:'Mal bei „Suche Mitspieler“ dabei'},
 {k:'org',e:'📅',n:'Organisator',lv:[5],d:'Events oder Terminfindungen erstellt'},
 {k:'pollsAll',e:'📊',n:'Umfragen-Fan',lv:[5],d:'Umfragen erstellt'},
 {k:'days',e:'⭐',n:['Neuling','Stammgast','Veteran'],lv:[30,182,365],d:'Tage dabei'},
 {k:'gallery',e:'📸',n:'Fotograf',lv:[1,10,50],d:'Galerie-Beiträge'},
 {k:'sessions',e:'🕹️',n:'Zocker',lv:[1,25,100],d:'Sessions im Session-Log'},
 {k:'wiki',e:'📚',n:'Wissensträger',lv:[1,10],d:'Wiki-Seiten angelegt oder bearbeitet'},
 {k:'lvl',e:'🎖️',n:'Aufsteiger',lv:[5,10,20],d:'Level erreicht'},
 {k:'founder',e:'🏆',n:'Gründungsmitglied',lv:[1],d:'Unter den ersten 10 Mitgliedern',flag:1},
 {k:'complete',e:'✨',n:'Vollständig',lv:[1],d:'Profil komplett ausgefüllt (Bild, Bio, Spiele, Plattform)',flag:1}];
const TIER=['',' Bronze',' Silber',' Gold'];
function badgeVals(st,id){return {...st,lvl:xpMap&&id&&xpMap[id]?lvlOf(xpMap[id]):0,pollsAll:(st.polls||0)+(st.tpolls||0),founder:st.rank&&st.rank<=10?1:0,complete:st.complete?1:0}}
function earned(st,id){const v=badgeVals(st,id),out=[];for(const b of BADGES){const val=+v[b.k]||0,t=b.lv.filter(x=>val>=x).length;if(!t)continue;
  const name=Array.isArray(b.n)?b.n[t-1]:b.n+(b.lv.length>1?TIER[b.lv.length===2?t+1:t]:'');const next=b.lv[t];
  out.push({b,t:b.lv.length===2?t+1:t,name,val,next})}return out}
async function loadBadges(id,force){const c=badgeCache[id];if(!sb||(!force&&c&&Date.now()-c.at<5*60e3))return c?.s;
  try{const {data,error}=await sb.rpc('badge_stats',{target:id});if(error)throw error;badgeCache[id]={at:Date.now(),s:data};if(profId===id)renderProfile();return data}catch(err){console.warn(err);badgeCache[id]={at:Date.now(),s:null}}}
function badgesHTML(id){const st=badgeCache[id]?.s;if(!st)return '';const e=earned(st,id);if(!e.length)return '';
  return `<div class="badges">${e.map(x=>`<button type="button" class="badge t${x.t}" data-badge="${esc(x.b.k)}" title="${esc(x.name)}">${x.b.e} ${esc(x.name)}</button>`).join('')}</div>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-badge]');if(!b||!profId)return;const x=earned(badgeCache[profId]?.s||{},profId).find(y=>y.b.k===b.dataset.badge);if(!x)return;
  status(`${x.b.e} ${x.name}: ${x.b.d}${x.b.flag?'':' – '+x.val}${x.next?` · Nächste Stufe bei ${x.next}`:x.b.flag?'':' · Höchste Stufe erreicht'}`);setTimeout(()=>status(''),5000)});

/* ---------- Suche Mitspieler ---------- */
const lfgActive=l=>(l.until||0)>Date.now();
const lfgFull=l=>(l.joined||[]).length>=(l.slots||1);
function renderLfg(){if(curView()!=='mitspieler')return;const now=Date.now();
  const list=lfgs.filter(l=>lfgActive(l)&&(!lfgFull(l)||l.by===me||(l.joined||[]).includes(me))).sort((a,b)=>(a.when||a.t)-(b.when||b.t));
  $('#lfgNew').hidden=!can('lfg');
  $('#lfgList').innerHTML=list.length?list.map(l=>{const j=l.joined||[],mine=l.by===me,inn=j.includes(me),full=lfgFull(l),free=Math.max(0,(l.slots||1)-j.length);
    return `<div class="card lfg${full?' full':''}" data-lfg="${esc(l.id)}"><div class="lh">${av(l.by)}<b>${esc(l.game)}</b><span class="meta">${esc(nameOf(l.by))} · ${l.when?'um '+esc(new Date(l.when).toLocaleTimeString('de-DE',{hour:'2-digit',minute:'2-digit'}))+' Uhr':'<b style="color:#19b36b">jetzt</b>'}</span></div>
    ${l.text?`<div>${fmt(l.text)}</div>`:''}
    <div class="slots">${j.map(u=>av(u)).join('')}${'<span class="slot">?</span>'.repeat(free)}<span class="meta">&nbsp;${full?'Voll ✓':`noch ${free} ${free===1?'Platz':'Plätze'} frei`} · Gesuch ${esc(endsIn(l.until))}</span></div>
    <div class="bar">${!mine&&can('lfg')?(inn?'<button type="button" class="ghost sm" data-lfgjoin>Doch nicht</button>':full?'':'<button type="button" class="sm" data-lfgjoin>🙋 Bin dabei</button>'):''}${!mine&&inn||mine?`<button type="button" class="ghost sm" data-lfgdm>💬 Nachricht an ${mine?'Mitspieler':esc(nameOf(l.by))}</button>`:''}${mine||can('moderate')?'<button type="button" class="ghost sm danger" data-lfgdel>Löschen</button>':''}</div></div>`}).join(''):'<p class="empty">Gerade sucht niemand Mitspieler. Starte ein Gesuch!</p>';
  const mx=Math.max(0,...lfgs.filter(lfgActive).map(l=>l.t||0));if(mx)markRead('lfg',mx)}
function renderLfgDot(){const n=can('lfg')?lfgs.filter(l=>lfgActive(l)&&!lfgFull(l)&&l.by!==me&&(l.t||0)>(reads.lfg||0)).length:0;$('#lfgDot').hidden=!n;$('#lfgDot').textContent=n}
/* eigene Vorschlagsliste für das Spiel-Feld */
let sugI=-1,sugFilter=false;
const lfgGameList=()=>{const cnt={};for(const p of Object.values(rawProfiles))for(const g of (p.lib||[]).map(x=>x.n).filter(Boolean))cnt[g]=(cnt[g]||0)+1;for(const g of gameRoles)if(g.name)cnt[g.name]=(cnt[g.name]||0)+1;for(const l of lfgs)if(l.game)cnt[l.game]=(cnt[l.game]||0)+1;
  return Object.keys(cnt).sort((a,b)=>cnt[b]-cnt[a]||a.localeCompare(b))};
function renderSug(){const i=$('#lfgGame'),box=$('#lfgSug'),cur=i.value.trim().toLowerCase(),q=sugFilter?cur:'';
  const list=lfgGameList().filter(g=>!q||g.toLowerCase().includes(q));
  box.hidden=!list.length||document.activeElement!==i;i.setAttribute('aria-expanded',String(!box.hidden));if(sugI>=list.length)sugI=list.length-1;
  box.innerHTML=list.map((g,k)=>`<button type="button" role="option" class="${k===sugI?'on':''}${g.toLowerCase()===cur?' cur':''}" data-sug="${esc(g)}" aria-selected="${k===sugI}">🎮 ${esc(g)}${g.toLowerCase()===cur?' <span style="margin-left:auto">✓</span>':''}</button>`).join('')}
$('#lfgGame').addEventListener('input',()=>{sugI=-1;sugFilter=true;renderSug()});
$('#lfgGame').addEventListener('focus',()=>{sugI=-1;sugFilter=false;renderSug()});
$('#lfgGame').addEventListener('click',()=>{if($('#lfgSug').hidden){sugFilter=false;renderSug()}});
$('#lfgGame').addEventListener('blur',()=>setTimeout(()=>{$('#lfgSug').hidden=true;$('#lfgGame').setAttribute('aria-expanded','false')},150));
$('#lfgGame').addEventListener('keydown',e=>{const box=$('#lfgSug');if(box.hidden)return;const n=box.children.length;
  if(e.key==='ArrowDown'){e.preventDefault();sugI=(sugI+1)%n;renderSug()}else if(e.key==='ArrowUp'){e.preventDefault();sugI=(sugI-1+n)%n;renderSug()}
  else if(e.key==='Enter'&&sugI>=0){e.preventDefault();$('#lfgGame').value=box.children[sugI].dataset.sug;box.hidden=true}else if(e.key==='Escape'){box.hidden=true}});
$('#lfgSug').addEventListener('mousedown',e=>e.preventDefault());
$('#lfgSug').addEventListener('click',e=>{const b=e.target.closest('[data-sug]');if(!b)return;$('#lfgGame').value=b.dataset.sug;$('#lfgSug').hidden=true;$('#lfgSlots').focus()});
$('#lfgNew').addEventListener('click',()=>{const f=$('#lfgForm');f.hidden=!f.hidden;if(!f.hidden)$('#lfgGame').focus()});
$('#lfgCancel').addEventListener('click',()=>{$('#lfgForm').reset();$('#lfgTime').hidden=true;$('#lfgForm').hidden=true});
$('#lfgWhen').addEventListener('change',e=>{$('#lfgTime').hidden=e.target.value!=='time';if(!$('#lfgTime').hidden){const d=new Date(Date.now()+30*60e3);$('#lfgTime').value=pad(d.getHours())+':'+pad(Math.floor(d.getMinutes()/15)*15)}});
$('#lfgForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('lfg'))return;const game=$('#lfgGame').value.trim();if(!game)return;
  let when=0;if($('#lfgWhen').value==='time'){const [h,mi]=($('#lfgTime').value||'').split(':').map(Number);if(isNaN(h)){$('#lfgMsg').textContent='Bitte Uhrzeit wählen.';return}const d=new Date();d.setHours(h,mi||0,0,0);if(d.getTime()<Date.now()-15*60e3)d.setDate(d.getDate()+1);when=d.getTime()}
  const t=Date.now(),until=Math.max(t+(+$('#lfgExp').value),when?when+60*60e3:0);
  try{await db.doc('lfg/'+newId()).set({by:me,game,slots:+$('#lfgSlots').value,when,text:$('#lfgText').value.trim(),until,t,joined:[]});$('#lfgForm').reset();$('#lfgTime').hidden=true;$('#lfgForm').hidden=true}catch(err){fail(err)}});
$('#lfgList').addEventListener('click',async e=>{const c=e.target.closest('[data-lfg]');if(!c)return;const l=lfgs.find(x=>x.id===c.dataset.lfg);if(!l)return;
  if(e.target.closest('[data-lfgjoin]')){const j=l.joined||[],nj=j.includes(me)?j.filter(u=>u!==me):[...j,me];try{await db.doc('lfg/'+l.id).update({joined:nj});l.joined=nj;renderLfg()}catch(err){fail(err)}return}
  if(e.target.closest('[data-lfgdm]')){location.hash='nachrichten';setTimeout(()=>openDm(l.by===me?(l.joined||[])[0]||l.by:l.by),60);return}
  const d=e.target.closest('[data-lfgdel]');if(d){if(!armed(d,'Löschen','Wirklich?',3000))return;try{await db.doc('lfg/'+l.id).delete();lfgs=lfgs.filter(x=>x.id!==l.id);renderLfg()}catch(err){fail(err)}}});

/* ---------- Terminfindung ---------- */
const ftVal={y:'✅',m:'🤔',n:'❌'};
function ftRow(){const d=new Date(Date.now()+864e5);return `<div class="two" data-fto><input type="date" value="${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}" aria-label="Datum"><input type="time" value="20:00" aria-label="Uhrzeit"></div>`}
$('#ftBtn').addEventListener('click',()=>{const f=$('#ftForm');f.hidden=!f.hidden;if(!f.hidden&&!$('#ftOpts').children.length)$('#ftOpts').innerHTML=ftRow()+ftRow()+ftRow()});
$('#ftAdd').addEventListener('click',()=>{if($('#ftOpts').children.length<8)$('#ftOpts').insertAdjacentHTML('beforeend',ftRow())});
$('#ftCancel').addEventListener('click',()=>{$('#ftForm').reset();$('#ftOpts').innerHTML='';$('#ftForm').hidden=true});
$('#ftForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('events_create'))return;
  const opts=[...new Set([...$('#ftOpts').querySelectorAll('[data-fto]')].map(r=>{const [d,t]=[...r.querySelectorAll('input')].map(i=>i.value);if(!d||!t)return 0;return new Date(d+'T'+t).getTime()}).filter(x=>x>Date.now()-36e5))].sort((a,b)=>a-b);
  if(opts.length<2){$('#ftMsg').textContent='Bitte mindestens zwei Termine in der Zukunft angeben.';return}
  try{await db.doc('findtime/'+newId()).set({by:me,title:$('#ftTitle').value.trim(),game:$('#ftGame').value.trim(),opts,votes:{},t:Date.now()});$('#ftForm').reset();$('#ftOpts').innerHTML='';$('#ftForm').hidden=true;$('#ftMsg').textContent=''}catch(err){fail(err)}});
const ftScore=(f,i)=>{let y=0,m=0,n=0;for(const u in f.votes||{}){const v=f.votes[u]?.[i];if(v==='y')y++;else if(v==='m')m++;else if(v==='n')n++}return {y,m,n,s:y+m*.5}};
function renderFT(){const el=$('#ftList');if(!el)return;$('#ftBtn').hidden=!can('events_create');
  const list=findtimes.filter(f=>!f.closed||(f.closed.t||0)>Date.now()-3*864e5).filter(f=>f.closed||Math.max(...(f.opts||[0]))>Date.now()-864e5).sort((a,b)=>b.t-a.t);
  el.innerHTML=list.map(f=>{const sc=(f.opts||[]).map((_,i)=>ftScore(f,i)),best=Math.max(0,...sc.map(x=>x.s)),mine=f.votes?.[me]||{},own=f.by===me,cl=!!f.closed,voters=Object.keys(f.votes||{}).length;
    return `<div class="card ft" data-ft="${esc(f.id)}"><div class="bar"><b>🗳️ ${esc(f.title)}</b>${f.game?`<span class="chip">${esc(f.game)}</span>`:''}<span class="meta">von ${esc(nameOf(f.by))} · ${voters} ${voters===1?'Antwort':'Antworten'}</span></div>
    ${cl?`<div class="playing">✓ Festgelegt: ${esc(new Date(f.opts[f.closed.i]).toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}))} Uhr – steht im Kalender</div>`:''}
    <table><tbody>${(f.opts||[]).map((o,i)=>`<tr class="${!cl&&best&&sc[i].s===best?'best':''}"><td>${esc(new Date(o).toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}))}</td><td class="sc" title="${esc(Object.keys(f.votes||{}).filter(u=>f.votes[u]?.[i]==='y').map(nameOf).join(', '))}">✅${sc[i].y} 🤔${sc[i].m} ❌${sc[i].n}</td><td>${cl?'':`<span class="vb">${['y','m','n'].map(v=>`<button type="button" class="${mine[i]===v?'on':''}" data-ftv="${i}:${v}" aria-label="${v==='y'?'Passt':v==='m'?'Vielleicht':'Passt nicht'}">${ftVal[v]}</button>`).join('')}</span>`}</td>${own&&!cl?`<td><button type="button" class="ghost sm" data-ftpick="${i}">Als Event</button></td>`:''}</tr>`).join('')}</tbody></table>
    ${own||can('moderate')?`<div class="bar"><button type="button" class="ghost sm danger" data-ftdel>Löschen</button></div>`:''}</div>`}).join('')}
$('#ftList').addEventListener('click',async e=>{const c=e.target.closest('[data-ft]');if(!c)return;const f=findtimes.find(x=>x.id===c.dataset.ft);if(!f)return;
  const v=e.target.closest('[data-ftv]');if(v){const [i,val]=v.dataset.ftv.split(':'),mine={...(f.votes?.[me]||{})};mine[i]===val?delete mine[i]:mine[i]=val;const votes={...(f.votes||{}),[me]:mine};
    try{await db.doc('findtime/'+f.id).update({votes});f.votes=votes;renderFT()}catch(err){fail(err)}return}
  const pk=e.target.closest('[data-ftpick]');if(pk){if(!armed(pk,'Als Event','Festlegen?',3000))return;const i=+pk.dataset.ftpick,id=newId(),rsvp={};for(const u in f.votes||{}){const x=f.votes[u]?.[i];if(x==='y')rsvp[u]='yes';else if(x==='m')rsvp[u]='maybe'}
    try{await db.doc('events/'+id).set({title:f.title,game:f.game||'',desc:'Aus der Terminfindung',start:f.opts[i],by:me,t:Date.now(),rsvp});await db.doc('findtime/'+f.id).update({closed:{i,event:id,t:Date.now()}});status('Event angelegt ✓');setTimeout(()=>status(''),2500)}catch(err){fail(err)}return}
  const d=e.target.closest('[data-ftdel]');if(d){if(!armed(d,'Löschen','Wirklich?',3000))return;try{await db.doc('findtime/'+f.id).delete();findtimes=findtimes.filter(x=>x.id!==f.id);renderFT()}catch(err){fail(err)}}});

/* ---------- Automod ---------- */
let mySince=0;
const amWords=()=>(Array.isArray(automod.words)?automod.words:[]).map(w=>String(w).trim().toLowerCase()).filter(Boolean);
function amCheck(path,v){if(!v||isAdmin)return;
  if(!can('links')&&(/^(chat|threads|lfg|findtime)\//.test(path)||/^(inbox|groups)\/[^/]+\/m\//.test(path))){const t=[v.text,v.title,v.body,v.game].filter(Boolean).join(' ');if(/(https?:\/\/|www\.)/i.test(t))throw new Error('Du darfst keine Links posten.')}
  if(can('automod_bypass'))return;if(!/^(chat|threads|lfg|findtime)\//.test(path)&&!/^inbox\/[^/]+\/m\//.test(path)&&!/^groups\/[^/]+\/m\//.test(path))return;
  if(/^inbox\//.test(path)&&path.split('/')[1]===me)return;
  const txt=[v.text,v.title,v.body,v.game,v.poll?.q].filter(Boolean).join(' ');if(!txt)return;const lo=txt.toLowerCase();
  const hit=amWords().find(w=>lo.includes(w));if(hit){if(automod.autoWarn)sb?.rpc('automod_hit',{word:lo}).then(()=>{});throw new Error('Deine Nachricht enthält ein gesperrtes Wort und wurde nicht gesendet.')}
  const days=+automod.linkDays||0;if(days&&/https?:\/\/|www\./i.test(txt)&&mySince&&Date.now()-mySince<days*864e5)throw new Error(`Neue Mitglieder dürfen in den ersten ${days} Tagen keine Links posten.`)}
function renderAM(){const sec=$('#secAM');sec.hidden=!can('automod_config');if(sec.hidden||sec.contains(document.activeElement))return;
  $('#amWords').value=(automod.words||[]).join('\n');$('#amDays').value=automod.linkDays||0;$('#amWarn').checked=!!automod.autoWarn}
$('#amSave').addEventListener('click',async()=>{const v={words:[...new Set($('#amWords').value.split(/[\n,]/).map(w=>w.trim()).filter(Boolean))].slice(0,300),linkDays:Math.max(0,Math.min(365,+$('#amDays').value||0)),autoWarn:$('#amWarn').checked};
  try{await db.doc('config/automod').set(v);automod=v;$('#amMsg').textContent='Gespeichert ✓';log('hat den Wortfilter geändert');setTimeout(()=>$('#amMsg').textContent='',2000)}catch(err){fail(err)}});

/* ---------- Wartungsmodus ---------- */
let maintWas=null;
function renderMaint(){const on=!!maint.on,mAcc=isAdmin||(!!roleOf(me)?.perms?.maint_access&&!banned[me]);if(maintWas&&!on&&me&&!mAcc){location.reload();return}maintWas=on;$('#maintOv').hidden=!(on&&me&&!mAcc);$('#maintTxt').textContent=maint.text||'Wir sind gleich zurück.';$('#maintBar').hidden=!(on&&mAcc);
  const sec=$('#secMaint');sec.hidden=!can('maint_toggle');if(sec.hidden||sec.contains(document.activeElement))return;$('#mtOn').checked=on;$('#mtText').value=maint.text||''}
$('#mtSave').addEventListener('click',async()=>{const v={on:$('#mtOn').checked,text:$('#mtText').value.trim()};try{await db.doc('config/maint').set(v);maint=v;renderMaint();log(v.on?'hat den Wartungsmodus eingeschaltet':'hat den Wartungsmodus ausgeschaltet');$('#mtMsg').textContent='Gespeichert ✓';setTimeout(()=>$('#mtMsg').textContent='',2000)}catch(err){fail(err)}});


/* ==================== Gaming-Accounts ==================== */
const ACCS=[['steam','Steam'],['psn','PlayStation'],['xbox','Xbox'],['switch','Nintendo'],['epic','Epic Games'],['bnet','Battle.net'],['riot','Riot ID'],['ea','EA'],['ubi','Ubisoft'],['discord','Discord']];
function renderAccEd(a){const el=$('#pAccs');if(!el||el.contains(document.activeElement))return;el.innerHTML=ACCS.map(([k,l])=>`<label style="font-size:14px">${l}<input data-acc="${k}" maxlength="60" value="${esc(a[k]||'')}" placeholder="${l}-Name" autocomplete="off"></label>`).join('')}
const accHTML=p=>{const a=p?.acc||{},l=ACCS.filter(([k])=>a[k]);return l.length?`<div class="accs">${l.map(([k,n])=>`<span class="acc"><span class="meta">${n}</span> <b>${esc(a[k])}</b><button type="button" class="ghost" data-copy="${esc(a[k])}" aria-label="${n}-Name von ${esc(p.tag||'')} kopieren">Kopieren</button></span>`).join('')}</div>`:''};
document.addEventListener('click',async e=>{const b=e.target.closest('[data-copy]');if(!b)return;e.stopPropagation();e.preventDefault();
  try{await navigator.clipboard.writeText(b.dataset.copy);const t=b.textContent;b.textContent='Kopiert ✓';setTimeout(()=>b.textContent=t,1500)}catch(_){status('Kopieren war nicht möglich.')}},true);

/* ==================== Level & Aktivitätspunkte ==================== */
let xpMap=null,xpT=0,xpBusy=false;
const lvlOf=x=>Math.floor(Math.sqrt((x||0)/50))+1,lvlXp=l=>50*(l-1)**2;
async function loadXP(force){if(!sb||!me||xpBusy||(!force&&xpMap&&Date.now()-xpT<120e3))return;xpBusy=true;
  try{const {data,error}=await sb.rpc('xp_board');if(error)throw error;xpMap=data||{};xpT=Date.now();renderProfile();renderStats();renderMembers();paintFrameSel()}catch(e){console.warn('XP',e)}finally{xpBusy=false}}
const lvlChip=id=>xpMap&&xpMap[id]?` <span class="lvl" title="${xpMap[id]} Punkte">Lv ${lvlOf(xpMap[id])}</span>`:'';
function xpBlock(id){if(!xpMap)return '';const x=xpMap[id]||0,l=lvlOf(x),a=lvlXp(l),b=lvlXp(l+1),pc=Math.round((x-a)/(b-a)*100);
  return `<div><div class="meta"><span class="lvl">Level ${l}</span> · ${x.toLocaleString('de-DE')} Punkte · noch ${(b-x).toLocaleString('de-DE')} bis Level ${l+1}</div><div class="xpbar" role="progressbar" aria-valuenow="${pc}" aria-valuemin="0" aria-valuemax="100" aria-label="Fortschritt zu Level ${l+1}"><i style="width:${pc}%"></i></div></div>`}
function renderRank(){const el=$('#rankList');if(!el)return;if(!xpMap){el.innerHTML='<p class="meta">Lädt …</p>';loadXP();return}
  const list=Object.entries(xpMap).filter(([id])=>profiles[id]).sort((a,b)=>b[1]-a[1]).slice(0,20);
  el.innerHTML=list.length?list.map(([id,x],i)=>`<div class="drow"><b style="width:28px;text-align:end">${i<3?['🥇','🥈','🥉'][i]:i+1+'.'}</b>${av(id)}<span class="dt"><span class="nml" data-prof="${esc(id)}">${esc(nameOf(id))}</span> <span class="lvl">Lv ${lvlOf(x)}</span></span><span class="meta">${x.toLocaleString('de-DE')} Punkte</span></div>`).join(''):'<p class="meta" style="margin:0">Noch keine Punkte.</p>'}

/* ==================== Galerie ==================== */
let gallery=[],galF='',galFile=null;
function galItems(){const own=gallery.map(g=>({...g,src:'g'}));
  const chat=msgs.filter(m=>m.img&&!m.spoil&&!m.sys).map(m=>({id:'c'+m.id,mid:m.id,img:m.img,by:m.by,t:m.t,ch:m.ch,src:'c'}));
  return [...own,...chat].sort((a,b)=>(b.t||0)-(a.t||0))}
function renderGallery(){if(curView()!=='galerie')return;$('#galNew').hidden=!can('gallery_post');
  const games=[...new Set(gallery.map(g=>(g.game||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  if(galF&&galF!=='__chat'&&!games.includes(galF))galF='';
  if(!$('#galGame').matches(':focus'))$('#gameNames').innerHTML=[...new Set([...crewGames().map(g=>g.n),...games])].map(n=>`<option value="${esc(n)}">`).join('');
  $('#galFilter').innerHTML=[['','Alle'],...games.map(g=>[g,'🎮 '+g]),['__chat','💬 Aus dem Chat']].map(([v,l])=>`<button type="button" class="chip${galF===v?' on':''}" data-galf="${esc(v)}" aria-pressed="${galF===v}">${esc(l)}</button>`).join('');
  const list=galItems().filter(x=>!galF||(galF==='__chat'?x.src==='c':x.src==='g'&&(x.game||'').trim()===galF));
  $('#galGrid').innerHTML=list.length?list.map(x=>{const del=x.src==='g'&&(x.by===me||(can('moderate')&&outr(x.by)));
    const head=x.img?`<img ${bsrc(x.img)} alt="${esc(x.title||'Screenshot')}" loading="lazy" data-zoom>`:`<a class="clip" href="${esc(x.url)}" target="_blank" rel="noopener noreferrer" aria-label="Clip ${esc(x.title||'')} öffnen">▶</a>`;
    const ch=x.src==='c'?(channels.find(c=>c.id===(x.ch||'allgemein'))?.name||x.ch||'allgemein'):'';
    return `<div class="gitem">${head}<div class="gi">${x.title?`<b title="${esc(x.title)}">${esc(x.title)}</b>`:''}<span class="meta">${x.game?'🎮 '+esc(x.game)+' · ':''}${ch?'#'+esc(ch)+' · ':''}<span class="nml" data-prof="${esc(x.by)}">${esc(nameOf(x.by))}</span> · ${esc(when(x.t))}</span>
      <div class="bar" style="gap:6px">${x.src==='c'?`<button type="button" class="ghost sm" data-galjump="${esc(x.mid)}">Im Chat zeigen</button>`:''}${del?`<button type="button" class="ghost sm" data-galdel="${esc(x.id)}">Löschen</button>`:''}</div></div></div>`}).join('')
    :`<p class="empty">${galF==='__chat'?'Im Chat wurden zuletzt keine Bilder geteilt.':'Noch nichts da – lade den ersten Screenshot hoch!'}</p>`}
$('#galNew').addEventListener('click',()=>{const f=$('#galForm');f.hidden=!f.hidden;if(!f.hidden)$('#galTitle').focus()});
$('#galCancel').addEventListener('click',()=>{$('#galForm').hidden=true;$('#galForm').reset();galFile=null;$('#galFileName').textContent='';$('#galMsg').textContent=''});
$('#galFile').addEventListener('change',e=>{galFile=e.target.files[0]||null;$('#galFileName').textContent=galFile?galFile.name:''});
$('#galForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('gallery_post'))return;const url=$('#galUrl').value.trim(),msg=$('#galMsg');
  if(!galFile&&!/^https:\/\/\S{4,}$/.test(url)){msg.textContent='Wähle einen Screenshot oder gib einen Link an, der mit https:// beginnt.';return}
  const b=e.target.querySelector('button');b.disabled=true;msg.textContent=galFile?'Lädt hoch …':'Speichert …';
  try{const img=galFile?await upload(galFile,1920):null;
    await db.doc('gallery/'+newId()).set({by:me,t:Date.now(),title:$('#galTitle').value.trim(),game:$('#galGame').value.trim(),...(img?{img}:{url})});
    e.target.reset();galFile=null;$('#galFileName').textContent='';$('#galForm').hidden=true;msg.textContent='';status('In der Galerie ✓');setTimeout(()=>status(''),2500);xpMap&&loadXP(true)}
  catch(err){msg.textContent=String(err?.message||err)}finally{b.disabled=false}});
$('#galFilter').addEventListener('click',e=>{const b=e.target.closest('[data-galf]');if(!b)return;galF=b.dataset.galf;renderGallery()});
$('#galGrid').addEventListener('click',async e=>{const d=e.target.closest('[data-galdel]');
  if(d){if(!armed(d,'Löschen','Wirklich löschen?',3000))return;try{await db.doc('gallery/'+d.dataset.galdel).delete();gallery=gallery.filter(x=>x.id!==d.dataset.galdel);renderGallery()}catch(err){fail(err)}return}
  const j=e.target.closest('[data-galjump]');if(j){const m=msgs.find(x=>x.id===j.dataset.galjump);if(m)goToMsg(m.id,m.ch,m.t)}});

/* ==================== Admin-Dashboard (Teil 2) ==================== */
let dashData=null,dashT=0,dashBusy=false;
async function loadDash(){if(dashBusy||!sb)return;dashBusy=true;try{const {data,error}=await sb.rpc('dash_stats');if(error)throw error;dashData=data;dashT=Date.now()}catch(e){console.warn('Dashboard',e);dashData={err:1};dashT=Date.now()}finally{dashBusy=false}renderDash2()}
const fmtB=b=>b>=1e9?(b/1e9).toLocaleString('de-DE',{maximumFractionDigits:2})+' GB':b>=1e6?(b/1e6).toLocaleString('de-DE',{maximumFractionDigits:1})+' MB':Math.round(b/1e3)+' KB';
function renderDash2(){if(!$('#dashAct'))return;if(!dashData||Date.now()-dashT>60e3)loadDash();const D=dashData;
  if(D&&!D.err){const days=D.days||[],mx=Math.max(1,...days.flatMap(d=>[d.msg,d.forum]));const wd=['So','Mo','Di','Mi','Do','Fr','Sa'];
    $('#dashAct').innerHTML=`<div class="dchart" role="img" aria-label="Nachrichten und Forenbeiträge pro Tag">${days.map(d=>{const dt=new Date(d.d+'T12:00');return `<div class="col" title="${esc(dt.toLocaleDateString('de-DE'))}: ${d.msg} Nachrichten, ${d.forum} Forenbeiträge, ${d.users} aktiv"><div class="bars"><i style="height:${d.msg/mx*100}%;background:var(--acc)"></i><i style="height:${d.forum/mx*100}%;background:#2e9cff"></i></div><span>${wd[dt.getDay()]}</span><span>👤${d.users}</span></div>`}).join('')}</div>
      <div class="meta" style="display:flex;gap:14px;margin-top:8px"><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:var(--acc)"></i> Chat (${days.reduce((a,d)=>a+d.msg,0)})</span><span><i style="display:inline-block;width:10px;height:10px;border-radius:3px;background:#2e9cff"></i> Forum (${days.reduce((a,d)=>a+d.forum,0)})</span><span>👤 aktive Mitglieder</span></div>`;
    const st=D.storage||{},pct=Math.min(100,Math.round((st.bytes||0)/1e9*100));
    $('#dashMem').innerHTML=`<div class="drow"><span class="dt">Neu freigeschaltet</span><b>${D.newMembers||0}</b></div><div class="drow"><span class="dt">Konten gelöscht</span><b>${D.deleted||0}</b></div>
      <div class="drow" style="display:grid;gap:6px"><span class="dt">Speicher für Bilder & Sprachnachrichten</span><div class="xpbar"><i style="width:${pct}%;${pct>80?'background:#e5484d':''}"></i></div><span class="meta">${fmtB(st.bytes||0)} von 1 GB (${pct} %) · ${st.files||0} Dateien</span></div>`;
    const chN=id=>channels.find(c=>c.id===id)?.name||id;
    $('#dashTopCh').innerHTML=(D.topCh||[]).length?D.topCh.map(x=>`<div class="drow"><span class="dt"># ${esc(chN(x.ch))}</span><b>${x.n}</b></div>`).join(''):'<p class="meta" style="margin:0">Keine Nachrichten.</p>';
    $('#dashTopU').innerHTML=(D.topUsers||[]).length?D.topUsers.map(x=>`<div class="drow">${av(x.id)}<span class="dt"><span class="nml" data-prof="${esc(x.id)}">${esc(nameOf(x.id))}</span></span><b>${x.n}</b></div>`).join(''):'<p class="meta" style="margin:0">Keine Aktivität.</p>';
    $('#dashMfa').innerHTML=(D.mfa||[]).length?D.mfa.map(x=>`<div class="drow">${av(x.id)}<span class="dt">${esc(nameOf(x.id))}</span>${x.on?'<span style="color:#19b36b;font-weight:700">✓ Aktiv</span>':'<span style="color:#e5a50a;font-weight:700">Nicht eingerichtet</span>'}</div>`).join('')+'<p class="meta" style="margin:6px 0 0">Gezeigt werden alle mit Moderations- oder Verwaltungsrechten.</p>':'<p class="meta" style="margin:0">—</p>'}
  else if(D?.err){for(const k of ['#dashAct','#dashMem'])$(k).innerHTML='<p class="meta">Konnte nicht geladen werden.</p>'}
  const q=[];if(can('announce'))q.push(`<button type="button" class="ghost sm" data-goto="inhalte">📣 Ankündigung schreiben</button>`);
  if(can('maint_toggle'))q.push(`<button type="button" class="ghost sm${maint.on?' danger':''}" id="dashMaint">🛠️ Wartungsmodus ${maint.on?'ausschalten':'einschalten'}</button>`);
  if(can('invite'))q.push(`<button type="button" class="ghost sm" data-goto="mitglieder">✉️ Einladung erstellen</button>`);
  if(can('manage_roles'))q.push(`<button type="button" class="ghost sm" data-goto="rollen">🛡️ Rollen & Rechte</button>`);
  if(can('backup'))q.push(`<button type="button" class="ghost sm" data-goto="system">💾 Sicherung</button>`);
  $('#dashQuick').innerHTML=q.length?`<div class="bar">${q.join('')}</div>`:'<p class="meta" style="margin:0">Keine Schnellaktionen für deine Rolle.</p>'}
document.addEventListener('click',async e=>{const b=e.target.closest('#dashMaint');if(!b||!can('maint_toggle'))return;if(!armed(b,b.textContent,maint.on?'Wirklich ausschalten?':'Wirklich einschalten?',3000))return;
  const v={on:!maint.on,text:maint.text||''};try{await db.doc('config/maint').set(v);maint=v;log(v.on?'hat den Wartungsmodus eingeschaltet':'hat den Wartungsmodus ausgeschaltet');renderMaint();renderDash()}catch(err){fail(err)}});


/* ==================== Verfügbarkeit ==================== */
const WD=['So','Mo','Di','Mi','Do','Fr','Sa'],WORD=[1,2,3,4,5,6,0];
const hm=t=>String(t||'').replace(/:00$/,'');
function renderAvailEd(a){const el=$('#pAvail');if(!el||el.contains(document.activeElement))return;
  el.innerHTML=WORD.map(d=>{const v=a[d],on=Array.isArray(v);return `<div class="avrow"><label><input type="checkbox" data-avd="${d}"${on?' checked':''}> ${WD[d]}</label><input type="time" data-avf="${d}" value="${esc(on?v[0]:'20:00')}" aria-label="${WD[d]} von"${on?'':' disabled'}><span class="meta">bis</span><input type="time" data-avt="${d}" value="${esc(on?v[1]:'23:00')}" aria-label="${WD[d]} bis"${on?'':' disabled'}></div>`}).join('')}
$('#pAvail').addEventListener('change',e=>{const c=e.target.closest('[data-avd]');if(!c)return;const d=c.dataset.avd;$(`[data-avf="${d}"]`).disabled=!c.checked;$(`[data-avt="${d}"]`).disabled=!c.checked});
function readAvail(){const o={};for(const c of document.querySelectorAll('#pAvail [data-avd]'))if(c.checked){const d=c.dataset.avd,f=$(`[data-avf="${d}"]`).value,t=$(`[data-avt="${d}"]`).value;if(f&&t)o[d]=[f,t]}return o}
const availToday=p=>{const v=p?.avail?.[new Date().getDay()];return Array.isArray(v)?`${hm(v[0])}–${hm(v[1])} Uhr`:''};
function availSum(a){if(!a)return '';const parts=[];let run=null;
  for(const d of WORD){const v=a[d],k=Array.isArray(v)?v.join('-'):'';
    if(k&&run&&run.k===k)run.to=d;else{if(run)parts.push(run);run=k?{k,from:d,to:d,v}:null}}
  if(run)parts.push(run);
  return parts.map(r=>`${WD[r.from]}${r.to!==r.from?'–'+WD[r.to]:''} ${hm(r.v[0])}–${hm(r.v[1])}`).join(' · ')+(parts.length?' Uhr':'')}

/* ==================== Level-Aufstieg: Einstellung ==================== */
function renderLvlCfg(){if(!$('#lvlOn')||$('#secLvl').contains(document.activeElement))return;$('#lvlOn').checked=lvlCfg.on!==false;
  const vis=channels.filter(c=>!c.archived&&!(c.roles||[]).length&&!(c.users||[]).length);
  $('#lvlCh').innerHTML=`<option value="">Automatisch (erster öffentlicher Kanal)</option>`+vis.map(c=>`<option value="${esc(c.id)}"${lvlCfg.ch===c.id?' selected':''}># ${esc(c.name)}</option>`).join('')}
$('#lvlSave').addEventListener('click',async()=>{if(!can('site_settings'))return;const v={on:$('#lvlOn').checked,ch:$('#lvlCh').value};
  try{await db.doc('config/levelup').set(v);lvlCfg=v;$('#lvlMsg').textContent='Gespeichert ✓';log(v.on?'hat Level-Aufstiegsmeldungen eingeschaltet':'hat Level-Aufstiegsmeldungen ausgeschaltet')}catch(err){fail(err)}});

/* ==================== Automatische Sicherungen ==================== */
let autoBk=null,autoBkT=0;
async function loadAutoBk(force){if(!can('backup')||!sb||(!force&&autoBk&&Date.now()-autoBkT<60e3)){renderAutoBk();return}
  try{const {data,error}=await sb.rpc('list_backups');if(error)throw error;autoBk=data||[];autoBkT=Date.now()}catch(e){console.warn(e);autoBk=null}renderAutoBk()}
function renderAutoBk(){const el=$('#autoBk');if(!el)return;if(autoBk===null){el.innerHTML='<p class="meta" style="margin:0">Konnte nicht geladen werden.</p>';return}
  el.innerHTML=autoBk.length?autoBk.map(b=>`<div class="drow"><span class="dt">${esc(new Date(b.t).toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}))}<span class="meta" style="display:block">${b.n} Einträge · ${fmtB(b.size)}</span></span><button type="button" class="ghost sm" data-bkdl="${b.id}">Herunterladen</button></div>`).join('')
    :'<p class="meta" style="margin:0">Noch keine – die erste entsteht heute Nacht.</p>'}
$('#autoBk').addEventListener('click',async e=>{const b=e.target.closest('[data-bkdl]');if(!b||!can('backup'))return;b.disabled=true;const t=b.textContent;b.textContent='Lädt …';
  try{const {data,error}=await sb.rpc('get_backup',{bid:+b.dataset.bkdl});if(error)throw error;const info=autoBk.find(x=>x.id==b.dataset.bkdl);
    const blob=new Blob([JSON.stringify(data,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`squad-hub-sicherung-${dk(new Date(info?.t||Date.now()))}-auto.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
    log('hat eine automatische Sicherung heruntergeladen')}catch(err){fail(err)}b.disabled=false;b.textContent=t});


/* ==================== Sticker ==================== */
async function sendSticker(target,n){if(!need()||!can('stickers_use'))return;const pl={text:'',stk:n};
  try{if(target==='chatIn'){if(!can('chat_write')||!curCh)return;await db.doc('chat/'+newId()).set({...pl,by:me,t:Date.now(),ch:curCh,men:[]})}
    else if(target==='thIn'){const root=findMsg(curTh);if(!root||!can('chat_write'))return;await db.doc('chat/'+newId()).set({...pl,by:me,t:Date.now(),ch:root.ch||'allgemein',th:curTh,men:[]})}
    else if(target==='dmIn'){if(dmGroup)await sendGroup(dmGroup,pl);else if(dmPeer)await sendDm(dmPeer,pl)}}catch(err){fail(err)}}
function renderStickerAdm(){const el=$('#stkList');if(!el)return;el.innerHTML=stickers.length?stickers.map(st=>`<span class="chip" style="display:inline-flex;gap:6px;align-items:center"><img ${bsrc(st.img)} alt="" style="width:36px;height:36px;object-fit:contain"> :${esc(st.n)}: <button type="button" class="ghost sm" data-stkdel="${esc(st.n)}" aria-label="Sticker :${esc(st.n)}: löschen">✕</button></span>`).join(''):'<span class="meta">Noch keine Sticker.</span>'}
$('#stkAdd').addEventListener('click',async()=>{if(!can('stickers_manage'))return;const n=$('#stkName').value.trim().toLowerCase(),f=$('#stkFile').files[0],msg=$('#stkMsg');
  if(!/^[a-z][a-z0-9_]{1,23}$/.test(n)){msg.textContent='Name: 2–24 Zeichen, nur a–z, 0–9 und _.';return}if(stickers.some(x=>x.n===n)){msg.textContent='Den Namen gibt es schon.';return}if(!f){msg.textContent='Bitte ein Bild wählen.';return}
  msg.textContent='Lädt hoch …';try{const img=await upload(f,320);const list=[...stickers,{n,img}];await db.doc('config/stickers').set({list});stickers=list;$('#stkName').value='';$('#stkFile').value='';msg.textContent=`:${n}: hinzugefügt ✓`;renderStickerAdm();log('hat einen Sticker hinzugefügt','',`:${n}:`)}catch(err){msg.textContent=String(err?.message||err)}});
$('#stkList').addEventListener('click',async e=>{const b=e.target.closest('[data-stkdel]');if(!b||!can('stickers_manage'))return;if(!armed(b,'✕','Löschen?',3000))return;
  const list=stickers.filter(x=>x.n!==b.dataset.stkdel);try{await db.doc('config/stickers').set({list});stickers=list;renderStickerAdm()}catch(err){fail(err)}});

/* ==================== Spiele: Unter-Reiter ==================== */
let gTab='lib';
function renderGTab(){const ok={lib:true,rel:can('releases_view'),ses:can('sessions_view'),wish:can('wish'),clips:can('clips_view'),todo:can('todos'),srv:can('servers_view')};if(!ok[gTab])gTab='lib';
  for(const b of document.querySelectorAll('#gTabs [data-gtab]')){b.hidden=!ok[b.dataset.gtab];b.classList.toggle('on',b.dataset.gtab===gTab);b.setAttribute('aria-pressed',b.dataset.gtab===gTab)}
  $('#gtLib').hidden=gTab!=='lib';$('#gtRel').hidden=gTab!=='rel';$('#gtSes').hidden=gTab!=='ses';$('#gtWish').hidden=gTab!=='wish';$('#gtClips').hidden=gTab!=='clips';$('#gtTodo').hidden=gTab!=='todo';$('#gtSrv').hidden=gTab!=='srv';
  if(gTab==='wish')renderWish();if(gTab==='clips')renderClips();if(gTab==='todo')renderTodos();if(gTab==='srv')renderServers();
  if(gTab==='rel')renderReleases();if(gTab==='ses')renderSessions();if(gTab==='lib')renderGames()}
$('#gTabs').addEventListener('click',e=>{const b=e.target.closest('[data-gtab]');if(!b)return;gTab=b.dataset.gtab;renderGTab()});

/* ==================== Release-Countdown ==================== */
const daysTo=ds=>{const t=new Date();t.setHours(0,0,0,0);return Math.round((new Date(ds+'T00:00')-t)/864e5)};
function renderReleases(){if(curView()!=='spiele'||gTab!=='rel')return;$('#relForm').hidden=!can('releases_edit');const fav=prefs.rel||[];
  const up=releases.filter(r=>daysTo(r.date)>=0).sort((a,b)=>a.date.localeCompare(b.date)),past=releases.filter(r=>daysTo(r.date)<0&&daysTo(r.date)>-31).sort((a,b)=>b.date.localeCompare(a.date));
  const row=r=>{const d=daysTo(r.date),f=fav.includes(r.id),del=r.by===me||(can('releases_edit')&&outr(r.by));
    return `<div class="card cbox relc" style="margin-bottom:8px"><div class="cd">${d>0?d:d===0?'🎉':'✓'}<small>${d>1?'Tage':d===1?'Tag':d===0?'Heute!':'erschienen'}</small></div><div style="flex:1;min-width:0"><b>${esc(r.title)}</b><div class="meta">${esc(new Date(r.date+'T12:00').toLocaleDateString('de-DE',{weekday:'short',day:'2-digit',month:'long',year:'numeric'}))}${r.pl?' · '+esc(r.pl):''} · eingetragen von ${esc(nameOf(r.by))}${(r.fans||[]).length?'':''}</div></div>
      ${d>=0?`<button type="button" class="ghost sm${f?' on':''}" data-relfav="${esc(r.id)}" aria-pressed="${f}">${f?'⭐ Ich warte drauf':'☆ Ich warte drauf'}</button>`:''}${del?`<button type="button" class="ghost sm" data-reldel="${esc(r.id)}" aria-label="${esc(r.title)} löschen">✕</button>`:''}</div>`};
  $('#relList').innerHTML=(up.length?up.map(row).join(''):'<p class="empty">Noch keine Releases eingetragen.</p>')+(past.length?`<h3 class="subh">Kürzlich erschienen</h3>${past.map(row).join('')}`:'')}
$('#relForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('releases_edit'))return;const title=$('#relTitle').value.trim(),date=$('#relDate').value,msg=$('#relMsg');
  if(!title||!date){msg.textContent='Bitte Spiel und Datum angeben.';return}if(daysTo(date)<0){msg.textContent='Das Datum liegt in der Vergangenheit.';return}
  try{await db.doc('releases/'+newId()).set({by:me,t:Date.now(),title,date,pl:$('#relPl').value.trim()});e.target.reset();msg.textContent='Eingetragen ✓';setTimeout(()=>msg.textContent='',2500)}catch(err){msg.textContent=String(err?.message||err)}});
$('#relList').addEventListener('click',async e=>{const f=e.target.closest('[data-relfav]');if(f){const id=f.dataset.relfav,l=prefs.rel||[];prefs={...prefs,rel:l.includes(id)?l.filter(x=>x!==id):[...l,id]};savePrefs();renderReleases();return}
  const d=e.target.closest('[data-reldel]');if(d){if(!armed(d,'✕','Löschen?',3000))return;try{await db.doc('releases/'+d.dataset.reldel).delete();releases=releases.filter(r=>r.id!==d.dataset.reldel);renderReleases()}catch(err){fail(err)}}});
function checkRelRemind(){if(!me)return;const fav=prefs.rel||[],seen=prefs.relSeen||[],now=new Date();if(now.getHours()<9)return;let ch=false;
  for(const r of releases)if(fav.includes(r.id)&&daysTo(r.date)===0&&!seen.includes(r.id)){seen.push(r.id);ch=true;alertUser(`🎮 Heute erscheint ${r.title}!`,'')}
  if(ch){prefs={...prefs,relSeen:seen.slice(-100)};savePrefs()}}

/* ==================== Session-Log ==================== */
let sesWith=new Set();
function renderSessions(){if(curView()!=='spiele'||gTab!=='ses')return;$('#sesForm').hidden=!can('sessions_post');
  if(!$('#sesDate').value)$('#sesDate').value=dk(new Date());
  if(!$('#sesForm').contains(document.activeElement)||!$('#sesWith').children.length)$('#sesWith').innerHTML=Object.entries(profiles).filter(([id])=>id!==me).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||'')).map(([id,p])=>`<button type="button" class="chip${sesWith.has(id)?' on':''}" data-seswith="${esc(id)}" aria-pressed="${sesWith.has(id)}">${esc(p.tag||'?')}</button>`).join('');
  const since=Date.now()-30*864e5,rec=sessions.filter(x=>(x.t||0)>=since),gc={},pc={};
  for(const x of rec){const g=(x.game||'').trim();if(g)gc[g]=(gc[g]||0)+1;for(const u of [x.by,...(x.with||[])])pc[u]=(pc[u]||0)+1}
  const top=(o,f)=>Object.entries(o).sort((a,b)=>b[1]-a[1]).slice(0,5);
  $('#sesTop').innerHTML=top(gc).length?top(gc).map(([g,n])=>`<div class="drow"><span class="dt">🎮 ${esc(g)}</span><b>${n}×</b></div>`).join(''):'<p class="meta" style="margin:0">Noch keine Sessions.</p>';
  $('#sesWho').innerHTML=top(pc).length?top(pc).map(([id,n])=>`<div class="drow">${av(id)}<span class="dt"><span class="nml" data-prof="${esc(id)}">${esc(nameOf(id))}</span></span><b>${n}×</b></div>`).join(''):'<p class="meta" style="margin:0">—</p>';
  $('#sesList').innerHTML=sessions.length?sessions.slice(0,60).map(x=>{const del=x.by===me||(can('moderate')&&outr(x.by));const ppl=[x.by,...(x.with||[])].map(nameOf).join(', ');
    return `<div class="card cbox" style="margin-bottom:8px;display:flex;gap:10px;align-items:flex-start"><div style="flex:1;min-width:0"><b>🎮 ${esc(x.game)}</b>${x.result?` · ${esc(x.result)}`:''}<div class="meta">${esc(new Date(x.day?x.day+'T12:00':x.t).toLocaleDateString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit'}))}${x.dur?` · ${x.dur>=60?Math.floor(x.dur/60)+' h ':''}${x.dur%60?x.dur%60+' min':''}`:''} · ${esc(ppl)}</div></div>${del?`<button type="button" class="ghost sm" data-sesdel="${esc(x.id)}" aria-label="Session löschen">✕</button>`:''}</div>`}).join(''):'<p class="empty">Noch keine Sessions eingetragen.</p>'}
$('#sesWith').addEventListener('click',e=>{const b=e.target.closest('[data-seswith]');if(!b)return;const id=b.dataset.seswith;sesWith.has(id)?sesWith.delete(id):sesWith.add(id);b.classList.toggle('on',sesWith.has(id));b.setAttribute('aria-pressed',sesWith.has(id))});
$('#sesForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('sessions_post'))return;const game=$('#sesGame').value.trim(),day=$('#sesDate').value,msg=$('#sesMsg');if(!game){msg.textContent='Bitte das Spiel angeben.';return}
  const dur=Math.max(0,Math.min(1440,+$('#sesDur').value||0));
  try{await db.doc('sessions/'+newId()).set({by:me,t:Date.now(),day,game,with:[...sesWith],result:$('#sesResult').value.trim(),...(dur?{dur}:{})});e.target.reset();sesWith=new Set();$('#sesDate').value=dk(new Date());$('#sesWith').innerHTML='';msg.textContent='Eingetragen ✓';setTimeout(()=>msg.textContent='',2500);renderSessions()}catch(err){msg.textContent=String(err?.message||err)}});
$('#sesList').addEventListener('click',async e=>{const d=e.target.closest('[data-sesdel]');if(!d)return;if(!armed(d,'✕','Löschen?',3000))return;try{await db.doc('sessions/'+d.dataset.sesdel).delete();sessions=sessions.filter(x=>x.id!==d.dataset.sesdel);renderSessions()}catch(err){fail(err)}});

/* ==================== Crew-Wiki ==================== */
let wikiCur=null,wikiEdit=null;
function wikiMd(t){const out=[];let ul=false;const close=()=>{if(ul){out.push('</ul>');ul=false}};
  for(const line of String(t||'').split('\n')){const l=line.trimEnd();const inl=x=>fmt(x).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
    if(/^##\s+/.test(l)){close();out.push(`<h4>${inl(l.replace(/^##\s+/,''))}</h4>`)}
    else if(/^#\s+/.test(l)){close();out.push(`<h3>${inl(l.replace(/^#\s+/,''))}</h3>`)}
    else if(/^\s*[-*]\s+/.test(l)){if(!ul){out.push('<ul>');ul=true}out.push(`<li>${inl(l.replace(/^\s*[-*]\s+/,''))}</li>`)}
    else if(!l.trim()){close()}else{close();out.push(`<p>${inl(l)}</p>`)}}
  close();return out.join('')}
function renderWiki(){if(curView()!=='wiki')return;$('#wikiNew').hidden=!can('wiki_edit')||!!wikiEdit;
  $('#wikiCats').innerHTML=[...new Set(wikis.map(w=>(w.cat||'').trim()).filter(Boolean))].map(c=>`<option value="${esc(c)}">`).join('');
  const editing=!!wikiEdit;$('#wikiForm').hidden=!editing;
  const page=wikiCur&&wikis.find(w=>w.id===wikiCur);if(wikiCur&&!page)wikiCur=null;
  $('#wikiIndex').hidden=editing||!!page;$('#wikiPage').hidden=editing||!page;
  if(page&&!editing){const hist=page.hist||[];
    $('#wikiPage').innerHTML=`<button type="button" class="backbtn ghost sm" data-wikiback>← Alle Seiten</button><div class="card cbox wk" style="margin-top:10px"><h2 style="margin-bottom:4px">${esc(page.title)}</h2><div class="meta">${page.cat?'📁 '+esc(page.cat)+' · ':''}angelegt von ${esc(nameOf(page.by))}${page.editedBy?` · zuletzt bearbeitet von ${esc(nameOf(page.editedBy))} ${esc(when(page.edT||page.t))}`:''}</div>${wikiMd(page.body)||'<p class="meta">Noch leer.</p>'}</div>
      <div class="bar" style="margin-top:10px">${can('wiki_edit')?`<button type="button" class="ghost sm" data-wikiedit="${esc(page.id)}">✏️ Bearbeiten</button>`:''}${page.by===me||(can('moderate')&&outr(page.by))?`<button type="button" class="ghost sm" data-wikidel="${esc(page.id)}">Löschen</button>`:''}</div>
      ${hist.length?`<details style="margin-top:12px"><summary class="meta" style="cursor:pointer">Versionsverlauf (${hist.length})</summary>${hist.map((h,i)=>`<div class="drow"><span class="dt">${esc(when(h.t))} · ${esc(nameOf(h.by))}</span>${can('wiki_edit')?`<button type="button" class="ghost sm" data-wikirest="${i}">Wiederherstellen</button>`:''}</div>`).join('')}</details>`:''}`}
  if(!page&&!editing){const q=($('#wikiQ').value||'').trim().toLowerCase();const l=wikis.filter(w=>!q||(w.title+' '+(w.body||'')+' '+(w.cat||'')).toLowerCase().includes(q));
    const cats={};for(const w of l)(cats[(w.cat||'').trim()||'Allgemein']??=[]).push(w);
    $('#wikiList').innerHTML=l.length?Object.keys(cats).sort((a,b)=>a.localeCompare(b)).map(c=>`<h3 class="subh">📁 ${esc(c)}</h3>${cats[c].sort((a,b)=>a.title.localeCompare(b.title)).map(w=>`<button type="button" class="card nitem" data-wikiopen="${esc(w.id)}" style="width:100%;margin-bottom:6px"><span class="ntx"><b>${esc(w.title)}</b><span class="meta">${esc((w.body||'').replace(/[#*\-]/g,'').slice(0,110))}</span></span></button>`).join('')}`).join(''):`<p class="empty">${q?'Nichts gefunden.':'Noch keine Seiten. Leg die erste an!'}</p>`}}
$('#wikiQ').addEventListener('input',renderWiki);
$('#wikiNew').addEventListener('click',()=>{wikiEdit='new';$('#wikiForm').reset();renderWiki();$('#wikiTitle').focus()});
$('#wikiCancel').addEventListener('click',()=>{wikiEdit=null;$('#wikiMsg').textContent='';renderWiki()});
$('#v-wiki').addEventListener('click',async e=>{const o=e.target.closest('[data-wikiopen]');if(o){wikiCur=o.dataset.wikiopen;renderWiki();scrollTo({top:0});return}
  if(e.target.closest('[data-wikiback]')){wikiCur=null;renderWiki();return}
  const ed=e.target.closest('[data-wikiedit]');if(ed){const w=wikis.find(x=>x.id===ed.dataset.wikiedit);if(!w)return;wikiEdit=w.id;$('#wikiTitle').value=w.title;$('#wikiCat').value=w.cat||'';$('#wikiBody').value=w.body||'';renderWiki();$('#wikiBody').focus();return}
  const dl=e.target.closest('[data-wikidel]');if(dl){if(!armed(dl,'Löschen','Wirklich löschen?',3000))return;try{await db.doc('wiki/'+dl.dataset.wikidel).delete();wikis=wikis.filter(w=>w.id!==dl.dataset.wikidel);wikiCur=null;renderWiki()}catch(err){fail(err)}return}
  const rs=e.target.closest('[data-wikirest]');if(rs){const w=wikis.find(x=>x.id===wikiCur),h=w?.hist?.[+rs.dataset.wikirest];if(!h)return;if(!armed(rs,'Wiederherstellen','Sicher?',3000))return;
    const hist=[{title:w.title,body:w.body,by:w.editedBy||w.by,t:w.edT||w.t},...(w.hist||[])].slice(0,20);
    try{await db.doc('wiki/'+w.id).set({...w,id:undefined,title:h.title,body:h.body,editedBy:me,edT:Date.now(),hist})}catch(err){fail(err)}}});
$('#wikiForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('wiki_edit'))return;const title=$('#wikiTitle').value.trim(),body=$('#wikiBody').value,cat=$('#wikiCat').value.trim(),msg=$('#wikiMsg');if(!title)return;
  try{if(wikiEdit==='new'){const id=newId();await db.doc('wiki/'+id).set({by:me,t:Date.now(),title,cat,body});wikiCur=id}
    else{const w=wikis.find(x=>x.id===wikiEdit);if(!w)return;const hist=[{title:w.title,body:w.body,by:w.editedBy||w.by,t:w.edT||w.t},...(w.hist||[])].slice(0,20);
      const {id:_,...rest}=w;await db.doc('wiki/'+w.id).set({...rest,title,cat,body,editedBy:me,edT:Date.now(),hist});wikiCur=w.id}
    wikiEdit=null;msg.textContent='';renderWiki()}catch(err){msg.textContent=String(err?.message||err)}});


/* ==================== Erfolge ==================== */
function achHTML(id){const st=badgeCache[id]?.s;if(!st)return '';const v=badgeVals(st,id);
  const rows=BADGES.map(b=>{const val=+v[b.k]||0,t=b.lv.filter(x=>val>=x).length,next=b.lv[t],nm=Array.isArray(b.n)?b.n[Math.max(0,t-1)]:b.n;
    return {b,val,t,next,nm,done:t===b.lv.length}});const got=rows.filter(r=>r.t).length;
  return `<details><summary class="meta" style="cursor:pointer">🏅 Erfolge: ${got} von ${rows.length} freigeschaltet</summary><div class="ach">${rows.map(r=>`<div class="a${r.t?'':' off'}" title="${esc(r.b.d)}"><b>${r.b.e} ${esc(r.nm)}${r.b.lv.length>1&&r.t?` <span class="meta">Stufe ${r.t}/${r.b.lv.length}</span>`:''}</b><span class="meta">${esc(r.b.d)}</span>${r.b.flag?'':r.done?'<span class="meta">✓ Höchste Stufe</span>':`<div class="xpbar"><i style="width:${Math.min(100,Math.round(r.val/r.next*100))}%"></i></div><span class="meta">${r.val} / ${r.next}</span>`}</div>`).join('')}</div></details>`}

/* ==================== Banner ==================== */
function paintBnr(){const el=$('#pBnrs');if(!el)return;{const pv=$('#pBnPrev');const u=pBanner?blobUrl(pBanner):'',c=!pBanner&&BANNERS[pBnr];pv.hidden=!(pBanner||c);pv.style.background=u?`center/cover url('${u.replace(/'/g,"%27")}')`:(c||'');if(pBanner&&!u)pv.dataset.bnblob=pBanner;else delete pv.dataset.bnblob}
  el.innerHTML=BANNERS.map((b,i)=>`<button type="button" data-bnr="${i}" aria-pressed="${!pBanner&&pBnr===i}" aria-label="${i?'Banner '+i:'Kein Banner'}" style="${b?'background:'+b:''}">${i?'':'—'}</button>`).join('')+(pBanner?`<button type="button" data-bnr="img" aria-pressed="true" aria-label="Eigenes Banner" ${blobUrl(pBanner)?`style="background-image:url('${esc(blobUrl(pBanner))}')"`:''}></button>`:'');
  $('#pBnUp').hidden=!can('avatar')}
$('#pBnrs').addEventListener('click',e=>{const b=e.target.closest('[data-bnr]');if(!b||b.dataset.bnr==='img')return;pBnr=+b.dataset.bnr;pBanner=null;formDirty=true;paintBnr()});
$('#pBnIn').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f||!can('avatar'))return;$('#pBnMsg').textContent='Lädt hoch …';
  try{pBanner=await upload(f,1400);formDirty=true;paintBnr();$('#pBnMsg').textContent='Hochgeladen – noch „Profil speichern“ drücken.'}catch(err){$('#pBnMsg').textContent=String(err?.message||err)}});

/* ==================== Umfrage-Archiv ==================== */
$('#paLoad').addEventListener('click',async()=>{const b=$('#paLoad');b.disabled=true;$('#paList').innerHTML='<p class="meta">Lädt …</p>';
  try{const {data,error}=await sb.rpc('poll_archive');if(error)throw error;const l=data||[];
    $('#paList').innerHTML=l.length?l.map(({path,data:m})=>{const p=m.poll||{},v=m.votes||{},opts=p.opts||[],cnt=opts.map((_,i)=>Object.values(v).filter(x=>x===i||(Array.isArray(x)&&x.includes(i))).length),tot=Object.keys(v).length,top=Math.max(0,...cnt);
      const src=path.startsWith('threads/')?`Forum · ${esc(m.title||'Thema')}`:`#${esc(channels.find(c=>c.id===(m.ch||'allgemein'))?.name||m.ch||'allgemein')}`;
      return `<div class="card cbox" style="margin-bottom:8px"><b>${esc(p.q||m.title||'Umfrage')}</b><div class="meta">${src} · von ${esc(nameOf(m.by))} · beendet ${esc(when(p.end))} · ${tot} ${tot===1?'Stimme':'Stimmen'}</div>
        <div style="display:grid;gap:4px;margin-top:6px">${opts.map((o,i)=>{const pc=tot?Math.round(cnt[i]/tot*100):0;return `<div><div style="display:flex;justify-content:space-between;gap:8px"><span>${cnt[i]===top&&top?'🏆 ':''}${esc(o)}</span><span class="meta">${cnt[i]} · ${pc} %</span></div><div class="xpbar"><i style="width:${pc}%;${cnt[i]===top&&top?'':'background:var(--mute)'}"></i></div></div>`}).join('')}</div></div>`}).join(''):'<p class="meta">Noch keine beendeten Umfragen.</p>'}
  catch(err){$('#paList').innerHTML='<p class="meta">Konnte nicht geladen werden.</p>'}b.disabled=false});

/* ==================== Wann zocken wir? ==================== */
const tmin=t=>{const [h,m]=String(t).split(':').map(Number);return h*60+(m||0)},tfmt=m=>`${pad(Math.floor(m/60)%24)}:${pad(m%60)}`;
function renderWZ(){const box=$('#wzList');if(!box)return;const ppl=Object.entries(profiles).filter(([id])=>isMemberId?.(id)??true);const out=[];
  for(let i=0;i<7;i++){const d=new Date();d.setHours(12,0,0,0);d.setDate(d.getDate()+i);const dow=d.getDay();
    const av=ppl.filter(([,p])=>Array.isArray(p.avail?.[dow])).map(([id,p])=>{const [f,t]=p.avail[dow];let a=tmin(f),b=tmin(t);if(b<=a)b+=1440;return {id,a,b}});
    let win=null;if(av.length>=2){const st=Math.max(...av.map(x=>x.a)),en=Math.min(...av.map(x=>x.b));if(en-st>=30)win=[st,en]}
    out.push({d,av,win})}
  const mx=Math.max(1,...out.map(o=>o.av.length)),best=out.reduce((b,o)=>o.av.length>(b?.av.length||0)?o:b,null);
  $('#wzHint').textContent=best&&best.av.length>=2?`– am besten ${best.d.toLocaleDateString('de-DE',{weekday:'long'})} (${best.av.length} Leute)`:'';
  if(!out.some(o=>o.av.length)){box.innerHTML='<p class="meta" style="margin:0">Noch hat niemand eingetragen, wann er meistens zockt. Das geht unter „Mein Profil“.</p>';return}
  box.innerHTML=`<div class="wz">${out.map(o=>`<div class="d${o===best&&o.av.length>=2?' best':''}"><span>${esc(o.d.toLocaleDateString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit'}))}</span><div><div class="bar2"><i style="width:${o.av.length/mx*100}%"></i></div><span class="meta">${o.av.length} ${o.av.length===1?'Person':'Leute'}${o.av.length?': '+esc(o.av.map(x=>nameOf(x.id)).join(', ')):''}${o.win?` · gemeinsam ${tfmt(o.win[0])}–${tfmt(o.win[1])} Uhr`:''}</span></div>${can('events_create')&&o.av.length>=2?`<button type="button" class="ghost sm" data-wzev="${dk(o.d)}" data-wzt="${o.win?tfmt(o.win[0]):'20:00'}">Termin anlegen</button>`:'<span></span>'}</div>`).join('')}</div>`}
$('#wzBox').addEventListener('toggle',renderWZ);
$('#wzList').addEventListener('click',e=>{const b=e.target.closest('[data-wzev]');if(!b)return;$('#evBtn').click();$('#evDate').value=b.dataset.wzev;$('#evTime').value=b.dataset.wzt;$('#evTitle').value=$('#evTitle').value||'Zocken';$('#evTitle').focus()});


/* ==================== Startseite ==================== */
const chIdVis=id=>{const c=channels.find(x=>x.id===id);return !c||chVisible(c)};
function renderStart(){if(curView()!=='start')return;const p=profiles[me]||rawProfiles[me];const h=new Date().getHours();
  $('#stHello').textContent=`${h<11?'Guten Morgen':h<18?'Hallo':'Guten Abend'}${p?.tag?', '+p.tag:''} 👋`;const cards=[];{const c=cdCard();if(c)cards.push(c)}
  const onl=Object.keys(profiles).filter(id=>id!==me&&(online.has(id)||invOn(id)));
  cards.push(`<div class="card"><h3>Gerade online <a href="#mitglieder">Alle</a></h3>${onl.length?`<div style="display:flex;flex-wrap:wrap;gap:8px">${onl.map(id=>`<span style="display:inline-flex;gap:6px;align-items:center">${av(id)}<span class="nml" data-prof="${esc(id)}">${esc(nameOf(id))}</span>${profiles[id]?.playing?`<span class="meta">🎮 ${esc(profiles[id].playing)}</span>`:''}</span>`).join('')}</div>`:'<p class="meta" style="margin:0">Gerade ist niemand sonst online.</p>'}
    ${(()=>{const d=new Date().getDay(),l=Object.entries(profiles).filter(([id,x])=>id!==me&&Array.isArray(x.avail?.[d]));return l.length?`<div class="meta">🕗 Heute verfügbar: ${l.map(([id,x])=>esc(x.tag)+' ('+esc(hm(x.avail[d][0]))+'–'+esc(hm(x.avail[d][1]))+')').join(', ')}</div>`:''})()}</div>`);
  if(can('events_view')){const now=Date.now(),l=occs(now-2*3600e3,now+14*864e5).sort((a,b)=>a.start-b.start).slice(0,4);
    cards.push(`<div class="card"><h3>Nächste Termine <a href="#kalender">Kalender</a></h3>${l.length?l.map(e=>`<a class="ln" href="#kalender"><span>📅</span><span class="t"><b>${esc(e.title)}</b><br><span class="meta">${esc(new Date(e.start).toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',hour:'2-digit',minute:'2-digit'}))}${e.game?' · '+esc(e.game):''}</span></span></a>`).join(''):'<p class="meta" style="margin:0">Keine Termine in den nächsten zwei Wochen.</p>'}</div>`)}
  if(can('chat_read')){const l=msgs.filter(m=>!m.sys&&!m.th&&chIdVis(m.ch||'allgemein')).slice(-5).reverse();
    cards.push(`<div class="card"><h3>Neu im Chat <a href="#chat">Chat</a></h3>${l.length?l.map(m=>`<button type="button" class="ln" data-stmsg="${esc(m.id)}">${av(m.by)}<span class="t"><b>${esc(nameOf(m.by))}</b> <span class="meta">#${esc(channels.find(c=>c.id===(m.ch||'allgemein'))?.name||m.ch||'allgemein')} · ${esc(when(m.t))}</span><br>${esc((m.text||'').replace(/\|\|.+?\|\|/g,'▒▒▒')||(m.img?'📷 Bild':m.stk?'Sticker':m.audio?'🎤 Sprachnachricht':m.poll?'📊 '+(m.poll.q||'Umfrage'):''))}</span></button>`).join(''):'<p class="meta" style="margin:0">Noch nichts los.</p>'}</div>`)}
  if(can('forum_read')){const l=[...threads].sort((a,b)=>(b.last||b.t||0)-(a.last||a.t||0)).slice(0,4);
    cards.push(`<div class="card"><h3>Neu im Forum <a href="#forum">Forum</a></h3>${l.length?l.map(t=>`<a class="ln" href="#thread-${esc(t.id)}"><span>💬</span><span class="t"><b>${esc(t.title)}</b><br><span class="meta">${esc(nameOf(t.lastBy||t.by))} · ${esc(when(t.last||t.t))}</span></span></a>`).join(''):'<p class="meta" style="margin:0">Noch keine Themen.</p>'}</div>`)}
  if(can('gallery_view')){const l=galItems().filter(x=>x.img).slice(0,6);
    if(l.length)cards.push(`<div class="card"><h3>Neu in der Galerie <a href="#galerie">Galerie</a></h3><div class="sthumbs">${l.map(x=>`<img ${bsrc(x.img)} alt="${esc(x.title||'Bild')}" loading="lazy" data-zoom>`).join('')}</div></div>`)}
  if(can('releases_view')){const l=releases.filter(r=>daysTo(r.date)>=0).sort((a,b)=>a.date.localeCompare(b.date)).slice(0,3);
    if(l.length)cards.push(`<div class="card"><h3>Bald erscheint <a href="#spiele" data-gtgo="rel">Alle</a></h3>${l.map(r=>{const d=daysTo(r.date);return `<div class="ln"><span>📆</span><span class="t"><b>${esc(r.title)}</b><br><span class="meta">${d===0?'Heute!':d===1?'morgen':'in '+d+' Tagen'}${r.pl?' · '+esc(r.pl):''}</span></span></div>`}).join('')}</div>`)}
  if(can('wiki_view')&&wikis.length){const l=[...wikis].sort((a,b)=>(b.edT||b.t||0)-(a.edT||a.t||0)).slice(0,3);
    cards.push(`<div class="card"><h3>Zuletzt im Wiki <a href="#wiki">Wiki</a></h3>${l.map(w=>`<button type="button" class="ln" data-stwiki="${esc(w.id)}"><span>📄</span><span class="t"><b>${esc(w.title)}</b><br><span class="meta">${esc(nameOf(w.editedBy||w.by))} · ${esc(when(w.edT||w.t))}</span></span></button>`).join('')}</div>`)}
  $('#stGrid').innerHTML=cards.join('')}
$('#stGrid').addEventListener('click',e=>{const m=e.target.closest('[data-stmsg]');if(m){const x=msgs.find(y=>y.id===m.dataset.stmsg);if(x)goToMsg(x.id,x.ch,x.t);return}
  const w=e.target.closest('[data-stwiki]');if(w){wikiCur=w.dataset.stwiki;wikiEdit=null;location.hash='wiki';return}
  const g=e.target.closest('[data-gtgo]');if(g){gTab=g.dataset.gtgo}});

/* ==================== Wunschliste, Clips, To-dos, Server ==================== */
let wishes=[],clips=[],todos=[],servers=[],walls=[],countdowns=[],sinceMap={},clipSort='new',srvEdit=null,mentions=null,mentLoading=false;
function renderWish(){if(curView()!=='spiele'||gTab!=='wish')return;
  const l=[...wishes].sort((a,b)=>(b.users||[]).length-(a.users||[]).length||(b.t||0)-(a.t||0));
  $('#wishList').innerHTML=l.length?l.map(w=>{const u=(w.users||[]).filter(x=>profiles[x]),mine=u.includes(me),del=w.by===me||(can('moderate')&&outr(w.by));
    return `<div class="card wishi"><span style="font-size:22px">⭐</span><span class="t"><b>${esc(w.game)}</b> <span class="meta">· ${u.length} ${u.length===1?'will':'wollen'} es</span>${w.note?`<div class="meta">${esc(w.note)}</div>`:''}<div style="display:flex;flex-wrap:wrap;gap:6px;margin-top:6px">${u.map(id=>`<span style="display:inline-flex;gap:4px;align-items:center">${av(id)}<span class="meta">${esc(nameOf(id))}</span></span>`).join('')}</div></span>
      <span style="display:grid;gap:6px"><button type="button" class="${mine?'ghost ':''}sm" data-wish="${esc(w.id)}">${mine?'Doch nicht':'Ich auch!'}</button>${del?`<button type="button" class="ghost sm" data-wishdel="${esc(w.id)}">Löschen</button>`:''}</span></div>`}).join(''):'<p class="empty">Noch keine Wünsche. Trag ein Spiel ein, das du gern mit der Crew spielen würdest!</p>'}
$('#wishForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('wish'))return;const game=$('#wishGame').value.trim(),note=$('#wishNote').value.trim();if(!game)return;
  const ex=wishes.find(w=>w.game.toLowerCase()===game.toLowerCase());
  try{if(ex){if(!(ex.users||[]).includes(me))await db.doc('wish/'+ex.id).update({users:[...(ex.users||[]),me]});$('#wishMsg').textContent='Gibt es schon – du bist jetzt dabei ✓'}
    else{await db.doc('wish/'+newId()).set({by:me,t:Date.now(),game,note,users:[me]});$('#wishMsg').textContent='Hinzugefügt ✓'}
    e.target.reset();setTimeout(()=>$('#wishMsg').textContent='',2500)}catch(err){fail(err)}});
$('#wishList').addEventListener('click',async e=>{const b=e.target.closest('[data-wish]');if(b){const w=wishes.find(x=>x.id===b.dataset.wish);if(!w||!need())return;const u=w.users||[];
    const nu=u.includes(me)?u.filter(x=>x!==me):[...u,me];try{await db.doc('wish/'+w.id).update({users:nu});w.users=nu;renderWish()}catch(err){fail(err)}return}
  const d=e.target.closest('[data-wishdel]');if(d){if(!armed(d,'Löschen','Wirklich?',3000))return;try{await db.doc('wish/'+d.dataset.wishdel).delete();wishes=wishes.filter(x=>x.id!==d.dataset.wishdel);renderWish()}catch(err){fail(err)}}});

const ytId=u=>{const m=String(u).match(/(?:youtube\.com\/(?:watch\?(?:.*&)?v=|shorts\/|embed\/)|youtu\.be\/)([\w-]{11})/);return m?m[1]:null};
const clipSrc=u=>/youtu\.?be/.test(u)?'YouTube':/twitch\.tv/.test(u)?'Twitch':/medal\.tv/.test(u)?'Medal':/tiktok\.com/.test(u)?'TikTok':(()=>{try{return new URL(u).hostname.replace(/^www\./,'')}catch(_){return 'Link'}})();
const clipAvg=c=>{const v=Object.values(c.r||{}).filter(n=>n>=1&&n<=5);return v.length?v.reduce((a,b)=>a+b,0)/v.length:0};
function renderClips(){if(curView()!=='spiele'||gTab!=='clips')return;$('#clipForm').hidden=!can('clips_post');
  for(const b of document.querySelectorAll('#clipSort [data-csort]'))b.classList.toggle('on',b.dataset.csort===clipSort);
  const l=[...clips].sort(clipSort==='top'?(a,b)=>clipAvg(b)-clipAvg(a)||Object.keys(b.r||{}).length-Object.keys(a.r||{}).length:(a,b)=>(b.t||0)-(a.t||0));
  $('#clipList').innerHTML=l.length?l.map(c=>{const y=ytId(c.url),my=(c.r||{})[me]||0,n=Object.keys(c.r||{}).length,avg=clipAvg(c),del=c.by===me||(can('moderate')&&outr(c.by));
    return `<div class="card clip"><a class="th" href="${esc(c.url)}" target="_blank" rel="noopener noreferrer">${y?`<img src="https://i.ytimg.com/vi/${y}/hqdefault.jpg" alt="" loading="lazy" referrerpolicy="no-referrer">`:''}<span>▶</span></a>
      <div><b>${esc(c.title||'Clip')}</b><div class="meta">${esc(clipSrc(c.url))}${c.game?' · '+esc(c.game):''} · ${esc(nameOf(c.by))} · ${esc(when(c.t))}</div></div>
      <div class="bar" style="justify-content:space-between"><span class="stars" role="group" aria-label="Bewerten">${[1,2,3,4,5].map(i=>`<button type="button" class="${i<=my?'on':''}" data-crate="${esc(c.id)}" data-v="${i}" aria-label="${i} Sterne">★</button>`).join('')}<span class="meta" style="margin-left:6px">${n?avg.toFixed(1)+' ('+n+')':'noch keine'}</span></span>${del?`<button type="button" class="ghost sm" data-clipdel="${esc(c.id)}">Löschen</button>`:''}</div></div>`}).join(''):'<p class="empty">Noch keine Clips. Poste deinen besten Moment!</p>'}
$('#clipForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('clips_post'))return;const url=$('#clipUrl').value.trim();
  if(!/^https:\/\/\S+$/.test(url)){$('#clipMsg').textContent='Bitte einen Link mit https:// einfügen.';return}
  try{await db.doc('clips/'+newId()).set({by:me,t:Date.now(),url,title:$('#clipTitle').value.trim(),game:$('#clipGame').value.trim(),r:{}});e.target.reset();$('#clipMsg').textContent='Gepostet ✓';setTimeout(()=>$('#clipMsg').textContent='',2500)}catch(err){fail(err)}});
$('#clipSort').addEventListener('click',e=>{const b=e.target.closest('[data-csort]');if(!b)return;clipSort=b.dataset.csort;renderClips()});
$('#clipList').addEventListener('click',async e=>{const s=e.target.closest('[data-crate]');if(s){const c=clips.find(x=>x.id===s.dataset.crate);if(!c||!need())return;const v=+s.dataset.v,r={...(c.r||{})};
    if(r[me]===v)delete r[me];else r[me]=v;try{await db.doc('clips/'+c.id).update({r});c.r=r;renderClips()}catch(err){fail(err)}return}
  const d=e.target.closest('[data-clipdel]');if(d){if(!armed(d,'Löschen','Wirklich?',3000))return;try{await db.doc('clips/'+d.dataset.clipdel).delete();clips=clips.filter(x=>x.id!==d.dataset.clipdel);renderClips()}catch(err){fail(err)}}});

function renderTodos(){if(curView()!=='spiele'||gTab!=='todo')return;
  const games=[...new Set(todos.map(t=>t.game))].sort((a,b)=>a.localeCompare(b,'de'));const f=$('#todoFilter'),fv=f.value;
  f.innerHTML='<option value="">Alle Spiele</option>'+games.map(g=>`<option${g===fv?' selected':''}>${esc(g)}</option>`).join('');
  const w=$('#todoWho');if(document.activeElement!==w){const wv=w.value;w.innerHTML='<option value="">Niemand zuständig</option>'+Object.keys(profiles).sort((a,b)=>nameOf(a).localeCompare(nameOf(b),'de')).map(id=>`<option value="${esc(id)}"${id===wv?' selected':''}>${esc(nameOf(id))}</option>`).join('')}
  const showDone=$('#todoDone').checked,l=todos.filter(t=>(!fv||t.game===fv)&&(showDone||!t.done));
  const by={};for(const t of l)(by[t.game]=by[t.game]||[]).push(t);
  const ks=Object.keys(by).sort((a,b)=>a.localeCompare(b,'de'));
  $('#todoList').innerHTML=ks.length?ks.map(g=>`<h3 class="subh">${esc(g)} <span class="meta">${todos.filter(t=>t.game===g&&t.done).length}/${todos.filter(t=>t.game===g).length} erledigt</span></h3>`+by[g].sort((a,b)=>(a.done?1:0)-(b.done?1:0)||(a.t||0)-(b.t||0)).map(t=>`<div class="card todoi${t.done?' done':''}"><input type="checkbox" data-todo="${esc(t.id)}"${t.done?' checked':''} aria-label="Erledigt"><span class="t"><span class="tx">${esc(t.text)}</span><div class="meta">${t.who?'👤 '+esc(nameOf(t.who))+' · ':''}${t.done&&t.doneBy?'✓ '+esc(nameOf(t.doneBy))+' · ':''}von ${esc(nameOf(t.by))}</div></span>${t.who!==me&&!t.done?`<button type="button" class="ghost sm" data-todome="${esc(t.id)}">Übernehmen</button>`:''}<button type="button" class="ghost sm" data-tododel="${esc(t.id)}" aria-label="Löschen">✕</button></div>`).join('')).join(''):'<p class="empty">Keine offenen Aufgaben. 🎉</p>'}
$('#todoForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('todos'))return;const game=$('#todoGame').value.trim(),text=$('#todoText').value.trim();if(!game||!text)return;
  try{await db.doc('todos/'+newId()).set({by:me,t:Date.now(),game,text,who:$('#todoWho').value||null,done:false});$('#todoText').value='';$('#todoMsg').textContent='Hinzugefügt ✓';setTimeout(()=>$('#todoMsg').textContent='',2000)}catch(err){fail(err)}});
$('#todoFilter').addEventListener('change',renderTodos);$('#todoDone').addEventListener('change',renderTodos);
$('#todoList').addEventListener('change',async e=>{const c=e.target.closest('[data-todo]');if(!c)return;const t=todos.find(x=>x.id===c.dataset.todo);if(!t)return;
  const p={done:c.checked,doneBy:c.checked?me:null};try{await db.doc('todos/'+t.id).update(p);Object.assign(t,p);renderTodos()}catch(err){c.checked=!c.checked;fail(err)}});
$('#todoList').addEventListener('click',async e=>{const m=e.target.closest('[data-todome]');if(m){try{await db.doc('todos/'+m.dataset.todome).update({who:me});const t=todos.find(x=>x.id===m.dataset.todome);if(t)t.who=me;renderTodos()}catch(err){fail(err)}return}
  const d=e.target.closest('[data-tododel]');if(d){if(!armed(d,'✕','Löschen?',3000))return;try{await db.doc('todos/'+d.dataset.tododel).delete();todos=todos.filter(x=>x.id!==d.dataset.tododel);renderTodos()}catch(err){fail(err)}}});

function renderServers(){if(curView()!=='spiele'||gTab!=='srv')return;const ed=can('servers_edit');$('#srvForm').hidden=!ed;
  $('#srvList').innerHTML=servers.length?[...servers].sort((a,b)=>a.name.localeCompare(b.name,'de')).map(s=>`<div class="card srvi"><span style="font-size:22px">🖥️</span><span class="t"><b>${esc(s.name)}</b>${s.game?` <span class="meta">· ${esc(s.game)}</span>`:''}
    ${s.addr?`<div class="cpy"><span class="meta">Adresse</span> <code>${esc(s.addr)}</code><button type="button" class="ghost sm" data-copy="${esc(s.addr)}">Kopieren</button></div>`:''}
    ${s.pw?`<div class="cpy"><span class="meta">Passwort</span> <code class="pwblur" tabindex="0" title="Antippen zum Anzeigen">${esc(s.pw)}</code><button type="button" class="ghost sm" data-copy="${esc(s.pw)}">Kopieren</button></div>`:''}
    ${s.info?`<pre>${esc(s.info)}</pre>`:''}<div class="meta">Zuletzt geändert von ${esc(nameOf(s.editedBy||s.by))}</div></span>
    ${ed?`<span style="display:grid;gap:6px"><button type="button" class="ghost sm" data-srved="${esc(s.id)}">Bearbeiten</button><button type="button" class="ghost sm" data-srvdel="${esc(s.id)}">Löschen</button></span>`:''}</div>`).join(''):`<p class="empty">Noch keine Server eingetragen.${ed?'':' Wer „Server-Infos bearbeiten“ darf, kann hier IP, Passwort und Mods hinterlegen.'}</p>`}
function srvReset(){srvEdit=null;$('#srvForm').reset();$('#srvFormT').textContent='Server hinzufügen';$('#srvCancel').hidden=true}
$('#srvCancel').addEventListener('click',srvReset);
$('#srvForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('servers_edit'))return;const d={name:$('#srvName').value.trim(),game:$('#srvGame').value.trim(),addr:$('#srvAddr').value.trim(),pw:$('#srvPw').value.trim(),info:$('#srvInfo').value.trim(),editedBy:me,edT:Date.now()};if(!d.name)return;
  try{if(srvEdit){await db.doc('servers/'+srvEdit).update(d)}else await db.doc('servers/'+newId()).set({by:me,t:Date.now(),...d});srvReset();$('#srvMsg').textContent='Gespeichert ✓';setTimeout(()=>$('#srvMsg').textContent='',2000)}catch(err){fail(err)}});
$('#srvList').addEventListener('click',async e=>{const ed=e.target.closest('[data-srved]');if(ed){const s=servers.find(x=>x.id===ed.dataset.srved);if(!s)return;srvEdit=s.id;
    $('#srvName').value=s.name||'';$('#srvGame').value=s.game||'';$('#srvAddr').value=s.addr||'';$('#srvPw').value=s.pw||'';$('#srvInfo').value=s.info||'';$('#srvFormT').textContent='Server bearbeiten';$('#srvCancel').hidden=false;$('#srvForm').scrollIntoView({behavior:'smooth',block:'start'});return}
  const d=e.target.closest('[data-srvdel]');if(d){if(!armed(d,'Löschen','Wirklich?',3000))return;try{await db.doc('servers/'+d.dataset.srvdel).delete();servers=servers.filter(x=>x.id!==d.dataset.srvdel);renderServers()}catch(err){fail(err)}}});

/* ==================== Profil-Pinnwand & Jubiläum ==================== */
const yearsIn=id=>{const s=sinceMap[id];if(!s)return 0;const a=new Date(s),n=new Date();let y=n.getFullYear()-a.getFullYear();if(n.getMonth()<a.getMonth()||(n.getMonth()===a.getMonth()&&n.getDate()<a.getDate()))y--;return Math.max(0,y)};
const annivToday=id=>{const s=sinceMap[id];if(!s)return false;const a=new Date(s),n=new Date();return a.getMonth()===n.getMonth()&&a.getDate()===n.getDate()&&n.getFullYear()>a.getFullYear()};
const sinceHTML=id=>{const s=sinceMap[id];if(!s)return '';const y=yearsIn(id);return `<div><div class="meta">Dabei seit</div>${esc(new Date(s).toLocaleDateString('de-DE',{day:'numeric',month:'long',year:'numeric'}))}${y?` <span class="annv">🎉 ${y} ${y===1?'Jahr':'Jahre'} dabei</span>`:''}${annivToday(id)?' <span class="annv">🥳 Heute Jubiläum!</span>':''}</div>`};
async function loadSince(){try{const {data}=await sb.from('docs').select('path,created_at').eq('parent','assign').limit(1000);sinceMap={};for(const r of data||[])sinceMap[r.path.split('/')[1]]=r.created_at;renderProfile();renderMembers()}catch(_){}}
function renderWall(id){const el=$('#profWall');if(!el)return;if(!can('wall_view')||!rawProfiles[id]){el.innerHTML='';return}
  const l=walls.filter(w=>w.to===id).sort((a,b)=>(b.t||0)-(a.t||0)).slice(0,100);
  el.innerHTML=`<div class="fhead" style="margin-top:16px"><h3>📌 Pinnwand</h3></div>${can('wall_post')?`<form class="card newt" id="wallForm" style="display:grid;gap:8px;margin-bottom:10px"><textarea id="wallText" maxlength="500" rows="2" required placeholder="${id===me?'Schreib dir selbst etwas …':'Schreib '+esc(nameOf(id))+' etwas auf die Pinnwand …'}" aria-label="Pinnwand-Eintrag"></textarea><div class="bar"><button>Anpinnen</button><span class="smsg" id="wallMsg"></span></div></form>`:''}
    ${l.length?l.map(w=>`<div class="card walli">${av(w.by)}<span class="t"><b class="nml" data-prof="${esc(w.by)}">${esc(nameOf(w.by))}</b> <span class="meta">· ${esc(when(w.t))}</span><div class="body">${fmt(w.text)}</div></span>${w.by===me||w.to===me||(can('moderate')&&outr(w.by))?`<button type="button" class="ghost sm" data-walldel="${esc(w.id)}" aria-label="Eintrag löschen">✕</button>`:''}</div>`).join(''):'<p class="meta">Noch keine Einträge.</p>'}`}
document.addEventListener('submit',async e=>{if(e.target.id!=='wallForm')return;e.preventDefault();if(!need()||!can('wall_post')||!profId)return;const text=$('#wallText').value.trim();if(!text)return;
  const to=profId;try{await db.doc('wall/'+newId()).set({by:me,to,text,t:Date.now()});$('#wallText').value=''}catch(err){fail(err)}});
document.addEventListener('click',async e=>{const d=e.target.closest('[data-walldel]');if(!d)return;if(!armed(d,'✕','Löschen?',3000))return;try{await db.doc('wall/'+d.dataset.walldel).delete();walls=walls.filter(x=>x.id!==d.dataset.walldel);renderWall(profId)}catch(err){fail(err)}});

/* ==================== Event-Countdowns (Startseite) ==================== */
const cdLeft=at=>{const ms=new Date(at)-Date.now();if(ms<=0)return null;const d=Math.floor(ms/864e5),h=Math.floor(ms%864e5/36e5),m=Math.floor(ms%36e5/6e4);return d>0?[d,d===1?'Tag':'Tage',`${h} Std.`]:h>0?[h,'Std.',`${m} Min.`]:[m,'Min.','']};
function cdCard(){const l=countdowns.filter(c=>cdLeft(c.at)).sort((a,b)=>String(a.at).localeCompare(String(b.at)));const ed=can('countdown_edit');if(!l.length&&!ed)return '';
  return `<div class="card"><h3>⏳ Countdown${ed?' <button type="button" class="ghost sm" id="cdAddBtn">+ Event</button>':''}</h3>
    <form id="cdForm" hidden style="display:grid;gap:8px;margin-bottom:8px"><input id="cdTitle" maxlength="80" required placeholder="z. B. LAN-Party" aria-label="Event"><input type="datetime-local" id="cdAt" required aria-label="Datum und Uhrzeit"><div class="bar"><button>Speichern</button><button type="button" class="ghost" id="cdCancel">Abbrechen</button></div></form>
    ${l.length?l.map(c=>{const [n,u,r]=cdLeft(c.at);return `<div class="cdown"><b class="n">${n}</b><span class="t"><span class="meta">${u}${r?' · '+r:''}</span><br><b>${esc(c.title)}</b><br><span class="meta">${esc(new Date(c.at).toLocaleString('de-DE',{weekday:'short',day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit'}))}</span></span>${c.by===me||ed?`<button type="button" class="ghost sm" data-cddel="${esc(c.id)}" aria-label="Countdown löschen">✕</button>`:''}</div>`}).join(''):'<p class="meta" style="margin:0">Noch kein Event. Lege eins an, z. B. eure nächste LAN-Party.</p>'}</div>`}
document.addEventListener('click',async e=>{if(e.target.id==='cdAddBtn'){$('#cdForm').hidden=false;$('#cdTitle').focus();return}if(e.target.id==='cdCancel'){$('#cdForm').hidden=true;return}
  const d=e.target.closest('[data-cddel]');if(d){if(!armed(d,'✕','Löschen?',3000))return;try{await db.doc('countdowns/'+d.dataset.cddel).delete();countdowns=countdowns.filter(x=>x.id!==d.dataset.cddel);renderStart()}catch(err){fail(err)}}});
document.addEventListener('submit',async e=>{if(e.target.id!=='cdForm')return;e.preventDefault();if(!need()||!can('countdown_edit'))return;const title=$('#cdTitle').value.trim(),v=$('#cdAt').value;if(!title||!v)return;
  const at=new Date(v);if(!(at>Date.now())){status('Bitte einen Zeitpunkt in der Zukunft wählen.');return}
  try{await db.doc('countdowns/'+newId()).set({by:me,t:Date.now(),title,at:at.toISOString()});renderStart()}catch(err){fail(err)}});
setInterval(()=>{if(curView()==='start'&&countdowns.length&&!document.activeElement?.closest?.('#stGrid form'))renderStart()},60000);

/* ==================== Erwähnungen ==================== */
async function loadMentions(){if(mentLoading||!me)return;mentLoading=true;$('#menList').innerHTML='<p class="meta">Lädt …</p>';
  try{const r=roleOf(me)?.id,ors=[`data->men.cs.${JSON.stringify([me])}`,`data->reply->>by.eq.${me}`,'data->>menAll.eq.true',...(r?[`data->menRoles.cs.${JSON.stringify([r])}`]:[])];
    const {data,error}=await sb.from('docs').select('path,parent,data,created_at').or('parent.eq.chat,parent.like.threads/*/replies').or(ors.join(',')).order('created_at',{ascending:false}).limit(150);if(error)throw error;
    mentions=(data||[]).map(x=>({path:x.path,parent:x.parent,...x.data})).filter(m=>m.by!==me&&!isMutedU(m.by))}catch(e){console.warn(e);mentions=mentions||[]}
  mentLoading=false;renderMentions()}
function renderMentions(){if(curView()!=='erwaehnungen')return;if(mentions===null){loadMentions();return}
  $('#menList').innerHTML=mentions.length?mentions.map(m=>{const fo=m.parent!=='chat',tid=fo?m.parent.split('/')[1]:null,th=tid&&threads.find(t=>t.id===tid);const c=!fo&&channels.find(x=>x.id===(m.ch||'allgemein'));
    const why=(m.men||[]).includes(me)?'@du':m.reply?.by===me?'Antwort':m.menAll?'@alle':'@Rolle';
    return `<button type="button" class="card nitem" data-mengo="${esc(m.path)}"><span class="nic" aria-hidden="true">${fo?'💬':'@'}</span><span class="ntx"><b>${esc(nameOf(m.by))}</b>: ${esc((m.text||'').replace(/\|\|.+?\|\|/g,'▒▒▒').slice(0,200))}<span class="meta">${why} · ${fo?'Forum · '+esc(th?.title||'Thema'):'#'+esc(c?.name||m.ch||'chat')} · ${esc(when(m.t))}</span></span></button>`}).join(''):'<p class="empty">Noch keine Erwähnungen.</p>'}
$('#menReload').addEventListener('click',()=>{mentions=null;renderMentions()});
$('#menList').addEventListener('click',e=>{const b=e.target.closest('[data-mengo]');if(!b)return;const m=mentions.find(x=>x.path===b.dataset.mengo);if(!m)return;
  if(m.parent==='chat'){goToMsg(m.path.split('/')[1],m.ch||'allgemein',m.t)}else location.hash='thread-'+m.parent.split('/')[1]});

/* ==================== Saisonale Deko ==================== */
function seasonNow(){const d=new Date(),m=d.getMonth()+1,day=d.getDate();
  if((m===12&&day>=27)||(m===1&&day<=2))return['silvester','🎆',['🎆','✨','🎉','🥂']];
  if(m===12)return['xmas','🎄',['❄️','❄','✨','❄️']];
  if(m===10&&day>=20||(m===11&&day===1))return['halloween','🎃',['🍂','🎃','🦇','🍁']];
  if(m===2&&day===14)return['valentin','💘',['💖','💕']];return null}
let seasonOn=true;try{seasonOn=localStorage.getItem('sh-season')!=='off'}catch(_){}
function applySeason(){const s=seasonNow(),b=$('#seasonBtn');let el=$('#season');b.hidden=!s;if(s)b.textContent=(seasonOn?s[1]:'🚫')+' Deko';
  document.documentElement.dataset.season=s&&seasonOn?s[0]:'';
  if(!s||!seasonOn){el?.remove();return}if(el)return;el=document.createElement('div');el.id='season';el.setAttribute('aria-hidden','true');
  let h='';for(let i=0;i<14;i++)h+=`<i style="left:${Math.round(Math.random()*100)}%;font-size:${12+Math.round(Math.random()*14)}px;animation-duration:${9+Math.random()*12}s;animation-delay:-${Math.random()*20}s">${s[2][i%s[2].length]}</i>`;
  el.innerHTML=h;document.body.appendChild(el)}
$('#seasonBtn').addEventListener('click',()=>{seasonOn=!seasonOn;try{localStorage.setItem('sh-season',seasonOn?'on':'off')}catch(_){}applySeason()});
applySeason();

/* ==================== Enten-Bot ==================== */
const BOT_RE=/^\/(w(?:ü|ue)rfeln|w|dice|m(?:ü|ue)nze|coin|wer|who|ente|hilfe)(?:\s+(\S+))?\s*$/i;
async function botCmd(v){const m=v.match(BOT_RE);if(!m)return false;const c=m[1].toLowerCase();
  if(c==='ente'||c==='hilfe'){status('🦆 Enten-Bot: /würfeln (oder /würfeln 20), /münze, /wer · Spiele: /ttt @Name, /ssp @Name, /quiz');setTimeout(()=>status(''),6000);return true}
  if(!can('bot')){status('Du darfst den Enten-Bot nicht nutzen.');return true}
  const cmd=/^(w|dice)/.test(c)&&c!=='wer'&&c!=='who'?'dice':/^(m|coin)/.test(c)?'coin':'who';
  try{const {error}=await sb.rpc('bot_cmd',{ch:curCh,cmd,arg:m[2]||null});if(error)throw error;refreshAll()}catch(err){fail(err)}return true}
const botText=m=>m.cmd==='dice'?`würfelt 🎲 <b>${esc(String(m.res).split('/')[0])}</b> <span class="meta">(W${esc(String(m.res).split('/')[1]||'6')})</span>`:m.cmd==='coin'?`wirft eine Münze 🪙 <b>${esc(m.res)}</b>`:`fragt „Wer?“ – die Ente wählt <b>${esc(nameOf(m.res))}</b> 👉`;

/* ==================== Mini-Spiele im Chat ==================== */
const GAME_RE=/^\/(ttt|tictactoe|tic-tac-toe|ssp|rps|schere|quiz)(?:\s+@?(.+))?\s*$/i;
async function gameCmd(v){const m=v.match(GAME_RE);if(!m)return false;if(!can('games_play')){status('Du darfst keine Mini-Spiele starten.');return true}
  const c=m[1].toLowerCase(),kind=/^(ttt|tic)/.test(c)?'ttt':c==='quiz'?'quiz':'rps';let opp=null;
  if(m[2]&&kind!=='quiz'){const n=m[2].trim().toLowerCase();opp=Object.keys(profiles).find(id=>id!==me&&(profiles[id].tag||'').toLowerCase()===n)||null;if(!opp){status('Mitspieler „'+m[2].trim()+'“ nicht gefunden – das Spiel ist offen für alle.')}}
  try{const {error}=await sb.rpc('game_new',{ch:curCh,kind,opp});if(error)throw error;refreshAll()}catch(err){fail(err)}return true}
const RPS={r:'✊',p:'✋',s:'✌️'},RPSN={r:'Stein',p:'Papier',s:'Schere'};
function gameHtml(m){const g=m.g||{},done=g.st==='done',me1=x=>x===me?'Du':esc(nameOf(x));let body='',title='';
  if(m.kind==='ttt'){title='❌⭕ Tic-Tac-Toe';const b=g.b||'.........',myT=(g.turn==='x'?g.x:g.o)===me||(!g.o&&g.turn==='o'&&g.x!==me);
    body=`<div class="meta">❌ ${me1(g.x)} vs ⭕ ${g.o?me1(g.o):'<i>offen – einfach mitspielen</i>'}</div><div class="ttt">${[...b].map((c,i)=>`<button type="button" data-gmv="${esc(m.id)}" data-v="${i}"${done||c!=='.'||!myT?' disabled':''} aria-label="Feld ${i+1}">${c==='x'?'❌':c==='o'?'⭕':''}</button>`).join('')}</div>
      <div class="gst">${done?(g.win==='draw'?'🤝 Unentschieden!':`🏆 ${me1(g.win)} ${g.win===me?'hast':'hat'} gewonnen!`):`${g.turn==='x'?'❌ '+me1(g.x):'⭕ '+(g.o?me1(g.o):'Gegner')} ${(g.turn==='x'?g.x:g.o)===me?'bist':'ist'} dran`}</div>`}
  else if(m.kind==='rps'){title='✊✋✌️ Schere, Stein, Papier';const p=g.p||[],ch=g.chose||[],inG=p.includes(me),canPlay=!done&&!ch.includes(me)&&(inG||p.length<2);
    body=`<div class="meta">${p.map(me1).join(' vs ')}${p.length<2?' vs <i>offen</i>':''}</div>${done?`<div class="gst">${p.map(x=>`${me1(x)}: ${RPS[g.pick?.[x]]||'?'} ${RPSN[g.pick?.[x]]||''}`).join(' · ')}<br>${g.win==='draw'?'🤝 Unentschieden!':`🏆 ${me1(g.win)} ${g.win===me?'hast':'hat'} gewonnen!`}</div>`
      :`<div class="bar" style="justify-content:center">${Object.keys(RPS).map(k=>`<button type="button" class="ghost" data-gmv="${esc(m.id)}" data-v="${k}"${canPlay?'':' disabled'} aria-label="${RPSN[k]}" style="font-size:26px">${RPS[k]}</button>`).join('')}</div><div class="gst">${ch.length?ch.map(x=>x===me?'Du hast gewählt ✓':esc(nameOf(x))+' hat gewählt ✓').join(' · '):'Noch niemand hat gewählt'}</div>`}`}
  else if(m.kind==='quiz'){title='🧠 Gaming-Quiz';const wr=g.wrong||[],can2=!done&&!wr.includes(me);
    body=`<div style="font-weight:700;margin:6px 0">${esc(g.q||'')}</div><div class="qz">${(g.opts||[]).map((o,i)=>`<button type="button" class="ghost${done&&g.ans===i?' ok':''}" data-gmv="${esc(m.id)}" data-v="${i}"${can2?'':' disabled'}>${esc(o)}</button>`).join('')}</div>
      <div class="gst">${done?`🏆 ${me1(g.win)} ${g.win===me?'hast':'hat'} richtig geantwortet!`:wr.length?'❌ Falsch geraten: '+wr.map(me1).join(', '):'Wer weiß es zuerst?'}</div>`}
  return `<div class="sys game" id="m-${esc(m.id)}"><b>${title}</b> <span class="meta">· gestartet von ${m.by===me?"dir":esc(nameOf(m.by))}</span>${body}<div class="meta">${esc(when(m.t))}</div>${acts('chat/'+m.id,m)}</div>`}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-gmv]');if(!b||b.disabled)return;b.disabled=true;
  try{const {error}=await sb.rpc('game_move',{gid:b.dataset.gmv,mv:b.dataset.v});if(error)throw error;liveFetch('chat/'+b.dataset.gmv)}catch(err){fail(err);b.disabled=false}});

/* ==================== Geheime Nachrichten (DM) ==================== */
let burnOn=false;const burnShown={};
function burnHtml(d){if(d.from===me)return `<div class="burn">🔥 <b>Geheim</b> – verschwindet, sobald ${esc(nameOf(d.to))} sie gelesen hat</div><div class="txt">${fmt(d.text||'')}</div>`;
  const s=burnShown[d.id];if(s){const left=Math.max(0,Math.ceil((s-Date.now())/1000));return `<div class="burn">🔥 Verschwindet in ${left} s</div><div class="txt">${fmt(d.text||'')}</div>`}
  return `<button type="button" class="ghost burnbtn" data-burn="${esc(d.id)}">🔥 Geheime Nachricht – tippen zum Lesen</button>`}
document.addEventListener('click',e=>{const b=e.target.closest('[data-burn]');if(!b)return;const id=b.dataset.burn;if(burnShown[id])return;burnShown[id]=Date.now()+20000;renderConv();
  const iv=setInterval(()=>{if(Date.now()<burnShown[id]){if(curView()==='nachrichten')renderConv();return}clearInterval(iv);
    sb.rpc('burn_dm',{mid:id}).then(()=>{dms=dms.filter(x=>x.id!==id);delete burnShown[id];renderDms()},()=>{})},1000)});
function paintBurn(){const b=$('#dmBurn');if(!b)return;b.classList.toggle('on',burnOn);b.setAttribute('aria-pressed',burnOn);b.title=burnOn?'Geheime Nachricht: AN (verschwindet nach dem Lesen)':'Geheime Nachricht senden';$('#dmIn').placeholder=burnOn?'🔥 Geheime Nachricht …':'Nachricht …'}
$('#dmBurn').addEventListener('click',()=>{burnOn=!burnOn;paintBurn()});

/* ==================== Persönlich angepinnte Nachrichten ==================== */
const myPins=()=>prefs.myPins||[];const isMyPin=p=>myPins().some(x=>x.p===p);
function toggleMyPin(path,o){const l=myPins();prefs={...prefs,myPins:isMyPin(path)?l.filter(x=>x.p!==path):[{p:path,ch:o.ch||'allgemein',txt:(o.text||'').slice(0,140),by:o.by,t:o.t},...l].slice(0,30)};savePrefs();renderMyPins();renderChatKeep?.()}
function renderMyPins(){const el=$('#myPins');if(!el)return;const l=myPins().filter(x=>x.ch===curCh);if(!l.length||curView()!=='chat'){el.hidden=true;return}el.hidden=false;
  el.innerHTML=`<details><summary>📌 Für dich angepinnt (${l.length})</summary>${l.map(x=>`<div class="mypin"><button type="button" class="ln" data-mypgo="${esc(x.p)}"><b>${esc(nameOf(x.by))}</b>: ${esc((x.txt||'').replace(/\|\|.+?\|\|/g,'▒▒▒')||'…')} <span class="meta">${esc(when(x.t))}</span></button><button type="button" class="ghost sm" data-mypdel="${esc(x.p)}" aria-label="Lösen">✕</button></div>`).join('')}</details>`}
document.addEventListener('click',e=>{const a=e.target.closest('[data-mypin]');if(a){const path=a.closest('.acts')?.dataset.path,o=path&&byPath(path);if(o)toggleMyPin(path,o);a.closest('.mmenu')?.setAttribute('hidden','');return}
  const g=e.target.closest('[data-mypgo]');if(g){const x=myPins().find(y=>y.p===g.dataset.mypgo);if(x)goToMsg(x.p.split('/')[1],x.ch,x.t);return}
  const d=e.target.closest('[data-mypdel]');if(d){prefs={...prefs,myPins:myPins().filter(x=>x.p!==d.dataset.mypdel)};savePrefs();renderMyPins()}});

/* ==================== Übersetzen ==================== */
async function translateTo(text){const q=encodeURIComponent(text.slice(0,480));
  for(const lp of ['Autodetect|de','en|de']){try{const r=await fetch(`https://api.mymemory.translated.net/get?q=${q}&langpair=${encodeURIComponent(lp)}`);if(!r.ok)continue;const j=await r.json();const t=j?.responseData?.translatedText;if(t&&j.responseStatus==200&&!/INVALID|QUERY LENGTH|MYMEMORY WARNING/i.test(t))return t}catch(_){}}
  throw new Error('Übersetzung gerade nicht möglich. Versuch es später noch einmal.')}
document.addEventListener('click',async e=>{const b=e.target.closest('[data-tr]');if(!b)return;const acts=b.closest('.acts'),path=acts?.dataset.path,o=path&&byPath(path);if(!o?.text)return;
  b.closest('.mmenu')?.setAttribute('hidden','');let box=acts.parentElement.querySelector(':scope > .trbox');if(box){box.remove();return}
  box=document.createElement('div');box.className='trbox';box.textContent='🌐 Übersetze …';acts.before(box);
  try{const t=await translateTo(o.text.replace(/\|\|.+?\|\|/g,'…'));const d=document.createElement('div');d.textContent=t;box.innerHTML='<span class="meta">🌐 Übersetzung (MyMemory)</span>';box.appendChild(d)}catch(err){box.textContent='🌐 '+err.message}});

/* ==================== Willkommens-Tour ==================== */
const TOUR=[['👋 Willkommen bei Squad Hub!','Hier triffst du die Crew: chatten, zocken planen, Clips teilen und mehr. Diese kurze Tour zeigt dir das Wichtigste.','start'],
  ['🏠 Startseite','Auf der Startseite siehst du, wer online ist, die nächsten Termine, Countdowns und was es Neues gibt.','start'],
  ['💬 Chat & Forum','Im Chat redet ihr in Kanälen. Mit @Name erwähnst du jemanden. Tipp: /ente zeigt die Befehle des Enten-Bots, /ttt startet Tic-Tac-Toe.','chat'],
  ['✉️ Nachrichten','Direkt- und Gruppennachrichten findest du unter „Nachrichten“. Mit 🔥 schickst du eine geheime Nachricht, die nach dem Lesen verschwindet.','nachrichten'],
  ['🎮 Spiele','Unter „Spiele“ gibt es die Spiele der Crew, Releases, Session-Log, Wunschliste, Clips, To-dos und Server-Infos.','spiele'],
  ['🙂 Dein Profil','Unter „Mein Profil“ stellst du Profilbild, Banner, Lieblingsspiele und Benachrichtigungen ein. Viel Spaß! 🦆','profil']];
let tourI=0;
function showTour(i){tourI=i;const s=TOUR[i];$('#tourT').textContent=s[0];$('#tourB').textContent=s[1];$('#tourN').textContent=`${i+1} / ${TOUR.length}`;$('#tourPrev').hidden=i===0;$('#tourNext').textContent=i===TOUR.length-1?'Los geht’s!':'Weiter';$('#tourDlg').hidden=false;if(viewOk(s[2]))location.hash=s[2]}
function endTour(){$('#tourDlg').hidden=true;try{localStorage.setItem('sh-tour-off','1')}catch(_){}if(!prefs.tourDone){prefs={...prefs,tourDone:1};savePrefs()}}
$('#tourNext').addEventListener('click',()=>{tourI<TOUR.length-1?showTour(tourI+1):endTour()});$('#tourPrev').addEventListener('click',()=>showTour(Math.max(0,tourI-1)));$('#tourSkip').addEventListener('click',endTour);
$('#tourAgain').addEventListener('click',()=>showTour(0));
function maybeTour(){if(!me||prefs.tourDone||!rawProfiles[me]?.tag)return;try{if(localStorage.getItem('sh-tour-off'))return}catch(_){}const s=sinceMap[me];if(s&&Date.now()-new Date(s)>3*864e5)return;showTour(0)}

/* ==================== Täglicher Login-Bonus ==================== */
let dailyMap={};
async function claimDaily(){try{const {data,error}=await sb.rpc('daily_claim');if(error||!data)return;dailyMap[me]=data;
  if(data.fresh){status(`🔥 Tag ${data.streak} in Folge! +2 XP Login-Bonus${data.streak>1&&data.streak===data.best?' – neuer Rekord!':''}`);setTimeout(()=>status(''),6000);xpT=0}}catch(_){}}
const streakHTML=id=>{const d=dailyMap[id];if(!d)return '';const t=new Date();t.setHours(0,0,0,0);const last=new Date(d.last+'T00:00');const alive=(t-last)/864e5<=1;
  return `<div><div class="meta">Login-Serie</div>${alive&&d.streak>0?`🔥 <b>${d.streak}</b> ${d.streak===1?'Tag':'Tage'} in Folge`:'Keine aktive Serie'} <span class="meta">· Rekord ${d.best||0} · ${d.total||0} Tage insgesamt</span></div>`};

/* ==================== Profil-Rahmen ==================== */
const FRAMES=[['bronze','Bronze',5],['silver','Silber',10],['gold','Gold',20],['dia','Diamant',35],['leg','Legendär',50]];
const lvlOfId=id=>xpMap&&xpMap[id]?lvlOf(xpMap[id]):0;
const frameLvl=id=>adminIds.has(id)?999:lvlOfId(id);
function frameOf(id){const p=rawProfiles[id],f=p?.frame||'auto';if(f==='none')return '';const l=frameLvl(id),un=FRAMES.filter(x=>l>=x[2]);if(!un.length)return '';
  return f!=='auto'&&un.some(x=>x[0]===f)?f:un[un.length-1][0]}
function paintFrameSel(){const s=$('#pFrame');if(!s)return;const id=pid?.()||me,l=frameLvl(id),cur=rawProfiles[id]?.frame||'auto';
  s.innerHTML=`<option value="auto">Automatisch (bester freigeschalteter)</option><option value="none">Kein Rahmen</option>`+FRAMES.map(([k,n,m])=>`<option value="${k}"${l<m?' disabled':''}>${n} ${l<m?'🔒 ab Level '+m:'✓'}</option>`).join('');s.value=cur;$('#pFrameInfo').textContent=adminIds.has(id)?'Als Owner hast du alle Rahmen freigeschaltet.':xpMap?`Du bist Level ${l}. Rahmen schaltest du mit Level 5, 10, 20, 35 und 50 frei.`:''}

/* ==================== Aktivitäts-Heatmap ==================== */
async function loadHeat(){const el=$('#heat');el.innerHTML='<p class="meta">Lädt …</p>';
  try{const {data,error}=await sb.rpc('activity_heat');if(error)throw error;const m={};let mx=1;for(const [d,h,n] of data||[]){m[d+'-'+h]=n;mx=Math.max(mx,n)}
    const D=['Mo','Di','Mi','Do','Fr','Sa','So'];let best=null;for(const [d,h,n] of data||[])if(!best||n>best[2])best=[d,h,n];
    el.innerHTML=`<div class="heat"><span></span>${[...Array(24)].map((_,h)=>`<span class="hh">${h%3===0?h:''}</span>`).join('')}${D.map((dn,i)=>`<span class="hd">${dn}</span>${[...Array(24)].map((_,h)=>{const n=m[(i+1)+'-'+h]||0;return `<span class="hc" style="--a:${n?Math.max(.12,n/mx).toFixed(2):0}" title="${dn} ${h}–${h+1} Uhr: ${n}"></span>`}).join('')}`).join('')}</div>
      <p class="meta" style="margin:8px 0 0">${best?`Am aktivsten: <b>${D[best[0]-1]} zwischen ${best[1]} und ${best[1]+1} Uhr</b>. `:''}Grundlage: Nachrichten, Forenbeiträge, Gesuche, Sessions und Galerie der letzten 60 Tage.</p>`}catch(err){el.innerHTML='<p class="meta">Konnte nicht geladen werden.</p>'}}
$('#heatLoad').addEventListener('click',loadHeat);

/* ==================== Mitglieder vergleichen ==================== */
let lastCmp=null;
async function renderCmp(a,b){lastCmp=[a,b];const el=$('#profCmp');if(!el)return;if(!a||!b||a===b){el.innerHTML='';return}
  await Promise.all([loadBadges(a),loadBadges(b),loadXP()]);
  const gs=id=>new Set((rawProfiles[id]?.games||'').split(',').map(s=>s.trim().toLowerCase()).filter(Boolean)),ga=gs(a),gb=gs(b);
  const common=[...ga].filter(x=>gb.has(x)),ses=id=>sessions.filter(s=>s.by===id||(s.with||[]).includes(id)).length,both=sessions.filter(s=>[s.by,...(s.with||[])].includes(a)&&[s.by,...(s.with||[])].includes(b)).length;
  const st=id=>badgeCache[id]?.s||{},row=(l,x,y,hi=true)=>{const nx=+x||0,ny=+y||0;return `<tr><td class="${hi&&nx>ny?'win':''}">${esc(String(x))}</td><th>${l}</th><td class="${hi&&ny>nx?'win':''}">${esc(String(y))}</td></tr>`};
  const sel=Object.keys(profiles).filter(id=>id!==a).sort((x,y)=>nameOf(x).localeCompare(nameOf(y),'de'));
  el.innerHTML=`<div class="fhead" style="margin-top:16px"><h3>⚖️ Vergleich</h3><select id="cmpSel" aria-label="Vergleichen mit" style="width:auto">${sel.map(id=>`<option value="${esc(id)}"${id===b?' selected':''}>${esc(nameOf(id))}${id===me?' (du)':''}</option>`).join('')}</select></div>
    <div class="card"><table class="cmp"><tr><td>${av(a)}<br><b>${esc(nameOf(a))}</b></td><th></th><td>${av(b)}<br><b>${esc(nameOf(b))}</b></td></tr>
    ${row('Level',lvlOfId(a),lvlOfId(b))}${row('XP',xpMap?.[a]||0,xpMap?.[b]||0)}${row('Nachrichten',st(a).msgs||0,st(b).msgs||0)}${row('Reaktionen bekommen',st(a).react||0,st(b).react||0)}${row('Forenthemen',st(a).threads||0,st(b).threads||0)}${row('Sessions',ses(a),ses(b))}${row('Login-Serie',dailyMap[a]?.streak||0,dailyMap[b]?.streak||0)}
    </table><p style="margin:10px 0 0">🤝 <b>${both}</b> ${both===1?'Session':'Sessions'} zusammen · 🎮 Gemeinsame Spiele: ${common.length?common.map(g=>`<span class="chip">${esc(g)}</span>`).join(' '):'<span class="meta">keine</span>'}</p></div>`}
document.addEventListener('change',e=>{if(e.target.id==='cmpSel')renderCmp(profId,e.target.value)});
document.addEventListener('click',e=>{if(e.target.closest('[data-cmp]')){renderCmp(profId,me===profId?Object.keys(profiles).find(x=>x!==me):me)}});

/* ==================== Menü-Gruppen ==================== */
let navClosed=[];try{navClosed=JSON.parse(localStorage.getItem('sh-navc')||'[]')}catch(_){}
function paintNavGroups(){const cur=location.hash.slice(1).split('-')[0];for(const g of document.querySelectorAll('#nav .ngrp')){const links=[...g.querySelectorAll('a')];g.hidden=links.every(a=>a.hidden);
  const act=links.some(a=>a.getAttribute('aria-current')==='page');const cl=navClosed.includes(g.dataset.g)&&!act;g.classList.toggle('closed',cl);g.querySelector('.ngh').setAttribute('aria-expanded',String(!cl))}}
document.addEventListener('click',e=>{const h=e.target.closest('.ngh');if(!h)return;const g=h.parentElement.dataset.g;navClosed=navClosed.includes(g)?navClosed.filter(x=>x!==g):[...navClosed,g];try{localStorage.setItem('sh-navc',JSON.stringify(navClosed))}catch(_){}paintNavGroups()});
addEventListener('hashchange',()=>setTimeout(paintNavGroups,0));
/* ==================== Aufräumen: alte ausgeblendete Benachrichtigungen ==================== */
function pruneNotifPrefs(){const h=prefs.nHide||[];if(h.length<50)return;const old=Date.now()-60*864e5;const keep=h.filter(k=>{const t=+String(k).split('|').pop();return !t||t>old});if(keep.length!==h.length){prefs={...prefs,nHide:keep};savePrefs()}}
setTimeout(()=>{try{pruneNotifPrefs()}catch(_){}},30000);

/* ==================== Wischgesten (Handy) ==================== */
(()=>{let sx=0,sy=0,el=null,mode='',st=0;const T=window.matchMedia('(pointer:coarse)');
  addEventListener('touchstart',e=>{if(!T.matches||e.touches.length!==1)return;const t=e.touches[0];sx=t.clientX;sy=t.clientY;st=Date.now();mode='';el=null;
    if(sx<28&&!$('#side').classList.contains('open'))mode='nav';
    else{const m=e.target.closest('#log .msg, #log .sys');if(m&&!e.target.closest('button,a,input,textarea,select,.mmenu,.ttt,.qz'))el=m,mode='msg'}},{passive:true});
  addEventListener('touchmove',e=>{if(mode!=='msg'||!el)return;const t=e.touches[0],dx=t.clientX-sx,dy=t.clientY-sy;if(Math.abs(dy)>30&&Math.abs(dy)>Math.abs(dx)){el.style.transform='';mode='';return}
    if(dx>0)el.style.transform=`translateX(${Math.min(dx,80)}px)`},{passive:true});
  addEventListener('touchend',e=>{const t=e.changedTouches[0],dx=t.clientX-sx,dy=Math.abs(t.clientY-sy),fast=Date.now()-st<700;
    if(mode==='nav'&&dx>70&&dy<50&&fast)setMenu(true);
    else if(mode==='msg'&&el){el.style.transition='transform .15s';el.style.transform='';const m=el;setTimeout(()=>m.style.transition='',160);
      if(dx>65&&dy<40){const r=el.querySelector('[data-reply]');if(r){r.click();navigator.vibrate?.(10)}}}
    else if($('#side').classList.contains('open')&&dx<-70&&dy<50&&fast)setMenu(false);
    mode='';el=null},{passive:true});
})();
/* ==================== Schnellsuche ==================== */
let qsSel=0,qsItems=[];
function openQS(){$('#qsDlg').hidden=false;$('#qsIn').value='';renderQS();setTimeout(()=>$('#qsIn').focus(),30)}
function closeQS(){$('#qsDlg').hidden=true}
document.addEventListener('click',e=>{if(e.target.closest('[data-qs]')){openQS();return}if(e.target.id==='qsDlg')closeQS()});
addEventListener('keydown',e=>{if(!me)return;const tg=e.target,typing=/^(INPUT|TEXTAREA|SELECT)$/.test(tg.tagName)||tg.isContentEditable;
  if((e.key==='k'&&(e.ctrlKey||e.metaKey))||(e.key==='/'&&!typing)){e.preventDefault();openQS();return}
  if($('#qsDlg').hidden)return;if(e.key==='Escape'){closeQS();return}
  if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();qsSel=Math.max(0,Math.min(qsItems.length-1,qsSel+(e.key==='ArrowDown'?1:-1)));paintQSSel();return}
  if(e.key==='Enter'&&tg.id==='qsIn'&&qsItems[qsSel]){e.preventDefault();qsItems[qsSel].go()}});
$('#qsIn').addEventListener('input',()=>{qsSel=0;renderQS()});
function paintQSSel(){[...$('#qsRes').querySelectorAll('button[data-qi]')].forEach((b,i)=>{b.classList.toggle('sel',i===qsSel);if(i===qsSel)b.scrollIntoView({block:'nearest'})})}
function renderQS(){const q=$('#qsIn').value.trim().toLowerCase();qsItems=[];if(q.length<2){$('#qsRes').innerHTML='<p class="meta">Mindestens 2 Zeichen eingeben. Tipp: Strg+K oder / öffnet die Suche überall.</p>';return}
  const hit=t=>String(t||'').toLowerCase().includes(q),snip=t=>{const x=String(t||''),i=x.toLowerCase().indexOf(q);return i<0?x.slice(0,90):(i>30?'…':'')+x.slice(Math.max(0,i-30),i+60)};
  const groupsOut=[];const add=(g,label,meta,go)=>{let gr=groupsOut.find(x=>x.g===g);if(!gr){gr={g,l:[]};groupsOut.push(gr)}if(gr.l.length<6){gr.l.push({label,meta});qsItems.push({go:()=>{closeQS();go()}})}};
  if(can('members_view'))for(const [id,p] of Object.entries(profiles))if(hit(p.tag)||hit(p.name))add('Mitglieder','👤 '+p.tag,p.name||'',()=>location.hash='spieler-'+id);
  if(can('chat_read'))for(const m of [...msgs].reverse())if(!m.sys&&hit(m.text)&&chIdVis(m.ch||'allgemein'))add('Chat','💬 '+nameOf(m.by)+': '+snip(m.text),'#'+(channels.find(c=>c.id===(m.ch||'allgemein'))?.name||'')+' · '+when(m.t),()=>goToMsg(m.id,m.ch,m.t));
  if(can('forum_read'))for(const t of threads)if(hit(t.title)||hit(t.body))add('Forum','📝 '+t.title,snip(hit(t.title)?'':t.body)||nameOf(t.by),()=>location.hash='thread-'+t.id);
  if(can('wiki_view'))for(const w of wikis)if(hit(w.title)||hit(w.body)||hit(w.cat))add('Wiki','📄 '+w.title,snip(hit(w.title)?w.cat:w.body),()=>{wikiCur=w.id;wikiEdit=null;location.hash='wiki';renderWiki()});
  if(can('gallery_view'))for(const g of gallery)if(hit(g.title)||hit(g.game))add('Galerie','📸 '+(g.title||g.game),g.game||'',()=>{galF=(g.game||'').trim();location.hash='galerie';renderGallery()});
  if(can('games_view'))for(const g of crewGames())if(hit(g.n))add('Spiele','🎮 '+g.n,g.pl.length+' aus der Crew',()=>{gTab='lib';location.hash='spiele';$('#gameSearch').value=g.n;renderGTab()});
  if(can('releases_view'))for(const r of releases)if(hit(r.title))add('Releases','📆 '+r.title,new Date(r.date+'T12:00').toLocaleDateString('de-DE'),()=>{gTab='rel';location.hash='spiele';renderGTab()});
  if(can('events_view'))for(const e of events)if(hit(e.title)||hit(e.game))add('Termine','📅 '+e.title,e.game||'',()=>location.hash='kalender');
  let i=0;$('#qsRes').innerHTML=groupsOut.length?groupsOut.map(g=>`<h4>${esc(g.g)}</h4>${g.l.map(x=>`<button type="button" data-qi="${i++}"><div>${esc(x.label)}</div>${x.meta?`<div class="meta">${esc(x.meta)}</div>`:''}</button>`).join('')}`).join(''):'<p class="meta">Nichts gefunden.</p>';paintQSSel()}
$('#qsRes').addEventListener('click',e=>{const b=e.target.closest('[data-qi]');if(b)qsItems[+b.dataset.qi]?.go()});

/* ---------- Konto löschen ---------- */
$('#delForm').addEventListener('submit',async e=>{e.preventDefault();if(viewAs||isAdmin)return;const b=$('#delBtn'),msg=$('#delMsg'),tag=rawProfiles[me]?.tag||'';
  if($('#delTag').value.trim().toLowerCase()!==tag.toLowerCase()){msg.textContent=`Bitte genau „${tag}“ eintippen.`;return}
  if(!b.dataset.armed){b.dataset.armed=1;b.textContent='Wirklich? Nochmal klicken';setTimeout(()=>{b.dataset.armed='';b.textContent='Konto endgültig löschen'},5000);return}
  b.disabled=true;msg.textContent='Wird gelöscht …';
  try{const {error}=await sb.rpc('delete_my_account',{confirm_tag:$('#delTag').value.trim()});if(error)throw error;
    try{for(const k of Object.keys(localStorage))if(k.startsWith('sh-'))localStorage.removeItem(k)}catch(_){}
    await sb.auth.signOut().catch(()=>{});alert('Dein Konto wurde gelöscht. Tschüss!');location.hash='';location.reload()}
  catch(err){msg.textContent=String(err?.message||err);b.disabled=false;b.dataset.armed='';b.textContent='Konto endgültig löschen'}});
function renderDeleted(){const sec=$('#secDeleted');sec.hidden=!can('deleted_manage');if(sec.hidden)return;
  const all=Object.entries(deletedMap).sort((a,b)=>b[1].t-a[1].t),list=delShowDone?all:all.filter(([,d])=>d.status==='open');
  $('#delList').innerHTML=list.length?list.map(([id,d])=>`<div class="card rep${d.status!=='open'?' done':''}"><div><b>${esc(d.tag)}</b> <span class="meta">· Konto gelöscht ${esc(when(d.t))}</span></div>
    <div class="meta">${d.chat||0} Chat-Nachrichten · ${d.threads||0} Forenthemen · ${d.replies||0} Forenantworten</div>
    ${d.status==='open'?`<div class="bar"><button type="button" class="ghost" data-delkeep="${esc(id)}">Beiträge behalten</button><button type="button" class="danger" data-delpurge="${esc(id)}">Beiträge löschen</button></div>`:`<div class="meta">${d.self?`🗑️ Hat das Konto mit allen ${d.removed||0} Beiträgen selbst gelöscht`:d.status==='purged'?`🗑️ ${d.removed||0} Beiträge gelöscht`:'✓ Beiträge behalten'}${d.doneBy?' von '+esc(nameOf(d.doneBy)):''}</div>`}</div>`).join(''):(all.length?'<p class="empty">Keine offenen Entscheidungen.</p>':'<p class="empty">Niemand hat sein Konto gelöscht.</p>');
  $('#delShowDone').parentElement.hidden=!all.some(([,d])=>d.status!=='open')}
$('#delShowDone').addEventListener('change',e=>{delShowDone=e.target.checked;renderDeleted()});
$('#delList').addEventListener('click',async e=>{const k=e.target.closest('[data-delkeep]'),pg=e.target.closest('[data-delpurge]');if(!k&&!pg)return;
  const b=k||pg;if(pg&&!armed(b,'Beiträge löschen','Wirklich alles löschen?',4000))return;b.disabled=true;
  try{const {error}=await sb.rpc('resolve_deleted',{target:(k||pg).dataset[k?'delkeep':'delpurge'],purge:!!pg});if(error)throw error;touch('deleted/x');refreshAll()}catch(err){fail(err);b.disabled=false}});

/* ---------- Passwort ändern ---------- */
const hasPw=()=>!!authUser&&((authUser.identities||[]).some(i=>i.provider==='email')||authUser.app_metadata?.provider==='email'||(authUser.app_metadata?.providers||[]).includes('email'));
function renderPw(){if(!authUser)return;const pw=hasPw(),prov=(authUser.app_metadata?.providers||[authUser.app_metadata?.provider]).filter(x=>x&&x!=='email').map(x=>x==='discord'?'Discord':x==='google'?'Google':x);
  $('#pwMail').value=authUser.email||'';$('#pwOld').hidden=!pw;$('#pwOld').required=pw;$('#pwCode').hidden=!(pw&&mfaFactor&&!devTok());
  $('#pwHead').textContent=pw?'Passwort ändern':'Passwort festlegen';
  $('#pwInfo').textContent=pw?'Gib zuerst dein aktuelles Passwort ein.':`Du meldest dich bisher mit ${prov.join(' / ')||'einem anderen Dienst'} an. Mit einem Passwort kannst du dich zusätzlich mit deiner E-Mail ${authUser.email||''} anmelden.`}
$('#pwForm').addEventListener('submit',async e=>{e.preventDefault();if(viewAs)return;const msg=$('#pwMsg'),n1=$('#pwNew').value,n2=$('#pwNew2').value;msg.textContent='';
  if(n1.length<8){msg.textContent='Mindestens 8 Zeichen.';return}if(n1!==n2){msg.textContent='Die beiden neuen Passwörter sind nicht gleich.';return}
  const btn=$('#pwBtn');btn.disabled=true;
  try{if(hasPw()){if(!$('#pwOld').value){msg.textContent='Bitte aktuelles Passwort eingeben.';return}if($('#pwOld').value===n1){msg.textContent='Das neue Passwort ist dasselbe wie das alte.';return}
      if(mfaFactor&&!devTok()&&!/^\d{6}$/.test($('#pwCode').value.trim())){msg.textContent='Bitte den 6-stelligen Code aus deiner Authenticator-App eingeben.';return}
      try{await pwOk(n1)}catch(err){msg.textContent=err.message;return}
      const {error:e1}=await sb.auth.signInWithPassword({email:authUser.email,password:$('#pwOld').value});if(e1){msg.textContent='Das aktuelle Passwort stimmt nicht.';return}
      if(mfaFactor&&!(devTok()&&await devLogin())){const {error:e2}=await sb.auth.mfa.challengeAndVerify({factorId:mfaFactor.id,code:$('#pwCode').value.trim()});if(e2){msg.textContent='Der Code stimmt nicht. Bitte melde dich neu an.';setTimeout(logout,2500);return}}}
    else{try{await pwOk(n1)}catch(err){msg.textContent=err.message;return}}
    const {data,error}=await sb.auth.updateUser({password:n1});if(error)throw error;if(data?.user)authUser=data.user;
    $('#pwForm').reset();$('#pwMail').value=authUser.email||'';msg.textContent='Passwort gespeichert ✓';renderPw()}
  catch(err){msg.textContent=/should be different|same/i.test(err?.message||'')?'Das neue Passwort ist dasselbe wie das alte.':/weak|Password should/i.test(err?.message||'')?'Das Passwort ist zu schwach. Nimm mindestens 8 Zeichen, gemischt aus Buchstaben und Zahlen.':/reauth|nonce/i.test(err?.message||'')?'Aus Sicherheitsgründen bitte einmal ab- und wieder anmelden, dann nochmal versuchen.':'Das hat nicht geklappt: '+(err?.message||err)}
  finally{btn.disabled=false}});

/* ---------- Geleakte Passwörter (Have I Been Pwned, nur 5 Zeichen des Hashs verlassen das Gerät) ---------- */
async function pwOk(pw){let n=0;
  try{const h=[...new Uint8Array(await crypto.subtle.digest('SHA-1',new TextEncoder().encode(pw)))].map(b=>b.toString(16).padStart(2,'0')).join('').toUpperCase();
    const ctl=new AbortController(),to=setTimeout(()=>ctl.abort(),5000);
    const r=await fetch('https://api.pwnedpasswords.com/range/'+h.slice(0,5),{headers:{'Add-Padding':'true'},signal:ctl.signal});clearTimeout(to);
    if(r.ok){const t=await r.text(),suf=h.slice(5);for(const l of t.split('\n')){const [s2,c]=l.trim().split(':');if(s2===suf){n=+c||0;break}}}}
  catch(e){console.warn('Passwort-Check nicht erreichbar',e)}
  if(n>0)throw Object.assign(new Error(`Dieses Passwort ist aus Datenlecks bekannt (${n.toLocaleString('de-DE')}× gefunden) und daher unsicher. Bitte nimm ein anderes.`),{pwned:1})}

/* ---------- Zwei-Faktor-Anmeldung (TOTP) ---------- */
let mfaGate=null,mfaDone=null,mfaFactor=null,mfaNeed=false,mfaSetup=null;
const mfaErr=e=>/code|verif|invalid|expired/i.test(e?.message||'')?'Der Code stimmt nicht oder ist abgelaufen. Nimm den aktuellen aus der App.':'Das hat nicht geklappt. Versuch es nochmal.';
async function mfaLoad(){const {data}=await sb.auth.mfa.listFactors();mfaFactor=(data?.totp||[]).find(f=>f.status==='verified')||null;return data}
async function mfaEnroll(){const d=await mfaLoad();for(const f of (d?.all||[]).filter(f=>f.status!=='verified'))await sb.auth.mfa.unenroll({factorId:f.id}).catch(()=>{});
  const {data,error}=await sb.auth.mfa.enroll({factorType:'totp',issuer:'Squad Hub',friendlyName:'Squad Hub '+Date.now().toString(36)});if(error)throw error;
  return{factorId:data.id,qr:data.totp.qr_code,secret:data.totp.secret}}
const mfaQR=st=>`<div style="display:grid;gap:8px;justify-items:center;text-align:center"><img src="${esc(st.qr)}" alt="QR-Code für die Authenticator-App" style="width:190px;height:190px;background:#fff;border-radius:10px;padding:6px">
  <div class="gsmall">Oder diesen Schlüssel von Hand eintragen:<br><code style="user-select:all;word-break:break-all">${esc(st.secret)}</code></div></div>`;
function mfaGateHTML(){const g=mfaGate,form=`<form id="gMfa"><input id="gMfaCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" pattern="\\d{6}" required placeholder="6-stelliger Code" aria-label="Code aus der Authenticator-App"><button>Bestätigen</button>${remBox}</form><p class="gerr" id="gErr"></p>`;
  if(g.mode==='challenge')return `<p><b>Zwei-Faktor-Anmeldung</b></p><p>Gib den aktuellen Code aus deiner Authenticator-App ein.</p>${form}${logoutLink}`;
  return `<p><b>Zwei-Faktor-Anmeldung einrichten</b></p><p>Für dein Konto ist sie Pflicht. Du brauchst eine Authenticator-App, z. B. Google Authenticator, Microsoft Authenticator oder 2FAS.</p>`+
    (g.qr?`${mfaQR(g)}<p class="gsmall">Scanne den Code mit der App und gib danach den angezeigten 6-stelligen Code ein.</p>${form}`:`<button type="button" id="gMfaStart">Einrichtung starten</button><p class="gerr" id="gErr"></p>`)+logoutLink}
/* „Dieses Gerät 30 Tage merken“ */
let devTrusted=false,devList=null;
const devKey=()=>'sh-dev-'+me,devTok=()=>{try{return localStorage.getItem(devKey())||''}catch(_){return ''}};
const devLabel=()=>{const u=navigator.userAgent,os=/iPhone/.test(u)?'iPhone':/iPad/.test(u)?'iPad':/Android/.test(u)?'Android':/Mac OS X/.test(u)?'Mac':/Windows/.test(u)?'Windows':/Linux/.test(u)?'Linux':'Gerät',
  br=/Edg/.test(u)?'Edge':/CriOS|Chrome/.test(u)?'Chrome':/FxiOS|Firefox/.test(u)?'Firefox':/Safari/.test(u)?'Safari':'Browser';return os+' · '+br};
async function devRemember(){try{const {data,error}=await sb.rpc('trust_device',{label:devLabel()});if(error)throw error;localStorage.setItem(devKey(),data);devTrusted=true;devList=null}catch(e){console.warn('Gerät merken',e)}}
async function devLogin(){const t=devTok();if(!t)return false;try{const {data,error}=await sb.rpc('device_login',{token:t});if(error)throw error;if(data){devTrusted=true;return true}try{localStorage.removeItem(devKey())}catch(_){}}catch(e){console.warn('Gerät',e)}return false}
async function devLoad(){try{const {data}=await sb.rpc('my_devices');devList=data||[];devTrusted=devList.some(d=>d.current)}catch(_){devList=[]}renderMfa()}
const remBox=`<label class="gsmall" style="display:flex;gap:8px;align-items:center;margin:6px 0 0"><input type="checkbox" id="gMfaRem" checked style="width:auto;min-height:0"> Dieses Gerät 30 Tage merken</label>`;
/* Vor dem Laden: Code abfragen bzw. Einrichtung erzwingen */
async function mfaCheck(){try{const {data:al}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();await mfaLoad();
    const {data:need}=await sb.rpc('mfa_needed');mfaNeed=!!need;
    if(al?.currentLevel==='aal2')return;
    if(mfaFactor&&await devLogin())return;
    if(mfaFactor)mfaGate={mode:'challenge',factorId:mfaFactor.id};else if(mfaNeed)mfaGate={mode:'enroll'};else return;
    gateState='';updateGate();await new Promise(r=>mfaDone=r);await mfaLoad()}
  catch(e){console.warn('2FA',e)}}
function renderMfa(){const box=$('#mfaBox');if(!box||!authUser)return;
  if(mfaSetup){box.innerHTML=`<p class="meta" style="margin:0">Scanne den Code mit deiner Authenticator-App (z. B. Google Authenticator, Microsoft Authenticator oder 2FAS) und gib danach den angezeigten Code ein.</p>${mfaQR(mfaSetup)}
    <form id="mfaVer" class="bar"><input id="mfaCode" inputmode="numeric" autocomplete="one-time-code" maxlength="6" required placeholder="6-stelliger Code" aria-label="Code aus der Authenticator-App" style="flex:1"><button>Aktivieren</button><button type="button" class="ghost" id="mfaCancel">Abbrechen</button></form><span class="smsg" id="mfaMsg"></span>`;return}
  if(mfaFactor&&devList===null){devList=[];devLoad()}
  const devs=mfaFactor?`<div class="meta" style="margin-top:4px"><b>Gemerkte Geräte</b> – hier fragen wir 30 Tage lang nicht nach dem Code.</div>${(devList||[]).map(d=>`<div class="drow"><span class="dt">${esc(d.label||'Gerät')}${d.current?' <b>(dieses Gerät)</b>':''}<span class="meta" style="display:block">gemerkt am ${esc(new Date(d.created).toLocaleDateString('de-DE'))} · bis ${esc(new Date(d.expires).toLocaleDateString('de-DE'))}</span></span><button type="button" class="ghost sm" data-devdel="${esc(d.id)}">Entfernen</button></div>`).join('')||'<p class="meta" style="margin:0">Keine.</p>'}
    <div class="bar">${devTrusted?'':`<button type="button" class="ghost sm" id="devAdd">Dieses Gerät merken</button>`}${(devList||[]).length>1?`<button type="button" class="ghost sm danger" data-devdel="">Alle entfernen</button>`:''}<span class="smsg" id="devMsg"></span></div>`:'';
  box.innerHTML=mfaFactor?`<p class="meta" style="margin:0">✓ Aktiv. Beim Anmelden fragen wir zusätzlich nach dem Code aus deiner Authenticator-App.</p>${devs}${mfaNeed?`<p class="meta" style="margin:0">Für dein Konto ist sie Pflicht und kann nicht ausgeschaltet werden.</p>`:`<div class="bar"><button type="button" class="ghost" id="mfaOff">Ausschalten</button><span class="smsg" id="mfaMsg"></span></div>`}`
    :`<p class="meta" style="margin:0">Schützt dein Konto zusätzlich mit einem Code aus einer Authenticator-App – auch wenn jemand dein Passwort kennt.</p><div class="bar"><button type="button" id="mfaOn">Einrichten</button><span class="smsg" id="mfaMsg"></span></div>`}
$('#mfaCard').addEventListener('click',async e=>{if(viewAs)return;const msg=()=>$('#mfaMsg');
  const dd=e.target.closest('[data-devdel]');if(dd){const id=dd.dataset.devdel;if(!armed(dd,dd.textContent,id?'Wirklich?':'Alle wirklich?',3000))return;
    try{const {error}=await sb.rpc('forget_device',{dev:id||null});if(error)throw error;if(!id||devList?.find(d=>d.id===id)?.current){try{localStorage.removeItem(devKey())}catch(_){}devTrusted=false}devLoad()}catch(err){$('#devMsg').textContent='Das hat nicht geklappt.'}return}
  if(e.target.closest('#devAdd')){const b=e.target.closest('#devAdd');b.disabled=true;const {data:al}=await sb.auth.mfa.getAuthenticatorAssuranceLevel();
    if(al?.currentLevel!=='aal2'){$('#devMsg').textContent='Geht nur direkt nach einer Anmeldung mit Code.';b.disabled=false;return}await devRemember();devLoad();return}
  if(e.target.closest('#mfaOn')){e.target.disabled=true;try{mfaSetup=await mfaEnroll();renderMfa();$('#mfaCode')?.focus()}catch(err){msg().textContent=mfaErr(err);e.target.disabled=false}}
  if(e.target.closest('#mfaCancel')){const id=mfaSetup?.factorId;mfaSetup=null;renderMfa();if(id)sb.auth.mfa.unenroll({factorId:id}).catch(()=>{})}
  if(e.target.closest('#mfaOff')){e.target.disabled=true;try{const {error}=await sb.auth.mfa.unenroll({factorId:mfaFactor.id});if(error)throw error;await sb.rpc('forget_device',{dev:null}).catch(()=>{});try{localStorage.removeItem(devKey())}catch(_){};devTrusted=false;devList=null;await mfaLoad();renderMfa();renderPw()}catch(err){msg().textContent='Ausschalten geht nur direkt nach einer Anmeldung mit Code. Melde dich neu an und versuch es nochmal.';e.target.disabled=false}}});
$('#mfaCard').addEventListener('submit',async e=>{e.preventDefault();if(e.target.id!=='mfaVer')return;const b=e.target.querySelector('button');b.disabled=true;
  try{const {error}=await sb.auth.mfa.challengeAndVerify({factorId:mfaSetup.factorId,code:$('#mfaCode').value.replace(/\D/g,'')});if(error)throw error;mfaSetup=null;await mfaLoad();renderMfa();renderPw();$('#mfaMsg')&&($('#mfaMsg').textContent='Aktiviert ✓')}
  catch(err){$('#mfaMsg').textContent=mfaErr(err);b.disabled=false}});

/* ---------- Owner: fremdes Profil bearbeiten, Ansicht als ---------- */
const pid=()=>pTarget||me;
function setPTarget(id){pTarget=id&&id!==me?id:null;formDirty=false;$('#saved').textContent='';$('#pAvMsg').textContent='';
  $('#v-profil').classList.toggle('other',!!pTarget);$('#pHead').textContent=pTarget?'Profil von '+nameOf(pTarget)+' bearbeiten':'Mein Profil';$('#pBack').hidden=!pTarget;fillForm()}
document.addEventListener('click',e=>{const b=e.target.closest('[data-editprof]');if(b&&isAdmin&&!viewAs){const id=b.dataset.editprof;setPTarget(id);location.hash='profil';return}
  const v=e.target.closest('[data-viewas]');if(v&&isAdmin&&!viewAs){startViewAs(v.dataset.viewas);return}
  if(e.target.closest('#nav a[href="#profil"]')&&pTarget)setPTarget(null)});
$('#pBack').addEventListener('click',()=>{const id=pTarget;setPTarget(null);location.hash=id?'spieler-'+id:'profil'});
addEventListener('hashchange',()=>{if(pTarget&&location.hash!=='#profil')setPTarget(null)});
function startViewAs(id){viewAs=id;closeThread?.();$('#viewName').textContent=nameOf(id);$('#viewRole').textContent='('+(adminIds.has(id)?'Admin':roleOf(id)?.name||'ohne Rolle')+(banned[id]?', entfernt':'')+')';$('#viewBar').hidden=false;document.body.classList.add('viewas');
  showArch=false;curCh='';location.hash='chat';renderAll();route()}
$('#viewEnd').addEventListener('click',()=>{const id=viewAs;viewAs=null;$('#viewBar').hidden=true;document.body.classList.remove('viewas');curCh='';renderAll();location.hash=id?'spieler-'+id:'chat';route()});

/* ---------- Verwaltung ---------- */
function renderAdmin(){
  if(!canAdm())return;
  if(can('manage_roles')){
    if(!draftDirty)draft=structuredClone(cfg);
    if(!$('#roles').contains(document.activeElement)||!draftDirty)
    $('#roles').innerHTML=draft.roles.map((r,i)=>{const n=PERMS.filter(([k])=>r.perms?.[k]).length;return `<details class="card rcard" data-r="${esc(r.id)}" style="--c:${esc(r.color)}"${openRoles.has(r.id)?' open':''}>
      <summary><span class="mv"><span class="grip" draggable="true" title="Ziehen zum Verschieben" aria-hidden="true">⠿</span><button type="button" class="ghost sm" data-rmv="-1" aria-label="Nach oben"${i===0?' disabled':''}>▲</button><button type="button" class="ghost sm" data-rmv="1" aria-label="Nach unten"${i===draft.roles.length-1?' disabled':''}>▼</button></span><span class="rb" style="background:${esc(r.color)};color:${inkOn(r.color)}">${esc(r.name||'Ohne Namen')}</span><span class="meta">${n} von ${PERMS.length} Rechten${r.id===draft.def?' · Standard':''}</span></summary>
      <div class="rbody">
      <div class="row"><input data-f="name" maxlength="24" value="${esc(r.name)}" aria-label="Rollenname"><input type="color" data-f="color" value="${esc(r.color)}" aria-label="Rollenfarbe"><button type="button" class="ghost" data-rdel>Entfernen</button></div>
      <div class="row"><span class="meta">Farbe</span><div class="sw">${COLORS.map(x=>`<button type="button" data-sw="${x}" style="background:${x}" aria-label="Farbe ${x}"></button>`).join('')}</div></div>
      <div class="bar"><button type="button" class="ghost" data-allp="1" style="min-height:36px">Alle Rechte geben</button><button type="button" class="ghost" data-allp="0" style="min-height:36px">Alle entfernen</button></div>
      <div class="pgroups">${PGROUPS.map(([g,keys])=>`<div class="perms"><h4>${g}</h4>${keys.map(k=>`<label><input type="checkbox" data-p="${k}"${r.perms?.[k]?' checked':''}>${esc(PNAME[k])}</label>`).join('')}</div>`).join('')}</div>
      </div></details>`}).join('');
    renderDef();lockRoles();
  }
  if(can('manage_channels')){renderChEdit();renderCatEdit()}
  renderAssign();renderBanned();renderLog();
}
function renderDef(){$('#defRole').innerHTML=draft.roles.map((r,i)=>`<option value="${esc(r.id)}"${r.id===draft.def?' selected':''}${!isAdmin&&i<=myRank()?' disabled':''}>${esc(r.name||'Ohne Namen')}</option>`).join('')}
function lockRoles(){if(isAdmin)return;const mr=myRank();document.querySelectorAll('#roles [data-r]').forEach((el,i)=>{if(i>mr)return;el.classList.add('locked');
  el.querySelectorAll('input,select,textarea,button').forEach(x=>x.disabled=true);const sm=el.querySelector('summary');if(sm&&!sm.querySelector('.lockn'))sm.insertAdjacentHTML('beforeend','<span class="meta lockn">🔒 nur ansehen</span>')});
  document.querySelectorAll('#roles [data-r]').forEach((el,i)=>{if(i===mr+1)el.querySelector('[data-rmv="-1"]')?.setAttribute('disabled','')})}
const dirty=()=>{draftDirty=true;$('#aSaved').textContent='Ungespeicherte Änderungen'};
$('#roles').addEventListener('input',e=>{const c=e.target.closest('[data-r]');if(!c)return;const r=draft.roles.find(x=>x.id===c.dataset.r);if(!r)return;
  if(e.target.dataset.f==='name'){r.name=e.target.value;renderDef()}
  if(e.target.dataset.f==='color'){r.color=e.target.value;c.style.setProperty('--c',r.color)}
  if(e.target.dataset.p)r.perms={...r.perms,[e.target.dataset.p]:e.target.checked};
  const sm=c.querySelector('summary');if(sm){sm.querySelector('.rb').textContent=r.name||'Ohne Namen';sm.querySelector('.rb').style.background=r.color;sm.querySelector('.meta').textContent=`${PERMS.filter(([k])=>r.perms?.[k]).length} von ${PERMS.length} Rechten${r.id===draft.def?' · Standard':''}`}
  dirty()});
$('#roles').addEventListener('toggle',e=>{const d=e.target.closest?.('details[data-r]');if(d)d.open?openRoles.add(d.dataset.r):openRoles.delete(d.dataset.r)},true);
$('#roles').addEventListener('click',e=>{const mvb=e.target.closest('[data-rmv]');if(mvb){e.preventDefault();const i=draft.roles.findIndex(x=>x.id===mvb.closest('[data-r]').dataset.r),j=i+(+mvb.dataset.rmv);if(i<0||j<0||j>=draft.roles.length)return;if(!isAdmin&&(i<=myRank()||j<=myRank()))return;[draft.roles[i],draft.roles[j]]=[draft.roles[j],draft.roles[i]];dirty();document.activeElement?.blur();renderAdmin();flashMoved('#roles','[data-r]',draft.roles[j].id,mvb.dataset.rmv,'data-rmv');return}
  const sw=e.target.closest('[data-sw]');if(sw){const c=sw.closest('[data-r]'),r=draft.roles.find(x=>x.id===c.dataset.r);if(!r)return;r.color=sw.dataset.sw;c.querySelector('[data-f=color]').value=r.color;c.style.setProperty('--c',r.color);c.querySelector('summary .rb').style.background=r.color;dirty();return}
  const a=e.target.closest('[data-allp]');if(a){const c=a.closest('[data-r]'),r=draft.roles.find(x=>x.id===c.dataset.r);if(!r)return;const on=a.dataset.allp==='1';r.perms=Object.fromEntries(PERMS.map(([k])=>[k,on]));for(const i of c.querySelectorAll('[data-p]'))i.checked=on;c.querySelector('summary .meta').textContent=`${on?PERMS.length:0} von ${PERMS.length} Rechten${r.id===draft.def?' · Standard':''}`;dirty();return}
  const b=e.target.closest('[data-rdel]');if(!b)return;const id=b.closest('[data-r]').dataset.r;
  if(id===draft.def){$('#aSaved').textContent='Die Standardrolle kann nicht entfernt werden.';return}
  if(!b.dataset.armed){b.dataset.armed=1;b.textContent='Sicher?';setTimeout(()=>{b.dataset.armed='';b.textContent='Entfernen'},3000);return}
  draft.roles=draft.roles.filter(r=>r.id!==id);draftDirty=true;document.activeElement?.blur();renderAdmin();dirty()});
dragSort('#roles','[data-r]','r',()=>draft.roles,id=>{if(!isAdmin){const mr=myRank(),saved=cfg.roles.slice(0,mr+1).map(r=>r.id);if(draft.roles.slice(0,mr+1).map(r=>r.id).join()!==saved.join()){draft.roles=[...saved.map(x=>draft.roles.find(r=>r.id===x)),...draft.roles.filter(r=>!saved.includes(r.id))];status('Rollen auf oder über deiner Stufe kannst du nicht verschieben.');setTimeout(()=>status(''),3000)}}dirty();renderAdmin();flashMoved('#roles','[data-r]',id,'','x')});
$('#addRole').addEventListener('click',()=>{const nid=newId();openRoles.add(nid);draft.roles.push({id:nid,name:'Neue Rolle',color:COLORS[draft.roles.length%COLORS.length],perms:{...BASIC}});draftDirty=true;document.activeElement?.blur();renderAdmin();dirty();const ins=$('#roles').querySelectorAll('[data-f=name]');ins[ins.length-1]?.select()});
$('#defRole').addEventListener('change',e=>{draft.def=e.target.value;dirty()});
$('#saveRoles').addEventListener('click',async()=>{
  if(draft.roles.some(r=>!r.name.trim())){$('#aSaved').textContent='Jede Rolle braucht einen Namen.';return}
  try{await db.doc('config/roles').set({def:draft.def,roles:draft.roles.map(r=>({id:r.id,name:r.name.trim(),color:r.color,perms:r.perms||{}}))});draftDirty=false;$('#aSaved').textContent='Gespeichert ✓';log('hat Rollen & Rechte geändert')}catch(err){fail(err)}});

function renderChEdit(){
  if(!chDirty)chDraft=structuredClone(channels);
  if(chDirty&&$('#chEdit').contains(document.activeElement))return;
  $('#chEdit').innerHTML=chDraft.map((c,i)=>{const rn=(c.roles||[]).map(id=>cfg.roles.find(r=>r.id===id)?.name).filter(Boolean);return `<details class="card rcard" data-c="${esc(c.id)}" style="--c:${esc(c.color||'var(--line)')}"${openCh.has(c.id)?' open':''}>
    <summary><span class="mv"><span class="grip" draggable="true" title="Ziehen zum Verschieben" aria-hidden="true">⠿</span><button type="button" class="ghost sm" data-cmv="-1" aria-label="Nach oben"${i===0?' disabled':''}>▲</button><button type="button" class="ghost sm" data-cmv="1" aria-label="Nach unten"${i===chDraft.length-1?' disabled':''}>▼</button></span><span class="cdot" style="background:${esc(c.color||'transparent')}"></span><b># ${esc(c.name||'neuer-kanal')}</b><span class="meta">${c.archived?'🔒 archiviert · ':''}${c.slow?'🐢 '+c.slow+' Sek. · ':''}${rn.length||(c.users||[]).length?'nur '+esc([...rn,...(c.users||[]).map(nameOf)].join(', ')):'für alle sichtbar'}</span></summary>
    <div class="rbody"><div class="row"><span style="font-weight:700">#</span><input data-f="name" maxlength="24" value="${esc(c.name)}" aria-label="Kanalname"><input type="color" data-f="color" value="${esc(c.color||'#a3172d')}" aria-label="Kanalfarbe"><button type="button" class="ghost" data-cdel>Entfernen</button></div>
    <div class="row"><span class="meta">Farbe</span><div class="sw">${COLORS.map(x=>`<button type="button" data-sw="${x}" style="background:${x}" aria-label="Farbe ${x}"></button>`).join('')}<button type="button" data-sw="" class="swnone" aria-label="Keine Farbe">✕</button></div></div>
    <div class="bar"><label class="chk">🐢 Langsamer Modus<select data-f="slow" style="width:auto">${[[0,'aus'],[5,'5 Sek.'],[30,'30 Sek.'],[60,'1 Min.'],[300,'5 Min.']].map(([v,l])=>`<option value="${v}"${(c.slow||0)===v?' selected':''}>${l}</option>`).join('')}</select></label><label class="chk"><input type="checkbox" data-f="archived"${c.archived?' checked':''}>🔒 Archiviert (nur lesen)</label></div>
    <div class="meta">Sichtbar für</div>
    <div class="perms" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${cfg.roles.map(r=>`<label><input type="checkbox" data-role="${esc(r.id)}"${(c.roles||[]).includes(r.id)?' checked':''}>${esc(r.name)}</label>`).join('')}</div>
    <div class="meta">Zusätzlich einzelne Mitglieder</div>
    <div class="chips">${(c.users||[]).map(u=>`<span class="chip">${esc(nameOf(u))} <button type="button" class="ghost sm" data-urm="${esc(u)}" aria-label="${esc(nameOf(u))} entfernen" style="min-height:0;padding:0 4px">✕</button></span>`).join('')||'<span class="meta">Niemand einzeln freigegeben</span>'}</div>
    <select data-uadd style="width:auto" aria-label="Mitglied freigeben"><option value="">+ Mitglied freigeben …</option>${Object.entries(profiles).filter(([id])=>!(c.users||[]).includes(id)).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||'')).map(([id,p])=>`<option value="${esc(id)}">${esc(p.tag)}</option>`).join('')}</select>
    <p class="meta" style="margin:0">Ohne Haken und ohne Mitglieder ist der Kanal für alle sichtbar. Höhere Rollen sehen einen Kanal automatisch mit, wenn eine Rolle unter ihnen angehakt ist.</p></div></details>`}).join('');
}
function flashMoved(box,sel,id,dir,attr){const el=[...document.querySelectorAll(box+' '+sel)].find(x=>(x.dataset.c||x.dataset.k||x.dataset.r)===id);if(!el)return;el.classList.add('moved');setTimeout(()=>el.classList.remove('moved'),700);el.querySelector(`[${attr}="${dir}"]:not([disabled])`)?.focus()}
function dragSort(box,sel,key,getArr,after){let from=null;const c=$(box);
  c.addEventListener('dragstart',e=>{const g=e.target.closest?.('.grip');const it=g?.closest(sel);if(!it){e.preventDefault();return}from=it.dataset[key];it.classList.add('dragging');e.dataTransfer.effectAllowed='move';try{e.dataTransfer.setData('text/plain',from);e.dataTransfer.setDragImage(it,20,20)}catch(_){}});
  c.addEventListener('dragover',e=>{if(!from)return;const it=e.target.closest(sel);if(!it)return;e.preventDefault();c.querySelectorAll('.dropb,.dropa').forEach(x=>x.classList.remove('dropb','dropa'));if(it.dataset[key]===from)return;const r=it.getBoundingClientRect();it.classList.add(e.clientY<r.top+r.height/2?'dropb':'dropa')});
  c.addEventListener('drop',e=>{if(!from)return;e.preventDefault();const it=e.target.closest(sel);const arr=getArr();const i=arr.findIndex(x=>x.id===from);if(it&&i>=0&&it.dataset[key]!==from){const r=it.getBoundingClientRect(),before=e.clientY<r.top+r.height/2;const [m]=arr.splice(i,1);let j=arr.findIndex(x=>x.id===it.dataset[key]);if(!before)j++;arr.splice(j,0,m);document.activeElement?.blur();after(from)}from=null});
  c.addEventListener('dragend',()=>{from=null;c.querySelectorAll('.dragging,.dropb,.dropa').forEach(x=>x.classList.remove('dragging','dropb','dropa'))})}
const chD=()=>{chDirty=true;$('#chMsg').textContent='Ungespeicherte Änderungen'};
$('#chEdit').addEventListener('toggle',e=>{const d=e.target.closest?.('details[data-c]');if(d)d.open?openCh.add(d.dataset.c):openCh.delete(d.dataset.c)},true);
$('#chEdit').addEventListener('input',e=>{const el=e.target.closest('[data-c]');if(!el)return;const c=chDraft.find(x=>x.id===el.dataset.c);if(!c)return;
  if(e.target.dataset.f==='name')c.name=e.target.value.replace(/^#/,'').replace(/\s+/g,'-').toLowerCase();
  if(e.target.dataset.f==='slow')c.slow=+e.target.value||0;
  if(e.target.dataset.f==='archived')c.archived=e.target.checked;
  if(e.target.dataset.f==='color'){c.color=e.target.value;el.style.setProperty('--c',c.color);el.querySelector('summary .cdot').style.background=c.color}
  if(e.target.dataset.role){const s=new Set(c.roles||[]);e.target.checked?s.add(e.target.dataset.role):s.delete(e.target.dataset.role);c.roles=[...s]}
  if(e.target.matches('[data-uadd]')){const v=e.target.value;if(!v)return;c.users=[...new Set([...(c.users||[]),v])];chD();renderChEdit();return}
  chD()});
$('#chEdit').addEventListener('click',e=>{const mvb=e.target.closest('[data-cmv]');if(mvb){e.preventDefault();const i=chDraft.findIndex(x=>x.id===mvb.closest('[data-c]').dataset.c),j=i+(+mvb.dataset.cmv);if(i<0||j<0||j>=chDraft.length)return;[chDraft[i],chDraft[j]]=[chDraft[j],chDraft[i]];chD();document.activeElement?.blur();renderChEdit();flashMoved('#chEdit','[data-c]',chDraft[j].id,mvb.dataset.cmv,'data-cmv');return}
  const um=e.target.closest('[data-urm]');if(um){const c=chDraft.find(x=>x.id===um.closest('[data-c]').dataset.c);if(c){c.users=(c.users||[]).filter(u=>u!==um.dataset.urm);chD();renderChEdit()}return}
  const sw=e.target.closest('[data-sw]');if(sw){const el=sw.closest('[data-c]'),c=chDraft.find(x=>x.id===el.dataset.c);if(!c)return;c.color=sw.dataset.sw||'';el.style.setProperty('--c',c.color||'var(--line)');el.querySelector('summary .cdot').style.background=c.color||'transparent';if(c.color)el.querySelector('[data-f=color]').value=c.color;chD();return}
  const b=e.target.closest('[data-cdel]');if(!b)return;if(chDraft.length<2){$('#chMsg').textContent='Mindestens ein Kanal muss bleiben.';return}
  if(!b.dataset.armed){b.dataset.armed=1;b.textContent='Sicher?';setTimeout(()=>{b.dataset.armed='';b.textContent='Entfernen'},3000);return}
  chDraft=chDraft.filter(c=>c.id!==b.closest('[data-c]').dataset.c);chD();document.activeElement?.blur();renderChEdit()});
dragSort('#chEdit','[data-c]','c',()=>chDraft,id=>{chD();renderChEdit();flashMoved('#chEdit','[data-c]',id,'','x')});
$('#addCh').addEventListener('click',()=>{const cid=newId();openCh.add(cid);chDraft.push({id:cid,name:'neuer-kanal',roles:[]});chD();document.activeElement?.blur();renderChEdit();const ins=$('#chEdit').querySelectorAll('[data-f=name]');ins[ins.length-1]?.select()});
$('#saveCh').addEventListener('click',async()=>{if(chDraft.some(c=>!c.name.trim())){$('#chMsg').textContent='Jeder Kanal braucht einen Namen.';return}
  try{await db.doc('config/channels').set({list:chDraft.map(c=>({id:c.id,name:c.name.trim(),roles:c.roles||[],...((c.users||[]).length?{users:c.users}:{}),...(c.color?{color:c.color}:{}),...(c.slow?{slow:c.slow}:{}),...(c.archived?{archived:true}:{})}))});chDirty=false;$('#chMsg').textContent='Gespeichert ✓';log('hat die Kanäle geändert')}catch(err){fail(err)}});

$('#annPub').addEventListener('click',async()=>{const text=$('#annIn').value.trim();if(!text||!can('announce'))return;
  const t=Date.now(),hist=[{text,by:me,t},...(ann?.hist||(ann?.text?[{text:ann.text,by:ann.by,t:ann.t}]:[]))].slice(0,30);try{await db.doc('config/announce').set({text,by:me,t,hist});$('#annMsg').textContent='Veröffentlicht ✓';log('hat eine Ankündigung veröffentlicht','',`„${text.slice(0,60)}“`)}catch(err){fail(err)}});
$('#annDel').addEventListener('click',async()=>{if(!can('announce'))return;try{await db.doc('config/announce').set({text:'',by:me,t:Date.now(),hist:ann?.hist||(ann?.text?[{text:ann.text,by:ann.by,t:ann.t}]:[])});$('#annIn').value='';$('#annMsg').textContent='Entfernt';log('hat die Ankündigung entfernt')}catch(err){fail(err)}});

function renderMemF(){
  const pend=Object.keys(rawProfiles).filter(id=>!assigns[id]&&!banned[id]&&!adminIds.has(id)).length,ban=Object.keys(banned).length;
  const opts=[['alle','Alle'],['wartend',`Wartend${pend?' ('+pend+')':''}`],...(can('remove_members')||can('purge_members')?[['entfernt',`Entfernt${ban?' ('+ban+')':''}`]]:[])];
  if(!opts.find(o=>o[0]===memF))memF='alle';
  $('#memF').innerHTML=opts.map(([k,l])=>`<button type="button" data-memf="${k}" class="${memF===k?'on':''}">${l}</button>`).join('');
  $('#secBanned').classList.toggle('fhide',memF!=='entfernt');
  $('#assign').parentElement.querySelector('#assign').classList.toggle('fhide',memF==='entfernt');
  $('#pSearch').parentElement.classList.toggle('fhide',memF==='entfernt');
}
$('#memF').addEventListener('click',e=>{const b=e.target.closest('[data-memf]');if(!b)return;memF=b.dataset.memf;renderAssign();renderBanned()});
function renderAssign(){
  if(!can('assign_roles')||$('#assign').contains(document.activeElement))return;
  const ids=[...new Set([...Object.keys(rawProfiles),...picked])].filter(id=>!banned[id]&&!adminIds.has(id));
  renderMemF();
  const list=ids.filter(id=>memF!=='wartend'||!assigns[id]).map(id=>[id,nameOf(id)]).sort((a,b)=>(!!assigns[a[0]]-!!assigns[b[0]])||a[1].localeCompare(b[1]));
  $('#assign').innerHTML=list.length?list.map(([id,n])=>`<div class="card arow">${av(id)}<b>${esc(n)}${id===me?' (du)':''}${assigns[id]?'':' <span class="pend">· wartet auf Freischaltung</span>'}</b>${adminIds.has(id)?'<span class="meta" style="margin-left:auto">👑 Owner – Rolle nicht änderbar</span>':`<select data-a="${esc(id)}"${id===me&&!isAdmin?' disabled title="Die eigene Rolle kann nur der Besitzer ändern"':!outr(id)?' disabled title="Gleiche oder höhere Rolle – nicht änderbar"':''} aria-label="Rolle von ${esc(n)}"><option value="">Nicht freigeschaltet</option>${cfg.roles.map((r,i)=>`<option value="${esc(r.id)}"${assigns[id]?.role===r.id?' selected':''}${!isAdmin&&i<=myRank()?' disabled':''}>${esc(r.name)}</option>`).join('')}</select>`}${rmBtn(id)}</div>`).join(''):'<p class="empty">Noch keine Profile.</p>';
}
$('#assign').addEventListener('change',async e=>{const s=e.target.closest('[data-a]');if(!s||(s.dataset.a===me&&!isAdmin))return;const id=s.dataset.a,r=cfg.roles.find(x=>x.id===s.value),wasNew=!assigns[id];
  try{if(s.value){await db.doc('assign/'+id).set({role:s.value});
      if(wasNew&&welcome?.on!==false){const ch=channels.find(c=>!chRestr(c))||channels[0];if(ch)db.doc('chat/'+newId()).set({sys:'welcome',text:'',by:id,t:Date.now(),ch:ch.id}).catch(()=>{})}
      log(wasNew?'hat freigeschaltet:':'hat eine Rolle zugewiesen:',id,'→ '+(r?.name||''))}
    else{await db.doc('assign/'+id).delete();log('hat die Freischaltung entzogen:',id)}
    s.blur()}catch(err){fail(err)}});
let sTimer=0;
function doSearch(){const q=$('#pSearch').value.trim().toLowerCase(),box=$('#pHits');
  const hits=Object.entries(rawProfiles).filter(([id,p])=>!q||[p.tag,p.name].join(' ').toLowerCase().includes(q)).slice(0,12);
  box.hidden=false;box.innerHTML=hits.length?hits.map(([id,p])=>`<button type="button" class="ghost" data-hit="${esc(id)}" style="width:100%;border:0;border-radius:0;text-align:start;display:flex;gap:10px;align-items:center">${av(id)}<b>${esc(p.tag)}</b>${p.name?`<span class="meta">${esc(p.name)}</span>`:''}${assigns[id]?'':'<span class="meta">· wartet</span>'}</button>`).join(''):'<p class="empty">Niemand gefunden. Die Person muss sich zuerst registrieren und einen Gamertag wählen.</p>';
}
$('#pSearch').addEventListener('focus',doSearch);
$('#pSearch').addEventListener('input',()=>{clearTimeout(sTimer);sTimer=setTimeout(doSearch,150)});
$('#pHits').addEventListener('click',e=>{const b=e.target.closest('[data-hit]');if(!b)return;$('#pHits').hidden=true;$('#pSearch').value='';const sel=$(`#assign [data-a="${CSS.escape(b.dataset.hit)}"]`);if(sel){sel.scrollIntoView({block:'center'});sel.focus()}});
document.addEventListener('click',e=>{if(!e.target.closest('#pHits,#pSearch'))$('#pHits').hidden=true});

function renderBanned(){
  if(!can('remove_members')&&!can('purge_members'))return;
  if(can('assign_roles'))renderMemF();
  const ids=Object.keys(banned);
  const missing=ids.filter(id=>!rawProfiles[id]&&!accNames[id]&&!banned[id]?.tag&&!nameTried.has(id));
  if(missing.length&&user?.profiles){missing.forEach(id=>nameTried.add(id));user.profiles(missing).then(ps=>{let n=0;for(const id of missing)if(ps?.[id]?.name){accNames[id]=ps[id].name;n++}if(n)renderBanned()}).catch(()=>{})}
  $('#bannedList').innerHTML=ids.length?ids.map(id=>`<div class="card arow"><b>${esc(nameOf(id))}</b>${can('remove_members')?`<button type="button" class="ghost" data-unban="${esc(id)}">Wieder aufnehmen</button>`:''}${can('purge_members')&&!adminIds.has(id)?`<button type="button" class="ghost danger" data-purge="${esc(id)}">Endgültig löschen</button>`:''}</div>`).join(''):'<p class="empty">Niemand entfernt.</p>';
}
function renderLog(){
  if(!can('view_log'))return;
  const missing=[...new Set(logs.flatMap(l=>[l.by,l.target]).filter(id=>id&&!rawProfiles[id]&&!accNames[id]&&!nameTried.has(id)))];
  if(missing.length&&user?.profiles){missing.forEach(id=>nameTried.add(id));user.profiles(missing).then(ps=>{let n=0;for(const id of missing)if(ps?.[id]?.name){accNames[id]=ps[id].name;n++}if(n)renderLog()}).catch(()=>{})}
  const ppl=[...new Set(logs.flatMap(l=>[l.by,l.target]).filter(Boolean))].sort((a,b)=>nameOf(a).localeCompare(nameOf(b))),sw=$('#logWho'),cur=sw.value;
  sw.innerHTML='<option value="">Alle Personen</option>'+ppl.map(id=>`<option value="${esc(id)}">${esc(nameOf(id))}</option>`).join('');sw.value=ppl.includes(cur)?cur:'';
  const q=$('#logQ').value.trim().toLowerCase(),who=sw.value,days=+$('#logWhen').value;let min=0;if(days){const d=new Date();d.setHours(0,0,0,0);min=d.getTime()-(days-1)*864e5}
  const list=logs.filter(l=>(!who||l.by===who||l.target===who)&&(!min||(l.t||0)>=min)&&(!q||[nameOf(l.by),l.act,l.target?nameOf(l.target):'',l.detail||''].join(' ').toLowerCase().includes(q)));
  const f=!!(q||who||days);$('#logReset').hidden=!f;$('#logCount').textContent=f?`${list.length} von ${logs.length} Einträgen`:`${logs.length} ${logs.length===1?'Eintrag':'Einträge'}`;
  $('#logList').innerHTML=!logs.length?'<p class="empty">Noch keine Einträge.</p>':!list.length?'<p class="empty">Keine Einträge für diesen Filter.</p>':list.map(l=>`<div class="lrow"><span class="meta">${esc(when(l.t))}</span> · <b>${esc(nameOf(l.by))}</b> ${esc(l.act)}${l.target?` <b>${esc(nameOf(l.target))}</b>`:''}${l.detail?' '+esc(l.detail):''}</div>`).join('');
}
$('#logQ').addEventListener('input',renderLog);$('#logWho').addEventListener('change',renderLog);$('#logWhen').addEventListener('change',renderLog);
$('#logReset').addEventListener('click',()=>{$('#logQ').value='';$('#logWho').value='';$('#logWhen').value='';renderLog()});

/* ---------- Direktnachrichten & Gruppen ---------- */
const nameTried=new Set();
const peerOf=d=>d.from===me?d.to:d.from;
let gMsgs=[],unsubG=null,peerSeen=null,unsubPeerSeen=null,peerSeenId='',grpPanel=false;
const rcptOn=()=>!prefs.noRcpt;
const dmSeen=d=>!!d.seen||d.t<=(reads['dm:'+(d.from===me?d.to:d.from)]||0);
const gUnread=g=>!!g.last&&g.lastBy!==me&&g.last>Math.max(g.seen?.[me]||0,reads['g:'+g.id]||0);
const grpAv=g=>`<span class="avw"><span class="av gav" aria-hidden="true">${esc((g?.name||'G').slice(0,1).toUpperCase())}</span></span>`;
const dmTxt=d=>d.burn?'🔥 Geheime Nachricht':d.text?esc(d.text.replace(/\|\|.+?\|\|/g,'▒▒▒')):d.audio?'🎤 Sprachnachricht':d.gif?'GIF':d.stk?'Sticker':'📷 Bild';
function starBtn(k){const f=(prefs.favDm||[]).includes(k);return `<button type="button" class="star${f?' on':''}" data-fav="${esc(k)}" aria-pressed="${f}" aria-label="${f?'Aus Favoriten entfernen':'Als Favorit markieren'}" title="${f?'Aus Favoriten entfernen':'Als Favorit markieren'}">${f?'★':'☆'}</button>`}
let unsubPeerRe=null;
function closeConv(){dmNL={k:null};dmDraftKey=syncDraft($('#dmIn'),null,dmDraftKey);unsubPeerRe?.();unsubPeerRe=null;peerRe={};$('#dmSchedRow').hidden=true;dmPeer=null;dmGroup=null;unsubG?.();unsubG=null;gMsgs=[];unsubPeerSeen?.();unsubPeerSeen=null;peerSeenId='';peerSeen=null;grpPanel=false;clearAtt('dm')}
function renderDms(){
  if(!me)return;
  const ok=!!rawProfiles[me]&&!(banned[me]&&!isAdmin);
  if(dmGroup&&!groups.find(g=>g.id===dmGroup)&&groupsLoaded)closeConv();
  const open=!!(dmPeer||dmGroup);
  $('#lkDm').hidden=ok;$('#dmHome').style.display=ok&&!open?'':'none';$('#dmConv').hidden=!ok||!open;
  const convs={};for(const d of dms){const p=peerOf(d),c=convs[p]||(convs[p]={p,last:d,n:0});if(d.t>=c.last.t)c.last=d;if(d.to===me&&!dmSeen(d))c.n++}
  const fav=new Set(prefs.favDm||[]),items=[];
  for(const c of Object.values(convs))items.push({k:c.p,t:c.last.t,html:`<div class="convw"><button type="button" class="conv" data-peer="${esc(c.p)}">${av(c.p)}<span style="flex:1;min-width:0"><b>${getDraft('dm:'+c.p)&&dmPeer!==c.p?'✏️ ':''}${esc(nameOf(c.p))}</b><span class="meta" style="display:block">${c.last.from===me?'Du: ':''}${dmTxt(c.last)}</span></span><span class="meta" style="flex:none">${esc(when(c.last.t))}</span>${c.n?`<span class="cnt">${c.n}</span>`:''}</button>${starBtn(c.p)}</div>`});
  for(const p of fav)if(!p.startsWith('g:')&&!convs[p])items.push({k:p,t:0,html:`<div class="convw"><button type="button" class="conv" data-peer="${esc(p)}">${av(p)}<span style="flex:1;min-width:0"><b>${esc(nameOf(p))}</b><span class="meta" style="display:block">Noch keine Nachrichten</span></span></button>${starBtn(p)}</div>`});
  for(const g of groups){const k='g:'+g.id,un=gUnread(g);items.push({k,t:g.last||g.t||0,html:`<div class="convw"><button type="button" class="conv" data-group="${esc(g.id)}">${grpAv(g)}<span style="flex:1;min-width:0"><b>${getDraft('g:'+g.id)&&dmGroup!==g.id?'✏️ ':''}${esc(g.name||'Gruppe')} <span class="meta" style="font-weight:400">· ${(g.members||[]).length} Mitglieder</span></b><span class="meta" style="display:block">${g.lastText?esc((g.lastBy===me?'Du':nameOf(g.lastBy))+': '+g.lastText):'Noch keine Nachrichten'}</span></span>${g.last?`<span class="meta" style="flex:none">${esc(when(g.last))}</span>`:''}${un?'<span class="cnt">neu</span>':''}</button>${starBtn(k)}</div>`})}
  items.sort((a,b)=>b.t-a.t);
  const favs=items.filter(i=>fav.has(i.k)),rest=items.filter(i=>!fav.has(i.k));
  $('#dmNewBar').hidden=!can('dm');
  if(document.activeElement!==$('#dmNew'))$('#dmNew').innerHTML='<option value="">Neue Nachricht an …</option>'+Object.entries(profiles).filter(([id])=>id!==me).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||'')).map(([id,p])=>`<option value="${esc(id)}">${esc(p.tag)}</option>`).join('');
  $('#dmList').innerHTML=items.length?(favs.length?`<h3 class="subh" style="margin-top:0">★ Favoriten</h3>${favs.map(i=>i.html).join('')}${rest.length?'<h3 class="subh">Alle Gespräche</h3>':''}`:'')+rest.map(i=>i.html).join(''):'<p class="empty">Noch keine Direktnachrichten.</p>';
  if(open)renderConv();
}
function watchPeerSeen(d){const id=d?.id||'';if(id===peerSeenId)return;peerSeenId=id;unsubPeerSeen?.();unsubPeerSeen=null;peerSeen=null;if(!id||!db||!dmPeer)return;const peer=dmPeer;
  unsubPeerSeen=db.doc(`inbox/${peer}/m/${id}`).onSnapshot(s=>{const v=s.exists?(s.data()?.seen?'seen':'sent'):'gone';if(v!==peerSeen){peerSeen=v;if(dmPeer===peer)renderConv()}},()=>{})}
function renderConv(){
  if($('#dmBurn'))$('#dmBurn').hidden=!!dmGroup||!dmPeer;
  dmDraftKey=syncDraft($('#dmIn'),dmPeer?'dm:'+dmPeer:dmGroup?'g:'+dmGroup:null,dmDraftKey);
  const l=$('#dmLog'),atB=l.scrollHeight-l.scrollTop-l.clientHeight<80;
  $('#dmImgL').hidden=!(assets&&can('upload_images'));$('#dmForm').hidden=!can('dm');
  if(dmPeer){
    $('#dmPanel').hidden=true;
    if(!$('#dmHead').querySelector('[data-armed="1"]'))$('#dmHead').innerHTML=`${av(dmPeer)}<b style="flex:1">${esc(nameOf(dmPeer))}</b>${starBtn(dmPeer)}<button type="button" class="ghost sm danger" data-dmconv>Konversation löschen</button>`;
    const conv=dms.filter(d=>peerOf(d)===dmPeer),mine=conv.filter(d=>d.from===me),lastMine=mine[mine.length-1];
    watchPeerSeen(lastMine);
    const rc=!rcptOn()?'':peerSeen==='seen'?'<div class="rcpt seen">✓✓ Gelesen</div>':peerSeen==='sent'?'<div class="rcpt">✓ Zugestellt</div>':'';
    if(dmNL.k!=='dm:'+dmPeer)dmNL={k:'dm:'+dmPeer,id:conv.find(d=>d.to===me&&!dmSeen(d))?.id||null};
    l.innerHTML=conv.length?withDays(conv,d=>(d.id===dmNL.id?NLINE:'')+`<div class="msg${d.from===me?' mine':''}"><div class="bub"><div class="meta">${esc(when(d.t))}</div>${d.fwd?`<div class="fwdl">↪ Weitergeleitet von ${esc(nameOf(d.fwd.by))}</div>`:''}${d.burn?burnHtml(d):d.text?`<div class="txt">${fmt(d.text)}</div>`:''}${media(d)}${linkCard(d.text)}${acts(`inbox/${me}/m/${d.id}`,{...d,by:d.from,re:mergedRe(d)},{nodel:true})}<div class="dacts">${moreMenu(`${can('dm')?`<button type="button" class="del" data-fwdd="${esc(d.id)}">weiterleiten</button>`:''}<button type="button" class="del" data-dmdel="${esc(d.id)}" data-mine="${d.from===me?'1':''}">${d.from===me?'löschen':'für mich löschen'}</button>`)}</div>${d===lastMine?rc:''}</div></div>`):'<p class="empty">Schreib die erste Nachricht.</p>';
  }else{
    const g=groups.find(x=>x.id===dmGroup);if(!g){l.innerHTML='<p class="empty">Gruppe wird geladen …</p>';return}
    const mem=(g.members||[]).filter(u=>u!==me);
    if(!$('#dmHead').querySelector('[data-armed="1"]'))$('#dmHead').innerHTML=`${grpAv(g)}<span style="flex:1;min-width:0"><b>${getDraft('g:'+g.id)&&dmGroup!==g.id?'✏️ ':''}${esc(g.name||'Gruppe')}</b><span class="meta" style="display:block;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">Du, ${mem.map(u=>esc(nameOf(u))).join(', ')}</span></span>${starBtn('g:'+g.id)}<button type="button" class="ghost sm" data-gpanel aria-expanded="${grpPanel}">Mitglieder</button>`;
    $('#dmPanel').hidden=!grpPanel;
    if(grpPanel&&!$('#dmPanel').contains(document.activeElement)){const add=Object.entries(profiles).filter(([id])=>!(g.members||[]).includes(id)).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||''));
      $('#dmPanel').innerHTML=`<div class="chips">${(g.members||[]).map(u=>`<span class="chip">${esc(u===me?'Du':nameOf(u))}${u===g.by?' · Ersteller':''}</span>`).join('')}</div>
      <div class="bar">${add.length&&can('dm')?`<select data-gadd style="width:auto;flex:1 1 180px" aria-label="Mitglied hinzufügen"><option value="">Mitglied hinzufügen …</option>${add.map(([id,p])=>`<option value="${esc(id)}">${esc(p.tag)}</option>`).join('')}</select>`:''}
      <button type="button" class="ghost sm danger" data-gleave>Gruppe verlassen</button>${g.by===me?'<button type="button" class="ghost sm danger" data-gdelete>Gruppe löschen</button>':''}</div>`}
    const mineL=[...gMsgs].reverse().find(m=>m.from===me&&!m.sys),readers=mineL?mem.filter(u=>(g.seen?.[u]||0)>=mineL.t).length:0;
    const rc=mineL&&mem.length&&rcptOn()?`<div class="rcpt${readers?' seen':''}">${readers===mem.length?'✓✓ Gelesen von allen':readers?`✓✓ Gelesen von ${readers}`:'✓ Zugestellt'}</div>`:'';
    if(dmNL.k!=='g:'+g.id){const th=Math.max(g.seen?.[me]||0,reads['g:'+g.id]||0);dmNL={k:'g:'+g.id,id:th?gMsgs.find(m=>m.t>th&&m.from!==me&&!m.sys)?.id||null:null}}
    l.innerHTML=gMsgs.length?withDays(gMsgs,m=>(m.id===dmNL.id?NLINE:'')+(m.sys?`<div class="sys" style="font-size:13px">${esc(nameOf(m.from))} ${esc(m.text)}</div>`:`<div class="msg${m.from===me?' mine':''}">${m.from===me?'':av(m.from)}<div class="bub"><div class="meta">${m.from===me?'':`<span class="nml" data-prof="${esc(m.from)}">${esc(nameOf(m.from))}</span> · `}${esc(when(m.t))}</div>${m.fwd?`<div class="fwdl">↪ Weitergeleitet von ${esc(nameOf(m.fwd.by))}</div>`:''}${m.text?`<div class="txt">${fmt(m.text)}</div>`:''}${media(m)}${linkCard(m.text)}${acts(`groups/${dmGroup}/m/${m.id}`,{...m,by:m.from},{nodel:true})}<div class="dacts">${moreMenu(`${can('dm')?`<button type="button" class="del" data-fwdg="${esc(m.id)}">weiterleiten</button>`:''}${m.from===me?`<button type="button" class="del" data-gdel="${esc(m.id)}">löschen</button>`:''}`)}</div>${m===mineL?rc:''}</div></div>`)):'<p class="empty">Schreib die erste Nachricht in die Gruppe.</p>';
  }
  if(atB)l.scrollTop=l.scrollHeight;
  renderSched();
}
function openDm(id){closeConv();dmPeer=id;if(db)unsubPeerRe=db.collection(`inbox/${id}/m`).orderBy('t','desc').limit(300).onSnapshot(s=>{const n={};for(const d of docs(s))if(d.re&&Object.keys(d.re).length)n[d.id]=d.re;if(JSON.stringify(n)!==JSON.stringify(peerRe)){peerRe=n;if(dmPeer===id)renderConv()}},()=>{});if(location.hash!=='#nachrichten')location.hash='nachrichten';renderDms();const l=$('#dmLog');l.scrollTop=l.scrollHeight;markSeen()}
function openGroup(gid){closeConv();dmGroup=gid;if(location.hash!=='#nachrichten')location.hash='nachrichten';
  if(db)unsubG=db.collection(`groups/${gid}/m`).orderBy('t','desc').limit(300).onSnapshot(s=>{gMsgs=docs(s).reverse();if(dmGroup===gid){renderConv();markSeen()}},()=>{});
  renderDms();const l=$('#dmLog');l._stick=true;l.scrollTop=l.scrollHeight;markSeen()}
function markDmSeen(){let ch=false,mx=0;for(const d of dms)if(d.to===me&&peerOf(d)===dmPeer){mx=Math.max(mx,d.t||0);if(!d.seen&&rcptOn()){d.seen=true;ch=true;db?.doc(`inbox/${me}/m/${d.id}`).update({seen:true}).catch(()=>{})}}
  if(mx&&(reads['dm:'+dmPeer]||0)<mx){markRead('dm:'+dmPeer,mx);ch=true}if(ch){renderDots();renderDms()}}
function markGroupSeen(){const g=groups.find(x=>x.id===dmGroup);if(!g||!g.last)return;
  if((reads['g:'+g.id]||0)<g.last)markRead('g:'+g.id,g.last);
  if(rcptOn()&&sb&&(g.seen?.[me]||0)<g.last){g.seen={...(g.seen||{}),[me]:g.last};sb.rpc('group_seen',{gid:g.id,t:g.last}).then(()=>touch('groups/'+g.id))}
  renderDots();renderDms()}
$('#dmLog').addEventListener('click',async e=>{
  const fd=e.target.closest('[data-fwdd]');if(fd){const d=dms.find(x=>x.id===fd.dataset.fwdd);if(d)openFwd({...d,by:d.fwd?.by||d.from});return}
  const fg=e.target.closest('[data-fwdg]');if(fg){const m=gMsgs.find(x=>x.id===fg.dataset.fwdg);if(m)openFwd({...m,by:m.fwd?.by||m.from});return}
  const gd=e.target.closest('[data-gdel]');if(gd&&dmGroup){if(!armed(gd,'löschen','wirklich löschen?',3000))return;try{await db.doc(`groups/${dmGroup}/m/${gd.dataset.gdel}`).delete()}catch(err){fail(err)}return}
  const b=e.target.closest('[data-dmdel]');if(!b||!dmPeer)return;const id=b.dataset.dmdel,mine=!!b.dataset.mine;
  if(!b.dataset.armed){b.dataset.armed=1;b.textContent=mine?'wirklich für beide löschen?':'wirklich löschen?';setTimeout(()=>{b.dataset.armed='';b.textContent=mine?'löschen':'für mich löschen'},3000);return}
  try{await db.doc(`inbox/${me}/m/${id}`).delete();if(mine)await db.doc(`inbox/${dmPeer}/m/${id}`).delete().catch(()=>{})}catch(err){fail(err)}});
$('#dmList').addEventListener('click',e=>{const b=e.target.closest('[data-peer]');if(b){openDm(b.dataset.peer);return}const g=e.target.closest('[data-group]');if(g)openGroup(g.dataset.group)});
document.addEventListener('click',e=>{const f=e.target.closest('[data-fav]');if(f&&me)toggleList('favDm',f.dataset.fav)});
$('#dmHead').addEventListener('click',async e=>{
  if(e.target.closest('[data-gpanel]')){grpPanel=!grpPanel;renderConv();return}
  const b=e.target.closest('[data-dmconv]');if(!b||!dmPeer||!sb)return;
  if(!armed(b,'Konversation löschen','Wirklich löschen? (nur bei dir)'))return;disarm(b,'Konversation löschen');const peer=dmPeer;
  try{const {error}=await sb.rpc('delete_dm_conv',{peer});if(error)throw error;dms=dms.filter(d=>peerOf(d)!==peer);closeConv();renderDms();renderDots();status('Konversation gelöscht.');setTimeout(()=>status(''),3000);refreshAll()}catch(err){fail(err)}});
$('#dmPanel').addEventListener('change',async e=>{const s=e.target.closest('[data-gadd]');if(!s||!s.value)return;const g=groups.find(x=>x.id===dmGroup);if(!g)return;const id=s.value;s.disabled=true;
  try{await db.doc('groups/'+g.id).update({members:[...new Set([...(g.members||[]),id])]});await db.doc(`groups/${g.id}/m/${newId()}`).set({from:me,text:`hat ${nameOf(id)} hinzugefügt`,sys:1,t:Date.now()});s.blur();refreshAll()}catch(err){fail(err)}s.disabled=false});
$('#dmPanel').addEventListener('click',async e=>{const g=groups.find(x=>x.id===dmGroup);if(!g||!sb)return;
  const lv=e.target.closest('[data-gleave]');if(lv){if(!armed(lv,'Gruppe verlassen','Wirklich verlassen?'))return;
    try{await db.doc(`groups/${g.id}/m/${newId()}`).set({from:me,text:'hat die Gruppe verlassen',sys:1,t:Date.now()}).catch(()=>{});const {error}=await sb.rpc('leave_group',{gid:g.id});if(error)throw error;groups=groups.filter(x=>x.id!==g.id);closeConv();renderDms();refreshAll()}catch(err){fail(err)}return}
  const dl=e.target.closest('[data-gdelete]');if(dl){if(!armed(dl,'Gruppe löschen','Wirklich für alle löschen?'))return;
    try{await db.doc('groups/'+g.id).delete();groups=groups.filter(x=>x.id!==g.id);closeConv();renderDms();refreshAll()}catch(err){fail(err)}}});
$('#dmNew').addEventListener('change',e=>{const v=e.target.value;e.target.value='';e.target.blur();if(v)openDm(v)});
$('#dmBack').addEventListener('click',()=>{closeConv();renderDms()});
document.addEventListener('click',e=>{const b=e.target.closest('[data-dmto]');if(b)openDm(b.dataset.dmto)});
$('#grpNew').addEventListener('click',()=>{const f=$('#grpForm');f.hidden=!f.hidden;if(f.hidden)return;$('#grpMsg').textContent='';
  $('#grpPick').innerHTML=Object.entries(profiles).filter(([id])=>id!==me).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||'')).map(([id,p])=>`<label><input type="checkbox" value="${esc(id)}">${esc(p.tag)}</label>`).join('')||'<span class="meta">Noch keine anderen Mitglieder.</span>';$('#grpName').focus()});
$('#grpCancel').addEventListener('click',()=>{$('#grpForm').hidden=true;$('#grpForm').reset()});
$('#grpForm').addEventListener('submit',async e=>{e.preventDefault();if(!need()||!can('dm'))return;const name=$('#grpName').value.trim(),mem=[...$('#grpPick').querySelectorAll('input:checked')].map(i=>i.value);
  if(!name)return;if(!mem.length){$('#grpMsg').textContent='Wähle mindestens eine Person aus.';return}
  const id=newId(),t=Date.now();
  try{await db.doc('groups/'+id).set({name,by:me,members:[me,...mem],t,last:t,lastBy:me,lastText:'hat die Gruppe erstellt',seen:{[me]:t}});$('#grpForm').reset();$('#grpForm').hidden=true;groups=[...groups,{id,name,by:me,members:[me,...mem],t,last:t,lastBy:me,lastText:'hat die Gruppe erstellt',seen:{[me]:t}}];openGroup(id)}catch(err){fail(err)}});
$('#dmSchedBtn').addEventListener('click',()=>{const r=$('#dmSchedRow');r.hidden=!r.hidden;if(!r.hidden){$('#dmSchedAt').min=dtLocal(Date.now()+60e3);if(!$('#dmSchedAt').value)$('#dmSchedAt').value=dtLocal(Math.ceil((Date.now()+3600e3)/9e5)*9e5);$('#dmIn').focus()}});
$('#dmSchedX').addEventListener('click',()=>{$('#dmSchedRow').hidden=true;$('#dmSchedAt').value=''});
$('#dmForm').addEventListener('submit',async e=>{e.preventDefault();const v=$('#dmIn').value.trim();if((!v&&!files.dm)||!(dmPeer||dmGroup)||!need()||!can('dm'))return;
  if(!$('#dmSchedRow').hidden&&$('#dmSchedAt').value){const at=new Date($('#dmSchedAt').value).getTime();
    if(!(at>Date.now()+30e3)){status('Bitte wähle einen Zeitpunkt in der Zukunft.');return}
    if(files.dm||!v){status('Planen geht nur mit Text, ohne Bild.');return}
    try{await db.doc('scheduled/'+newId()).set({by:me,kind:dmGroup?'group':'dm',...(dmGroup?{gid:dmGroup}:{to:dmPeer}),text:v,at,t:Date.now()});$('#dmIn').value='';$('#dmSchedRow').hidden=true;$('#dmSchedAt').value='';status(`Geplant für ${whenUntil(at)} ✓`);setTimeout(()=>status(''),4000)}catch(err){fail(err)}
    return}
  const btn=$('#dmForm button:not([type])');btn.disabled=true;
  try{const img=files.dm?await upload(files.dm):null,id=newId(),t=Date.now();
    if(dmGroup){const g=groups.find(x=>x.id===dmGroup);await db.doc(`groups/${dmGroup}/m/${id}`).set({from:me,text:v,t,...(img?{img,...($('#dmSpoil').checked?{spoil:true}:{})}:{})});
      if(g){g.last=t;g.lastBy=me;markRead('g:'+dmGroup,t);db.doc('groups/'+dmGroup).update({last:t,lastBy:me,lastText:(v||'📷 Bild').slice(0,80)}).catch(()=>{});if(rcptOn()){g.seen={...(g.seen||{}),[me]:t};sb.rpc('group_seen',{gid:dmGroup,t}).then(()=>{})}}}
    else{if(burnOn&&(img||!v)){status('Geheime Nachrichten gehen nur mit Text, ohne Bild.');btn.disabled=false;return}const data={from:me,to:dmPeer,text:v,t,...(burnOn?{burn:true}:{}),...(img?{img,...($('#dmSpoil').checked?{spoil:true}:{})}:{})};if(burnOn){burnOn=false;paintBurn()}await db.doc(`inbox/${dmPeer}/m/${id}`).set(data);await db.doc(`inbox/${me}/m/${id}`).set({...data,seen:true})}
    $('#dmIn').value='';if(dmDraftKey)setDraft(dmDraftKey,'');clearAtt('dm');status('');const l=$('#dmLog');requestAnimationFrame(()=>l.scrollTop=l.scrollHeight)}catch(err){fail(err)}
  btn.disabled=false});
let groupsLoaded=false,gNotified=null;
function checkNotifyGroups(){if(gNotified===null){gNotified=Object.fromEntries(groups.map(g=>[g.id,g.last||0]));return}
  for(const g of groups){if((g.last||0)>(gNotified[g.id]||0)){if(gUnread(g)&&!(dmGroup===g.id&&curView()==='nachrichten'&&!document.hidden))alertUser(`${nameOf(g.lastBy)} in „${g.name}“: ${g.lastText||''}`,'g:'+g.id)}gNotified[g.id]=g.last||0}}

/* ---------- Forum-Kategorien ---------- */
const visCats=()=>forumCats.filter(c=>vAdmin()||!c.roles?.length||rolesReach(c.roles,viewAs||me));
const catTag=id=>{const c=id&&forumCats.find(x=>x.id===id);return c?`<span class="ctag" style="--cc:${esc(c.color||'var(--field)')}">${esc(c.name)}</span> `:''};
function renderCatbar(){const vc=visCats(),na=canArch()?threads.filter(t=>t.archived).length:0;if(curCat&&curCat!=='__arch'&&!vc.find(c=>c.id===curCat))curCat='';if(curCat==='__arch'&&!na)curCat='';
  $('#catbar').hidden=!vc.length&&!na;
  $('#catbar').innerHTML=(vc.length||na)?`<button type="button" class="chp${!curCat?' on':''}" data-cat="">Alle</button>`+vc.map(c=>`<button type="button" class="chp${curCat===c.id?' on':''}" data-cat="${esc(c.id)}">${c.color?`<span class="cdot" style="background:${esc(c.color)}"></span>`:''}${esc(c.name)}</button>`).join('')+(na?`<button type="button" class="chp${curCat==='__arch'?' on':''}" data-cat="__arch">🔒 Archiv (${na})</button>`:''):'';
  const c=forumCats.find(x=>x.id===curCat);if(!$('#clearForum').dataset.armed)$('#clearForum').textContent=c?'Kategorie leeren':'Forum leeren'}
$('#catbar').addEventListener('click',e=>{const b=e.target.closest('[data-cat]');if(!b)return;curCat=b.dataset.cat;renderThreads()});
let catDraft=[],catDirty=false,openCats=new Set();
function renderCatEdit(){
  if(!can('manage_channels'))return;if(!catDirty)catDraft=structuredClone(forumCats);
  if(catDirty&&$('#catEdit').contains(document.activeElement))return;
  const SW=`<div class="sw">${COLORS.map(x=>`<button type="button" data-sw="${x}" style="background:${x}" aria-label="Farbe ${x}"></button>`).join('')}<button type="button" data-sw="" class="swnone" aria-label="Keine Farbe">✕</button></div>`;
  $('#catEdit').innerHTML=catDraft.length?catDraft.map((c,i)=>{const rn=(c.roles||[]).map(id=>cfg.roles.find(r=>r.id===id)?.name).filter(Boolean);return `<details class="card rcard" data-k="${esc(c.id)}" style="--c:${esc(c.color||'var(--line)')}"${openCats.has(c.id)?' open':''}>
    <summary><span class="mv"><span class="grip" draggable="true" title="Ziehen zum Verschieben" aria-hidden="true">⠿</span><button type="button" class="ghost sm" data-kmv="-1" aria-label="Nach oben"${i===0?' disabled':''}>▲</button><button type="button" class="ghost sm" data-kmv="1" aria-label="Nach unten"${i===catDraft.length-1?' disabled':''}>▼</button></span><span class="cdot" style="background:${esc(c.color||'transparent')}"></span><b>${esc(c.name||'Neue Kategorie')}</b><span class="meta">${rn.length?'nur '+esc(rn.join(', ')):'für alle sichtbar'} · ${(n=>n+(n===1?' Thema':' Themen'))(threads.filter(t=>t.cat===c.id).length)}</span></summary>
    <div class="rbody"><div class="row"><input data-f="name" maxlength="30" value="${esc(c.name)}" aria-label="Kategoriename"><input type="color" data-f="color" value="${esc(c.color||'#163a7a')}" aria-label="Kategoriefarbe"><button type="button" class="ghost" data-kdel>Entfernen</button></div>
    <div class="row"><span class="meta">Farbe</span>${SW}</div>
    <div class="meta">Sichtbar für</div>
    <div class="perms" style="grid-template-columns:repeat(auto-fill,minmax(160px,1fr))">${cfg.roles.map(r=>`<label><input type="checkbox" data-role="${esc(r.id)}"${(c.roles||[]).includes(r.id)?' checked':''}>${esc(r.name)}</label>`).join('')}</div></div></details>`}).join(''):'<p class="meta" style="margin:0">Noch keine Kategorien. Ohne Kategorien sieht das Forum aus wie bisher.</p>';
}
const catD=()=>{catDirty=true;$('#catMsg').textContent='Ungespeicherte Änderungen'};
dragSort('#catEdit','[data-k]','k',()=>catDraft,id=>{catD();renderCatEdit();flashMoved('#catEdit','[data-k]',id,'','x')});
$('#catEdit').addEventListener('toggle',e=>{const d=e.target.closest?.('details[data-k]');if(d)d.open?openCats.add(d.dataset.k):openCats.delete(d.dataset.k)},true);
$('#catEdit').addEventListener('input',e=>{const el=e.target.closest('[data-k]');if(!el)return;const c=catDraft.find(x=>x.id===el.dataset.k);if(!c)return;
  if(e.target.dataset.f==='name'){c.name=e.target.value;el.querySelector('summary b').textContent=c.name||'Neue Kategorie'}
  if(e.target.dataset.f==='color'){c.color=e.target.value;el.style.setProperty('--c',c.color);el.querySelector('summary .cdot').style.background=c.color}
  if(e.target.dataset.role){const st=new Set(c.roles||[]);e.target.checked?st.add(e.target.dataset.role):st.delete(e.target.dataset.role);c.roles=[...st]}
  catD()});
$('#catEdit').addEventListener('click',e=>{const el=e.target.closest('[data-k]');if(!el)return;const c=catDraft.find(x=>x.id===el.dataset.k);if(!c)return;
  const mvb=e.target.closest('[data-kmv]');if(mvb){e.preventDefault();const i=catDraft.indexOf(c),j=i+(+mvb.dataset.kmv);if(j<0||j>=catDraft.length)return;[catDraft[i],catDraft[j]]=[catDraft[j],catDraft[i]];catD();document.activeElement?.blur();renderCatEdit();flashMoved('#catEdit','[data-k]',catDraft[j].id,mvb.dataset.kmv,'data-kmv');return}
  const sw=e.target.closest('[data-sw]');if(sw){c.color=sw.dataset.sw||'';el.style.setProperty('--c',c.color||'var(--line)');el.querySelector('summary .cdot').style.background=c.color||'transparent';if(c.color)el.querySelector('[data-f=color]').value=c.color;catD();return}
  const d=e.target.closest('[data-kdel]');if(d){if(!armed(d,'Entfernen','Sicher? Themen bleiben (ohne Kategorie)',3500))return;catDraft=catDraft.filter(x=>x.id!==c.id);catD();document.activeElement?.blur();renderCatEdit()}});
$('#addCat').addEventListener('click',()=>{const id=newId();openCats.add(id);catDraft.push({id,name:'Neue Kategorie',color:COLORS[(catDraft.length+1)%COLORS.length],roles:[]});catD();document.activeElement?.blur();renderCatEdit();const ins=$('#catEdit').querySelectorAll('[data-f=name]');ins[ins.length-1]?.select()});
$('#saveCats').addEventListener('click',async()=>{if(catDraft.some(c=>!c.name.trim())){$('#catMsg').textContent='Jede Kategorie braucht einen Namen.';return}
  try{await db.doc('config/forumcats').set({list:catDraft.map(c=>({id:c.id,name:c.name.trim(),roles:c.roles||[],...(c.color?{color:c.color}:{})}))});catDirty=false;$('#catMsg').textContent='Gespeichert ✓';log('hat die Forum-Kategorien geändert')}catch(err){fail(err)}});

/* ---------- Umfragen im Forum ---------- */
function resetTPoll(){$('#ntPoll').hidden=true;$('#tpQ').value='';$('#tpMulti').checked=false;$('#tpOpts').innerHTML='<input data-tpo maxlength="80" placeholder="Option 1" aria-label="Option 1"><input data-tpo maxlength="80" placeholder="Option 2" aria-label="Option 2">';$('#ntPollBtn').textContent='📊 Umfrage'}
$('#ntPollBtn').addEventListener('click',()=>{const h=!$('#ntPoll').hidden;if(h){resetTPoll();return}$('#ntPoll').hidden=false;$('#ntPollBtn').textContent='Umfrage entfernen';$('#tpQ').focus()});
$('#tpAdd').addEventListener('click',()=>{const n=$('#tpOpts').children.length;if(n>=8)return;$('#tpOpts').insertAdjacentHTML('beforeend',`<input data-tpo maxlength="80" placeholder="Option ${n+1}" aria-label="Option ${n+1}">`);$('#tpOpts').lastElementChild.focus()});
const tvOf=v=>Array.isArray(v)?v:(typeof v==='number'?[v]:[]);
function tpollHTML(t){
  const p=t.poll,v=t.votes||{},voters=Object.keys(v).filter(u=>tvOf(v[u]).length),n=voters.length,mv=tvOf(v[me]),cl=pollClosed(p),hide=p.hidden&&!cl;
  const counts=(p.opts||[]).map((_,i)=>voters.filter(u=>tvOf(v[u]).includes(i)).length),top=Math.max(0,...counts);
  const endBtn=!cl&&(t.by===me||can('polls_close'))?` <button type="button" class="del" data-tpend>jetzt beenden</button>`:'';
  return `<div class="poll tpoll" data-tpoll="${esc(t.id)}"><b>📊 ${esc(p.q)}</b>${[p.multi?'Mehrfachauswahl möglich':'',pollFlags(p)].filter(Boolean).length?`<span class="meta">${[p.multi?'Mehrfachauswahl möglich':'',pollFlags(p)].filter(Boolean).join(' · ')}</span>`:''}${(p.opts||[]).map((o,i)=>{const c=counts[i],pc=n?Math.round(c*100/n):0;return `<button type="button" class="popt${mv.includes(i)?' me':''}${cl&&top&&c===top?' win':''}" data-tv="${i}"${cl||!can('forum_read')?' disabled':''}><span class="pbar" style="width:${hide?0:pc}%"></span><span class="pl">${p.multi?(mv.includes(i)?'☑ ':'☐ '):''}${esc(o)}${!p.anon&&!hide?voterNames(voters.filter(u=>tvOf(v[u]).includes(i))):''}</span><span class="pc">${hide?(mv.includes(i)?'✓':''):pc+'% · '+c}</span></button>`}).join('')}<div class="meta">${n} ${n===1?'Person hat':'Personen haben'} abgestimmt${hide&&!cl?' · Ergebnis kommt nach dem Ende':''}${cl?' · <span class="pend">Beendet</span>':p.end?' · '+esc(endsIn(p.end)):''}${endBtn}</div></div>`;
}
$('#tOp').addEventListener('click',async e=>{const box=e.target.closest('[data-tpoll]');if(!box||!need())return;const t=threads.find(x=>x.id===box.dataset.tpoll);if(!t?.poll)return;
  if(e.target.closest('[data-tpend]')){const b=e.target.closest('[data-tpend]');if(!armed(b,'jetzt beenden','wirklich beenden?',3000))return;try{await db.doc('threads/'+t.id).update({poll:{...t.poll,end:Date.now()}})}catch(err){fail(err)}return}
  const b=e.target.closest('[data-tv]');if(!b||pollClosed(t.poll))return;const i=+b.dataset.tv;let mv=tvOf(t.votes?.[me]);
  if(t.poll.multi)mv=mv.includes(i)?mv.filter(x=>x!==i):[...mv,i].sort();else mv=mv.includes(i)?[]:[i];
  const votes={...(t.votes||{})};if(mv.length)votes[me]=mv;else delete votes[me];
  try{await db.doc('threads/'+t.id).update({votes})}catch(err){fail(err)}});

/* ---------- Spieler-Profilseite ---------- */
function renderProfile(){
  if(curView()!=='spieler'||!profId)return;queueMicrotask(()=>{renderWall(profId);if(lastCmp?.[0]===profId)renderCmp(...lastCmp);else $('#profCmp').innerHTML=''});const id=profId,p=rawProfiles[id];
  if(!p){$('#profView').innerHTML=`<p class="card empty">${esc(nameOf(id))} hat kein Profil (mehr).</p>`;return}
  const games=(p.games||'').split(',').map(s=>s.trim()).filter(Boolean);
  let mc=0,rc=0;for(const m of msgs){if(m.by!==id||m.sys)continue;mc++;for(const k in (m.re||{}))rc+=(m.re[k]||[]).length}
  let tc=threads.filter(t=>t.by===id).length;let ec=0;for(const e of events){const maps=e.repeat?Object.values(e.rs||{}):[e.rsvp||{}];for(const mp of maps)if(mp[id]==='yes')ec++}
  const bst=badgeCache[id]?.s;if(bst){mc=bst.msgs||0;rc=bst.react||0;tc=bst.threads||0;ec=bst.events||0}if(!badgeCache[id])loadBadges(id);
  const myGr=gameRoles.filter(g=>(p.groles||[]).includes(g.id));
  const st=isAway(p)?`<span class="away">${esc(awayTxt(p))}</span>`:invTxt(id)?`<span class="meta">${esc(invTxt(id))}</span>`:online.has(id)?(busySet.has(id)?'<span class="playing" style="color:#e5484d">⛔ Beschäftigt</span>':'<span class="playing">● Online</span>'):`<span class="meta">Offline${lastTxt(id)?' · '+esc(lastTxt(id)):''}</span>`;
  const bnU=p.banner?blobUrl(p.banner):'',bnC=bannerCss(p);
  $('#profView').innerHTML=`<div class="card pview" style="--pc:${esc(p.color||'var(--acc)')}">${p.banner?`<div class="pban" ${bnU?`style="background-image:url('${esc(bnU)}')"`:''} data-bnblob="${esc(p.banner)}"></div>`:bnC?`<div class="pban" style="background:${bnC}"></div>`:''}<div class="row">${av(id,true)}<div style="min-width:0"><h2 style="font-size:22px;margin:0">${esc(p.tag)}</h2><div>${badge(id)} ${st}</div>${p.name?`<div class="meta">${esc(p.name)}</div>`:''}${myGr.length?`<div class="groles" style="margin-top:4px">${myGr.map(grChip).join('')}</div>`:''}${badgesHTML(id)}</div></div>
    ${p.playing&&!isAway(p)?`<div class="playing">Spielt gerade: ${esc(p.playing)}</div>`:''}
    ${p.bio?`<div class="body">${esc(p.bio)}</div>`:''}
    ${games.length?`<div><div class="meta">Lieblingsspiele</div><div class="chips">${games.map(g=>`<span class="chip">${esc(g)}</span>`).join('')}</div></div>`:''}
    ${(p.plats||[]).length?`<div><div class="meta">Plattformen</div>${esc(p.plats.join(' · '))}</div>`:''}
    ${xpBlock(id)}
    ${achHTML(id)}
    ${availSum(p.avail)?`<div><div class="meta">Zockt meistens</div>${esc(availSum(p.avail))}</div>`:''}
    ${sinceHTML(id)}
    ${streakHTML(id)}
    ${accHTML(p)?`<div><div class="meta">Gaming-Accounts</div>${accHTML(p)}</div>`:''}
    ${p.handle?`<div><div class="meta">Sonstiges</div>${esc(p.handle)}</div>`:''}
    <div class="kpis pk">${[[mc,'Nachrichten'],[rc,'Reaktionen bekommen'],[tc,'Forenthemen'],[ec,'Events dabei']].map(([n,l])=>`<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join('')}</div>
    <div class="bar">${id===me?'<a class="btnlink" href="#profil">Profil bearbeiten</a>':''}${me&&Object.keys(profiles).length>1?`<button type="button" class="ghost" data-cmp>⚖️ Vergleichen</button>`:''}${can('dm')&&id!==me?`<button type="button" data-dmto="${esc(id)}">Nachricht senden</button>`:''}${id!==me&&me?`<button type="button" class="ghost" data-mute="${esc(id)}">${isMutedU(id)?'Stumm aufheben':'Stummschalten'}</button>`:''}${toBtn(id)}${warnBtn(id)}${rmBtn(id)}</div>${isAdmin&&!viewAs&&id!==me?`<div class="bar"><button type="button" class="ghost sm" data-editprof="${esc(id)}">✏️ Profil bearbeiten</button><button type="button" class="ghost sm" data-viewas="${esc(id)}">👁 Seite als ${esc(p.tag)} ansehen</button></div>`:''}${toInfo(id)}${warnSection(id)}${notesSection(id)}</div>`;
}
$('#profBack').addEventListener('click',()=>{history.length>1?history.back():location.hash='mitglieder'});
document.addEventListener('click',e=>{const pf=e.target.closest('[data-prof]');if(!pf||pf.closest('button,a,label,#gate,#pAv,#who,#profView,.gme'))return;if(!can('members_view')&&pf.dataset.prof!==me)return;location.hash='spieler-'+pf.dataset.prof});

/* ---------- Push-Meldungen ---------- */
const PUSHT=[['dm','Direktnachrichten & Gruppen'],['ment','Erwähnungen & Antworten'],['ann','Ankündigungen'],['rem','Termin-Erinnerungen']];
let pushSub=null,pushPrefs={dm:true,ment:true,ann:true,rem:true},pushOn=false;try{pushOn=localStorage.getItem('sh-push')==='1'}catch(_){}
const b64u=s=>{const p='='.repeat((4-s.length%4)%4),b=atob((s+p).replace(/-/g,'+').replace(/_/g,'/'));return Uint8Array.from(b,c=>c.charCodeAt(0))};
const sha=async t=>[...new Uint8Array(await crypto.subtle.digest('SHA-256',new TextEncoder().encode(t)))].map(b=>b.toString(16).padStart(2,'0')).join('').slice(0,40);
const pushSupported=()=>'serviceWorker' in navigator&&'PushManager' in window&&'Notification' in window&&!!CFG.vapidPublicKey;
const isIOS=/iPad|iPhone|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
const standalone=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function renderPush(){
  const box=$('#pushBox');if(!box)return;
  if(!pushSupported()){$('#pushInfo').textContent=isIOS&&!standalone?'Am iPhone/iPad: Tippe in Safari auf „Teilen“ → „Zum Home-Bildschirm“ und öffne Squad Hub von dort. Dann kannst du Push-Meldungen hier einschalten.':'Dieser Browser unterstützt keine Push-Meldungen.';$('#pushBtn').hidden=true;$('#pushPrefs').innerHTML='';return}
  $('#pushBtn').hidden=false;$('#pushBtn').textContent=pushSub?'Auf diesem Gerät ausschalten':'Auf diesem Gerät einschalten';$('#pushBtn').className=pushSub?'ghost':'';
  $('#pushInfo').textContent=pushSub?'Push ist auf diesem Gerät an. Meldungen kommen auch, wenn Squad Hub geschlossen ist.':Notification.permission==='denied'?'Meldungen sind im Browser blockiert. Erlaube sie in den Website-Einstellungen.':'Meldungen auch bei geschlossener App, für dieses Gerät.';
  if(!$('#pushPrefs').contains(document.activeElement))$('#pushPrefs').innerHTML=pushSub?PUSHT.map(([k,l])=>`<label><input type="checkbox" data-pp="${k}"${pushPrefs[k]!==false?' checked':''}>${l}</label>`).join(''):'';
}
async function pushInit(){if(!pushSupported()||!sb||!me){renderPush();return}
  try{const reg=await navigator.serviceWorker.ready;pushSub=await reg.pushManager.getSubscription();
    if(pushSub){const id=await sha(pushSub.endpoint),{data}=await sb.from('push_subs').select('prefs').eq('id',id).maybeSingle();if(data?.prefs)pushPrefs={...pushPrefs,...data.prefs};
      await sb.from('push_subs').upsert({id,sub:pushSub.toJSON(),prefs:pushPrefs},{onConflict:'id'});pushOn=true}else pushOn=false;
    try{localStorage.setItem('sh-push',pushOn?'1':'0')}catch(_){}}catch(e){console.warn(e)}
  renderPush()}
$('#pushBtn').addEventListener('click',async()=>{const b=$('#pushBtn');b.disabled=true;$('#pushMsg').textContent='';
  try{const reg=await navigator.serviceWorker.ready;
    if(pushSub){const id=await sha(pushSub.endpoint);await sb.from('push_subs').delete().eq('id',id);await pushSub.unsubscribe().catch(()=>{});pushSub=null;pushOn=false;$('#pushMsg').textContent='Ausgeschaltet.'}
    else{const perm=await Notification.requestPermission();if(perm!=='granted'){$('#pushMsg').textContent='Ohne Erlaubnis geht es leider nicht.';b.disabled=false;renderPush();return}
      pushSub=await reg.pushManager.subscribe({userVisibleOnly:true,applicationServerKey:b64u(CFG.vapidPublicKey)});
      const id=await sha(pushSub.endpoint),{error}=await sb.from('push_subs').upsert({id,sub:pushSub.toJSON(),prefs:pushPrefs},{onConflict:'id'});if(error)throw error;
      pushOn=true;notifOk=true;$('#pushMsg').textContent='Eingeschaltet ✓'}
    try{localStorage.setItem('sh-push',pushOn?'1':'0')}catch(_){}}catch(e){console.warn(e);$('#pushMsg').textContent='Das hat nicht geklappt. Versuch es nochmal.'}
  b.disabled=false;renderPush();setupNotif()});
$('#pushPrefs').addEventListener('change',async e=>{const c=e.target.closest('[data-pp]');if(!c||!pushSub)return;pushPrefs={...pushPrefs,[c.dataset.pp]:c.checked};
  try{const id=await sha(pushSub.endpoint);await sb.from('push_subs').update({prefs:pushPrefs}).eq('id',id);$('#pushMsg').textContent='Gespeichert ✓'}catch(_){$('#pushMsg').textContent='Speichern hat nicht geklappt.'}});

/* ---------- Einladungslinks ---------- */
const invLink=c=>location.origin+location.pathname+'?invite='+c;
const invCode=()=>{const a='ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnpqrstuvwxyz23456789',r=crypto.getRandomValues(new Uint8Array(12));return [...r].map(x=>a[x%a.length]).join('')};
function renderInvites(){
  if(!can('invite'))return;
  if(document.activeElement!==$('#invRole')){const def=cfg.def,opts=(can('assign_roles')?cfg.roles:cfg.roles.filter(r=>r.id===def)).filter(r=>isAdmin||roleRank(r.id)>myRank());$('#invRole').innerHTML=opts.map(r=>`<option value="${esc(r.id)}"${r.id===def?' selected':''}>${esc(r.name)}</option>`).join('')}
  const now=Date.now();
  $('#invList').innerHTML=invites.length?[...invites].sort((a,b)=>b.t-a.t).map(i=>{const r=cfg.roles.find(x=>x.id===i.role),exp=i.until&&i.until<now,full=i.max&&(i.used||0)>=i.max,dead=i.revoked||exp||full;
    return `<div class="card arow inv${dead?' dead':''}" data-inv="${esc(i.id)}"><span style="flex:1 1 220px;min-width:0"><code class="invc">${esc(invLink(i.id))}</code><span class="meta" style="display:block">${r?esc(r.name):'?'} · ${i.used||0}${i.max?' / '+i.max:''} benutzt · ${i.until?(exp?'abgelaufen':'gültig bis '+esc(new Date(i.until).toLocaleDateString('de-DE',{day:'numeric',month:'numeric'}))):'unbegrenzt gültig'}${i.revoked?' · widerrufen':full?' · aufgebraucht':''} · von ${esc(nameOf(i.by))}</span></span>${dead?'':'<button type="button" class="ghost sm" data-invcopy>Kopieren</button><button type="button" class="ghost sm danger" data-invrev>Widerrufen</button>'}<button type="button" class="del" data-invdel>löschen</button></div>`}).join(''):'<p class="meta" style="margin:0">Noch keine Einladungslinks.</p>';
}
$('#invNew').addEventListener('click',async()=>{if(!can('invite'))return;const code=invCode(),max=+$('#invMax').value,dur=+$('#invDur').value,role=$('#invRole').value;
  try{await db.doc('invites/'+code).set({role,max,used:0,t:Date.now(),by:me,...(dur?{until:Date.now()+dur}:{})});log('hat einen Einladungslink erstellt','',`(${cfg.roles.find(r=>r.id===role)?.name||role})`);
    try{await navigator.clipboard.writeText(invLink(code));$('#invMsg').textContent='Erstellt und kopiert ✓'}catch(_){$('#invMsg').textContent='Erstellt ✓'}}catch(err){fail(err)}});
$('#invList').addEventListener('click',async e=>{const row=e.target.closest('[data-inv]');if(!row)return;const id=row.dataset.inv;
  if(e.target.closest('[data-invcopy]')){try{await navigator.clipboard.writeText(invLink(id));e.target.textContent='Kopiert ✓'}catch(_){const c=row.querySelector('code'),rg=document.createRange();rg.selectNodeContents(c);getSelection().removeAllRanges();getSelection().addRange(rg)}return}
  const rv=e.target.closest('[data-invrev]');if(rv){try{await db.doc('invites/'+id).update({revoked:true});log('hat einen Einladungslink widerrufen')}catch(err){fail(err)}return}
  const d=e.target.closest('[data-invdel]');if(d){if(!armed(d,'löschen','wirklich?',3000))return;try{await db.doc('invites/'+id).delete()}catch(err){fail(err)}}});
(()=>{try{const u=new URL(location.href),c=u.searchParams.get('invite');if(c){localStorage.setItem('sh-invite',c.replace(/[^A-Za-z0-9]/g,'').slice(0,40));u.searchParams.delete('invite');history.replaceState(null,'',u.pathname+u.search+u.hash)}}catch(_){}})();
async function redeemInvite(code){
  const {data,error}=await sb.rpc('redeem_invite',{code});try{localStorage.removeItem('sh-invite')}catch(_){}
  if(error)throw error;
  if(data&&data!=='schon'){assigns={...assigns,[me]:{role:data,via:code}};
    if(welcome?.on!==false){const ch=channels.find(c=>!chRestr(c))||channels[0];if(ch)db.doc('chat/'+newId()).set({sys:'welcome',text:'',by:me,t:Date.now(),ch:ch.id}).catch(()=>{})}
    log('ist über einen Einladungslink beigetreten');refreshAll()}
  return data}

/* ---------- Lesezeichen ---------- */
const isBm=p=>(prefs.bm||[]).some(b=>b.p===p);
function toggleBm(path,o){let l=[...(prefs.bm||[])];
  if(isBm(path))l=l.filter(b=>b.p!==path);
  else{const tid=path.startsWith('threads/')?path.split('/')[1]:null;l.unshift({p:path,by:o.by,t:o.t||Date.now(),txt:String(o.text||o.body||o.title||o.poll?.q||(o.img?'📷 Bild':o.audio?'🎤 Sprachnachricht':o.gif?'GIF':'')).slice(0,220),ch:o.ch||null,tid,title:tid?(threads.find(x=>x.id===tid)?.title||''):'',at:Date.now()})}
  prefs={...prefs,bm:l.slice(0,200)};savePrefs();renderAll();status(isBm(path)?'Gemerkt 🔖':'Lesezeichen entfernt');setTimeout(()=>status(''),2000)}
let bmCur='';
function renderBookmarks(){if(curView()!=='lesezeichen')return;const F=prefs.bmF||[];if(bmCur&&bmCur!=='__none'&&!F.includes(bmCur))bmCur='';
  const all=prefs.bm||[],cnt=f=>all.filter(b=>(b.f||'')===f).length;
  $('#bmFolders').innerHTML=[['','Alle',all.length],...F.map(f=>[f,'📁 '+f,cnt(f)]),...(F.length?[['__none','Ohne Ordner',cnt('')]]:[])].map(([k,l,n])=>`<button type="button" class="chip${bmCur===k?' on':''}" data-bmf="${esc(k)}" aria-pressed="${bmCur===k}">${esc(l)} (${n})</button>`).join('')+(bmCur&&bmCur!=='__none'?`<button type="button" class="ghost sm" data-bmfdel="${esc(bmCur)}">Ordner löschen</button>`:'');
  const l=all.filter(b=>!bmCur||(bmCur==='__none'?!b.f:b.f===bmCur));
  $('#bmList').innerHTML=l.length?l.map(b=>{const c=b.ch&&channels.find(x=>x.id===b.ch);const src=b.tid?`Forum · ${esc(b.title||'Thema')}`:`#${esc(c?.name||b.ch||'chat')}`;
    return `<div class="nitemw"><button type="button" class="card nitem" data-bmgo="${esc(b.p)}"><span class="nic" aria-hidden="true">🔖</span><span class="ntx"><b>${esc(nameOf(b.by))}</b>: ${esc((b.txt||'').replace(/\|\|.+?\|\|/g,'▒▒▒'))}<span class="meta">${src} · ${esc(when(b.t))}</span></span></button>${(prefs.bmF||[]).length?`<select data-bmmove="${esc(b.p)}" aria-label="In Ordner verschieben" style="width:auto;min-height:36px;padding:4px 8px;align-self:center"><option value="">Kein Ordner</option>${(prefs.bmF||[]).map(f=>`<option${b.f===f?' selected':''}>${esc(f)}</option>`).join('')}</select>`:''}<button type="button" class="nx" data-bmx="${esc(b.p)}" aria-label="Lesezeichen entfernen" title="Entfernen">✕</button></div>`}).join(''):'<p class="empty">'+(bmCur&&all.length?'In diesem Ordner ist noch nichts. Unter „Alle“ kannst du Lesezeichen hierher verschieben.':'Noch keine Lesezeichen. Tippe bei einem Beitrag auf „merken“.')+'</p>';}
$('#bmNewF').addEventListener('click',()=>{const n=(prompt('Name des neuen Ordners:')||'').trim().slice(0,30);if(!n)return;const F=prefs.bmF||[];if(F.includes(n))return;prefs={...prefs,bmF:[...F,n]};savePrefs();bmCur=n;renderBookmarks()});
$('#bmFolders').addEventListener('click',e=>{const b=e.target.closest('[data-bmf]');if(b){bmCur=b.dataset.bmf;renderBookmarks();return}
  const d=e.target.closest('[data-bmfdel]');if(d){if(!armed(d,'Ordner löschen','Wirklich? (Lesezeichen bleiben)',3000))return;const f=d.dataset.bmfdel;prefs={...prefs,bmF:(prefs.bmF||[]).filter(x=>x!==f),bm:(prefs.bm||[]).map(x=>x.f===f?{...x,f:''}:x)};savePrefs();bmCur='';renderBookmarks()}});
$('#bmList').addEventListener('change',e=>{const s=e.target.closest('[data-bmmove]');if(!s)return;prefs={...prefs,bm:(prefs.bm||[]).map(x=>x.p===s.dataset.bmmove?{...x,f:s.value}:x)};savePrefs();renderBookmarks()});
$('#bmList').addEventListener('click',e=>{const x=e.target.closest('[data-bmx]');if(x){prefs={...prefs,bm:(prefs.bm||[]).filter(b=>b.p!==x.dataset.bmx)};savePrefs();renderBookmarks();return}
  const g=e.target.closest('[data-bmgo]');if(!g)return;const b=(prefs.bm||[]).find(x=>x.p===g.dataset.bmgo);if(!b)return;
  if(b.tid){location.hash='thread-'+b.tid;return}
  const id=b.p.split('/')[1];chatQ='';$('#chatSearch').value='';goToMsg(id,b.ch||curCh,b.t)});

/* ---------- Weiterleiten ---------- */
let fwdSrc=null;
function openFwd(o){fwdSrc=o;$('#fwdPrev').innerHTML=`<b>${esc(nameOf(o.by))}</b> ${esc(o.text||(o.img?'📷 Bild':o.audio?'🎤 Sprachnachricht':o.gif?'GIF':o.poll?.q||''))}`;
  const chs=can('chat_write')?channels.filter(c=>chVisible(c)&&!c.archived):[];
  $('#fwdTo').innerHTML='<option value="">An wen?</option>'+(chs.length?`<optgroup label="Kanäle">${chs.map(c=>`<option value="c:${esc(c.id)}"># ${esc(c.name)}</option>`).join('')}</optgroup>`:'')+(!can('dm')?'':(groups.length?`<optgroup label="Gruppen">${groups.map(g=>`<option value="g:${esc(g.id)}">${esc(g.name)}</option>`).join('')}</optgroup>`:'')+`<optgroup label="Personen">${Object.entries(profiles).filter(([id])=>id!==me).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||'')).map(([id,p])=>`<option value="u:${esc(id)}">${esc(p.tag)}</option>`).join('')}</optgroup>`);
  $('#fwdDlg').hidden=false;$('#fwdTo').focus()}
document.addEventListener('click',e=>{const c=e.target.closest('[data-close]');if(c){c.closest('.dlg').hidden=true;return}const d=e.target.closest('.dlg');if(d&&e.target===d)d.hidden=true});
$('#fwdForm').addEventListener('submit',async e=>{e.preventDefault();const v=$('#fwdTo').value,o=fwdSrc;if(!v||!o||(v.startsWith('c:')?!can('chat_write'):!can('dm')))return;
  const pl={text:o.text||'',fwd:{by:o.by},...(o.img?{img:o.img,...(o.spoil?{spoil:true}:{})}:{}),...(o.gif?{gif:o.gif}:{}),...(o.audio?{audio:o.audio,dur:o.dur||0}:{})};
  try{if(v.startsWith('c:')){const ch=v.slice(2);await db.doc('chat/'+newId()).set({...pl,by:me,t:Date.now(),ch,men:[]})}
    else if(v.startsWith('g:'))await sendGroup(v.slice(2),pl);else await sendDm(v.slice(2),pl);$('#fwdDlg').hidden=true;status('Weitergeleitet ✓');setTimeout(()=>status(''),2500)}catch(err){fail(err)}});

/* ---------- Senden in DMs / Gruppen / Chat ---------- */
async function sendDm(peer,payload){const id=newId(),data={from:me,to:peer,text:'',t:Date.now(),...payload};await db.doc(`inbox/${peer}/m/${id}`).set(data);await db.doc(`inbox/${me}/m/${id}`).set({...data,seen:true})}
async function sendGroup(gid,payload){const id=newId(),t=Date.now();await db.doc(`groups/${gid}/m/${id}`).set({from:me,text:'',t,...payload});const g=groups.find(x=>x.id===gid);
  if(g){g.last=t;g.lastBy=me;g.seen={...(g.seen||{}),[me]:t};db.doc('groups/'+gid).update({last:t,lastBy:me,lastText:(payload.text||(payload.audio?'🎤 Sprachnachricht':payload.gif?'GIF':payload.stk?'Sticker':'📷 Bild')).slice(0,80)}).catch(()=>{});sb?.rpc('group_seen',{gid,t}).then(()=>{})}}
async function sendMedia(target,payload){
  if(target==='chat'){if(!can('chat_write')||!curCh)return;await db.doc('chat/'+newId()).set({text:'',by:me,t:Date.now(),ch:curCh,men:[],...payload});scrollLog(true)}
  else if(dmGroup)await sendGroup(dmGroup,payload);else if(dmPeer)await sendDm(dmPeer,payload);
  const l=$('#dmLog');l._stick=true;requestAnimationFrame(()=>l.scrollTop=l.scrollHeight)}

/* ---------- Sprachnachrichten ---------- */
let rec=null;
const canRec=()=>!!(navigator.mediaDevices?.getUserMedia&&window.MediaRecorder);
async function startRec(target){if(rec||!need()||!can('voice'))return;
  try{const stream=await navigator.mediaDevices.getUserMedia({audio:true});
    const mt=['audio/webm;codecs=opus','audio/webm','audio/mp4','audio/ogg;codecs=opus'].find(t=>MediaRecorder.isTypeSupported?.(t))||'';
    const mr=new MediaRecorder(stream,mt?{mimeType:mt}:{}),chunks=[];mr.ondataavailable=e=>{if(e.data?.size)chunks.push(e.data)};
    rec={mr,stream,chunks,target,t0:Date.now(),send:false,timer:setInterval(tickRec,250)};mr.onstop=finishRec;mr.start(250);$('#recBar').hidden=false;tickRec()}
  catch(e){console.warn(e);status('Kein Zugriff aufs Mikrofon. Erlaube es in den Browser-Einstellungen.')}}
function tickRec(){if(!rec)return;const s=Math.floor((Date.now()-rec.t0)/1000);$('#recT').textContent=fmtDur(s);if(s>=120)stopRec(true)}
function stopRec(send){if(!rec)return;rec.send=send;clearInterval(rec.timer);if(rec.mr.state==='inactive')finishRec();else rec.mr.stop()}
async function finishRec(){const r=rec;rec=null;$('#recBar').hidden=true;if(!r)return;r.stream.getTracks().forEach(t=>t.stop());if(!r.send)return;
  const dur=Math.max(1,Math.round((Date.now()-r.t0)/1000)),base=(r.mr.mimeType||'audio/webm').split(';')[0],ext=base.includes('mp4')?'m4a':base.includes('ogg')?'ogg':'webm';
  const blob=new Blob(r.chunks,{type:base});if(blob.size<600||dur<1){status('Die Aufnahme war zu kurz.');return}
  try{status('Sprachnachricht wird gesendet …');const up=await assets.upload(new File([blob],'sprachnachricht.'+ext,{type:base}));await sendMedia(r.target,{audio:up.id,dur});status('')}catch(err){fail(err)}}
document.addEventListener('click',e=>{const b=e.target.closest('[data-mic]');if(b)startRec(b.dataset.mic)});
$('#recOk').addEventListener('click',()=>stopRec(true));$('#recX').addEventListener('click',()=>stopRec(false));

/* ---------- GIFs (GIPHY) ---------- */
const GKEY=CFG.giphyKey||'';let gifTarget=null,gifTimer=0;
async function gifLoad(q){if(!GKEY)return;$('#gifGrid').innerHTML='<p class="meta">Lädt …</p>';
  try{const u=q?`https://api.giphy.com/v1/gifs/search?api_key=${encodeURIComponent(GKEY)}&q=${encodeURIComponent(q)}&limit=24&rating=pg-13&lang=de`:`https://api.giphy.com/v1/gifs/trending?api_key=${encodeURIComponent(GKEY)}&limit=24&rating=pg-13`;
    const j=await (await fetch(u)).json();
    $('#gifGrid').innerHTML=(j.data||[]).map(g=>`<button type="button" data-gifurl="${esc(g.images?.fixed_height?.url||'')}" aria-label="${esc(g.title||'GIF')}"><img src="${esc(g.images?.fixed_height_small?.url||g.images?.fixed_height?.url||'')}" alt="" loading="lazy"></button>`).join('')||'<p class="meta">Nichts gefunden.</p>'}
  catch(_){$('#gifGrid').innerHTML='<p class="meta">GIFs konnten nicht geladen werden.</p>'}}
document.addEventListener('click',e=>{
  const t=e.target.closest('[data-gif-for]');
  if(t){const p=$('#gifPanel');if(!p.hidden&&gifTarget===t.dataset.gifFor){p.hidden=true;return}gifTarget=t.dataset.gifFor;$('#moreMenu').hidden=true;p.hidden=false;$('#gifQ').value='';gifLoad('');
    const r=(t.closest('form')||t).getBoundingClientRect(),pw=p.offsetWidth,ph=p.offsetHeight;p.style.left=Math.min(Math.max(8,r.left),innerWidth-pw-8)+'px';p.style.top=Math.max(8,r.top-ph-6)+'px';$('#gifQ').focus();return}
  const g=e.target.closest('[data-gifurl]');if(g){$('#gifPanel').hidden=true;sendMedia(gifTarget,{gif:g.dataset.gifurl}).catch(fail);return}
  if(!e.target.closest('#gifPanel'))$('#gifPanel').hidden=true});
$('#gifQ').addEventListener('input',e=>{clearTimeout(gifTimer);gifTimer=setTimeout(()=>gifLoad(e.target.value.trim()),350)});

/* ---------- Mehr-Menü, Spoiler, Später senden ---------- */
$('#moreBtn').addEventListener('click',()=>{const m=$('#moreMenu');m.hidden=!m.hidden;$('#moreBtn').setAttribute('aria-expanded',String(!m.hidden))});
document.addEventListener('click',e=>{if(!e.target.closest('#moreBtn')&&!e.target.closest('#moreMenu'))$('#moreMenu').hidden=true;else if(e.target.closest('#moreMenu button'))setTimeout(()=>$('#moreMenu').hidden=true,0)});
$('#spoilBtn').addEventListener('click',()=>{const i=$('#chatIn'),a=i.selectionStart??i.value.length,b=i.selectionEnd??a,sel=i.value.slice(a,b)||'Spoiler';i.setRangeText(`||${sel}||`,a,b,'end');i.focus();if(sel==='Spoiler')i.setSelectionRange(a+2,a+2+sel.length)});
const dtLocal=t=>{const d=new Date(t);return `${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`};
$('#schedBtn').addEventListener('click',()=>{const r=$('#schedRow');r.hidden=!r.hidden;if(!r.hidden){const t=Date.now()+3600e3;$('#schedAt').min=dtLocal(Date.now()+60e3);if(!$('#schedAt').value)$('#schedAt').value=dtLocal(Math.ceil(t/9e5)*9e5);$('#chatSend').textContent='Planen'}else $('#chatSend').textContent='Senden'});
$('#schedX').addEventListener('click',()=>{$('#schedRow').hidden=true;$('#schedAt').value='';$('#chatSend').textContent='Senden'});
let schedOpen=false;
function renderSched(){const chat=scheds.filter(x=>!x.kind||x.kind==='chat').sort((a,b)=>a.at-b.at),anns=scheds.filter(x=>x.kind==='ann').sort((a,b)=>a.at-b.at);
  if($('#schedRow').hidden&&$('#chatSend').textContent!=='Senden')$('#chatSend').textContent='Senden';
  $('#schedToggle').hidden=!chat.length;$('#schedToggle').textContent=`🕒 Geplante Nachrichten (${chat.length})`;$('#schedList').hidden=!schedOpen||!chat.length;
  $('#schedList').innerHTML=`<b>Geplante Nachrichten</b>`+chat.map(x=>{const c=channels.find(y=>y.id===x.ch);return `<div class="arow" style="padding:4px 0"><span style="flex:1;min-width:0"><span class="meta">${esc(whenUntil(x.at))} · #${esc(c?.name||x.ch)}</span><br>${esc(x.text)}</span><button type="button" class="del" data-schdel="${esc(x.id)}">löschen</button></div>`}).join('');
  const mine=scheds.filter(x=>(x.kind==='dm'&&dmPeer&&x.to===dmPeer)||(x.kind==='group'&&dmGroup&&x.gid===dmGroup)).sort((a,b)=>a.at-b.at);
  $('#dmSchedList').hidden=!mine.length;
  $('#dmSchedList').innerHTML=mine.map(x=>`<div class="arow" style="padding:2px 0"><span style="flex:1;min-width:0"><span class="meta">🕒 ${esc(whenUntil(x.at))}</span> ${esc(x.text)}</span><button type="button" class="del" data-schdel="${esc(x.id)}">löschen</button></div>`).join('');
  $('#annSched').innerHTML=anns.map(x=>`<div class="card arow"><span style="flex:1;min-width:0"><span class="meta">🕒 ${esc(whenUntil(x.at))}</span><br>${esc(x.text)}</span><button type="button" class="del" data-schdel="${esc(x.id)}">löschen</button></div>`).join('')}
$('#schedToggle').addEventListener('click',()=>{schedOpen=!schedOpen;renderSched()});
document.addEventListener('click',async e=>{const b=e.target.closest('[data-schdel]');if(!b)return;try{await db.doc('scheduled/'+b.dataset.schdel).delete();scheds=scheds.filter(x=>x.id!==b.dataset.schdel);renderSched()}catch(err){fail(err)}});
$('#annPlan').addEventListener('click',async()=>{const text=$('#annIn').value.trim(),at=new Date($('#annAt').value).getTime();if(!text||!can('announce'))return;
  if(!(at>Date.now()+30e3)){$('#annMsg').textContent='Bitte einen Zeitpunkt in der Zukunft wählen.';return}
  try{await db.doc('scheduled/'+newId()).set({by:me,kind:'ann',text,at,t:Date.now()});$('#annAt').value='';$('#annMsg').textContent=`Geplant für ${whenUntil(at)} ✓`;log('hat eine Ankündigung geplant','',`„${text.slice(0,60)}“`)}catch(err){fail(err)}});

/* ---------- Langsamer Modus ---------- */
let slowT=0;
function renderSlow(){clearTimeout(slowT);const c=channels.find(x=>x.id===curCh),sec=c?.slow||0,h=$('#slowHint'),btn=$('#chatSend');
  if(!sec||isAdmin||can('slow_bypass')||c?.archived){h.hidden=true;if(btn.dataset.slow){btn.disabled=false;delete btn.dataset.slow}return}
  const last=Math.max(0,...msgs.filter(m=>m.by===me&&!m.sys&&(m.ch||'allgemein')===curCh).map(m=>m.t)),left=Math.ceil((sec*1000-(Date.now()-last))/1000);
  h.hidden=false;const lbl=sec>=60?(sec/60)+' Min.':sec+' Sek.';
  if(left>0){h.textContent=`🐢 Langsamer Modus · nächste Nachricht in ${left} Sek.`;btn.disabled=true;btn.dataset.slow=1;slowT=setTimeout(renderSlow,1000)}
  else{h.textContent=`🐢 Langsamer Modus · eine Nachricht alle ${lbl}`;if(btn.dataset.slow){btn.disabled=false;delete btn.dataset.slow}}}

/* ---------- Timeout ---------- */
let toTarget=null;
function renderToBan(){const t=timedOut(me)?timeouts[me]:null;$('#toBan').hidden=!t;if(t)$('#toBan').textContent=`⏳ Du hast einen Timeout bis ${whenUntil(t.until)}${t.why?' – Grund: '+t.why:''}. Lesen geht weiterhin, schreiben erst danach wieder.`}
document.addEventListener('click',async e=>{
  const b=e.target.closest('[data-to]');if(b&&can('timeout')){toTarget=b.dataset.to;$('#toT').textContent=`Timeout für ${nameOf(toTarget)}`;$('#toWhy').value='';$('#toDlg').hidden=false;$('#toDur').focus();return}
  const o=e.target.closest('[data-tooff]');if(o&&can('timeout')){try{await db.doc('timeouts/'+o.dataset.tooff).delete();delete timeouts[o.dataset.tooff];log('hat den Timeout aufgehoben von',o.dataset.tooff);renderAll()}catch(err){fail(err)}}});
$('#toForm').addEventListener('submit',async e=>{e.preventDefault();if(!toTarget||!can('timeout'))return;const dur=+$('#toDur').value,why=$('#toWhy').value.trim(),until=Date.now()+dur;
  try{await db.doc('timeouts/'+toTarget).set({until,by:me,why,t:Date.now()});timeouts[toTarget]={id:toTarget,until,by:me,why};log('hat einen Timeout gegeben an',toTarget,`bis ${whenUntil(until)}${why?' – '+why:''}`);$('#toDlg').hidden=true;renderAll()}catch(err){fail(err)}});

/* ---------- Spiele-Bibliothek ---------- */
let pLib=[];
const libOf=p=>Array.isArray(p?.lib)?p.lib.filter(g=>g&&g.n):(p?.games||'').split(',').map(x=>x.trim()).filter(Boolean).map(n=>({n,pl:''}));
function crewGames(){const map=new Map();for(const [id,p] of Object.entries(profiles))for(const g of libOf(p)){const k=g.n.trim().toLowerCase();if(!k)continue;if(!map.has(k))map.set(k,{k,n:g.n.trim(),pl:[]});map.get(k).pl.push({id,pl:g.pl||''})}return [...map.values()]}
function renderLibEd(){$('#pLib').innerHTML=pLib.length?pLib.map((g,i)=>`<span class="chip libchip">${esc(g.n)}${g.pl?' · '+esc(g.pl):''}<button type="button" data-libdel="${i}" aria-label="${esc(g.n)} entfernen">✕</button></span>`).join(''):'<span class="meta">Noch keine Spiele eingetragen.</span>';
  $('#gameNames').innerHTML=crewGames().map(g=>`<option value="${esc(g.n)}">`).join('')}
$('#pLibAdd').addEventListener('click',()=>{const n=$('#pLibN').value.trim(),pl=$('#pLibP').value;if(!n)return;if(!pLib.some(g=>g.n.toLowerCase()===n.toLowerCase()&&(g.pl||'')===pl))pLib.push({n,pl});$('#pLibN').value='';formDirty=true;$('#saved').textContent='Jetzt „Profil speichern“ tippen.';renderLibEd();$('#pLibN').focus()});
$('#pLibN').addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();$('#pLibAdd').click()}});
$('#pLib').addEventListener('click',e=>{const b=e.target.closest('[data-libdel]');if(!b)return;pLib.splice(+b.dataset.libdel,1);formDirty=true;$('#saved').textContent='Jetzt „Profil speichern“ tippen.';renderLibEd()});
function renderGames(){if(curView()!=='spiele')return;const q=($('#gameSearch').value||'').trim().toLowerCase();
  const plat=$('#gamePlat').value,mine=$('#gameMine').checked;
  {const all=[...new Set(crewGames().flatMap(g=>g.pl.map(x=>x.pl)).filter(Boolean))].sort(),sel=$('#gamePlat');if(sel.options.length-1!==all.length)sel.innerHTML='<option value="">Alle Plattformen</option>'+all.map(x=>`<option${x===plat?' selected':''}>${esc(x)}</option>`).join('')}
  const myPl=g=>g.pl.filter(x=>x.id===me).map(x=>x.pl);
  const list=crewGames().map(g=>plat?{...g,pl:g.pl.filter(x=>x.pl===plat)}:g).filter(g=>g.pl.length&&(!mine||g.pl.some(x=>x.id===me))).filter(g=>!q||g.k.includes(q)).sort((a,b)=>b.pl.length-a.pl.length||a.n.localeCompare(b.n));
  $('#gameList').innerHTML=list.length?list.map(g=>{const on=g.pl.filter(x=>online.has(x.id)).length,open=openGames.has(g.k),ps=[...g.pl].sort((a,b)=>(online.has(b.id)?1:0)-(online.has(a.id)?1:0)||nameOf(a.id).localeCompare(nameOf(b.id)));
    return `<div class="card gcard"><button type="button" data-gopen="${esc(g.k)}" aria-expanded="${open}"><span aria-hidden="true">🎮</span><b>${esc(g.n)}</b><span class="meta">${g.pl.length} ${g.pl.length===1?'Spieler':'Spieler'}${on?` · <span class="playing">${on} online</span>`:''}</span><span class="avs">${ps.slice(0,5).map(x=>av(x.id)).join('')}</span></button>
    ${open?`<div class="gplayers">${ps.map(x=>`<div class="gp">${av(x.id)}<b class="nml" data-prof="${esc(x.id)}">${esc(nameOf(x.id))}</b>${x.pl?`<span class="meta">${esc(x.pl)}</span>`:''}${online.has(x.id)?'<span class="playing">● online</span>':''}${can('dm')&&x.id!==me?`<button type="button" class="ghost sm" data-dmto="${esc(x.id)}">Nachricht</button>`:''}</div>`).join('')}</div>`:''}</div>`}).join(''):`<p class="empty">${q?'Kein Spiel gefunden.':'Noch hat niemand Spiele eingetragen. Trag deine unter „Mein Profil“ ein.'}</p>`}
$('#gameList').addEventListener('click',e=>{const b=e.target.closest('[data-gopen]');if(!b||e.target.closest('[data-prof]'))return;const k=b.dataset.gopen;openGames.has(k)?openGames.delete(k):openGames.add(k);renderGames()});
$('#memPF').addEventListener('click',e=>{const b=e.target.closest('[data-mpf]');if(!b)return;memPF=b.dataset.mpf;renderMembers()});
$('#gameSearch').addEventListener('input',renderGames);$('#gamePlat').addEventListener('change',renderGames);$('#gameMine').addEventListener('change',renderGames);

/* ---------- Profil: Geburtstag & Abwesend-Dauer ---------- */
$('#pBdD').innerHTML='<option value="">Tag</option>'+Array.from({length:31},(_,i)=>`<option value="${i+1}">${i+1}.</option>`).join('');
$('#pBdM').innerHTML='<option value="">Monat</option>'+['Januar','Februar','März','April','Mai','Juni','Juli','August','September','Oktober','November','Dezember'].map((m,i)=>`<option value="${i+1}">${m}</option>`).join('');
$('#pAwayDur').addEventListener('change',()=>{$('#pAwayUntilL').hidden=$('#pAwayDur').value!=='date'});

/* ---------- Ruhezeiten ---------- */
function renderQuiet(){if($('#quietBar').contains(document.activeElement))return;const q=prefs.quiet||{};$('#qOn').checked=!!q.on;$('#qFrom').value=q.from||'23:00';$('#qTo').value=q.to||'08:00';$('#quietBar').hidden=!pushSupported()}
$('#quietBar').addEventListener('change',()=>{prefs={...prefs,quiet:{on:$('#qOn').checked,from:$('#qFrom').value||'23:00',to:$('#qTo').value||'08:00'}};savePrefs();$('#qMsg').textContent='Gespeichert ✓';setTimeout(()=>$('#qMsg').textContent='',2500)});

/* ---------- Batch 7: Status, Ton, Privatsphäre ---------- */
document.addEventListener('click',e=>{
  if(e.target.closest('[data-stmenu]')){const m=$('#stMenu');if(m){const o=m.hidden;closeMenus();m.hidden=!o}return}
  const b=e.target.closest('[data-st]');if(b){prefs={...prefs,status:b.dataset.st};savePrefs();applyStatus();renderWho();$('#stMenu')?.setAttribute('hidden','');return}
  if(!e.target.closest('#stMenu'))$('#stMenu')?.setAttribute('hidden','')});
function applyStatus(){const st=myStatus();setTimeout(()=>writeSeen(),0);try{room?.presence({st,typing:st==='invisible'?'':undefined})}catch(_){}
  if(st==='busy')busySet.add(me);else busySet.delete(me);renderWho();renderMembers()}
let actx=null;
function beep(vol){try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime,g=actx.createGain();g.connect(actx.destination);g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(Math.max(0.01,vol)*0.4,t+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t+0.35);
  for(const [f,d] of [[880,0],[1320,0.12]]){const o=actx.createOscillator();o.type='sine';o.frequency.value=f;o.connect(g);o.start(t+d);o.stop(t+d+0.25)}}catch(_){}}
let lastBeep=0;
function alertUser(body,k1,k2){if(myStatus()==='busy')return;const sd=prefs.sound||{},map=prefs.snd||{};const tone=(k2&&map[k2])||(k1&&map[k1])||sd.tone||'ping';
  if(sd.on!==false&&tone!=='none'&&Date.now()-lastBeep>1500){lastBeep=Date.now();playTone(tone,sd.vol??0.5)}notify(body)}
const TONES=[['ping','Ping (Standard)'],['pop','Plopp'],['chime','Glocke'],['blip','Retro-Blip'],['quack','Quak 🦆'],['none','Stumm']];
function playTone(tone,vol){if(tone==='ping')return beep(vol);try{actx=actx||new (window.AudioContext||window.webkitAudioContext)();const t=actx.currentTime,g=actx.createGain();g.connect(actx.destination);const v=Math.max(0.01,vol)*0.4;
  const env=(a,d)=>{g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(v,t+a);g.gain.exponentialRampToValueAtTime(0.0001,t+d)};
  const osc=(type,f,st,du,f2)=>{const o=actx.createOscillator();o.type=type;o.frequency.setValueAtTime(f,t+st);if(f2)o.frequency.exponentialRampToValueAtTime(f2,t+st+du);o.connect(g);o.start(t+st);o.stop(t+st+du)};
  if(tone==='pop'){env(0.005,0.18);osc('sine',600,0,0.15,180)}
  else if(tone==='chime'){env(0.01,1.1);osc('sine',1046,0,1);osc('sine',1568,0.08,0.9)}
  else if(tone==='blip'){env(0.005,0.3);osc('square',660,0,0.08);osc('square',990,0.1,0.12)}
  else if(tone==='quack'){const a=new Audio('sounds/quack.mp3');a.volume=Math.min(1,Math.max(0.05,vol));a.play().catch(()=>{})}}catch(_){}}
function renderPriv(){if($('#v-profil').contains(document.activeElement)&&document.activeElement.type!=='checkbox')return;
  $('#prRcpt').checked=!prefs.noRcpt;$('#prLast').checked=!prefs.hideLast;const sd=prefs.sound||{};$('#sndOn').checked=sd.on!==false;$('#sndVol').value=sd.vol??0.5;renderSndRules();renderMyWarns()}
$('#prRcpt').addEventListener('change',e=>{prefs={...prefs,noRcpt:!e.target.checked};savePrefs();renderDms();if(e.target.checked)markSeen()});
$('#prLast').addEventListener('change',e=>{prefs={...prefs,hideLast:!e.target.checked};savePrefs();writeSeen(true);renderMembers();renderProfile()});
const saveSnd=()=>{prefs={...prefs,sound:{on:$('#sndOn').checked,vol:+$('#sndVol').value,tone:$('#sndTone').value||'ping'}};savePrefs()};
$('#sndTone').addEventListener('change',()=>{saveSnd();playTone($('#sndTone').value,+$('#sndVol').value)});
const sndLabel=k=>{const [t,id]=[k.slice(0,1),k.slice(2)];return t==='c'?'# '+(channels.find(c=>c.id===id)?.name||id):t==='g'?'👥 '+(groups.find(g=>g.id===id)?.name||'Gruppe'):'👤 '+nameOf(id)};
function renderSndRules(){const opt=TONES.map(([k,l])=>`<option value="${k}">${esc(l)}</option>`).join('');const sd=prefs.sound||{};
  if(document.activeElement!==$('#sndTone')){$('#sndTone').innerHTML=opt;$('#sndTone').value=sd.tone||'ping'}
  if(!$('#sndKeyTone').options.length)$('#sndKeyTone').innerHTML=opt;
  if(document.activeElement!==$('#sndKey'))$('#sndKey').innerHTML='<option value="">Auswählen …</option>'+`<optgroup label="Kanäle">${channels.filter(c=>chVisible(c)).map(c=>`<option value="c:${esc(c.id)}"># ${esc(c.name)}</option>`).join('')}</optgroup>`+(groups.length?`<optgroup label="Gruppen">${groups.map(g=>`<option value="g:${esc(g.id)}">👥 ${esc(g.name||'Gruppe')}</option>`).join('')}</optgroup>`:'')+`<optgroup label="Personen">${Object.entries(profiles).filter(([id])=>id!==me).sort((a,b)=>(a[1].tag||'').localeCompare(b[1].tag||'')).map(([id,p])=>`<option value="u:${esc(id)}">👤 ${esc(p.tag)}</option>`).join('')}</optgroup>`;
  const m=prefs.snd||{};$('#sndRules').innerHTML=Object.keys(m).length?Object.entries(m).map(([k,t])=>`<div class="drow"><span class="dt">${esc(sndLabel(k))}</span><span class="meta">${esc(TONES.find(x=>x[0]===t)?.[1]||t)}</span><button type="button" class="ghost sm" data-sndplay="${esc(t)}" aria-label="Anhören">▶</button><button type="button" class="ghost sm" data-snddel="${esc(k)}" aria-label="Entfernen">✕</button></div>`).join(''):'<p class="meta" style="margin:0">Keine – überall gilt der Standard-Ton.</p>'}
$('#sndAdd').addEventListener('click',()=>{const k=$('#sndKey').value,t=$('#sndKeyTone').value;if(!k)return;prefs={...prefs,snd:{...(prefs.snd||{}),[k]:t}};savePrefs();renderSndRules();playTone(t,+$('#sndVol').value)});
$('#sndRules').addEventListener('click',e=>{const p=e.target.closest('[data-sndplay]');if(p){playTone(p.dataset.sndplay,+$('#sndVol').value);return}
  const d=e.target.closest('[data-snddel]');if(d){const m={...(prefs.snd||{})};delete m[d.dataset.snddel];prefs={...prefs,snd:m};savePrefs();renderSndRules()}});
$('#sndOn').addEventListener('change',saveSnd);$('#sndVol').addEventListener('change',saveSnd);
$('#sndTest').addEventListener('click',()=>playTone($('#sndTone').value||'ping',+$('#sndVol').value));

/* Zuletzt online */
const invOn=id=>isAdmin&&!viewAs&&id!==me&&!online.has(id)&&!!lastSeen[id]?.inv&&Date.now()-(lastSeen[id].t||0)<150e3;
const invTxt=id=>id===me&&myStatus()==='invisible'?'⚫ Unsichtbar – andere sehen dich offline':invOn(id)?'⚫ unsichtbar online – nur du siehst das':'';
setInterval(()=>{if(isAdmin&&!viewAs){renderMembers();renderProfile()}},60e3);
const ago=t=>{const m=Math.round((Date.now()-t)/60000);if(m<2)return 'gerade eben';if(m<60)return `vor ${m} Min.`;const h=Math.round(m/60);if(h<24)return `vor ${h} Std.`;const d=Math.round(h/24);return d<30?`vor ${d} ${d===1?'Tag':'Tagen'}`:'vor über einem Monat'};
const lastTxt=id=>{if(id===me||online.has(id)||invOn(id)||(!can('see_lastseen')&&!isAdmin))return '';const l=lastSeen[id],own=isAdmin&&!viewAs;if(!l?.t)return '';if(!own&&(prefs.hideLast||l.hide))return '';return `Zuletzt online ${ago(l.t)}`};
let seenT=0;
function writeSeen(force,leaving){if(!db||!me||viewAs)return;const inv=myStatus()==='invisible'&&!leaving,hide=!!prefs.hideLast||myStatus()==='invisible',prev=lastSeen[me]||{};
  if(!force&&Date.now()-seenT<(inv?55e3:5*60e3)&&!!prev.hide===hide&&!!prev.inv===inv)return;seenT=Date.now();const v={t:seenT,...(hide?{hide:true}:{}),...(inv?{inv:true}:{})};lastSeen[me]=v;db.doc('seen/'+me).set(v).catch(()=>{})}
setInterval(()=>writeSeen(),60e3);
document.addEventListener('visibilitychange',()=>{if(document.hidden)writeSeen(true)});
addEventListener('pagehide',()=>writeSeen(true,true));

/* Kalender-Abo */
let calTok='';
function showCalSub(){const u=`${CFG.supabaseUrl.replace(/\/$/,'')}/functions/v1/cal?t=${encodeURIComponent(calTok)}`;$('#calSubUrl').value=u;$('#calSubApple').href=u.replace(/^https?:/,'webcal:');$('#calSubGoogle').href='https://calendar.google.com/calendar/r?cid='+encodeURIComponent(u.replace(/^https?:/,'webcal:'));$('#calSubDlg').hidden=false}
$('#calSubBtn').addEventListener('click',async()=>{if(!need()||!sb)return;try{if(!calTok){const {data,error}=await sb.rpc('cal_token',{renew:false});if(error)throw error;calTok=data}showCalSub()}catch(err){fail(err)}});
$('#calSubCopy').addEventListener('click',async()=>{try{await navigator.clipboard.writeText($('#calSubUrl').value);$('#calSubMsg').textContent='Kopiert ✓'}catch(_){$('#calSubUrl').select();$('#calSubMsg').textContent='Bitte manuell kopieren'}setTimeout(()=>$('#calSubMsg').textContent='',2500)});
$('#calSubRenew').addEventListener('click',async e=>{const b=e.currentTarget;if(!armed(b,'Link erneuern','Alter Link geht dann nicht mehr. Sicher?',4000))return;disarm(b,'Link erneuern');try{const {data,error}=await sb.rpc('cal_token',{renew:true});if(error)throw error;calTok=data;showCalSub();$('#calSubMsg').textContent='Neuer Link erstellt ✓'}catch(err){fail(err)}});
$('#calSubBtn').hidden=false;

/* Verwarnungen */
const wcLim=()=>Math.max(0,+(warnCfg.limit??3)||0),wcDays=()=>Math.max(0,+(warnCfg.days??90)||0);
const activeWarns=id=>{const days=wcDays(),min=days?Date.now()-days*864e5:0;return warns.filter(w=>w.target===id&&(w.t||0)>=min).sort((a,b)=>b.t-a.t)};
const warnBadge=id=>{if(!can('warn'))return '';const n=activeWarns(id).length;return n?` <span class="warnb" title="Aktive Verwarnungen">⚠️ ${n}</span>`:''};
const warnBtn=id=>can('warn')&&id!==me&&!adminIds.has(id)&&outr(id)?`<button type="button" class="del" data-warn="${esc(id)}">⚠️ Verwarnen</button>`:'';
const warnRows=(list,del)=>list.map(w=>`<div class="wrow"><span>⚠️ ${esc(w.why||'Ohne Grund')}<span class="meta" style="display:block">${esc(new Date(w.t).toLocaleDateString('de-DE'))}${can('warn')?' · von '+esc(nameOf(w.by)):''}</span></span>${del?`<button type="button" class="ghost sm" data-wdel="${esc(w.id)}" aria-label="Verwarnung entfernen">✕</button>`:''}</div>`).join('');
function warnSection(id){if(!can('warn'))return '';const l=activeWarns(id);if(!l.length)return '';return `<div class="wlist"><div class="meta">Verwarnungen (${l.length}${wcLim()?' von '+wcLim()+' bis Timeout':''})</div>${warnRows(l,can('warns_delete'))}</div>`}
function renderMyWarns(){const el=$('#myWarns');if(!el)return;const l=activeWarns(me);el.hidden=!l.length;el.innerHTML=l.length?`<b>Deine Verwarnungen</b>${wcLim()?`<p class="meta" style="margin:0">Ab ${wcLim()} Verwarnungen gibt es automatisch einen Timeout.</p>`:''}<div class="wlist">${warnRows(l,false)}</div>`:''}
let warnTarget=null;
document.addEventListener('click',async e=>{const b=e.target.closest('[data-warn]');if(b&&can('warn')){warnTarget=b.dataset.warn;$('#warnT').textContent='Verwarnen: '+nameOf(warnTarget);$('#warnWhy').value='';const n=activeWarns(warnTarget).length,lim=wcLim();$('#warnInfo').textContent=`Bisher ${n} aktive Verwarnung${n===1?'':'en'}.`+(lim&&(n+1)%lim===0?' Mit dieser gibt es automatisch einen Timeout.':'');$('#warnDlg').hidden=false;$('#warnWhy').focus();return}
  const d=e.target.closest('[data-wdel]');if(d&&can('warns_delete')){if(!armed(d,'✕','Löschen?',3000))return;try{await db.doc('warns/'+d.dataset.wdel).delete();warns=warns.filter(w=>w.id!==d.dataset.wdel);renderAll()}catch(err){fail(err)}}});
$('#warnForm').addEventListener('submit',async e=>{e.preventDefault();const why=$('#warnWhy').value.trim();if(!why||!warnTarget)return;
  try{await db.doc('warns/'+newId()).set({target:warnTarget,by:me,why,t:Date.now()});log('hat verwarnt',warnTarget,why);$('#warnDlg').hidden=true;status('Verwarnung vergeben ✓');setTimeout(()=>status(''),2500)}catch(err){fail(err)}});
function renderWarnCfg(){if($('#secWarnCfg').contains(document.activeElement))return;$('#wcLimit').value=warnCfg.limit??3;$('#wcDur').value=String(warnCfg.dur||86400000);$('#wcDays').value=warnCfg.days??90}
$('#wcSave').addEventListener('click',async()=>{const v={limit:Math.max(0,Math.min(20,+$('#wcLimit').value||0)),dur:+$('#wcDur').value,days:Math.max(0,+$('#wcDays').value||0)};try{await db.doc('config/warncfg').set(v);warnCfg=v;$('#wcMsg').textContent='Gespeichert ✓';log('hat die Verwarnungs-Regeln geändert')}catch(err){fail(err)}setTimeout(()=>$('#wcMsg').textContent='',2500)});

function renderWarnAdmin(){if(!can('warn'))return;const days=wcDays(),min=days?Date.now()-days*864e5:0,old=$('#wShowOld').checked,q=$('#wSearch').value.trim().toLowerCase();
  const by={};for(const w of warns){if(!old&&(w.t||0)<min)continue;if(q&&!(nameOf(w.target).toLowerCase().includes(q)||(w.why||'').toLowerCase().includes(q)))continue;(by[w.target]=by[w.target]||[]).push(w)}
  const ppl=Object.entries(by).sort((a,b)=>Math.max(...b[1].map(w=>w.t||0))-Math.max(...a[1].map(w=>w.t||0)));
  const lim=wcLim();
  $('#wList').innerHTML=ppl.length?ppl.map(([id,l])=>{const act=activeWarns(id).length;l.sort((a,b)=>b.t-a.t);return `<div class="card rep">
    <div class="bar" style="justify-content:space-between">${av(id)}<div style="flex:1;min-width:0"><b class="nml" data-prof="${esc(id)}">${esc(nameOf(id))}</b> <span class="warnb">⚠️ ${act} aktiv${lim?' / '+lim:''}</span>${timedOut(id)?`<div class="away">⏳ Timeout bis ${esc(whenUntil(timeouts[id].until))}${timeouts[id].why?' – '+esc(timeouts[id].why):''}</div>`:''}</div><div class="bar">${toBtn(id)}<button type="button" class="ghost sm" data-warn="${esc(id)}">⚠️ Verwarnen</button></div></div>
    <div class="wlist">${l.map(w=>`<div class="wrow"${(w.t||0)<min?' style="opacity:.55"':''}><span>${esc(w.why||'Ohne Grund')}<span class="meta" style="display:block">${esc(when(w.t))} · von ${esc(nameOf(w.by))}${(w.t||0)<min?' · verfallen':''}</span></span>${can('warns_delete')?`<button type="button" class="ghost sm" data-wdel="${esc(w.id)}" aria-label="Verwarnung löschen">✕</button>`:''}</div>`).join('')}</div></div>`}).join(''):`<p class="empty">${q?'Nichts gefunden.':'Keine Verwarnungen. 🎉'}</p>`}
$('#wShowOld').addEventListener('change',renderWarnAdmin);$('#wSearch').addEventListener('input',renderWarnAdmin);

/* Mod-Notizen */
function notesSection(id){if(!can('modnotes')||id===me||adminIds.has(id)||!outr(id))return '';const l=modnotes.filter(n=>n.target===id).sort((a,b)=>b.t-a.t);
  return `<div class="notes"><div class="meta">🔒 Mod-Notizen (nur für Moderation sichtbar)</div>${l.map(n=>`<div class="wrow"><span>${esc(n.text)}<span class="meta" style="display:block">${esc(nameOf(n.by))} · ${esc(new Date(n.t).toLocaleDateString('de-DE'))}</span></span><button type="button" class="ghost sm" data-ndel="${esc(n.id)}" aria-label="Notiz löschen">✕</button></div>`).join('')}<form data-nadd="${esc(id)}"><input maxlength="300" placeholder="Notiz hinzufügen …" aria-label="Mod-Notiz"><button class="sm">+</button></form></div>`}
document.addEventListener('submit',async e=>{const f=e.target.closest('[data-nadd]');if(!f)return;e.preventDefault();const i=f.querySelector('input'),v=i.value.trim();if(!v||!can('modnotes'))return;try{await db.doc('modnotes/'+newId()).set({target:f.dataset.nadd,by:me,text:v,t:Date.now()});i.value=''}catch(err){fail(err)}});
document.addEventListener('click',async e=>{const d=e.target.closest('[data-ndel]');if(!d||!can('modnotes'))return;if(!armed(d,'✕','Löschen?',3000))return;try{await db.doc('modnotes/'+d.dataset.ndel).delete();modnotes=modnotes.filter(n=>n.id!==d.dataset.ndel);renderAll()}catch(err){fail(err)}});

/* Crew-Emojis */
function renderEmoAdmin(){$('#emoList').innerHTML=crewEmo.length?crewEmo.map(e=>`<span class="chip">${emoLbl(':'+e.n+':')} :${esc(e.n)}: <button type="button" data-emodel="${esc(e.n)}" aria-label=":${esc(e.n)}: entfernen">✕</button></span>`).join(''):'<span class="meta">Noch keine Crew-Emojis.</span>'}
$('#emoFile').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;const n=$('#emoName').value.trim().toLowerCase().replace(/^:|:$/g,'');
  if(!/^[a-z][a-z0-9_]{1,23}$/.test(n)){$('#emoMsg').textContent='Name: 2–24 Zeichen, a–z, 0–9 oder _, mit Buchstabe am Anfang.';return}
  if(crewEmo.some(x=>x.n===n)){$('#emoMsg').textContent='Den Namen gibt es schon.';return}
  try{const img=await upload(f,128);const list=[...crewEmo,{n,img}];await db.doc('config/emojis').set({list});crewEmo=list;$('#emoName').value='';$('#emoMsg').textContent=`:${n}: hinzugefügt ✓`;log('hat ein Crew-Emoji hinzugefügt: :'+n+':');renderEmoAdmin();renderEmojiPanel()}catch(err){fail(err)}});
$('#emoList').addEventListener('click',async e=>{const b=e.target.closest('[data-emodel]');if(!b)return;if(!armed(b,'✕','Löschen?',3000))return;const list=crewEmo.filter(x=>x.n!==b.dataset.emodel);try{await db.doc('config/emojis').set({list});crewEmo=list;renderEmoAdmin();renderEmojiPanel()}catch(err){fail(err)}});

/* Tastenkürzel */
document.addEventListener('keydown',e=>{
  const tg=e.target,typing=tg.matches?.('input,textarea,select,[contenteditable]');
  if(e.key==='Escape'){if(!$('#keysDlg').hidden){$('#keysDlg').hidden=true;return}const m=document.querySelector('.mmenu:not([hidden]),.pick:not([hidden])');if(m){closeMenus();document.querySelectorAll('.pick:not([hidden])').forEach(x=>x.hidden=true);return}if(curTh&&!$('#thPanel').hidden){closeThread();return}return}
  if(e.altKey&&(e.key==='ArrowUp'||e.key==='ArrowDown')&&curView()==='chat'){const vc=visCh().filter(c=>!c.archived||showArch),i=vc.findIndex(c=>c.id===curCh);if(i<0||vc.length<2)return;e.preventDefault();curCh=vc[(i+(e.key==='ArrowUp'?-1:1)+vc.length)%vc.length].id;renderChannels();renderChat();$('#chatIn').focus();return}
  if(e.key==='ArrowUp'&&tg.id==='chatIn'&&!tg.value){const mine=chanMsgs(curCh).filter(m=>m.by===me&&!m.sys&&!m.poll&&!m.audio&&!m.gif);const l=mine[mine.length-1];if(l){e.preventDefault();openEdit('chat/'+l.id,l)}return}
  if(e.key==='?'&&!typing&&!e.ctrlKey&&!e.metaKey){e.preventDefault();$('#keysDlg').hidden=false}});

/* ---------- Automatische Rollen ---------- */
let autoDraft=[],autoDirty=false;
function renderAuto(){if(!can('manage_roles'))return;if(!autoDirty)autoDraft=structuredClone(autoRules);if(autoDirty&&$('#autoList').contains(document.activeElement))return;
  const ro=sel=>cfg.roles.map((r,i)=>`<option value="${esc(r.id)}"${r.id===sel?' selected':''}${!isAdmin&&i<=myRank()?' disabled':''}>${esc(r.name)}</option>`).join('');
  $('#autoList').innerHTML=autoDraft.length?autoDraft.map(r=>`<div class="card arow auto-row" data-ar="${esc(r.id)}">Von <select data-af="from" aria-label="Von Rolle">${ro(r.from)}</select> zu <select data-af="to" aria-label="Zu Rolle">${ro(r.to)}</select> ab <input type="number" min="0" data-af="days" value="${r.days||''}" placeholder="–" aria-label="Tage dabei"> Tagen, <input type="number" min="0" data-af="msgs" value="${r.msgs||''}" placeholder="–" aria-label="Nachrichten"> Nachrichten, <input type="number" min="0" data-af="events" value="${r.events||''}" placeholder="–" aria-label="Events dabei"> Events <button type="button" class="del" data-ardel>entfernen</button></div>`).join(''):'<p class="meta" style="margin:0">Noch keine Regeln.</p>'}
const autoD=()=>{autoDirty=true;$('#autoMsg').textContent='Ungespeicherte Änderungen'};
$('#autoList').addEventListener('input',e=>{const row=e.target.closest('[data-ar]');if(!row)return;const r=autoDraft.find(x=>x.id===row.dataset.ar);const f=e.target.dataset.af;if(!r||!f)return;r[f]=['days','msgs','events'].includes(f)?(+e.target.value||0):e.target.value;autoD()});
$('#autoList').addEventListener('click',e=>{const d=e.target.closest('[data-ardel]');if(!d)return;autoDraft=autoDraft.filter(x=>x.id!==d.closest('[data-ar]').dataset.ar);autoD();renderAuto()});
$('#autoAdd').addEventListener('click',()=>{const low=cfg.roles.filter((r,i)=>isAdmin||i>myRank());autoDraft.push({id:newId(),from:cfg.def,to:(low.find(r=>r.id!==cfg.def)||low[0]||cfg.roles[0])?.id,days:30,msgs:0,events:0});autoD();document.activeElement?.blur();renderAuto()});
$('#autoSave').addEventListener('click',async()=>{if(autoDraft.some(r=>r.from===r.to)){$('#autoMsg').textContent='„Von“ und „zu“ müssen verschiedene Rollen sein.';return}
  try{await db.doc('config/autoroles').set({rules:autoDraft});autoDirty=false;$('#autoMsg').textContent='Gespeichert ✓';log('hat die automatischen Rollen geändert')}catch(err){fail(err)}});

/* ---------- Seitenname & Logo ---------- */
let siteLogoDraft;
function applySite(){const n=siteName();
  for(const box of [document.querySelector('a.logo'),document.querySelector('#gate .gbox')]){if(!box)continue;const svg=box.querySelector(':scope>svg');let im=box.querySelector('img.sitelogo');
    if(site.logo&&sb){if(!im){im=document.createElement('img');im.className='sitelogo';im.alt='';box.prepend(im)}setBlob(im,site.logo);if(svg)svg.style.display='none'}else{im?.remove();if(svg)svg.style.display=''}}
  const h=document.querySelector('a.logo h1');if(h)h.textContent=n;$('#mName').textContent=n;{const ms=$('#mbar>svg');let mi=$('#mbar img.sitelogo');if(site.logo&&sb){if(!mi){mi=document.createElement('img');mi.className='sitelogo';mi.alt='';mi.style.cssText='width:32px;height:32px;border-radius:8px;object-fit:cover';ms?.after(mi)}setBlob(mi,site.logo);if(ms)ms.style.display='none'}else{mi?.remove();if(ms)ms.style.display=''}}$('#gTitle').textContent=n;
  let sub=$('#gSub');if(site.sub){if(!sub){sub=document.createElement('p');sub.id='gSub';sub.className='meta';$('#gTitle').after(sub)}sub.textContent=site.sub}else sub?.remove();
  if(!/\(|•/.test(document.title))document.title=n}
function renderSiteForm(){if(!can('site_settings')||$('#secSite').contains(document.activeElement))return;if(siteLogoDraft===undefined){$('#siteName').value=site.name||'';$('#siteSub').value=site.sub||''}
  const lg=siteLogoDraft!==undefined?siteLogoDraft:site.logo;$('#siteLogoPrev').innerHTML=lg?`<img ${bsrc(lg)} alt="Logo">`:'🎮';$('#siteLogoDel').hidden=!lg}
$('#siteLogoIn').addEventListener('change',async e=>{const f=e.target.files[0];e.target.value='';if(!f)return;$('#siteMsg').textContent='Lädt hoch …';try{siteLogoDraft=await upload(f,512);$('#siteMsg').textContent='Hochgeladen. Jetzt „Speichern“ tippen.';renderSiteForm()}catch(err){$('#siteMsg').textContent='Hochladen hat nicht geklappt.'}});
$('#siteLogoDel').addEventListener('click',()=>{siteLogoDraft=null;$('#siteMsg').textContent='Jetzt „Speichern“ tippen.';renderSiteForm()});
$('#siteSave').addEventListener('click',async()=>{if(!can('site_settings'))return;const lg=siteLogoDraft!==undefined?siteLogoDraft:site.logo;
  const data={name:$('#siteName').value.trim(),sub:$('#siteSub').value.trim(),...(lg?{logo:lg}:{})};
  try{await db.doc('config/site').set(data);site=data;siteLogoDraft=undefined;try{localStorage.setItem('sh-site',JSON.stringify(site))}catch(_){}applySite();$('#siteMsg').textContent='Gespeichert ✓';log('hat Name und Logo der Seite geändert')}catch(err){fail(err)}});
applySite();

/* ---------- Datensicherung ---------- */
$('#backupBtn').addEventListener('click',async()=>{if(!can('backup')||!sb)return;const b=$('#backupBtn');b.disabled=true;$('#backupMsg').textContent='Wird zusammengestellt …';
  try{const all=[];for(let from=0;;from+=1000){const {data,error}=await sb.from('docs').select('path,data,created_at,updated_at').order('path').range(from,from+999);if(error)throw error;all.push(...data);if(data.length<1000)break}
    const keep=all.filter(r=>!/^(inbox|data|groups|invites)\//.test(r.path));
    const out={app:'Squad Hub',exportiert:new Date().toISOString(),von:nameOf(me),hinweis:'Direktnachrichten, Gruppen, persönliche Einstellungen und Einladungslinks sind nicht enthalten.',anzahl:keep.length,admins:[...adminIds],docs:keep};
    const blob=new Blob([JSON.stringify(out,null,1)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download=`squad-hub-sicherung-${dk(new Date())}.json`;document.body.appendChild(a);a.click();setTimeout(()=>{URL.revokeObjectURL(a.href);a.remove()},1000);
    $('#backupMsg').textContent=`Fertig ✓ (${keep.length} Einträge)`;log('hat eine Datensicherung heruntergeladen')}catch(err){console.warn(err);$('#backupMsg').textContent='Das hat nicht geklappt.'}
  b.disabled=false});

/* ---------- Termin-Erinnerungen ---------- */
const LEADS=[[0,'Beim Start'],[5,'5 Min.'],[10,'10 Min.'],[15,'15 Min.'],[30,'30 Min.'],[60,'1 Std.'],[180,'3 Std.'],[1440,'1 Tag']];
const DEF_LEADS=[0,15,60];
const leadLbl=L=>LEADS.find(x=>x[0]===L)?.[1]||L+' Min.';
const myLeads=()=>Array.isArray(prefs.remLeads)?prefs.remLeads:DEF_LEADS;
const leadsFor=e=>Array.isArray(prefs.remEv?.[e.id])?prefs.remEv[e.id]:myLeads();
const remWanted=e=>['yes','maybe'].includes(e.rsvp?.[me])||(prefs.remEv?.[e.id]||[]).length>0;
const remDismissed=()=>{try{return JSON.parse(localStorage.getItem('sh-rem')||'[]')}catch(_){return []}};
function remFired(now){const out=[];
  for(const e of occs(now-7*86400e3,now+1441*60e3)){if(!remWanted(e))continue;
    const f=leadsFor(e).filter(L=>{const at=e.start-L*60e3;return at<=now&&at>now-7*86400e3});if(!f.length)continue;
    const L=Math.min(...f);out.push({e,lead:L,at:e.start-L*60e3,key:e.id+e.occ+':'+L})}
  return out}
const remText=r=>{const d=new Date(r.e.start),hm=`${pad(d.getHours())}:${pad(d.getMinutes())} Uhr`;return r.lead===0?`Jetzt beginnt: „${r.e.title}“`:`„${r.e.title}“ beginnt in ${leadLbl(r.lead)} (${dk(d)===dk(new Date())?'heute':d.toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'numeric'})} um ${hm})`};
const remList=r=>{const d=new Date(r.e.start),hm=`${pad(d.getHours())}:${pad(d.getMinutes())} Uhr`;return r.lead===0?`Jetzt beginnt: „${r.e.title}“`:`Erinnerung: „${r.e.title}“ beginnt ${dk(d)===dk(new Date(r.at))?'heute':d.toLocaleDateString('de-DE',{weekday:'long',day:'numeric',month:'numeric'})} um ${hm}`};
let remEv=null;
function renderRemind(){
  const now=Date.now(),dis=remDismissed(),fired=can('events_view')&&me?remFired(now):[];
  remEv=fired.filter(r=>r.e.start>now-90*60e3&&!dis.includes(r.key)).sort((a,b)=>a.e.start-b.e.start)[0]||null;
  $('#rem').hidden=!remEv;
  if(remEv){const e=remEv.e,d=new Date(e.start),min=Math.round((e.start-now)/60e3),hm=`${pad(d.getHours())}:${pad(d.getMinutes())} Uhr`;
    const rel=min<=0?'läuft gerade':min<60?`beginnt in ${min} Min.`:(dk(d)===dk(new Date())?'heute um ':dk(d)===dk(new Date(now+86400e3))?'morgen um ':d.toLocaleDateString('de-DE',{weekday:'long'})+' um ')+hm;
    $('#remText').textContent=`„${e.title}“ ${rel}${e.game?' · '+e.game:''}`}
  let done=[];try{done=JSON.parse(localStorage.getItem('sh-remfired')||'[]')}catch(_){}
  let ch=false;for(const r of fired)if(!done.includes(r.key)){done.push(r.key);ch=true;if(r.at>now-10*60e3)alertUser(remText(r))}
  if(ch)try{localStorage.setItem('sh-remfired',JSON.stringify(done.slice(-200)))}catch(_){}
  renderNotif();
}
$('#remClose').addEventListener('click',()=>{if(!remEv)return;const dis=remDismissed();dis.push(remEv.key);try{localStorage.setItem('sh-rem',JSON.stringify(dis.slice(-100)))}catch(_){}renderRemind()});
$('#remGo').addEventListener('click',()=>{if(remEv){const s=remEv.e.start;selDay=dk(new Date(s));calMonth=new Date(new Date(s).getFullYear(),new Date(s).getMonth(),1);openEv.add(remEv.e.id+(remEv.e.occ||''));renderCal()}});
setInterval(renderRemind,30000);
function renderRemLeads(){const box=$('#remLeads');if(box.contains(document.activeElement))return;const on=new Set(myLeads());
  box.innerHTML=LEADS.map(([L,l])=>`<label><input type="checkbox" data-lead="${L}"${on.has(L)?' checked':''}>${L?l+' vorher':l}</label>`).join('')}
$('#remLeads').addEventListener('change',()=>{prefs={...prefs,remLeads:[...$('#remLeads').querySelectorAll('[data-lead]:checked')].map(i=>+i.dataset.lead)};savePrefs();renderRemind();renderCal()});

/* ---------- Benachrichtigungen ---------- */
const NICON={del:'🗑️',warn:'⚠️',ann:'📢',ment:'@',dm:'✉️',forum:'💬',ev:'📅',rem:'⏰',rep:'🚩',bd:'🎂'};
const nKey=x=>x.key||`${x.k}|${x.go}|${x.t}`;
let notifF='alle';
function notifItems(){
  if(!me)return [];const out=[],now=Date.now(),seen=reads.notif||0;
  let disAnn='';try{disAnn=localStorage.getItem('sh-ann')||''}catch(_){}
  const hist=ann?.hist||(ann?.text?[{text:ann.text,by:ann.by,t:ann.t}]:[]);
  for(const h of hist)if(h.text)out.push({k:'ann',t:h.t,txt:`Ankündigung: ${h.text}`,go:'ann',done:h.by===me||String(h.t)===disAnn});
  if(can('chat_read')){const vis=new Set(visCh().map(c=>c.id));
    for(const m of msgs){const ch=m.ch||'allgemein';if(!mentionsMe(m)||!vis.has(ch))continue;const c=channels.find(x=>x.id===ch);
      out.push({k:'ment',t:m.t,txt:`${nameOf(m.by)} ${m.th?'hat im Thread geantwortet':m.menAll?'hat @alle erwähnt':m.reply?.by===me?'hat dir geantwortet':'hat dich erwähnt'} in #${c?.name||ch}: ${m.text||'Bild'}`,go:`m:${ch}:${m.id}`,done:m.t<=(reads['ch:'+ch]||0)})}}
  for(const d of dms)if(d.to===me&&!isMutedU(d.from))out.push({k:'dm',t:d.t,txt:`Nachricht von ${nameOf(d.from)}: ${d.text||'📷 Bild'}`,go:'d:'+d.from,done:dmSeen(d)});
  if(can('deleted_manage'))for(const d of Object.values(deletedMap))out.push({k:'del',t:d.t,txt:d.self?`${d.tag} hat das Konto mit allen Daten gelöscht`:`${d.tag} hat das Konto gelöscht – bitte über die Beiträge entscheiden`,go:'del',done:d.status!=='open'});
  for(const w of warns)if(w.target===me)out.push({k:'warn',t:w.t,txt:`Du hast eine Verwarnung bekommen: ${w.why||''}`,go:'warn'});
  for(const g of groups)if(g.last&&g.lastBy&&g.lastBy!==me)out.push({k:'dm',t:g.last,txt:`${nameOf(g.lastBy)} in „${g.name}“: ${g.lastText||''}`,go:'g:'+g.id,done:!gUnread(g)});
  if(can('forum_read'))for(const t of threads)if(t.by===me&&t.lastBy&&t.lastBy!==me)out.push({k:'forum',t:t.last,txt:`${nameOf(t.lastBy)} hat in deinem Thema „${t.title}“ geantwortet`,go:'t:'+t.id,done:!unreadTh(t)});
  if(can('events_view')){
    for(const e of events)if(e.by!==me&&e.t>now-30*86400e3)out.push({k:'ev',t:e.t,txt:`${nameOf(e.by)} hat einen Termin erstellt: ${e.title}`,go:'e:'+dk(new Date(e.start))});
    for(const e of events){if(!e.changed||e.changedBy===me||e.changed<now-30*86400e3)continue;const maps=e.repeat?Object.values(e.rs||{}):[e.rsvp||{}];if(!maps.some(m=>['yes','maybe'].includes(m[me])))continue;const d=new Date(e.start);
      out.push({k:'ev',t:e.changed,txt:`${nameOf(e.changedBy)} hat „${e.title}“ geändert: jetzt ${d.toLocaleDateString('de-DE',{weekday:'short',day:'numeric',month:'numeric'})} um ${pad(d.getHours())}:${pad(d.getMinutes())} Uhr`,go:'e:'+dk(d)})}
    const dis=remDismissed();for(const r of remFired(now))out.push({k:'rem',t:r.at,txt:remList(r),go:'e:'+dk(new Date(r.e.start)),done:dis.includes(r.key)});
  }
  if(can('reports'))for(const x of reports)if(x.by!==me)out.push({k:'rep',t:x.t,txt:`Meldung gegen ${nameOf(x.target)}: ${x.reason}`,go:'rep',done:x.status!=='open'});
  for(const e of events){const pr=e.pr?.[me];if(pr&&pr.t>now-30*86400e3)out.push({k:'ev',t:pr.t,txt:`Du bist bei „${e.title}“ von der Warteliste nachgerückt – du bist dabei!`,go:'e:'+(pr.occ||dk(new Date(e.start)))})}
  {const d0=new Date();d0.setHours(0,0,0,0);for(const id in profiles)if(id!==me&&isBday(id))out.push({k:'bd',t:d0.getTime(),key:`bd|${id}|${dk(d0)}`,txt:`Heute hat ${nameOf(id)} Geburtstag 🎂`,go:'c:'})}
  const hid=new Set(prefs.nHide||[]),clr=prefs.nClr||0;
  const old=now-60*864e5;
  return out.filter(x=>x.t&&x.t>clr&&!hid.has(nKey(x))&&!(x.t<old&&(x.t<=seen||x.done))).sort((a,b)=>b.t-a.t).slice(0,150).map(x=>({...x,unread:x.t>seen&&!x.done}));
}
function renderNotif(){
  const it=notifItems(),n=it.filter(x=>x.unread).length;
  $('#notifDot').hidden=!n;$('#notifDot').textContent=n>99?'99+':n;updMenuDot();
  if(curView()!=='benachrichtigungen')return;
  $('#notifAll').disabled=!n;
  $('#notifF').innerHTML=[['alle','Alle'],['neu',`Ungelesen${n?' ('+n+')':''}`]].map(([k,l])=>`<button type="button" data-nf="${k}" class="${notifF===k?'on':''}">${l}</button>`).join('');
  const list=notifF==='neu'?it.filter(x=>x.unread):it;
  $('#notifClrRead').disabled=!it.some(x=>!x.unread);$('#notifClrAll').disabled=!it.length;
  $('#notifList').innerHTML=list.length?list.map(x=>`<div class="nitemw"><button type="button" class="card nitem${x.unread?' unread':''}" data-ngo="${esc(x.go)}"><span class="nic" aria-hidden="true">${NICON[x.k]}</span><span class="ntx">${esc(x.txt)}<span class="meta">${esc(when(x.t))}${x.unread?' · neu':''}</span></span></button><button type="button" class="nx" data-nx="${esc(nKey(x))}" aria-label="Benachrichtigung löschen" title="Löschen">✕</button></div>`).join(''):`<p class="empty">${notifF==='neu'?'Alles gelesen.':'Noch keine Benachrichtigungen.'}</p>`;
}
$('#notifF').addEventListener('click',e=>{const b=e.target.closest('[data-nf]');if(!b)return;notifF=b.dataset.nf;renderNotif()});
const nMax=()=>Math.max(Date.now(),...notifItems().map(x=>x.t||0));
$('#notifAll').addEventListener('click',()=>{markRead('notif',nMax());renderNotif()});
const hideN=keys=>{prefs={...prefs,nHide:[...new Set([...keys,...(prefs.nHide||[])])].slice(0,400)};savePrefs();renderNotif()};
$('#notifList').addEventListener('click',e=>{const x=e.target.closest('[data-nx]');if(x)hideN([x.dataset.nx])});
$('#notifClrRead').addEventListener('click',()=>hideN(notifItems().filter(x=>!x.unread).map(nKey)));
$('#notifClrAll').addEventListener('click',e=>{const b=e.currentTarget;if(!armed(b,'Alle löschen','Wirklich alle löschen?',3500))return;disarm(b,'Alle löschen');prefs={...prefs,nClr:nMax(),nHide:[]};savePrefs();renderNotif()});
$('#notifList').addEventListener('click',e=>{const b=e.target.closest('[data-ngo]');if(!b)return;const g=b.dataset.ngo,[k,a,c]=g.split(':');
  if(g==='ann'){try{localStorage.removeItem('sh-ann')}catch(_){}renderAnn();scrollTo({top:0,behavior:'smooth'});return}
  if(g==='del'){admTab='mitglieder';location.hash='verwaltung';renderAdmTabs();setTimeout(()=>$('#secDeleted')?.scrollIntoView({behavior:'smooth'}),80);return}
  if(g==='warn'){location.hash='profil';setTimeout(()=>$('#myWarns')?.scrollIntoView({behavior:'smooth'}),80);return}
  if(g==='rep'){admTab='moderation';location.hash='verwaltung';renderAdmTabs();return}
  if(k==='m'){chatQ='';$('#chatSearch').value='';const m=msgs.find(x=>x.id===c);goToMsg(c,a,m?.t);return}
  if(k==='d'){openDm(a);return}
  if(k==='g'){openGroup(a);return}
  if(k==='c'){location.hash='chat';return}
  if(k==='t'){location.hash='thread-'+a;return}
  if(k==='e'){selDay=a;const d=new Date(a+'T12:00');calMonth=new Date(d.getFullYear(),d.getMonth(),1);location.hash='kalender';renderCal()}});
setInterval(()=>{if(me)renderNotif()},60000);
setInterval(()=>{if(!me)return;const n=Date.now(),just=t=>t&&t<=n&&t>n-35e3;if(Object.values(rawProfiles).some(p=>just(p.awayEnd))||Object.values(timeouts).some(t=>just(t.until)))renderAll()},30000);

/* ---------- Stummschalten ---------- */
function savePrefs(){if(db&&me)db.doc('data/users/'+me+'/prefs').set(prefs).catch(()=>fail('x'))}
function toggleList(key,id){const a=new Set(prefs[key]||[]);a.has(id)?a.delete(id):a.add(id);prefs={...prefs,[key]:[...a]};savePrefs();renderAll()}
document.addEventListener('click',e=>{
  const rv=e.target.closest('[data-reveal]');if(rv){revealed.add(rv.dataset.reveal);renderChat();renderThread();return}
  const mu=e.target.closest('[data-mute]');if(mu){toggleList('mutedUsers',mu.dataset.mute);return}
  const mc=e.target.closest('[data-unmutech]');if(mc){toggleList('mutedCh',mc.dataset.unmutech);return}
});
$('#muteCh').addEventListener('click',()=>{if(curCh)toggleList('mutedCh',curCh)});
function armed(b,label,ask,ms){if(b.dataset.armed)return true;b.dataset.armed=1;b.textContent=ask;clearTimeout(b._t);b._t=setTimeout(()=>{b.dataset.armed='';b.textContent=label},ms||4000);return false}
const disarm=(b,label)=>{b.dataset.armed='';clearTimeout(b._t);b.textContent=label};
$('#clearCh').addEventListener('click',async e=>{const b=e.currentTarget;if(!can('clear_chat')||!curCh||!sb)return;const c=channels.find(x=>x.id===curCh),nm='#'+(c?.name||curCh);
  if(!armed(b,'Kanal leeren',`Wirklich alle Nachrichten in ${nm} löschen?`))return;disarm(b,'Kanal leeren');const ch=curCh;
  try{const {data,error}=await sb.rpc('clear_chat',{ch});if(error)throw error;msgs=msgs.filter(m=>(m.ch||'allgemein')!==ch);older[ch]=[];shown[ch]=PAGE;renderChat();renderChannels();renderDots();log('hat den Kanal geleert:','',`${nm} (${data||0} ${data===1?'Nachricht':'Nachrichten'})`);status(`${nm} wurde geleert.`);setTimeout(()=>status(''),4000);refreshAll()}catch(err){fail(err)}});
$('#clearForum').addEventListener('click',async e=>{const b=e.currentTarget;if(!can('clear_forum')||!sb)return;const c=forumCats.find(x=>x.id===curCat),lbl=c?'Kategorie leeren':'Forum leeren';
  if(!armed(b,lbl,c?`Wirklich alle Themen in „${c.name}“ löschen?`:'Wirklich ALLE Themen samt Antworten löschen?'))return;disarm(b,lbl);
  try{const {data,error}=await sb.rpc('clear_forum',c?{cat:c.id}:{});if(error)throw error;threads=c?threads.filter(t=>(t.cat||'')!==c.id):[];renderThreads();renderDots();log(c?'hat eine Forum-Kategorie geleert:':'hat das Forum geleert','',`${c?'„'+c.name+'“ ':''}(${data||0} ${data===1?'Thema':'Themen'})`);status(c?`„${c.name}“ wurde geleert.`:'Das Forum wurde geleert.');setTimeout(()=>status(''),4000);refreshAll()}catch(err){fail(err)}});
function renderMute(){
  renderRemLeads();
  $('#muteCh').textContent=isMutedCh(curCh)?'Stumm aufheben':'Kanal stummschalten';$('#muteCh').hidden=!me;
  const chs=(prefs.mutedCh||[]).map(id=>channels.find(c=>c.id===id)).filter(Boolean),us=(prefs.mutedUsers||[]);
  $('#muteList').innerHTML=chs.length||us.length?chs.map(c=>`<div class="card arow"><b># ${esc(c.name)}</b><button type="button" class="ghost" data-unmutech="${esc(c.id)}">Stumm aufheben</button></div>`).join('')+us.map(id=>`<div class="card arow">${av(id)}<b>${esc(nameOf(id))}</b><button type="button" class="ghost" data-mute="${esc(id)}">Stumm aufheben</button></div>`).join(''):'<p class="meta" style="margin:0">Nichts stummgeschaltet.</p>';
}

/* ---------- Melden ---------- */
function openReport(path,o){repPath=path;$('#repSnip').textContent=`${nameOf(o.by)}: ${(o.text||o.body||o.poll?.q||'Bild').slice(0,160)}`;$('#repNote').value='';$('#repDlg').hidden=false;$('#repReason').focus()}
const closeRep=()=>{$('#repDlg').hidden=true;repPath=null};
$('#repCancel').addEventListener('click',closeRep);
$('#repDlg').addEventListener('click',e=>{if(e.target.id==='repDlg')closeRep()});
$('#repForm').addEventListener('submit',async e=>{e.preventDefault();if(!repPath||!need())return;const o=byPath(repPath);if(!o)return;
  const ctx=repPath.startsWith('chat/')?{ch:o.ch||'allgemein',id:o.id}:{thread:repPath.split('/')[1]};
  try{await db.doc('reports/'+newId()).set({path:repPath,target:o.by,snippet:(o.text||o.body||o.poll?.q||'Bild').slice(0,200),reason:$('#repReason').value,note:$('#repNote').value.trim(),by:me,t:Date.now(),status:'open',ctx});closeRep();status('Danke! Die Meldung wurde an die Moderatoren geschickt.');setTimeout(()=>status(''),5000)}catch(err){fail(err)}});
function renderReports(){
  const open=reports.filter(x=>x.status==='open');
  const pending=can('assign_roles')?Object.keys(rawProfiles).filter(id=>!assigns[id]&&!banned[id]&&!adminIds.has(id)).length:0;
  const tot=(can('reports')?open.length:0)+pending;$('#repDot').hidden=!tot;$('#repDot').textContent=tot;updMenuDot();renderAdmTabs();
  if(!can('reports'))return;
  const list=$('#repShowDone').checked?reports:open;
  $('#repList').innerHTML=list.length?list.map(x=>`<div class="card rep${x.status==='done'?' done':''}" data-rid="${esc(x.id)}">
    <div><b>${esc(x.reason)}</b> <span class="meta">· ${esc(when(x.t))}${x.status==='done'?' · erledigt'+(x.handledBy?' von '+esc(nameOf(x.handledBy)):'')+(x.action==='deleted'?' (gelöscht)':''):''}</span></div>
    <div class="meta">Gegen <b>${esc(nameOf(x.target))}</b> · gemeldet von ${esc(nameOf(x.by))}</div>
    <q>${esc(x.snippet)}</q>${x.note?`<div>${esc(x.note)}</div>`:''}
    ${x.status==='open'?`<div class="bar"><button type="button" class="ghost" data-rview>Ansehen</button><button type="button" class="ghost" data-rdelpost>Beitrag löschen</button><button type="button" data-rdone>Erledigt</button></div>`:''}</div>`).join(''):`<p class="empty">${$('#repShowDone').checked?'Keine Meldungen.':'Keine offenen Meldungen.'}</p>`;
}
$('#repShowDone').addEventListener('change',renderReports);
$('#repList').addEventListener('click',async e=>{const c=e.target.closest('[data-rid]');if(!c||!can('reports'))return;const x=reports.find(r=>r.id===c.dataset.rid);if(!x)return;
  if(e.target.closest('[data-rview]')){if(x.ctx?.thread){location.hash='thread-'+x.ctx.thread}else{curCh=x.ctx?.ch||'allgemein';chatQ='';$('#chatSearch').value='';location.hash='chat';renderChannels();renderChat();setTimeout(()=>jump(x.ctx?.id||x.path.split('/')[1]),120)}return}
  const done=extra=>db.doc('reports/'+x.id).update({status:'done',handledBy:me,...extra});
  if(e.target.closest('[data-rdelpost]')){const b=e.target.closest('[data-rdelpost]');if(!b.dataset.armed){b.dataset.armed=1;b.textContent='Wirklich löschen?';setTimeout(()=>{b.dataset.armed='';b.textContent='Beitrag löschen'},3000);return}
    try{await db.doc(x.path).delete();await done({action:'deleted'});log('hat einen gemeldeten Beitrag gelöscht von',x.target,'('+x.reason+')')}catch(err){fail(err)}return}
  if(e.target.closest('[data-rdone]')){try{await done({action:'none'});log('hat eine Meldung erledigt gegen',x.target)}catch(err){fail(err)}}});

/* ---------- Statistik ---------- */
function topList(title,counts,unit){
  const arr=Object.entries(counts).filter(([id,n])=>n>0&&rawProfiles[id]).sort((a,b)=>b[1]-a[1]).slice(0,10),max=arr[0]?.[1]||1;
  return `<div class="card sbox"><h3>${esc(title)}</h3>${arr.length?arr.map(([id,n])=>`<div class="srow">${av(id)}<div><div class="sname">${esc(nameOf(id))}</div><div class="sbar" style="width:${Math.max(4,Math.round(n*100/max))}%"></div></div><b>${n}</b></div>`).join(''):'<p class="empty" style="padding:12px">Noch keine Daten.</p>'}</div>`;
}
function renderStats(){
  if(curView()!=='statistik')return;renderRank();
  const cnt=()=>({}),msgC=cnt(),reC=cnt(),thC=cnt(),evC=cnt();
  for(const m of msgs){if(m.sys)continue;msgC[m.by]=(msgC[m.by]||0)+1;for(const k in (m.re||{}))reC[m.by]=(reC[m.by]||0)+(m.re[k]||[]).length}
  for(const t of threads)thC[t.by]=(thC[t.by]||0)+1;
  for(const e of events){const maps=e.repeat?Object.values(e.rs||{}):[e.rsvp||{}];for(const mp of maps)for(const u in mp)if(mp[u]==='yes')evC[u]=(evC[u]||0)+1}
  const kp=[[Object.keys(profiles).length,'Mitglieder'],[online.size,'gerade online'],[msgs.filter(m=>!m.sys).length,'Nachrichten'],[threads.length,'Forenthemen'],[events.length,'Termine']];
  $('#kpis').innerHTML=kp.map(([n,l])=>`<div class="kpi"><b>${n}</b><span>${l}</span></div>`).join('');
  $('#stats').innerHTML=topList('Meiste Nachrichten',msgC)+topList('Meiste Reaktionen bekommen',reC)+topList('Bei den meisten Events dabei',evC)+topList('Meiste Forenthemen',thC);
}

/* ---------- Regeln & Willkommen ---------- */
function renderRules(){
  $('#rulesView').textContent=rules?.text||'Es gibt noch keine Regeln.';
  $('#rulesMeta').textContent=rules?.text?`Zuletzt geändert am ${new Date(rules.v).toLocaleDateString('de-DE')}${rules.by?' von '+nameOf(rules.by):''}`:'';
  if(can('manage_rules')&&document.activeElement!==$('#rulesIn')&&!$('#rulesIn').dataset.dirty)$('#rulesIn').value=rules?.text||'';
  if(can('announce')&&!$('#welText').dataset.dirty){$('#welOn').checked=welcome?.on!==false;$('#welText').value=welcome?.text||WEL_DEF}
}
$('#rulesIn').addEventListener('input',e=>{e.target.dataset.dirty=1});
$('#welText').addEventListener('input',e=>{e.target.dataset.dirty=1});
$('#welOn').addEventListener('change',()=>{$('#welText').dataset.dirty=1});
$('#rulesSave').addEventListener('click',async()=>{const text=$('#rulesIn').value.trim();if(!text||!can('manage_rules'))return;
  try{await db.doc('config/rules').set({text,v:Date.now(),by:me});$('#rulesIn').dataset.dirty='';$('#rulesMsg').textContent='Veröffentlicht ✓';log('hat die Crew-Regeln geändert')}catch(err){fail(err)}});
$('#rulesDel').addEventListener('click',async()=>{if(!can('manage_rules'))return;try{await db.doc('config/rules').set({text:'',v:Date.now(),by:me});$('#rulesIn').value='';$('#rulesIn').dataset.dirty='';$('#rulesMsg').textContent='Entfernt';log('hat die Crew-Regeln entfernt')}catch(err){fail(err)}});
$('#welSave').addEventListener('click',async()=>{if(!can('announce'))return;try{await db.doc('config/welcome').set({on:$('#welOn').checked,text:$('#welText').value.trim()||WEL_DEF});$('#welText').dataset.dirty='';$('#welMsg').textContent='Gespeichert ✓';log('hat die Willkommensnachricht geändert')}catch(err){fail(err)}});

/* ---------- Design ---------- */
const THEMES=[['auto','Auto'],['light','Hell'],['dark','Dunkel'],['neon','Neon'],['retro','Retro'],['ente','Ente 🦆']];
let theme='auto';try{theme=localStorage.getItem('sh-theme')||'auto'}catch(_){}
function applyTheme(){const r=document.documentElement;if(theme==='auto')r.removeAttribute('data-theme');else r.setAttribute('data-theme',theme);$('#themeL').textContent=THEMES.find(t=>t[0]===theme)?.[1]||'Auto';$('#themeBtn').setAttribute('aria-label','Design: '+$('#themeL').textContent+' (tippen zum Wechseln)')}
$('#themeBtn').addEventListener('click',()=>{const i=THEMES.findIndex(t=>t[0]===theme);theme=THEMES[(i+1)%THEMES.length][0];try{localStorage.setItem('sh-theme',theme)}catch(_){};applyTheme()});
applyTheme();

/* ---------- App (PWA) & Benachrichtigungen ---------- */
let installEv=null;
addEventListener('beforeinstallprompt',e=>{e.preventDefault();installEv=e;$('#installBtn').hidden=false});
addEventListener('appinstalled',()=>{$('#installBtn').hidden=true});
$('#installBtn').addEventListener('click',async()=>{if(!installEv)return;installEv.prompt();try{await installEv.userChoice}catch(_){}installEv=null;$('#installBtn').hidden=true});
if('serviceWorker' in navigator){const hadCtl=!!navigator.serviceWorker.controller;
  navigator.serviceWorker.register('sw.js').then(reg=>{setInterval(()=>reg.update().catch(()=>{}),30*60e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)reg.update().catch(()=>{})})}).catch(()=>{});
  navigator.serviceWorker.addEventListener('controllerchange',()=>{if(hadCtl)$('#updBar').hidden=false})}
$('#updBtn').addEventListener('click',updateNow);
const APP_V=(document.querySelector('script[src*="js/app.js"]')?.getAttribute('src').match(/v=(\d+)/)||[])[1]||'';
async function updateNow(){const b=$('#updBtn');b.disabled=true;b.textContent='Lädt …';
  try{const reg=await navigator.serviceWorker?.getRegistration();await reg?.update();if(window.caches){for(const k of await caches.keys())await caches.delete(k)}}catch(_){}
  location.reload()}
async function checkVersion(){if(!APP_V||document.hidden)return;try{const r=await fetch('index.html?check='+Date.now(),{cache:'no-store'});const t=await r.text();const v=(t.match(/js\/app\.js\?v=(\d+)/)||[])[1];
  if(v&&v!==APP_V){$('#updBar span').textContent=`Neue Version ${v} verfügbar`;$('#updBar').hidden=false}}catch(_){}}
window.checkVersion=checkVersion;setInterval(checkVersion,10*60e3);document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(checkVersion,1500)});setTimeout(checkVersion,20000);
/* Verbindungsstatus */
let liveLost=false,liveWas=false,netT=0;
function renderNet(){const b=$('#netBar');clearTimeout(netT);
  if(!navigator.onLine){b.className='';b.textContent='Keine Internetverbindung – was du tippst, bleibt erhalten.';b.hidden=false;return}
  if(liveLost&&session){netT=setTimeout(()=>{b.className='re';b.textContent='Verbindung wird wiederhergestellt …';b.hidden=false},4000);return}
  b.hidden=true}
function netLive(st){if(st==='SUBSCRIBED'){if(liveLost&&liveWas)refreshAll();liveLost=false;liveWas=true}else if(st==='CHANNEL_ERROR'||st==='TIMED_OUT'||st==='CLOSED')liveLost=true;renderNet()}
addEventListener('offline',renderNet);addEventListener('online',()=>{renderNet();if(session)refreshAll()});
function setupNotif(){if(!('Notification' in window)){$('#notifBox').hidden=true;return}
  notifOk=Notification.permission==='granted';$('#notifBox').hidden=notifOk;
  if(Notification.permission==='denied'){$('#notifBtn').disabled=true;$('#notifMsg').textContent='Im Browser blockiert. Du kannst es in den Website-Einstellungen erlauben.'}}
$('#notifBtn').addEventListener('click',async()=>{try{const p=await Notification.requestPermission();notifOk=p==='granted';setupNotif();if(notifOk)new Notification('Squad Hub',{body:'Benachrichtigungen sind an.',icon:'icon-192.png'})}catch(_){$('#notifMsg').textContent='Das hat nicht geklappt.'}});
function notify(body){if(!notifOk||pushOn)return;if(document.hasFocus()&&!document.hidden)return;try{new Notification('Squad Hub',{body:body.slice(0,300),icon:'icon-192.png',tag:'sh'})}catch(_){}}
function checkNotifyMsgs(){if(seenMsg===null){seenMsg=new Set(msgs.map(m=>m.id));return}
  for(const m of msgs){if(seenMsg.has(m.id))continue;seenMsg.add(m.id);if(mentionsMe(m)&&!(curView()==='chat'&&!document.hidden&&((m.th&&curTh===m.th)||(!m.th&&curCh===(m.ch||'allgemein')))))alertUser(`${nameOf(m.by)} ${m.th?'im Thread':'hat dich erwähnt'}: ${m.text||'Bild'}`,'c:'+(m.ch||'allgemein'),'u:'+m.by)}}
function checkNotifyDms(){if(seenDm===null){seenDm=new Set(dms.map(d=>d.id));return}
  for(const d of dms){if(seenDm.has(d.id))continue;seenDm.add(d.id);if(d.to===me&&!dmSeen(d)&&!(dmPeer===d.from&&curView()==='nachrichten'&&!document.hidden))alertUser(`Nachricht von ${nameOf(d.from)}: ${d.burn?dmTxt(d):d.text||dmTxt(d)}`,'u:'+d.from)}}

/* ---------- Alles zeichnen ---------- */
let permSig=null,permReady=false,pendSubs=[];function permSub(k,f){if(can(k))f();else pendSubs.push([k,f])}
function permCheck(){if(!me)return;if(pendSubs.length)pendSubs=pendSubs.filter(([k,f])=>{if(can(k)){f();return false}return true});const k=PERMS.filter(([x])=>can(x)).map(x=>x[0]);const sg=k.join(',');if(permSig===null||!permReady){permSig=sg;return}if(sg===permSig)return;const old=permSig.split(',');permSig=sg;if(k.some(x=>!old.includes(x))){const b=$('#updBar');b.querySelector('span').textContent='Deine Rechte wurden erweitert – neu laden, um alles zu sehen';b.hidden=false}}
function renderAll(){permCheck();renderGR();renderGallery();renderStart();if(admTab==='uebersicht'&&canAdm())renderDash();renderAM();renderMaint();renderLfgDot();renderFT();renderPriv();renderDeleted();$('#delForm').hidden=isAdmin;renderWarnCfg();renderWarnAdmin();renderEmoAdmin();renderProfile();renderInvites();renderBookmarks();renderGames();renderSched();renderAuto();renderSiteForm();renderQuiet();updateGate();gates();renderWho();renderAnn();renderChannels();renderChat();renderThreads();renderThread();renderCal();renderMembers();renderDms();renderAdmin();renderDots();renderTyping();renderRemind();renderStats();renderRules();renderMute();renderReports()}
renderCal();
route();

(async()=>{
  if(!sb){updateGate();status('');return}
  let started=false;
  sb.auth.onAuthStateChange((ev,sess)=>{
    if(ev==='PASSWORD_RECOVERY'){gMode='newpw';gMsg='';}
    session=sess;
    if(!sess){started=false;gateState='';updateGate();return}
    if(!started){started=true;setTimeout(()=>start(sess),0)}
  });
  const {data:{session:s0}}=await sb.auth.getSession();session=s0;
  if(!s0){updateGate();status('')}
  // Fallback, falls Live-Updates mal hängen
  setInterval(()=>{if(session&&!document.hidden&&navigator.onLine)refreshAll()},5*60000);
  let hidAt=0;document.addEventListener('visibilitychange',()=>{if(document.hidden){hidAt=Date.now();return}if(session&&Date.now()-hidAt>60e3)refreshAll()});
})();

async function start(sess){
  const timer=setTimeout(()=>status('Das Laden dauert länger als gedacht …'),10000);
  try{
    me=sess.user.id;authUser=sess.user;await mfaCheck();renderPw();renderMfa();db={doc:sbDoc,collection:sbCollection};assets=sbAssets;
    user={id:async()=>me,profiles:async()=>({})};
    let {data:own}=await sb.rpc('claim_owner');if(!own){await mfaCheck();if(mfaFactor)({data:own}=await sb.rpc('claim_owner'))}isOwner=!!own;renderMfa();
    let inv='';try{inv=localStorage.getItem('sh-invite')||''}catch(_){}
    if(inv&&!own){try{const r=await redeemInvite(inv);if(r&&r!=='schon')status('Willkommen! Du bist über die Einladung freigeschaltet.')}catch(err){gInvMsg=String(err?.message||'Der Einladungslink hat nicht funktioniert.')}}
    const loadAdmins=async()=>{const {data}=await sb.from('site_admins').select('uid');adminIds=new Set((data||[]).map(r=>r.uid));isAdmin=adminIds.has(me)};
    await loadAdmins();
    sb.channel('docs-live').on('postgres_changes',{event:'*',schema:'public',table:'docs'},pl=>{const p=pl.new?.path||pl.old?.path;if(p)liveApply(pl.eventType,p,pl.eventType==='DELETE'?undefined:pl.new?.data,1)}).subscribe(st=>netLive(st));
    room=sbRoom();
    room.onPeers(ps=>{online=new Set([me]);peers=[];busySet=new Set(myStatus()==='busy'?[me]:[]);for(const p of ps){if(p?.uid&&p.st!=='invisible'){const u=String(p.uid);online.add(u);if(p.st==='busy')busySet.add(u);peers.push({uid:u,typing:p.typing||''})}}
      renderTyping();const k=[...online].sort().join()+'|'+[...busySet].sort().join();if(k!==onlineKey){onlineKey=k;renderWho();renderMembers();renderChat();if(admTab==='uebersicht'&&canAdm())renderDash()}});
    online.add(me);setupNotif();
    gates();route();
    let ready=0;const done=()=>{if(++ready>=3){clearTimeout(timer);status('')}};
    const sub=(q,fn)=>q.onSnapshot(fn,()=>{});
    let myRoleKey=null;
    const permKey=()=>JSON.stringify([assigns[me]||null,!!banned[me],cfg.roles.find(r=>r.id===(assigns[me]?.role||cfg.def))?.perms||null,channels]);
    const permCheck=()=>{const k=permKey();if(myRoleKey!==null&&k!==myRoleKey){loadAdmins().then(refreshAll)}myRoleKey=k};
    sub(db.doc('config/roles'),s=>{cfg=s.exists&&s.data()?.roles?.length?s.data():DEFAULT_CFG;permCheck();renderAll()});
    sub(db.doc('config/channels'),s=>{channels=s.exists&&s.data()?.list?.length?s.data().list:DEFAULT_CH;permCheck();renderAll()});
    sub(db.doc('config/announce'),s=>{ann=s.exists?s.data():null;renderAnn()});
    sub(db.collection('banned'),s=>{banned={};for(const d of s.docs)banned[d.id]=d.data();syncProfiles();permCheck();renderAll()});
    sub(db.collection('assign'),s=>{assigns={};for(const d of s.docs)assigns[d.id]=d.data();syncProfiles();permCheck();renderAll()});
    // Rollen, Kanäle und eigene Zuweisung zuerst laden, damit Rechte stimmen, bevor der Rest startet
    try{await Promise.race([sb.from('docs').select('path,data').in('path',['config/roles','config/channels','assign/'+me]).then(({data})=>{for(const r of data||[]){
      if(r.path==='config/roles'&&r.data?.roles?.length)cfg=r.data;else if(r.path==='config/channels'&&r.data?.list?.length)channels=r.data.list;else if(r.path==='assign/'+me)assigns[me]=r.data}}),new Promise(r=>setTimeout(r,6000))])}catch(_){}
    renderAll();
    loadSince();claimDaily();setTimeout(maybeTour,4500);
    db.collection('profiles').onSnapshot(s=>{rawProfiles={};for(const d of s.docs)rawProfiles[d.id]=d.data();profLoaded=true;syncProfiles();fillForm();renderAll();done()},()=>{clearTimeout(timer);status('Profile konnten nicht geladen werden.')});
    sub(db.doc('data/users/'+me+'/prefs'),s=>{if(s.exists){const d=s.data();prefs={...d,mutedCh:[...(d.mutedCh||[])],mutedUsers:[...(d.mutedUsers||[])],favDm:[...(d.favDm||[])],remEv:{...(d.remEv||{})}}}applyStatus();writeSeen();renderAll()});
    sub(db.collection('reports').orderBy('t','desc').limit(100),s=>{reports=docs(s);renderReports()});
    sub(db.doc('config/rules'),s=>{rules=s.exists?s.data():null;renderAll()});
    sub(db.doc('config/welcome'),s=>{welcome=s.exists?s.data():null;renderRules();renderChat()});
    db.collection('chat').orderBy('t','desc').limit(MAIN_LIMIT).onSnapshot(s=>{chatReady=true;msgs=docs(s).reverse();allLoaded=msgs.length<MAIN_LIMIT;checkNotifyMsgs();renderChat();renderChannels();renderDots();done()},()=>{clearTimeout(timer);status('Chat konnte nicht geladen werden.')});
    db.collection('threads').orderBy('last','desc').limit(100).onSnapshot(s=>{forumReady=true;threads=docs(s);renderThreads();renderThread();renderDots();done()},()=>status('Forum konnte nicht geladen werden.'));
    sub(db.collection('events').orderBy('start').limit(300),s=>{events=docs(s);renderCal();renderRemind()});
    sub(db.doc('data/users/'+me+'/reads'),s=>{const d=s.exists?{...s.data()}:{};for(const k in reads)d[k]=Math.max(d[k]||0,reads[k]);reads=d;readsLoaded=true;renderChannels();renderThreads();renderDots();markSeen()});
    sub(db.collection('inbox/'+me+'/m').orderBy('t','desc').limit(500),s=>{dms=docs(s).reverse();checkNotifyDms();renderDms();renderDots();markSeen()});
    sub(db.collection('log').orderBy('t','desc').limit(500),s=>{logs=docs(s);renderLog()});
    sub(db.collection('timeouts').limit(500),s=>{timeouts=Object.fromEntries(docs(s).map(d=>[d.id,d]));renderAll()});
    sub(db.collection('scheduled').limit(200),s=>{scheds=docs(s);renderSched()});
    sub(db.doc('config/autoroles'),s=>{autoRules=s.exists?(s.data()?.rules||[]):[];renderAuto()});
    sub(db.doc('config/site'),s=>{site=s.exists?(s.data()||{}):{};try{localStorage.setItem('sh-site',JSON.stringify(site))}catch(_){}applySite();renderSiteForm();renderDots()});
    sub(db.doc('config/forumcats'),s=>{forumCats=s.exists?(s.data()?.list||[]):[];renderThreads();renderThread();renderCatEdit()});
    sub(db.collection('groups').limit(200),s=>{groups=docs(s);groupsLoaded=true;checkNotifyGroups();renderDms();renderDots();markSeen()});
    sub(db.doc('config/emojis'),s=>{crewEmo=s.exists?(s.data()?.list||[]):[];renderEmojiPanel();renderEmoAdmin();renderChat();renderDms()});
    sub(db.doc('config/gameroles'),s=>{gameRoles=s.exists?(s.data()?.list||[]):[];grDraft=null;renderGR();renderPGroles();renderProfile()});
    sub(db.doc('config/automod'),s=>{automod=s.exists?(s.data()||{}):{};renderAM()});
    sub(db.doc('config/maint'),s=>{maint=s.exists?(s.data()||{}):{};renderMaint()});
    sub(db.doc('config/levelup'),s=>{lvlCfg=s.exists?(s.data()||{}):{};renderLvlCfg()});
    sub(db.doc('config/stickers'),s=>{stickers=s.exists?(s.data()?.list||[]):[];renderStickerAdm();if(!$('#emojiPanel').hidden)renderEmojiPanel()});
    pendSubs=[];permSub('wiki_view',()=>sub(db.collection('wiki').orderBy('t','desc').limit(500),s=>{wikis=docs(s);renderWiki()}));
    permSub('wish',()=>sub(db.collection('wish').limit(300),s=>{wishes=docs(s);renderWish()}));
    permSub('clips_view',()=>sub(db.collection('clips').orderBy('t','desc').limit(300),s=>{clips=docs(s);renderClips()}));
    permSub('todos',()=>sub(db.collection('todos').limit(1000),s=>{todos=docs(s);renderTodos()}));
    permSub('servers_view',()=>sub(db.collection('servers').limit(100),s=>{servers=docs(s);renderServers()}));
    permSub('wall_view',()=>sub(db.collection('wall').orderBy('t','desc').limit(1000),s=>{walls=docs(s);if(curView()==='spieler'&&profId)renderWall(profId)}));
    sub(db.collection('countdowns').limit(100),s=>{countdowns=docs(s);renderStart()});
    sub(db.collection('daily').limit(500),s=>{dailyMap={};for(const d of s.docs)dailyMap[d.id??d.ref?.id]=d.data();if(curView()==='spieler')renderProfile()});
    permSub('releases_view',()=>sub(db.collection('releases').orderBy('date','asc').limit(300),s=>{releases=docs(s);renderReleases();checkRelRemind()}));
    permSub('sessions_view',()=>sub(db.collection('sessions').orderBy('t','desc').limit(500),s=>{sessions=docs(s);renderSessions()}));
    permSub('gallery_view',()=>sub(db.collection('gallery').orderBy('t','desc').limit(300),s=>{gallery=docs(s);renderGallery()}));
    if(can('lfg')){let first=true;sub(db.collection('lfg').orderBy('t','desc').limit(200),s=>{const prev=new Map(lfgs.map(l=>[l.id,l.joined||[]]));lfgs=docs(s);
      if(!first)for(const l of lfgs)if(l.by===me&&prev.has(l.id))for(const u of l.joined||[])if(!prev.get(l.id).includes(u))alertUser(`🤝 ${nameOf(u)} ist bei deinem ${l.game}-Gesuch dabei!`);
      first=false;renderLfg();renderLfgDot()})}
    permSub('events_view',()=>sub(db.collection('findtime').orderBy('t','desc').limit(100),s=>{findtimes=docs(s);renderFT()}));
    sb.from('docs').select('created_at').eq('path','assign/'+me).maybeSingle().then(({data})=>{if(data?.created_at)mySince=new Date(data.created_at).getTime()}).catch(()=>{});
    sub(db.collection('deleted').limit(500),s=>{const n={};for(const d of docs(s))n[d.id]=d;deletedMap=n;renderAll();renderNotif()});
    sub(db.doc('config/warncfg'),s=>{warnCfg=s.exists?(s.data()||{}):{};renderAll()});
    sub(db.collection('warns').orderBy('t','desc').limit(500),s=>{const prev=new Set(warns.map(w=>w.id)),first=!warnsLoaded;warns=docs(s);warnsLoaded=true;if(!first)for(const w of warns)if(w.target===me&&!prev.has(w.id))alertUser('Du hast eine Verwarnung bekommen: '+(w.why||''));renderAll();renderNotif()});
    sub(db.collection('seen').limit(1000),s=>{const n={};for(const d of docs(s))n[d.id]=d;lastSeen=n;renderMembers();renderProfile()});
    permSub('modnotes',()=>sub(db.collection('modnotes').orderBy('t','desc').limit(1000),s=>{modnotes=docs(s);renderMembers();renderProfile()}));
    permSub('invite',()=>sub(db.collection('invites').limit(200),s=>{invites=docs(s);renderInvites()}));
    permSig=null;permReady=false;setTimeout(()=>{permSig=null;permCheck();permReady=true},8000);
    pushInit();
    if(curThread)openThread(curThread);
  }catch(err){console.error(err);clearTimeout(timer);status('Die Lobby konnte nicht geladen werden.');setGate('err','<p>Die Lobby konnte nicht geladen werden.</p><button type="button" data-reload>Nochmal versuchen</button>')}
}
}
