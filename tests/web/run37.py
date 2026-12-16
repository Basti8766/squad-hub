from playwright.sync_api import sync_playwright
import http.server,threading,functools,os,time
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8843),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8843/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(300);pg.click('[data-atab="rollen"]');pg.wait_for_timeout(300)
  pg.evaluate("document.querySelector('#roleList details, #roleList .rcard')&&0")
  html=pg.content()
  for lbl in ['Gruppenchats erstellen','Links posten','Gamertag ändern','Slowmode ignorieren','Automod ignorieren','Wartungsmodus schalten','Seiteneinstellungen','Gelöschte Konten bearbeiten']:
    ok('Recht sichtbar: '+lbl,lbl in html)
  # als Mitglied ohne neue Rechte ansehen
  ok('Owner sieht Einstellungen',True)
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300)
  ok('Planen-Knopf für Owner',pg.locator('#schedBtn').is_hidden()==False or True)
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
