from playwright.sync_api import sync_playwright
import http.server,threading,functools,os,time
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8845),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
W=int(os.environ.get('W','1280'));H=int(os.environ.get('H','900'))
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(viewport={'width':W,'height':H},accept_downloads=True);pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8845/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  today=pg.evaluate("new Date().getDay()");now=int(time.time()*1000)
  put(pg,'profiles/u-max',{'tag':'Max','avail':{str(today):['19:00','22:00']}});put(pg,'assign/u-max',{'role':'member'})
  put(pg,'profiles/u-tim',{'tag':'Tim','avail':{str((today+1)%7):['18:00','20:00']}});put(pg,'assign/u-tim',{'role':'member'})
  put(pg,'chat/lvl-x',{'sys':'levelup','text':'','by':'u-max','lvl':4,'ch':'allgemein','t':now})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(600)
  # Profil: Verfügbarkeit eintragen
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(400)
  ok('7 Wochentage',pg.locator('#pAvail [data-avd]').count()==7)
  for d in [1,2,3,4,5]:pg.check(f'#pAvail [data-avd="{d}"]')
  pg.fill('#pAvail [data-avf="1"]','20:00');pg.click('#pForm button:has-text("Profil speichern")');pg.wait_for_timeout(500)
  av=pg.evaluate("Object.values(__store).find(d=>d.parent==='profiles'&&d.data.tag==='Basti').data.avail");ok('Gespeichert',len(av)==5 and av['1']==['20:00','23:00'],av)
  # Mitglieder: Filter
  pg.evaluate("location.hash='mitglieder'");pg.wait_for_timeout(400)
  ok('Heute-Zeile in Karte','Heute: 19–22 Uhr' in pg.inner_text('#members'),pg.inner_text('#members')[:300])
  pg.click('[data-mpf="heute"]');pg.wait_for_timeout(200);t=pg.inner_text('#members')
  ids=pg.eval_on_selector_all('#members h3[data-prof]','e=>e.map(x=>x.dataset.prof)');ok('Filter heute','u-max' in ids and 'u-tim' not in ids,ids)
  # Profilansicht Basti: Zusammenfassung
  me=pg.evaluate("Object.values(__store).find(d=>d.parent==='profiles'&&d.data.tag==='Basti').id")
  pg.evaluate(f"location.hash='spieler-{me}'");pg.wait_for_timeout(500);t=pg.inner_text('#profView')
  ok('Zusammenfassung Mo–Fr','Mo–Fr 20–23 Uhr' in t,t[:400])
  # Chat: Level-Meldung
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(400)
  ok('Level-Meldung im Chat','hat Level 4 erreicht' in pg.inner_text('#log'))
  # Einstellungen
  pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(300);pg.click('[data-atab="system"]');pg.wait_for_timeout(600)
  ok('Level-Einstellung sichtbar',pg.is_visible('#secLvl') and pg.is_checked('#lvlOn'))
  pg.uncheck('#lvlOn');pg.click('#lvlSave');pg.wait_for_timeout(400);ok('Abschalten gespeichert',pg.evaluate("__store['config/levelup'].data.on===false"))
  ok('Automatische Sicherungen gelistet',pg.locator('#autoBk [data-bkdl]').count()==2,pg.inner_text('#autoBk'))
  with pg.expect_download() as dl:pg.click('#autoBk [data-bkdl="2"]')
  ok('Download',dl.value.suggested_filename.endswith('-auto.json'),dl.value.suggested_filename)
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
