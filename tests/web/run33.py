from playwright.sync_api import sync_playwright
import http.server,threading,functools,time,sys
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8839),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
eng=sys.argv[1] if len(sys.argv)>1 else 'chromium'
with sync_playwright() as p:
  bt=getattr(p,eng);b=bt.launch()
  dev=p.devices['iPhone 13']
  if eng!='webkit':dev={k:v for k,v in dev.items() if k!='default_browser_type'}
  ctx=b.new_context(**dev);pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and errs.append(m.text))
  pg.goto('http://127.0.0.1:8839/index.html');pg.wait_for_timeout(500)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.tap('#gAuth button');pg.wait_for_timeout(700);pg.fill('#gTag','Basti');pg.tap('#gForm button');pg.wait_for_timeout(700);pg.tap('#gEnter');pg.wait_for_timeout(400)
  now=int(time.time()*1000)
  put(pg,'events/e1',{'title':'Zocken','by':'u-max','t':now-5000,'start':now+86400000})
  put(pg,'events/e2',{'title':'Raid','by':'u-max','t':now-4000,'start':now+2*86400000})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(700)
  pg.evaluate("location.hash='benachrichtigungen'");pg.wait_for_timeout(600)
  n0=pg.locator('#notifList .nitem.unread').count();ok('ungelesen vorhanden',n0>=2,n0)
  pg.tap('#notifAll');pg.wait_for_timeout(2500)
  n1=pg.locator('#notifList .nitem.unread').count();ok('Alle gelesen',n1==0,n1)
  pg.evaluate('refreshAll()');pg.wait_for_timeout(800)
  n2=pg.locator('#notifList .nitem.unread').count();ok('bleibt gelesen nach Neuladen',n2==0,n2)
  c0=pg.locator('#notifList .nitemw').count();pg.tap('#notifList .nx >> nth=0');pg.wait_for_timeout(1500)
  c1=pg.locator('#notifList .nitemw').count();ok('Löschen',c1==c0-1,(c0,c1))
  pg.evaluate('refreshAll()');pg.wait_for_timeout(800);c2=pg.locator('#notifList .nitemw').count();ok('bleibt gelöscht',c2==c1,(c1,c2))
  pg.screenshot(path='/tmp/notif.png')
  ok('keine Fehler',not errs,errs)
  b.close()
print(eng,sum(R),'/',len(R))
