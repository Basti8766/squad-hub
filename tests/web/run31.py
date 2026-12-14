from playwright.sync_api import sync_playwright
import http.server,threading,functools
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8836),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844});errs=[]
  ctx.add_init_script("window.__mfa={f:[{id:'f0',status:'verified'}],aal:'aal1',need:false}")
  ctx.route('https://api.pwnedpasswords.com/**',lambda r:r.fulfill(status=200,body='0000000000000000000000000000000000A:1\r\n'))
  pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8836/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(700)
  ok('Code-Abfrage beim Login','aktuellen Code' in pg.inner_text('#gBody'),pg.inner_text('#gBody'))
  pg.fill('#gMfaCode','123456');pg.click('#gMfa button');pg.wait_for_timeout(800)
  pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(400)
  ok('Ausschalten möglich (keine Pflicht)',pg.locator('#mfaOff').count()==1)
  pg.click('#mfaOff');pg.wait_for_timeout(300);ok('Ausgeschaltet → Einrichten',pg.locator('#mfaOn').count()==1)
  pg.click('#mfaOn');pg.wait_for_timeout(300);pg.fill('#mfaCode','123456');pg.click('#mfaVer button');pg.wait_for_timeout(400)
  ok('Wieder aktiv','Aktiv' in pg.inner_text('#mfaBox'),pg.inner_text('#mfaBox'))
  pg.screenshot(path='/tmp/mfa-mob.png',full_page=False)
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
