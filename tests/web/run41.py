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
  # Startseite
  ok('Startseite ist Standard',pg.evaluate("location.hash")in('','#','#start') and pg.is_visible('#v-start'),pg.evaluate("location.hash"))
  t=pg.inner_text('#stGrid');ok('Start: Neu im Chat','Valorant' in t,t[:300]);ok('Start: heute verfügbar','Heute verfügbar' in t and 'Max' in t)
  # Schnellsuche
  pg.keyboard.press('Control+k');pg.wait_for_timeout(200);pg.fill('#qsIn','valo');pg.wait_for_timeout(200)
  ok('Suche findet Chat',"Valorant" in pg.inner_text('#qsRes'));pg.keyboard.press('Enter');pg.wait_for_timeout(600)
  ok('Sprung in den Chat',pg.evaluate("location.hash")=='#chat' and pg.is_hidden('#qsDlg'))
  # Sticker
  pg.click('[data-emo-for="chatIn"]');pg.wait_for_timeout(200);ok('Sticker in Auswahl',pg.locator('#emojiPanel [data-stk="ente"]').count()==1)
  pg.click('#emojiPanel [data-stk="ente"]');pg.wait_for_timeout(600);ok('Sticker gesendet',pg.locator('#log img.stk').count()==1)
  # Wiki
  pg.evaluate("location.hash='wiki'");pg.wait_for_timeout(300);pg.click('#wikiNew');pg.fill('#wikiTitle','Valorant Loadouts');pg.fill('#wikiCat','Valorant');pg.fill('#wikiBody','# Angriff\n- Vandal\n- **Phantom** für Spray');pg.click('#wikiForm button:has-text("Speichern")');pg.wait_for_timeout(600)
  ok('Wiki-Seite angezeigt',pg.locator('#wikiPage h3').count()==1 and 'Phantom' in pg.inner_text('#wikiPage'))
  pg.click('[data-wikiedit]');pg.fill('#wikiBody','Neu');pg.click('#wikiForm button:has-text("Speichern")');pg.wait_for_timeout(600)
  ok('Versionsverlauf','Versionsverlauf (1)' in pg.inner_text('#wikiPage'))
  # Releases
  pg.evaluate("location.hash='spiele'");pg.wait_for_timeout(300);pg.click('[data-gtab="rel"]');pg.wait_for_timeout(200)
  pg.fill('#relTitle','GTA VI');pg.fill('#relDate',time.strftime('%Y-%m-%d',time.localtime(time.time()+5*86400)));pg.click('#relForm button');pg.wait_for_timeout(600)
  ok('Release mit Countdown','GTA VI' in pg.inner_text('#relList') and '5' in pg.inner_text('#relList .cd'),pg.inner_text('#relList')[:200])
  pg.click('[data-relfav]');pg.wait_for_timeout(300);ok('Ich warte drauf','⭐' in pg.inner_text('#relList'))
  # Sessions
  pg.click('[data-gtab="ses"]');pg.wait_for_timeout(300);pg.fill('#sesGame','Valorant');pg.click('[data-seswith="u-max"]');pg.fill('#sesResult','3 Siege');pg.fill('#sesDur','90');pg.click('#sesForm button:has-text("Eintragen")');pg.wait_for_timeout(600)
  t=pg.inner_text('#gtSes');ok('Session + Statistik','3 Siege' in t and '1 h 30 min' in t and 'Valorant' in pg.inner_text('#sesTop'),t[:300])
  # Wann zocken wir
  pg.evaluate("location.hash='kalender'");pg.wait_for_timeout(300);pg.click('#wzBox summary');pg.wait_for_timeout(300)
  t=pg.inner_text('#wzList');ok('Wann zocken wir','20:00–22:00' in t and 'Max' in t,t[:300])
  pg.click('[data-wzev]');pg.wait_for_timeout(200);ok('Termin vorausgefüllt',pg.input_value('#evTime')=='20:00' and pg.is_visible('#evForm'))
  # Umfrage-Archiv
  pg.evaluate("location.hash='statistik'");pg.wait_for_timeout(300);pg.click('#paLoad');pg.wait_for_timeout(500)
  t=pg.inner_text('#paList');ok('Umfrage-Archiv','Pizza oder Döner' in t and '🏆 Pizza' in t,t[:300])
  # Lesezeichen-Ordner
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300);pg.evaluate("document.querySelector('#m-c1 [data-bm]')?.click()");pg.wait_for_timeout(300)
  pg.evaluate("location.hash='lesezeichen'");pg.wait_for_timeout(300)
  pg.once('dialog',lambda d:d.accept('Lustig'));pg.click('#bmNewF');pg.wait_for_timeout(300)
  ok('Leerer Ordner erklärt','noch nichts' in pg.inner_text('#bmList'));pg.click('[data-bmf=""]');pg.wait_for_timeout(200);pg.select_option('[data-bmmove]','Lustig');pg.wait_for_timeout(300)
  ok('Ordner mit Lesezeichen','Lustig (1)' in pg.inner_text('#bmFolders'),pg.inner_text('#bmFolders'))
  # Banner, Farbe, Erfolge
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(800)
  ok('Banner im Profil',pg.locator('#profView .pban').count()==1)
  ok('Erfolge-Übersicht','Erfolge:' in pg.inner_text('#profView'),pg.inner_text('#profView')[:300])
  # Farbthemen
  for i in range(3):pg.evaluate("document.querySelector('#themeBtn').click()");pg.wait_for_timeout(100)
  print('QS sichtbar ohne Menü:',pg.evaluate("[...document.querySelectorAll('[data-qs]')].some(b=>b.offsetParent)"))
  ok('Thema Neon',pg.evaluate("document.documentElement.dataset.theme")=='neon',pg.evaluate("document.documentElement.dataset.theme"))
  # Töne
  pg.evaluate("location.hash='einstellungen'");pg.wait_for_timeout(400)
  ok('Ton-Auswahl',pg.locator('#sndTone option').count()==6)
  pg.select_option('#sndKey','u:u-max');pg.select_option('#sndKeyTone','quack');pg.click('#sndAdd');pg.wait_for_timeout(300)
  ok('Eigener Ton für Max','Max' in pg.inner_text('#sndRules') and 'Quak' in pg.inner_text('#sndRules'))
  pg.screenshot(path=f'/tmp/new-{W}.png')
  pg.evaluate("location.hash='start'");pg.wait_for_timeout(400);pg.screenshot(path=f'/tmp/start-{W}.png',full_page=True)
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
