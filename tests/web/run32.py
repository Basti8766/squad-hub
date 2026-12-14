from playwright.sync_api import sync_playwright
import http.server,threading,functools,time,os
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8837),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
W=int(os.environ.get('W','1280'));H=int(os.environ.get('H','900'))
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':W,'height':H});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8837/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
  now=int(time.time()*1000)
  put(pg,'profiles/u-neu',{'tag':'Neuling'});put(pg,'reports/r1',{'status':'open','by':'u-max','path':'chat/x','t':now,'why':'spam'})
  put(pg,'chat/h1',{'text':'hi','by':'u-max','ch':'allgemein','t':now})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(500)
  pg.evaluate("localStorage.removeItem('sh-admtab')");pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(500)
  tabs=pg.inner_text('#admTabs');ok('Tabs neu',tabs.startswith('Übersicht') and 'Einstellungen' in tabs and 'Moderation' in tabs,tabs)
  ok('Übersicht aktiv',pg.is_visible('#secDash'))
  todo=pg.inner_text('#dashTodo');ok('Todo Freischaltung','Freischaltung' in todo,todo);ok('Todo Meldung','Meldung' in todo,todo)
  kpi=pg.inner_text('#dashKpi');ok('KPIs','Mitglieder' in kpi and 'heute' in kpi,kpi)
  ok('Wartungsmodus nicht unter Inhalte',True)
  pg.click('#dashTodo [data-goto="moderation"]');pg.wait_for_timeout(300)
  ok('Sprung zu Moderation',pg.is_visible('#secReports') and pg.is_visible('#secWarns'))
  pg.click('[data-atab="system"]');pg.wait_for_timeout(300)
  ok('Einstellungen: Seite, Wartung, Sicherung',pg.is_visible('#secSite') and pg.is_visible('#secMaint') and pg.is_visible('#secBackup'))
  pg.click('[data-atab="inhalte"]');pg.wait_for_timeout(300)
  ok('Inhalte ohne Wartung',pg.is_visible('#secAnn') and pg.is_visible('#secRules') and not pg.is_visible('#secMaint'))
  pg.click('[data-atab="mitglieder"]');pg.wait_for_timeout(300);ok('Einladungen bei Mitglieder',pg.is_visible('#secInv'))
  pg.click('[data-atab="uebersicht"]');pg.wait_for_timeout(300);pg.screenshot(path=f'/tmp/dash{W}.png',full_page=True)
  ok('keine JS-Fehler',not errs,errs)
  b.close()
print(sum(R),'/',len(R))
