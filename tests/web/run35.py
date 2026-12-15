from playwright.sync_api import sync_playwright
import http.server,threading,functools,time,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8841),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(**{k:v for k,v in p.devices['iPhone 13'].items() if k!='default_browser_type'})
  def slow(r):time.sleep(0.8);r.continue_()
  ctx.route('**/big.png*',slow)
  pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.add_init_script("document.addEventListener('DOMContentLoaded',()=>{const s=document.createElement('style');s.textContent='*{overflow-anchor:none!important}';document.head.append(s)})")  # wie Safari: kein Scroll-Anchoring
  pg.add_init_script("window.__signUrl=p=>'/big.png?'+encodeURIComponent(p)")
  pg.goto('http://127.0.0.1:8841/index.html');pg.wait_for_timeout(500)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.tap('#gAuth button');pg.wait_for_timeout(700);pg.fill('#gTag','Basti');pg.tap('#gForm button');pg.wait_for_timeout(700);pg.tap('#gEnter');pg.wait_for_timeout(400)
  now=int(time.time()*1000)
  for i in range(4):put(pg,f'chat/i{i}',{'text':'','img':f'u-max/{i}.png','by':'u-max','ch':'allgemein','t':now-100000+i*1000})
  for i in range(3):put(pg,f'chat/t{i}',{'text':f'Neueste {i}','by':'u-max','ch':'allgemein','t':now-1000+i})
  put(pg,'inbox/u-max/m/d1',{'from':'u-max','to':'u-max','t':now,'text':'x'})
  pg.evaluate("location.hash='mitglieder'");pg.evaluate('refreshAll()');pg.wait_for_timeout(600)
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(3500)
  st=pg.evaluate("(()=>{const l=document.querySelector('#log');return [l.scrollHeight,l.scrollTop,l.clientHeight]})()")
  ok('Chat steht unten nach Bild-Laden',st[0]-st[1]-st[2]<5,st)
  ok('Bilder geladen',pg.evaluate("[...document.querySelectorAll('#log img.pic')].every(i=>i.naturalWidth>100)"))
  pg.evaluate("document.querySelector('#log').scrollTop=0");pg.wait_for_timeout(200)
  pg.evaluate("location.hash='mitglieder'");pg.wait_for_timeout(300);pg.evaluate("location.hash='chat'");pg.wait_for_timeout(800)
  st=pg.evaluate("(()=>{const l=document.querySelector('#log');return [l.scrollHeight,l.scrollTop,l.clientHeight]})()")
  ok('Beim Wiederöffnen unten',st[0]-st[1]-st[2]<5,st)
  ok('keine Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
