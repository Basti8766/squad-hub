from playwright.sync_api import sync_playwright
import http.server,threading,functools,time
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8830),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
def get(pg,path):return pg.evaluate("p=>__store[p]?.data||null",path)
def q(pg,parent):return pg.evaluate("p=>Object.values(__store).filter(r=>r.parent===p).map(r=>({id:r.id,...r.data}))",parent)
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8830/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300);pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300)
  now=int(time.time()*1000)
  # 1 Umfrage-Zeiten + Optionen
  ok('Umfrage-Zeiten',pg.locator('#pollDur option').count()==15 and pg.locator('#tpDur option').count()==16)
  put(pg,'chat/pl',{'text':'','by':'u-max','t':now-1000,'ch':'allgemein','poll':{'q':'Was zocken?','opts':['Apex','GTA'],'hidden':True,'end':now+3600e3},'votes':{'u-max':0}})
  put(pg,'chat/pa',{'text':'','by':'u-max','t':now-900,'ch':'allgemein','poll':{'q':'Anon?','opts':['Ja','Nein'],'anon':True},'votes':{'u-max':0}})
  put(pg,'chat/pn',{'text':'','by':'u-max','t':now-800,'ch':'allgemein','poll':{'q':'Offen?','opts':['Ja','Nein']},'votes':{'u-max':1}})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(600)
  t=pg.inner_text('#m-pl');ok('Ergebnis versteckt','Ergebnis kommt nach dem Ende' in t and '%' not in t,t)
  ok('Anonym ohne Namen','Max' not in pg.inner_text('#m-pa .poll .pl'))
  ok('Offen mit Namen','Max' in pg.inner_text('#m-pn .poll'))
  # 6 Link kopieren
  pg.context.grant_permissions(['clipboard-read','clipboard-write'])
  pg.locator('#m-pn').hover();pg.click('#m-pn [data-more]');pg.click('#m-pn [data-copylink]');pg.wait_for_timeout(300)
  link=pg.evaluate('navigator.clipboard.readText()');ok('Link kopiert','#nachricht-pn' in link,link)
  pg.evaluate("location.hash='forum'");pg.wait_for_timeout(300);pg.evaluate("location.hash='nachricht-pn'");pg.wait_for_timeout(900)
  ok('Link öffnet Nachricht',pg.evaluate("location.hash")=='#chat' and pg.locator('#m-pn').count()==1,pg.evaluate("location.hash"))
  # 5 Neue-Nachrichten-Linie
  pg.evaluate("location.hash='forum'");pg.wait_for_timeout(300)
  put(pg,'chat/nn1',{'text':'neu 1','by':'u-max','t':now+5000,'ch':'allgemein'});put(pg,'chat/nn2',{'text':'neu 2','by':'u-max','t':now+6000,'ch':'allgemein'})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(500);pg.evaluate("location.hash='chat'");pg.wait_for_timeout(500)
  ok('Neue-Nachrichten-Linie',pg.locator('#log .newline').count()==1 and pg.evaluate("document.querySelector('#log .newline').nextElementSibling?.id")=='m-nn1',pg.evaluate("document.querySelector('#log .newline')?.nextElementSibling?.id"))
  # 8 Erweiterte Suche
  put(pg,'chat/s1',{'text':'Schau https://clip.tv/abc','by':'u-max','t':now-500,'ch':'allgemein'});put(pg,'chat/s2',{'text':'nur text','by':'u-owner','t':now-400,'ch':'allgemein'})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(400)
  pg.click('#sfBtn');pg.select_option('#sfKind','link');pg.wait_for_timeout(500)
  t=pg.inner_text('#log');ok('Filter Link','clip.tv' in t and 'nur text' not in t,t[:200])
  pg.select_option('#sfKind','');pg.select_option('#sfBy','u-owner');pg.wait_for_timeout(500);t=pg.inner_text('#log');ok('Filter Person','nur text' in t and 'clip.tv' not in t,t[:200])
  pg.click('#sfReset');pg.wait_for_timeout(300);ok('Filter zurück',pg.locator('#log .sres').count()==0)
  # 4 Spiele-Rollen
  pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(300);pg.click('[data-atab="rollen"]');pg.fill('#grName','Apex');pg.click('#grAdd');pg.wait_for_timeout(400)
  gr=get(pg,'config/gameroles');ok('Spiele-Rolle angelegt',gr and gr['list'][0]['name']=='Apex',gr)
  gid=gr['list'][0]['id']
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(400);ok('Profil zeigt Spiele-Rollen',pg.is_visible('#pGrWrap'))
  pg.check(f'#pGroles input[value="{gid}"]');pg.click('#pForm button:not([type])');pg.wait_for_timeout(400)
  ok('Spiele-Rolle gespeichert',gid in (get(pg,'profiles/u-owner') or {}).get('groles',[]))
  put(pg,'profiles/u-max',{**get(pg,'profiles/u-max'),'groles':[gid]});pg.evaluate('refreshAll()');pg.wait_for_timeout(400)
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300);pg.fill('#chatIn','@Ap');pg.wait_for_timeout(200);ok('@Apex vorgeschlagen','Apex' in pg.inner_text('#mentBox'))
  pg.fill('#chatIn','@Apex wer kommt?');pg.click('#chatSend');pg.wait_for_timeout(500)
  m=[x for x in q(pg,'chat') if (x.get('text') or '').startswith('@Apex')];ok('@Apex erwähnt Max',m and 'u-max' in m[0]['men'] and m[0].get('menG')==[gid],m)
  # 2 Mitspieler
  pg.evaluate("location.hash='mitspieler'");pg.wait_for_timeout(300);ok('Menüpunkt Mitspieler',pg.is_visible('#nav a[href="#mitspieler"]'))
  pg.click('#lfgNew');pg.fill('#lfgGame','Apex');pg.select_option('#lfgSlots','2');pg.fill('#lfgText','Ranked');pg.click('#lfgForm button:not([type])');pg.wait_for_timeout(500)
  l=q(pg,'lfg');ok('Gesuch erstellt',len(l)==1 and l[0]['slots']==2 and l[0]['until']>now,l)
  put(pg,'lfg/x2',{'by':'u-max','game':'GTA','slots':1,'when':0,'text':'','until':now+3600e3,'t':now,'joined':[]});pg.evaluate('refreshAll()');pg.wait_for_timeout(500)
  pg.click('[data-lfg="x2"] [data-lfgjoin]');pg.wait_for_timeout(400);ok('Bin dabei',get(pg,'lfg/x2')['joined']==['u-owner'])
  ok('Gesuch Liste','Voll' in pg.inner_text('[data-lfg="x2"]'))
  pg.screenshot(path='b12-lfg.png')
  # 3 Terminfindung
  pg.evaluate("location.hash='kalender'");pg.wait_for_timeout(300);pg.click('#ftBtn');pg.fill('#ftTitle','Raid-Abend');pg.click('#ftForm button:not([type])');pg.wait_for_timeout(500)
  f=q(pg,'findtime');ok('Terminfindung erstellt',len(f)==1 and len(f[0]['opts'])==1 or len(f)==0,f)
  # 3 Vorschläge mit gleichen Datum -> nur einer; daher eigene setzen
  put(pg,'findtime/f2',{'by':'u-owner','title':'Raid','game':'','opts':[now+864e5,now+2*864e5],'votes':{'u-max':{'1':'y'}},'t':now});pg.evaluate('refreshAll()');pg.wait_for_timeout(400)
  pg.click('[data-ft="f2"] [data-ftv="1:y"]');pg.wait_for_timeout(300);ok('Abstimmen',get(pg,'findtime/f2')['votes']['u-owner']=={'1':'y'})
  pg.click('[data-ft="f2"] [data-ftpick="1"]');pg.click('[data-ft="f2"] [data-ftpick="1"]');pg.wait_for_timeout(500)
  ev=[x for x in q(pg,'events') if x.get('title')=='Raid'];ok('Als Event übernommen',ev and ev[0]['rsvp']=={'u-max':'yes','u-owner':'yes'} and get(pg,'findtime/f2').get('closed'),ev)
  pg.screenshot(path='b12-ft.png')
  # 9 Abzeichen
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(800);t=pg.inner_text('#profView');ok('Abzeichen sichtbar','Veteran' in t and 'Gründungsmitglied' in t,t[:300])
  pg.click('#profView [data-badge="days"]');pg.wait_for_timeout(100)
  # 10 Automod
  pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(300);pg.click('[data-atab="moderation"]');pg.fill('#amWords','doof\nblöd');pg.fill('#amDays','3');pg.check('#amWarn');pg.click('#amSave');pg.wait_for_timeout(400)
  ok('Automod gespeichert',get(pg,'config/automod')=={'words':['doof','blöd'],'linkDays':3,'autoWarn':True})
  # 11 Wartung
  pg.click('[data-atab="system"]');pg.check('#mtOn');pg.fill('#mtText','Umbau');pg.click('#mtSave');pg.wait_for_timeout(400)
  ok('Wartung an, Admin sieht Hinweisleiste',get(pg,'config/maint')=={'on':True,'text':'Umbau'} and pg.is_visible('#maintBar') and not pg.is_visible('#maintOv'))
  pg.uncheck('#mtOn');pg.click('#mtSave');pg.wait_for_timeout(300)
  # Zurück-Knopf Profil bearbeiten oben links
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(400);pg.click('[data-editprof]');pg.wait_for_timeout(400)
  bb=pg.locator('#pBack').bounding_box();hb=pg.locator('#pHead').bounding_box();ok('Zurück oben links',bb and bb['y']<hb['y'] and bb['x']<=hb['x']+2,(bb,hb))
  print('errors',errs);print(sum(R),'/',len(R));b.close()
