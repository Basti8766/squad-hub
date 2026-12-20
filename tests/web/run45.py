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
  now=int(time.time()*1000);dow=pg.evaluate("new Date().getDay()")
  put(pg,'profiles/u-max',{'tag':'Max','avail':{str(dow):['19:00','23:00']},'color':'#ff2bd6','bnr':2});put(pg,'assign/u-max',{'role':'member'})
  put(pg,'profiles/u-tim',{'tag':'Tim','avail':{str(dow):['20:00','22:00']}});put(pg,'assign/u-tim',{'role':'member'})
  put(pg,'chat/c1',{'text':'Wer hat Lust auf Valorant heute?','by':'u-max','ch':'allgemein','t':now-5000})
  put(pg,'chat/p1',{'text':'','by':'u-max','ch':'allgemein','t':now-90000,'poll':{'q':'Pizza oder Döner?','opts':['Pizza','Döner'],'end':now-1000},'votes':{'u-max':0,'u-tim':0}})
  put(pg,'config/stickers',{'list':[{'n':'ente','img':'u-owner/ente.png'}]})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(700)
  pg.evaluate("location.hash='spiele'");pg.wait_for_timeout(300)
  # Wunschliste
  pg.click('[data-gtab="wish"]');pg.wait_for_timeout(200);pg.fill('#wishGame','Helldivers 2');pg.click('#wishForm button');pg.wait_for_timeout(500)
  ok('Wunsch eingetragen','Helldivers 2' in pg.inner_text('#wishList') and '1 will' in pg.inner_text('#wishList'),pg.inner_text('#wishList')[:200])
  pg.click('[data-wish]');pg.wait_for_timeout(400);ok('Wunsch zurückziehen','0 wollen' in pg.inner_text('#wishList'))
  # Clips
  pg.click('[data-gtab="clips"]');pg.wait_for_timeout(200);pg.fill('#clipUrl','https://youtu.be/dQw4w9WgXcQ');pg.fill('#clipTitle','Clutch');pg.click('#clipForm button');pg.wait_for_timeout(500)
  ok('Clip mit Vorschau',pg.locator('#clipList img[src*="dQw4w9WgXcQ"]').count()==1)
  pg.click('#clipList [data-v="4"]');pg.wait_for_timeout(400);ok('Clip bewertet','4.0 (1)' in pg.inner_text('#clipList'))
  # To-dos
  pg.click('[data-gtab="todo"]');pg.wait_for_timeout(200);pg.fill('#todoGame','Minecraft');pg.fill('#todoText','Nether-Portal bauen');pg.click('#todoForm button');pg.wait_for_timeout(500)
  ok('To-do angelegt','Nether-Portal' in pg.inner_text('#todoList'))
  pg.click('#todoList [data-todo]');pg.wait_for_timeout(400);ok('To-do erledigt ausgeblendet','Nether-Portal' not in pg.inner_text('#todoList'))
  pg.check('#todoDone');pg.wait_for_timeout(200);ok('Erledigte zeigen','1/1 erledigt' in pg.inner_text('#todoList'))
  # Server
  pg.click('[data-gtab="srv"]');pg.wait_for_timeout(200);pg.fill('#srvName','MC Survival');pg.fill('#srvAddr','mc.example.de:25565');pg.fill('#srvPw','geheim');pg.fill('#srvInfo','Version 1.21, keine Mods');pg.click('#srvForm button:has-text("Speichern")');pg.wait_for_timeout(500)
  ok('Server angezeigt','mc.example.de' in pg.inner_text('#srvList') and pg.locator('#srvList .pwblur').count()==1)
  pg.click('[data-srved]');pg.fill('#srvName','MC Creative');pg.click('#srvForm button:has-text("Speichern")');pg.wait_for_timeout(500);ok('Server bearbeitet','MC Creative' in pg.inner_text('#srvList'))
  # Countdown auf Start
  pg.evaluate("location.hash='start'");pg.wait_for_timeout(300);pg.click('#cdAddBtn');pg.fill('#cdTitle','LAN-Party')
  pg.fill('#cdAt',time.strftime('%Y-%m-%dT%H:%M',time.localtime(time.time()+12*86400+3600)));pg.click('#cdForm button:has-text("Speichern")');pg.wait_for_timeout(500)
  t=pg.inner_text('#stGrid');ok('Countdown','LAN-Party' in t and '12' in t and 'Tage' in t,t[:200])
  ok('Countdown-Formular zu',pg.is_hidden('#cdForm'));pg.screenshot(path='/tmp/s_start.png')
  # Pinnwand + Jubiläum
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(400);pg.fill('#wallText','GG gestern!');pg.click('#wallForm button');pg.wait_for_timeout(500)
  ok('Pinnwand-Eintrag','GG gestern!' in pg.inner_text('#profWall'))
  # Bot + Rollenfarbe
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300);pg.fill('#chatIn','/würfeln 20');pg.press('#chatIn','Enter');pg.wait_for_timeout(800)
  ok('Bot würfelt','würfelt' in pg.inner_text('#log') and 'W20' in pg.inner_text('#log'),pg.inner_text('#log')[-200:])
  pg.fill('#chatIn','/münze');pg.press('#chatIn','Enter');pg.wait_for_timeout(800);ok('Bot Münze','Münze' in pg.inner_text('#log'))
  ok('Rollenfarbe am Namen',pg.locator('#log .msg .nml[style*="color"]').count()>=1)
  # Erwähnungen
  put(pg,'chat/men1',{'text':'@Basti kommst du?','by':'u-max','ch':'allgemein','t':int(time.time()*1000),'men':['u-owner']})
  pg.evaluate("location.hash='erwaehnungen'");pg.wait_for_timeout(600);ok('Erwähnung gelistet','kommst du' in pg.inner_text('#menList'),pg.inner_text('#menList')[:200])
  pg.click('[data-mengo]');pg.wait_for_timeout(500);ok('Sprung zur Nachricht',pg.evaluate("location.hash")=='#chat')
  # Deko
  ok('Deko-Knopf passt zur Saison',pg.evaluate("!!seasonNow()===!document.getElementById('seasonBtn').hidden"))
  # Rechte-Gruppen
  ok('keine Fehler',not errs,errs);print(sum(R),'/',len(R));b.close()
