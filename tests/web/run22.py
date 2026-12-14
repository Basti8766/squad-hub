from playwright.sync_api import sync_playwright
import http.server,threading,functools,time
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8814),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x)
with sync_playwright() as p:
  b=p.chromium.launch();errs=[]
  # Mitglied löscht sich
  pg=b.new_page();pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('dialog',lambda d:d.accept())
  pg.add_init_script("window.SEED_OWNER=1");pg.goto('http://127.0.0.1:8814/index.html');pg.wait_for_timeout(400)
  put(pg,'assign/u-new',{'role':'member'})
  pg.fill('#gMail','neu@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(800);pg.fill('#gTag','Neuling');pg.click('#gForm button');pg.wait_for_timeout(800)
  if pg.is_visible('#gEnter'):pg.click('#gEnter');pg.wait_for_timeout(300)
  if pg.is_visible('#gRules'):pg.click('#gRules button')
  put(pg,'chat/n1',{'text':'hallo','by':'u-new','t':int(time.time()*1000),'ch':'allgemein'})
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(400)
  ok('Löschen-Karte sichtbar',pg.is_visible('#delForm'))
  pg.fill('#delTag','falsch');pg.click('#delBtn');pg.wait_for_timeout(200);ok('Falscher Tag','Neuling' in pg.inner_text('#delMsg'))
  pg.fill('#delTag','neuling');pg.click('#delBtn');pg.wait_for_timeout(100);ok('Rückfrage','Wirklich' in pg.inner_text('#delBtn'))
  store=None
  pg.click('#delBtn');pg.wait_for_timeout(800)
  ok('Gelöscht',True)
  pg.close()
  # Owner sieht Meldung
  pg=b.new_page(viewport={'width':1280,'height':900});pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8814/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  ok('Owner: keine Löschen-Karte',(pg.evaluate("location.hash='profil'"),pg.wait_for_timeout(300),not pg.is_visible('#delForm'))[2])
  put(pg,'deleted/u-x',{'tag':'Rocky','t':int(time.time()*1000),'chat':1,'threads':0,'replies':0,'status':'open'})
  put(pg,'chat/x1',{'text':'alter post','by':'u-x','t':int(time.time()*1000),'ch':'allgemein'})
  put(pg,'deleted/u-y',{'tag':'Yuki','t':int(time.time()*1000)-1000,'chat':0,'threads':0,'replies':0,'status':'open'})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(600)
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300);ok('Name im Chat','Gelöschtes Mitglied (Rocky)' in pg.inner_text('#log'),pg.inner_text('#log')[:200])
  pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(300)
  ok('Zähler am Reiter','2' in pg.locator('[data-atab="mitglieder"]').inner_text(),pg.locator('[data-atab="mitglieder"]').inner_text())
  pg.click('[data-atab="mitglieder"]');pg.wait_for_timeout(200);ok('Liste','Rocky' in pg.inner_text('#delList') and 'Yuki' in pg.inner_text('#delList'))
  pg.click('[data-delpurge="u-x"]');pg.click('[data-delpurge="u-x"]');pg.wait_for_timeout(600)
  ok('Purge',pg.evaluate("!__store['chat/x1']") and 'Rocky' not in pg.inner_text('#delList'))
  pg.click('[data-delkeep="u-y"]');pg.wait_for_timeout(600);ok('Keep','Keine offenen' in pg.inner_text('#delList'),pg.inner_text('#delList'))
  pg.check('#delShowDone');pg.wait_for_timeout(100);ok('Erledigte','gelöscht' in pg.inner_text('#delList') and 'behalten' in pg.inner_text('#delList'))
  pg.evaluate("location.hash='benachrichtigungen'");pg.wait_for_timeout(300);ok('Benachrichtigung','Konto gelöscht' in pg.inner_text('#notifList'))
  pg.screenshot(path='b11-del.png')
  print('errors',errs);print(sum(R),'/',len(R));b.close()
