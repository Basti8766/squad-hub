from playwright.sync_api import sync_playwright
import http.server,threading,functools,os,time
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8853),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
W=int(os.environ.get('W','1280'));H=int(os.environ.get('H','900'))
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':W,'height':H});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8853/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(400)
  now=int(time.time()*1000);dow=pg.evaluate("new Date().getDay()")
  put(pg,'profiles/u-max',{'tag':'Max','avail':{str(dow):['19:00','23:00']},'color':'#ff2bd6','bnr':2});put(pg,'assign/u-max',{'role':'member'})
  put(pg,'profiles/u-tim',{'tag':'Tim','avail':{str(dow):['20:00','22:00']}});put(pg,'assign/u-tim',{'role':'member'})
  put(pg,'chat/c1',{'text':'Wer hat Lust auf Valorant heute?','by':'u-max','ch':'allgemein','t':now-5000})
  put(pg,'chat/p1',{'text':'','by':'u-max','ch':'allgemein','t':now-90000,'poll':{'q':'Pizza oder Döner?','opts':['Pizza','Döner'],'end':now-1000},'votes':{'u-max':0,'u-tim':0}})
  put(pg,'config/stickers',{'list':[{'n':'ente','img':'u-owner/ente.png'}]})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(700)
  # Mini-Spiele
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300)
  pg.fill('#chatIn','/ttt @Max');pg.press('#chatIn','Enter');pg.wait_for_timeout(800)
  ok('Tic-Tac-Toe gestartet',pg.locator('#log .game .ttt button').count()==9 and 'Max' in pg.inner_text('#log .game'))
  pg.click('#log .game .ttt button >> nth=4');pg.wait_for_timeout(700)
  ok('Zug gesetzt','❌' in pg.inner_text('#log .game .ttt') and 'Max ist dran' in pg.inner_text('#log .game'),pg.inner_text('#log .game')[:200])
  pg.fill('#chatIn','/quiz');pg.press('#chatIn','Enter');pg.wait_for_timeout(800)
  q=pg.locator('#log .game').last;ok('Quiz gestartet','Pac-Man' in q.inner_text())
  q.locator('.qz button >> nth=1').click();pg.wait_for_timeout(700);ok('Quiz gewonnen','richtig geantwortet' in pg.locator('#log .game').last.inner_text())
  pg.fill('#chatIn','/ssp');pg.press('#chatIn','Enter');pg.wait_for_timeout(800)
  pg.locator('#log .game').last.locator('[data-v="r"]').click();pg.wait_for_timeout(700);ok('SSP gewählt','Du hast gewählt' in pg.locator('#log .game').last.inner_text())
  # Persönlich anpinnen + Übersetzen
  m=pg.locator('#log .msg',has_text='Valorant').first;m.hover();m.locator('[data-more]').first.click();pg.wait_for_timeout(200)
  m.locator('[data-mypin]').click();pg.wait_for_timeout(400);ok('Für mich angepinnt',pg.is_visible('#myPins') and 'angepinnt (1)' in pg.inner_text('#myPins'))
  m.locator('[data-more]').first.click();pg.wait_for_timeout(200);m.locator('[data-tr]').click();pg.wait_for_timeout(2500);ok('Übersetzen-Box',m.locator('.trbox').count()==1)
  # Geheime Nachricht
  put(pg,'inbox/u-owner/m/b1',{'from':'u-max','to':'u-owner','text':'Das Passwort ist Ente','burn':True,'t':int(time.time()*1000)})
  pg.evaluate("refreshAll()");pg.wait_for_timeout(600);pg.evaluate("location.hash='nachrichten'");pg.wait_for_timeout(400);pg.click('[data-peer="u-max"]');pg.wait_for_timeout(500)
  ok('Geheim verdeckt','Passwort' not in pg.inner_text('#dmLog') and pg.locator('[data-burn]').count()==1)
  ok('Vorschau verrät nichts','Passwort' not in pg.inner_text('#dmList'))
  pg.click('[data-burn]');pg.wait_for_timeout(500);ok('Geheim lesbar','Passwort' in pg.inner_text('#dmLog') and 'Verschwindet' in pg.inner_text('#dmLog'))
  pg.wait_for_timeout(21500);ok('Geheim gelöscht','Passwort' not in pg.inner_text('#dmLog'),pg.inner_text('#dmLog')[-150:])
  pg.click('#dmBurn');pg.fill('#dmIn','Nur für dich');pg.click('#dmForm button:not([type])');pg.wait_for_timeout(600)
  ok('Geheim gesendet','Geheim' in pg.inner_text('#dmLog') and 'Nur für dich' in pg.inner_text('#dmLog'))
  # Heatmap
  pg.evaluate("location.hash='statistik'");pg.wait_for_timeout(300);pg.click('#heatLoad');pg.wait_for_timeout(500)
  ok('Heatmap',pg.locator('#heat .hc').count()==168 and 'Am aktivsten' in pg.inner_text('#heat'))
  # Vergleich + Streak
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(500);pg.click('[data-cmp]');pg.wait_for_timeout(800)
  ok('Vergleich',pg.locator('#profCmp table.cmp').count()==1 and 'Level' in pg.inner_text('#profCmp'))
  pg.evaluate("location.hash='spieler-u-owner'");pg.wait_for_timeout(500);ok('Login-Serie','in Folge' in pg.inner_text('#profView'),pg.inner_text('#profView')[:300])
  # Rahmen-Auswahl
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(400);ok('Rahmen-Auswahl',pg.locator('#pFrame option').count()==7);ok('Owner hat alle Rahmen',pg.locator('#pFrame option:disabled').count()==0 and 'alle Rahmen' in pg.inner_text('#pFrameInfo'),pg.inner_text('#pFrameInfo'))
  # Tour
  pg.evaluate("localStorage.removeItem('sh-tour-off')");pg.evaluate("location.hash='einstellungen'");pg.wait_for_timeout(300);pg.click('#tourAgain');pg.wait_for_timeout(300);ok('Tour offen',pg.is_visible('#tourDlg'))
  for i in range(5):pg.click('#tourNext');pg.wait_for_timeout(150)
  ok('Tour letzter Schritt','Los geht' in pg.inner_text('#tourNext'));pg.click('#tourNext');pg.wait_for_timeout(200);ok('Tour zu',pg.is_hidden('#tourDlg'))
  ok('keine Fehler',not errs,errs);print(sum(R),'/',len(R));b.close()
