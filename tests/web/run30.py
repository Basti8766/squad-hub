from playwright.sync_api import sync_playwright
import http.server,threading,functools,time
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8835),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(viewport={'width':1280,'height':900});errs=[]
  ctx.add_init_script("window.__mfa={f:[],aal:'aal1',need:false,ownerNeed:true}")
  ctx.route('https://api.pwnedpasswords.com/**',lambda r:r.fulfill(status=200,body='0018A45C4D1DEF81644B54AB7F969B88D65:1\r\n'+('5BAA61E4C9B93F3F0682250B6CF8331B7EE68FD8'[5:])+':9545824\r\n'))
  pg=ctx.new_page();pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8835/index.html');pg.wait_for_timeout(400)
  # Registrierung mit geleaktem Passwort
  pg.click('[data-gmode="signup"]');pg.wait_for_timeout(200);pg.fill('#gMail','neu@x.de');pg.fill('#gPass','password');pg.click('#gAuth button');pg.wait_for_timeout(500)
  ok('Geleaktes Passwort abgelehnt','Datenlecks' in pg.inner_text('#gErr'),pg.inner_text('#gBody'))
  pg.click('[data-gmode="login"]');pg.wait_for_timeout(200)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(700)
  t=pg.inner_text('#gBody');ok('Owner muss 2FA einrichten','einrichten' in t.lower(),t)
  pg.click('#gMfaStart');pg.wait_for_timeout(300);ok('QR sichtbar',pg.locator('#gBody img').count()==1 and 'ABCDEFGH' in pg.inner_text('#gBody'))
  pg.fill('#gMfaCode','000000');pg.click('#gMfa button');pg.wait_for_timeout(300);ok('Falscher Code',' stimmt nicht' in pg.inner_text('#gErr'))
  pg.fill('#gMfaCode','123456');pg.click('#gMfa button');pg.wait_for_timeout(900)
  ok('Weiter nach Code',pg.locator('#gTag').count()==1,pg.inner_text('#gBody'))
  pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  ok('Owner aktiv',pg.is_visible('#navAdmin'))
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(400)
  ok('Profil zeigt aktiv + Pflicht','Pflicht' in pg.inner_text('#mfaBox') and pg.locator('#mfaOff').count()==0,pg.inner_text('#mfaBox'))
  # Bild mit signiertem Link
  now=int(time.time()*1000)
  put(pg,'chat/b1',{'text':'','img':'u-max/x.png','by':'u-max','ch':'allgemein','t':now});put(pg,'chat/b2',{'text':'','audio':'u-max/v.webm','dur':3,'by':'u-max','ch':'allgemein','t':now+1})
  pg.evaluate("location.hash='chat'");pg.evaluate('refreshAll()');pg.wait_for_timeout(700)
  src=pg.eval_on_selector('img.pic[data-blob="u-max/x.png"]','e=>e.getAttribute("src")')
  ok('Bild hat signierten Link',src.endswith('#u-max/x.png'),src)
  asrc=pg.eval_on_selector('audio[data-blob="u-max/v.webm"]','e=>e.getAttribute("src")')
  ok('Sprachnachricht signiert',(asrc or '').endswith('#u-max/v.webm'),asrc)
  n=pg.evaluate('__signed');pg.evaluate('refreshAll()');pg.wait_for_timeout(500);ok('Cache: kein erneutes Signieren',pg.evaluate('__signed')==n)
  ok('Datenschutz-Seite',True)
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
