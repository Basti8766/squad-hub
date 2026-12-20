from playwright.sync_api import sync_playwright
import http.server,threading,functools,os,time
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8847),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
W=int(os.environ.get('W','1280'));H=int(os.environ.get('H','900'))
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':W,'height':H});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8847/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(400)
  
  put(pg,'profiles/u-max',{'tag':'Max','color':'#ff2bd6','bnr':2});put(pg,'assign/u-max',{'role':'member'})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(500)
  pg.goto('http://127.0.0.1:8847/index.html#members');pg.wait_for_timeout(800)
  ok('Banner in Mitgliederliste',pg.locator('#members .mban').count()==1)
  pg.screenshot(path='/tmp/m.png')
  pg.goto('http://127.0.0.1:8847/index.html#profil');pg.wait_for_timeout(800)
  ok('ohne Banner keine Vorschau',pg.is_hidden('#pBnPrev'))
  pg.evaluate("document.querySelector('#pBnrs [data-bnr=\"3\"]').click()");pg.wait_for_timeout(200)
  print(pg.evaluate("(()=>{const v=document.getElementById('pBnPrev');return [v.hidden,v.style.background,v.getBoundingClientRect().height,getComputedStyle(v).display,v.closest('[hidden]')?.id]})()"))
  ok('Vorschau im Profil',pg.is_visible('#pBnPrev'))
  ok('Datum passt in Breite',pg.evaluate("(()=>{const f=document.getElementById('pForm').getBoundingClientRect(),i=document.getElementById('pAwayUntil');i.closest('label').hidden=false;const r=i.getBoundingClientRect();return r.right<=f.right+0.5})()"))
  pg.screenshot(path='/tmp/p.png')
  ok('keine Fehler',not errs,errs);print(sum(R),'/',len(R));b.close()
