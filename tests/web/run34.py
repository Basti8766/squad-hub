from playwright.sync_api import sync_playwright
import http.server,threading,functools,time,datetime
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8840),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(**{k:v for k,v in p.devices['iPhone 13'].items() if k!='default_browser_type'},timezone_id='Europe/Berlin')
  pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.clock.install(time=datetime.datetime(2026,12,15,2,30,tzinfo=datetime.timezone.utc))  # 03:30 Berlin
  pg.goto('http://127.0.0.1:8840/index.html');pg.wait_for_timeout(500)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.tap('#gAuth button');pg.wait_for_timeout(700);pg.fill('#gTag','Basti');pg.tap('#gForm button');pg.wait_for_timeout(700);pg.tap('#gEnter');pg.wait_for_timeout(400)
  put(pg,'profiles/u-test',{'tag':'Test','bday':'12-15'});put(pg,'assign/u-test',{'role':'member'})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(700)
  pg.evaluate("location.hash='benachrichtigungen'");pg.wait_for_timeout(600)
  ok('Geburtstag sichtbar','Geburtstag' in pg.inner_text('#notifList'))
  pg.tap('#notifAll');pg.wait_for_timeout(1500);pg.clock.run_for(30000);pg.evaluate('renderNotif()')
  ok('gelesen bleibt gelesen',pg.locator('#notifList .nitem.unread').count()==0)
  pg.tap('#notifList .nx >> nth=0');pg.wait_for_timeout(500);pg.clock.run_for(30000);pg.evaluate('renderNotif()')
  ok('gelöscht bleibt weg','Geburtstag' not in pg.inner_text('#notifList'),pg.inner_text('#notifList'))
  ok('keine Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
