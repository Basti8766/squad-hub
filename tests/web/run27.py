from playwright.sync_api import sync_playwright
import http.server,threading,functools,time
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8832),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
with sync_playwright() as p:
  b=p.chromium.launch();pg=b.new_page(viewport={'width':1280,'height':900});errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.add_init_script("window.SEED_OWNER=1");pg.goto('http://127.0.0.1:8832/index.html');pg.wait_for_timeout(400)
  A={k:True for k in ['chat_read','chat_write','moderate','edit_others','warn','timeout','remove_members','assign_roles','manage_roles','members_view','modnotes']}
  put(pg,'config/roles',{'def':'member','roles':[{'id':'co','name':'Co-Admin','color':'#f00','perms':A},{'id':'mod','name':'Moderator','color':'#0f0','perms':A},{'id':'member','name':'Mitglied','color':'#00f','perms':{'chat_read':True,'chat_write':True,'members_view':True}}]})
  put(pg,'assign/u-new',{'role':'mod'});put(pg,'assign/u-max',{'role':'co'});put(pg,'profiles/u-low',{'tag':'Low'});put(pg,'assign/u-low',{'role':'member'})
  pg.fill('#gMail','neu@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(800);pg.fill('#gTag','Moddy');pg.click('#gForm button');pg.wait_for_timeout(800)
  if pg.is_visible('#gEnter'):pg.click('#gEnter');pg.wait_for_timeout(300)
  if pg.is_visible('#gRules'):pg.click('#gRules button')
  pg.evaluate("location.hash='spieler-u-max'");pg.wait_for_timeout(500);t=pg.inner_text('#profView')
  ok('Co-Admin: keine Mod-Knöpfe','Verwarnen' not in t and 'Timeout' not in t and 'entfernen' not in t,t[:200])
  pg.evaluate("location.hash='spieler-u-low'");pg.wait_for_timeout(500);t=pg.inner_text('#profView')
  ok('Mitglied: Mod-Knöpfe da','Verwarnen' in t and 'Timeout' in t,t[:200])
  pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(400);pg.click('[data-atab="mitglieder"]');pg.wait_for_timeout(200)
  ok('Rollen-Auswahl Co gesperrt',pg.locator('select[data-a="u-max"]').is_disabled())
  ok('Mitglied: Co/Mod-Option gesperrt',pg.locator('select[data-a="u-low"] option[value="co"]').is_disabled() and pg.locator('select[data-a="u-low"] option[value="mod"]').is_disabled() and not pg.locator('select[data-a="u-low"] option[value="member"]').is_disabled())
  pg.click('[data-atab="rollen"]');pg.wait_for_timeout(200)
  ok('Rollen Co+Mod gesperrt',pg.locator('#roles [data-r="co"].locked').count()==1 and pg.locator('#roles [data-r="mod"].locked').count()==1 and pg.locator('#roles [data-r="member"].locked').count()==0)
  pg.screenshot(path='b13-roles.png');print('errors',errs);print(sum(R),'/',len(R));b.close()
