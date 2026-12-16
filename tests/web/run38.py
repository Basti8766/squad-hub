from playwright.sync_api import sync_playwright
import http.server,threading,functools,os,time
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8844),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
W=int(os.environ.get('W','1280'));H=int(os.environ.get('H','900'))
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(viewport={'width':W,'height':H});ctx.grant_permissions(['clipboard-read','clipboard-write'])
  pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8844/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  now=int(time.time()*1000)
  put(pg,'profiles/u-max',{'tag':'Max','lib':[{'n':'Valorant','pl':'PC'},{'n':'Fortnite','pl':'PS5'}],'acc':{'steam':'max_steam','psn':'MaxPS'}});put(pg,'assign/u-max',{'role':'member'})
  for i in range(6):put(pg,f'chat/x{i}',{'text':f'hi {i}','by':'u-max','ch':'allgemein','t':now-10000+i})
  put(pg,'chat/pic',{'text':'','img':'u-max/p.png','by':'u-max','ch':'allgemein','t':now})
  put(pg,'threads/t1',{'title':'Thema','by':'u-max','cat':'allgemein','t':now})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(600)
  # --- Profil: Accounts
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(400)
  ok('Account-Felder',pg.locator('#pAccs [data-acc]').count()==10)
  pg.fill('#pAccs [data-acc="steam"]','basti_steam');pg.click('#pForm button:has-text("Profil speichern")');pg.wait_for_timeout(500)
  ok('Account gespeichert',pg.evaluate("__store['profiles/'+Object.keys(__store).find(k=>k.startsWith('assign/')===false&&k.startsWith('profiles/')&&__store[k].data.tag==='Basti').split('/')[1]].data.acc.steam")=='basti_steam')
  # --- Profilansicht Max: Accounts + Level + Kopieren
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(900)
  t=pg.inner_text('#profView');ok('Accounts in Profil','max_steam' in t and 'PlayStation' in t,t[:300]);ok('Level im Profil','Level' in t and 'Punkte' in t,t[:400])
  pg.click('#profView [data-copy="max_steam"]');pg.wait_for_timeout(200)
  ok('Kopiert',pg.evaluate("navigator.clipboard.readText()")=='max_steam')
  # --- Rangliste
  pg.evaluate("location.hash='statistik'");pg.wait_for_timeout(900)
  r=pg.inner_text('#rankList');ok('Rangliste','Max' in r and 'Punkte' in r,r)
  # --- Spiele-Filter
  pg.evaluate("location.hash='spiele'");pg.wait_for_timeout(400)
  ok('Plattform-Filter',pg.locator('#gamePlat option').count()>=3)
  pg.select_option('#gamePlat','PS5');pg.wait_for_timeout(200);t=pg.inner_text('#gameList');ok('Filter wirkt','Fortnite' in t and 'Valorant' not in t,t)
  pg.select_option('#gamePlat','');pg.check('#gameMine');pg.wait_for_timeout(200);ok('Nur meine Spiele',pg.locator('#gameList .gcard').count()==0)
  # --- Galerie
  pg.evaluate("location.hash='galerie'");pg.wait_for_timeout(400)
  ok('Galerie zeigt Chat-Bild',pg.locator('#galGrid img').count()==1)
  pg.click('#galNew');pg.fill('#galTitle','Ace-Runde');pg.fill('#galGame','Valorant');pg.fill('#galUrl','https://youtu.be/abc');pg.click('#galForm button:has-text("Hochladen")');pg.wait_for_timeout(600)
  ok('Clip in Galerie',pg.locator('#galGrid .clip').count()==1 and 'Ace-Runde' in pg.inner_text('#galGrid'))
  pg.click('[data-galf="Valorant"]');pg.wait_for_timeout(200);ok('Spiel-Filter Galerie',pg.locator('#galGrid .gitem').count()==1)
  pg.click('[data-galf="__chat"]');pg.wait_for_timeout(200);ok('Chat-Filter',pg.locator('#galGrid img').count()==1 and pg.locator('#galGrid .clip').count()==0)
  # --- Weiterleiten in Kanal
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(400)
  pg.evaluate("window.__fwdOk=1");
  pg.evaluate("document.querySelector('#m-x1 [data-fwd]').click()");pg.wait_for_timeout(200)
  opts=pg.eval_on_selector_all('#fwdTo option','os=>os.map(o=>o.value)');ok('Kanäle als Ziel',any(v.startswith('c:') for v in opts),opts)
  pg.select_option('#fwdTo',[v for v in opts if v.startswith('c:')][0]);pg.click('#fwdForm button:has-text("Weiterleiten")');pg.wait_for_timeout(600)
  ok('Weitergeleitet im Chat','Weitergeleitet von Max' in pg.inner_text('#log'))
  # --- Dashboard
  pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(300);pg.click('[data-atab="uebersicht"]');pg.wait_for_timeout(800)
  ok('Diagramm',pg.locator('#dashAct .col').count()==7)
  ok('Speicher','123,5 MB' in pg.inner_text('#dashMem') or '123.5 MB' in pg.inner_text('#dashMem'),pg.inner_text('#dashMem'))
  ok('2FA-Liste','Nicht eingerichtet' in pg.inner_text('#dashMfa'))
  ok('Schnellaktionen','Wartungsmodus einschalten' in pg.inner_text('#dashQuick'))
  pg.click('#dashMaint');pg.wait_for_timeout(100);pg.click('#dashMaint');pg.wait_for_timeout(500)
  ok('Wartung per Schnellaktion',pg.evaluate("__store['config/maint']?.data?.on===true"))
  pg.click('#dashMaint');pg.wait_for_timeout(100);pg.click('#dashMaint');pg.wait_for_timeout(400)
  pg.screenshot(path=f'/tmp/dash2-{W}.png',full_page=True)
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
