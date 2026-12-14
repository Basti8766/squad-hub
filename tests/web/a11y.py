from playwright.sync_api import sync_playwright
import http.server,threading,functools,json,time,os
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8838),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
AXE=open('node_modules/axe-core/axe.min.js').read()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
with sync_playwright() as p:
  b=p.chromium.launch()
  for scheme in ['light','dark']:
    ctx=b.new_context(viewport={'width':412,'height':915},color_scheme=scheme,user_agent='Mozilla/5.0 (Linux; Android 14; Pixel 8) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Mobile Safari/537.36',is_mobile=True,has_touch=True,device_scale_factor=2.6)
    pg=ctx.new_page();errs=[];pg.on('pageerror',lambda e:errs.append(str(e)))
    pg.goto('http://127.0.0.1:8838/index.html');pg.wait_for_timeout(400)
    pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(600);pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(600);pg.click('#gEnter');pg.wait_for_timeout(300)
    put(pg,'chat/a',{'text':'Hallo @Basti','by':'u-max','ch':'allgemein','t':int(time.time()*1000)});pg.evaluate('refreshAll()');pg.wait_for_timeout(400)
    pg.add_script_tag(content=AXE)
    res={}
    for v in ['chat','forum','kalender','mitglieder','profil','verwaltung','mitspieler','statistik']:
      pg.evaluate(f"location.hash='{v}'");pg.wait_for_timeout(450)
      ow=pg.evaluate("document.documentElement.scrollWidth>innerWidth+1")
      r=pg.evaluate("async()=>{const r=await axe.run(document,{runOnly:['color-contrast']});return r.violations.flatMap(v=>v.nodes.map(n=>({t:n.target.join(' '),m:(n.any[0]?.message||'').slice(0,110)})))}")
      res[v]=(ow,r)
      if v in('chat','verwaltung'):pg.screenshot(path=f'/tmp/and-{scheme}-{v}.png')
    for v,(ow,r) in res.items():
      print(scheme,v,'OVERFLOW' if ow else 'ok',len(r))
      seen=set()
      for x in r:
        k=x['m'][:60]
        if k in seen:continue
        seen.add(k);print('   ',x['t'][:70],'|',x['m'])
    print(scheme,'errors',errs)
    ctx.close()
  b.close()
