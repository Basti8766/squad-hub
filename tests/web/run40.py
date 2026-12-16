from playwright.sync_api import sync_playwright
import http.server,threading,functools,os,time
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8846),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':390,'height':844});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8846/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  put(pg,'chat/a',{'text':'hallo','by':'u-max','ch':'allgemein','t':int(time.time()*1000)});put(pg,'profiles/u-max',{'tag':'Max'});pg.evaluate('refreshAll()');pg.wait_for_timeout(500)
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(400)
  pg.click('[data-emo-for="chatIn"]');pg.wait_for_timeout(200)
  ok('Ente zuerst in Emoji-Auswahl',pg.eval_on_selector('#emojiPanel button[data-emo]:not([aria-label^=":"])','e=>e.textContent')=='🦆')
  pg.click('#emojiPanel button:has-text("🦆")');ok('Ente ins Eingabefeld','🦆' in pg.input_value('#chatIn'))
  pg.evaluate("document.querySelector('#m-a [data-rxo]').click()");pg.wait_for_timeout(200)
  ok('Ente als Reaktion',pg.locator('#m-a .pick [data-rx="🦆"]').count()==1)
  pg.evaluate("document.querySelector('#m-a .pick [data-rx=\"🦆\"]').click()");pg.wait_for_timeout(500)
  ok('Reaktion gesetzt','🦆 1' in pg.inner_text('#m-a'))
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
