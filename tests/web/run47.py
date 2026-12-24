from playwright.sync_api import sync_playwright
import http.server,threading,functools,os,time
D=os.path.join(os.path.dirname(os.path.abspath(__file__)),'site')
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8854),functools.partial(Q,directory=D));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
R=[]
def ok(n,c,x=''):R.append(bool(c));print(('PASS ' if c else 'FAIL ')+n,x if not c else '')
W=int(os.environ.get('W','1280'));H=int(os.environ.get('H','900'))
with sync_playwright() as p:
  b=p.chromium.launch();ctx=b.new_context(viewport={'width':390,'height':844},has_touch=True,is_mobile=True);pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
  pg.goto('http://127.0.0.1:8854/index.html');pg.wait_for_timeout(400)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(400)
  now=int(time.time()*1000);dow=pg.evaluate("new Date().getDay()")
  put(pg,'profiles/u-max',{'tag':'Max','avail':{str(dow):['19:00','23:00']},'color':'#ff2bd6','bnr':2});put(pg,'assign/u-max',{'role':'member'})
  put(pg,'profiles/u-tim',{'tag':'Tim','avail':{str(dow):['20:00','22:00']}});put(pg,'assign/u-tim',{'role':'member'})
  put(pg,'chat/c1',{'text':'Wer hat Lust auf Valorant heute?','by':'u-max','ch':'allgemein','t':now-5000})
  put(pg,'chat/p1',{'text':'','by':'u-max','ch':'allgemein','t':now-90000,'poll':{'q':'Pizza oder Döner?','opts':['Pizza','Döner'],'end':now-1000},'votes':{'u-max':0,'u-tim':0}})
  put(pg,'config/stickers',{'list':[{'n':'ente','img':'u-owner/ente.png'}]})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(700)
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(400)
  def swipe(x0,y0,x1,y1,sel=None):
    pg.evaluate("""([x0,y0,x1,y1,sel])=>{const t=sel?document.querySelector(sel):document.elementFromPoint(x0,y0);const mk=(x,y)=>new Touch({identifier:1,target:t,clientX:x,clientY:y});
      t.dispatchEvent(new TouchEvent('touchstart',{bubbles:true,touches:[mk(x0,y0)],changedTouches:[mk(x0,y0)]}));
      for(let i=1;i<=5;i++){const x=x0+(x1-x0)*i/5,y=y0+(y1-y0)*i/5;t.dispatchEvent(new TouchEvent('touchmove',{bubbles:true,touches:[mk(x,y)],changedTouches:[mk(x,y)]}))}
      t.dispatchEvent(new TouchEvent('touchend',{bubbles:true,touches:[],changedTouches:[mk(x1,y1)]}))}""",[x0,y0,x1,y1,sel])
  swipe(5,400,150,405);pg.wait_for_timeout(300);ok('Wischen öffnet Menü',pg.evaluate("document.getElementById('side').classList.contains('open')"))
  swipe(300,400,100,402);pg.wait_for_timeout(300);ok('Wischen schließt Menü',not pg.evaluate("document.getElementById('side').classList.contains('open')"))
  m=pg.locator('#log .msg',has_text='Valorant').first;bb=m.bounding_box()
  swipe(bb['x']+60,bb['y']+bb['height']/2,bb['x']+160,bb['y']+bb['height']/2+3,"#log .msg:has(.txt)");pg.wait_for_timeout(300)
  ok('Wischen auf Nachricht = Antworten',pg.is_visible('#replyBar'),pg.inner_text('#replyBar') if pg.is_visible('#replyBar') else '')
  # Update-Erkennung
  ok('Kein Update-Hinweis bei gleicher Version',pg.is_hidden('#updBar'))
  pg.route('**/index.html?check=*',lambda r:r.fulfill(status=200,content_type='text/html',body='<script src="js/app.js?v=999"></script>'))
  pg.evaluate("checkVersion()");pg.wait_for_timeout(500);ok('Update-Hinweis mit Versionsnummer',pg.is_visible('#updBar') and '999' in pg.inner_text('#updBar'))
  ok('keine Fehler',not errs,errs);print(sum(R),'/',len(R));b.close()
