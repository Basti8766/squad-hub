from playwright.sync_api import sync_playwright
import http.server,threading,functools,os
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8842),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
def login(pg):
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(700)
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844});errs=[]
  ctx.add_init_script("const S=sessionStorage;window.__mfa=JSON.parse(S.getItem('mfa')||'null')||{f:[{id:'f0',status:'verified'}],aal:'aal1',need:false};window.__dev=JSON.parse(S.getItem('dev')||'null')||{list:[],cur:null};addEventListener('pagehide',()=>{S.setItem('mfa',JSON.stringify(window.__mfa));S.setItem('dev',JSON.stringify(window.__dev))})")
  pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8842/index.html');pg.wait_for_timeout(400);login(pg)
  ok('Code-Abfrage mit Häkchen',pg.locator('#gMfaRem').is_checked())
  pg.fill('#gMfaCode','123456');pg.click('#gMfa button');pg.wait_for_timeout(900)
  tok=pg.evaluate("Object.keys(localStorage).filter(k=>k.startsWith('sh-dev-')).length");ok('Gerät gemerkt',tok==1,tok)
  pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(700)
  t=pg.inner_text('#mfaBox');ok('Geräteliste','dieses Gerät' in t and 'Chrome' in t,t)
  # neu anmelden (aal1), gemerktes Gerät -> kein Code
  pg.evaluate("window.__mfa.aal='aal1'");pg.evaluate("sessionStorage.removeItem('sh-entered')")
  pg.evaluate("document.querySelector('#logoutBtn').click()");pg.wait_for_timeout(900);login(pg)
  ok('Kein Code dank gemerktem Gerät',pg.locator('#gMfaCode').count()==0,pg.inner_text('#gBody')[:200]);print('GATE:',pg.inner_text('#gBody')[:150].replace(chr(10),' '))
  if pg.locator('#gTag').count():pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600)
  if pg.locator('#gEnter').count():pg.click('#gEnter');pg.wait_for_timeout(300)
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(600)
  pg.click('[data-devdel]');pg.wait_for_timeout(100);pg.click('[data-devdel]');pg.wait_for_timeout(700)
  ok('Gerät entfernt','Keine' in pg.inner_text('#mfaBox'),pg.inner_text('#mfaBox'))
  pg.evaluate("window.__mfa.aal='aal1'");pg.evaluate("document.querySelector('#logoutBtn').click()");pg.wait_for_timeout(900);login(pg)
  ok('Danach wieder Code nötig',pg.locator('#gMfaCode').count()==1)
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
