import os
from playwright.sync_api import sync_playwright
import http.server,threading,functools,time
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8812),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
def get(pg,path):return pg.evaluate("p=>__store[p]?.data||null",path)
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x)
def nav(pg):return [a.inner_text().strip() for a in pg.locator('#nav a').all() if a.is_visible()]
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8812/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  put(pg,'config/roles',{'def':'guest','roles':[{'id':'member','name':'Mitglied','perms':{'chat_read':True,'chat_write':True,'forum_read':True,'members_view':True,'games_view':True,'dm':True}},{'id':'guest','name':'Gast','perms':{'chat_read':True,'forum_read':True}}]})
  put(pg,'config/channels',{'list':[{'id':'allgemein','name':'allgemein','roles':[]},{'id':'intern','name':'intern','roles':['member']}]})
  put(pg,'assign/u-max',{'role':'guest'});pg.evaluate('refreshAll()');pg.wait_for_timeout(700)
  n=nav(pg);ok('Admin sieht alles',all(x in ' '.join(n) for x in ['Spiele','Statistik','Lesezeichen','Kalender']),n)
  # Ansicht als
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(400)
  pg.click('[data-viewas]');pg.wait_for_timeout(500)
  n=nav(pg);ok('Ansicht als Gast: Menü',('Spiele' not in ' '.join(n) and 'Mitglieder' not in ' '.join(n) and 'Statistik' not in ' '.join(n) and 'Verwaltung' not in ' '.join(n) and 'Chat' in ' '.join(n)),n)
  ok('Balken',pg.is_visible('#viewBar') and 'Max' in pg.inner_text('#viewBar'),pg.inner_text('#viewBar'))
  ok('Gast sieht nur allgemein',pg.locator('#chbar [data-ch]').count()<=1 and 'intern' not in pg.inner_text('#chbar') if pg.is_visible('#chbar') else True)
  ok('Gast kein Eingabefeld',not pg.is_visible('#chatForm'))
  pg.evaluate("location.hash='spiele'");pg.wait_for_timeout(300);ok('Spiele umgeleitet',pg.evaluate("location.hash")=='#spiele' and not pg.is_visible('#v-spiele'))
  put(pg,'assign/u-max',{'role':'member'});pg.evaluate('refreshAll()');pg.wait_for_timeout(600)
  n=nav(pg);ok('Als Mitglied: Spiele ja, Statistik nein','Spiele' in ' '.join(n) and 'Statistik' not in ' '.join(n),n)
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300)
  cnt=len(pg.evaluate("Object.keys(__store)"));pg.fill('#chatIn','sollte nicht gehen');pg.click('#chatSend');pg.wait_for_timeout(500)
  ok('Vorschau speichert nichts',len(pg.evaluate("Object.values(__store).filter(r=>r.data?.text==='sollte nicht gehen')"))==0)
  pg.screenshot(path='b10-viewas.png')
  pg.click('#viewEnd');pg.wait_for_timeout(500);n=nav(pg);ok('Beendet',not pg.is_visible('#viewBar') and 'Verwaltung' in ' '.join(n),n)
  # Profil bearbeiten
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(400);pg.click('[data-editprof]');pg.wait_for_timeout(400)
  ok('Formular für Max',pg.input_value('#pTag')=='Max' and 'Max' in pg.inner_text('#pHead'),pg.inner_text('#pHead'))
  ok('Eigene Einstellungen ausgeblendet',not pg.is_visible('#prRcpt'))
  pg.fill('#pBio','Bearbeitet vom Owner');pg.click('#pForm button[type=submit], #pForm button:not([type])');pg.wait_for_timeout(500)
  ok('Profil von Max gespeichert',(get(pg,'profiles/u-max') or {}).get('bio')=='Bearbeitet vom Owner' and (get(pg,'profiles/u-owner') or {}).get('bio')!='Bearbeitet vom Owner')
  pg.click('#pBack');pg.wait_for_timeout(300);pg.evaluate("location.hash='profil'");pg.wait_for_timeout(300)
  ok('Zurück zum eigenen Profil',pg.input_value('#pTag')=='Basti' and pg.inner_text('#pHead')=='Mein Profil')
  # Zuschneiden
  pg.set_input_files('#pAvIn',os.path.join(os.path.dirname(os.path.abspath(__file__)),'fixtures','wide.png'));pg.wait_for_timeout(500)
  ok('Zuschneide-Fenster',pg.is_visible('#cropDlg'))
  box=pg.locator('#cropCv').bounding_box();pg.mouse.move(box['x']+200,box['y']+160);pg.mouse.down();pg.mouse.move(box['x']+60,box['y']+160,steps=5);pg.mouse.up()
  pg.locator('#cropZoom').fill('2');pg.wait_for_timeout(100);pg.screenshot(path='b10-crop.png')
  pg.click('#cropOk');pg.wait_for_timeout(1500)
  up=pg.evaluate('window.__up');ok('Zugeschnitten hochgeladen',not pg.is_visible('#cropDlg') and up and up['type'] in ('image/webp','image/jpeg'),up)
  pg.set_input_files('#pAvIn',os.path.join(os.path.dirname(os.path.abspath(__file__)),'fixtures','wide.png'));pg.wait_for_timeout(400);pg.evaluate('window.__up=null');pg.click('#cropNo');pg.wait_for_timeout(500)
  ok('Abbrechen lädt nicht hoch',pg.evaluate('window.__up') is None)
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(300)
  ok('Passwort-Karte',pg.is_visible('#pwForm'),pg.inner_text('#pwHead'))
  pg.fill('#pwNew','Ente-Squad-7Qz!Rk2');pg.fill('#pwNew2','Ente-Squad-7Qz!Rk3')
  if pg.is_visible('#pwOld'):pg.fill('#pwOld','alt12345')
  pg.click('#pwBtn');pg.wait_for_timeout(300);ok('Ungleich erkannt','nicht gleich' in pg.inner_text('#pwMsg'))
  pg.fill('#pwNew2','Ente-Squad-7Qz!Rk2');pg.click('#pwBtn');pg.wait_for_timeout(500);ok('Passwort gespeichert','gespeichert' in pg.inner_text('#pwMsg'),pg.inner_text('#pwMsg'))
  print('errors',errs);print(sum(R),'/',len(R))
  b.close()
