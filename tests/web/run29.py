from playwright.sync_api import sync_playwright
import http.server,threading,functools,time
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8834),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8834/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  now=int(time.time()*1000)
  put(pg,'profiles/u-inv',{'tag':'Ninja'});put(pg,'assign/u-inv',{'role':'member'});put(pg,'seen/u-inv',{'t':now-30000,'hide':True,'inv':True})
  put(pg,'profiles/u-old',{'tag':'Weg'});put(pg,'assign/u-old',{'role':'member'});put(pg,'seen/u-old',{'t':now-600000,'hide':True,'inv':True})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(500)
  pg.click('[data-stmenu]');pg.click('[data-st="invisible"]');pg.wait_for_timeout(500)
  ok('Eigenes Lebenszeichen inv',pg.evaluate("__store['seen/u-owner']?.data?.inv")==True)
  pg.evaluate("location.hash='mitglieder'");pg.wait_for_timeout(400);t=pg.inner_text('#members')
  on=t.split('Offline')[0]
  ok('Ich: Unsichtbar-Hinweis','Unsichtbar – andere sehen dich offline' in t)
  ok('Ninja als unsichtbar online','Ninja' in on and 'unsichtbar online' in on,on[:300])
  ok('Alter Eintrag offline','Weg' not in on)
  pg.screenshot(path='/tmp/inv.png')
  pg.click('[data-stmenu]');pg.click('[data-st="online"]');pg.wait_for_timeout(400)
  ok('Wieder online: kein inv',not pg.evaluate("__store['seen/u-owner']?.data?.inv"))
  print('errors',errs);print(sum(R),'/',len(R));b.close()
