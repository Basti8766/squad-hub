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
  views=pg.evaluate("[...document.querySelectorAll('[id^=v-]')].map(e=>e.id.slice(2))")
  for v in views:
    pg.evaluate(f"location.hash='#{v}'");pg.wait_for_timeout(350)
    bad=pg.evaluate('''(()=>{const W=document.documentElement.clientWidth;return [...document.querySelectorAll('body *')].filter(e=>{if(!e.offsetParent)return false;const r=e.getBoundingClientRect();return r.width>0&&r.right>W+1&&!e.closest('.chips,.tabs,[style*=overflow],pre,code,.scrollx,#season')}).slice(0,4).map(e=>e.tagName+'#'+e.id+'.'+e.className+' '+Math.round(e.getBoundingClientRect().right))})()''')
    ok('Breite '+v,not bad,bad)
  ok('keine Fehler',not errs,errs);print(sum(R),'/',len(R));b.close()
