from playwright.sync_api import sync_playwright
import http.server,threading,functools,time,json
class Q(http.server.SimpleHTTPRequestHandler):
  def log_message(self,*a):pass
srv=http.server.ThreadingHTTPServer(('127.0.0.1',8802),functools.partial(Q,directory=__import__('os').path.join(__import__('os').path.dirname(__import__('os').path.abspath(__file__)),'site')));threading.Thread(target=srv.serve_forever,daemon=True).start()
def put(pg,path,data):pg.evaluate("([p,d])=>{__store[p]={path:p,parent:p.slice(0,p.lastIndexOf('/')),id:p.split('/').pop(),data:d}}",[path,data])
def get(pg,path):return pg.evaluate(f"JSON.stringify(__store['{path}']?.data)")
def keys(pg,pre):return pg.evaluate(f"Object.keys(__store).filter(k=>k.startsWith('{pre}'))")
R=[]
def ok(name,cond,extra=''):R.append((name,bool(cond)));print(('PASS ' if cond else 'FAIL ')+name,extra)
with sync_playwright() as p:
  b=p.chromium.launch(args=['--use-fake-device-for-media-stream','--use-fake-ui-for-media-stream'])
  ctx=b.new_context(viewport={'width':1280,'height':860},permissions=['microphone']);pg=ctx.new_page();errs=[]
  pg.on('pageerror',lambda e:errs.append(str(e)));pg.on('console',lambda m:m.type=='error' and 'net::' not in m.text and errs.append(m.text))
  pg.route('https://api.giphy.com/**',lambda r:r.fulfill(status=200,content_type='application/json',body=json.dumps({'data':[{'title':'lol','images':{'fixed_height':{'url':'https://media1.giphy.com/media/abc/200.gif'},'fixed_height_small':{'url':'https://media1.giphy.com/media/abc/100.gif'}}}]})))
  pg.route('https://noembed.com/**',lambda r:r.fulfill(status=200,content_type='application/json',body=json.dumps({'title':'Mein Clip'})))
  pg.route('https://i.ytimg.com/**',lambda r:r.fulfill(status=200,content_type='image/gif',body=b'GIF89a'))
  pg.route('https://media1.giphy.com/**',lambda r:r.fulfill(status=200,content_type='image/gif',body=b'GIF89a'))
  pg.route('https://www.youtube-nocookie.com/**',lambda r:r.fulfill(status=200,content_type='text/html',body='<p>yt</p>'))
  pg.goto('http://127.0.0.1:8802/index.html');pg.wait_for_timeout(500)
  pg.fill('#gMail','owner@x.de');pg.fill('#gPass','x');pg.click('#gAuth button');pg.wait_for_timeout(700)
  pg.fill('#gTag','Basti');pg.click('#gForm button');pg.wait_for_timeout(700);pg.click('#gEnter');pg.wait_for_timeout(300);pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300)
  now=int(time.time()*1000)
  put(pg,'chat/m1',{'text':'Hey @Basti schau https://youtu.be/dQw4w9WgXcQ','by':'u-max','t':now-60000,'ch':'allgemein','men':['u-owner']})
  put(pg,'config/announce',{'text':'Alt','by':'u-max','t':now-100000,'hist':[{'text':'Alt','by':'u-max','t':now-100000}]})
  pg.evaluate('refreshAll()');pg.wait_for_timeout(900)
  # 5 Link-Vorschau + 14 Spoiler
  ok('YouTube-Vorschau',pg.locator('#log .yt').count()==1,pg.inner_text('#log .yt .ytt'))
  pg.click('#log .yt');pg.wait_for_timeout(200);ok('YouTube abspielen',pg.locator('#log iframe.ytf').count()==1)
  pg.fill('#chatIn','Das Ende ist ||geheim||');pg.click('#chatSend');pg.wait_for_timeout(500)
  ok('Spoiler-Text',pg.locator('#log .spoiler').count()==1);pg.click('#log .spoiler');ok('Spoiler aufdecken','show' in (pg.get_attribute('#log .spoiler','class') or ''))
  # 3 Weiterleiten
  pg.click('#m-m1 [data-more]');pg.click('#m-m1 [data-fwd]');pg.select_option('#fwdTo','u:u-max');pg.click('#fwdForm button:has-text("Weiterleiten")');pg.wait_for_timeout(500)
  fw=[k for k in keys(pg,'inbox/u-max/m/')];ok('Weiterleiten',fw and 'fwd' in get(pg,fw[0]),get(pg,fw[0]) if fw else '')
  # 4 Lesezeichen
  pg.click('#m-m1 [data-more]');pg.click('#m-m1 [data-bm]');pg.wait_for_timeout(300);ok('Gemerkt',pg.text_content('#m-m1 [data-bm]').startswith('🔖'))
  pg.evaluate("location.hash='lesezeichen'");pg.wait_for_timeout(300);ok('Lesezeichen-Seite',pg.locator('#bmList [data-bmgo]').count()==1,pg.inner_text('#bmList')[:80])
  pg.click('#bmList [data-bmgo]');pg.wait_for_timeout(400);ok('Lesezeichen springt',pg.evaluate('location.hash')=='#chat')
  # 13 GIF
  pg.click('#moreBtn');pg.click('#moreMenu [data-gif-for="chat"]');pg.wait_for_timeout(400);pg.click('#gifGrid [data-gifurl]');pg.wait_for_timeout(500)
  g=[k for k in keys(pg,'chat/') if 'gif' in (get(pg,k) or '')];ok('GIF gesendet',len(g)==1)
  # 12 Sprachnachricht
  vis=pg.is_visible('[data-mic="chat"]');ok('Mikrofon sichtbar',vis)
  if vis:
    pg.click('[data-mic="chat"]');pg.wait_for_timeout(1800);ok('Aufnahme läuft',pg.is_visible('#recBar'));pg.click('#recOk');pg.wait_for_timeout(1200)
    a=[k for k in keys(pg,'chat/') if '"audio"' in (get(pg,k) or '')];ok('Sprachnachricht gesendet',len(a)==1,get(pg,a[0]) if a else pg.inner_text('#status'))
    pg.wait_for_timeout(300);ok('Audio-Player',pg.locator('#log audio.voice').count()==1)
  # 15 Später senden
  pg.click('#moreBtn');pg.click('#schedBtn');pg.fill('#chatIn','Erinnerung später');pg.click('#chatSend');pg.wait_for_timeout(500)
  sk=keys(pg,'scheduled/');ok('Geplant',len(sk)==1,get(pg,sk[0]) if sk else pg.inner_text('#status'));pg.wait_for_timeout(300);ok('Geplant-Eintrag im Menü',pg.get_attribute('#schedToggle','hidden') is None,pg.text_content('#schedToggle'))
  # 1 Benachrichtigungen löschen
  pg.evaluate("location.hash='benachrichtigungen'");pg.wait_for_timeout(300);n0=pg.locator('#notifList .nitemw').count()
  pg.click('#notifList [data-nx] >> nth=0');pg.wait_for_timeout(300);n1=pg.locator('#notifList .nitemw').count();ok('Einzeln löschen',n1==n0-1,f'{n0}->{n1}')
  pg.click('#notifClrAll');pg.click('#notifClrAll');pg.wait_for_timeout(300);ok('Alle löschen',pg.locator('#notifList .nitemw').count()==0)
  # 6 Status mit Ablauf, 16 Geburtstag, 8 Spiele
  pg.evaluate("location.hash='profil'");pg.wait_for_timeout(300)
  pg.fill('#pAway','Essen');pg.select_option('#pAwayDur','30')
  import datetime;d=datetime.date.today();pg.select_option('#pBdD',str(d.day));pg.select_option('#pBdM',str(d.month))
  pg.fill('#pLibN','Valorant');pg.select_option('#pLibP','PC');pg.click('#pLibAdd');pg.fill('#pLibN','Minecraft');pg.click('#pLibAdd')
  pg.click('#pForm button:has-text("Profil speichern")');pg.wait_for_timeout(500)
  pr=json.loads(get(pg,'profiles/u-owner'));ok('Abwesend mit Ablauf',pr.get('awayEnd',0)>now+25*60000,pr.get('awayEnd'));ok('Geburtstag',pr.get('bday')==f'{d.month:02d}-{d.day:02d}');ok('Spiele-Bibliothek',len(pr.get('lib',[]))==2 and pr.get('games')=='Valorant, Minecraft')
  pg.evaluate("location.hash='mitglieder'");pg.wait_for_timeout(300);ok('Kuchen-Symbol',pg.locator('#members .cake').count()>=1);ok('Abwesend bis',('Abwesend bis' in pg.inner_text('#members')))
  pg.evaluate("location.hash='spiele'");pg.wait_for_timeout(300);ok('Spiele-Seite',pg.locator('#gameList .gcard').count()==2);pg.click('#gameList [data-gopen] >> nth=0');pg.wait_for_timeout(200);ok('Spieler aufklappen',pg.locator('#gameList .gp').count()>=1)
  pg.screenshot(path='b5-games.png')
  # 9 Timeout
  pg.evaluate("location.hash='mitglieder'");pg.wait_for_timeout(200);pg.click('[data-to="u-max"]');pg.fill('#toWhy','Spam');pg.click('#toForm button:has-text("Timeout geben")');pg.wait_for_timeout(500)
  ok('Timeout gespeichert','until' in (get(pg,'timeouts/u-max') or ''));ok('Timeout angezeigt','Timeout bis' in pg.inner_text('#members'))
  # 7 Teilnehmerlimit
  put(pg,'events/e1',{'title':'Raid','start':now+86400000,'by':'u-max','t':now,'limit':1,'rsvp':{'u-max':'yes'}});pg.evaluate('refreshAll()');pg.wait_for_timeout(600)
  pg.evaluate("location.hash='kalender'");pg.wait_for_timeout(300);ok('Geburtstag im Kalender','Geburtstag' in pg.inner_text('#calList'))
  pg.click('details[data-evk="e1"] summary');pg.wait_for_timeout(100);ok('Warteliste-Knopf','Warteliste' in pg.inner_text('details[data-evk="e1"] [data-rs="yes"]'))
  pg.click('details[data-evk="e1"] [data-rs="yes"]');pg.wait_for_timeout(500);ok('Auf Warteliste','"w:' in get(pg,'events/e1'))
  pg.screenshot(path='b5-cal.png')
  # 10 + 18 Kanal-Einstellungen, 11 Seite, 17 Auto-Rollen
  pg.evaluate("location.hash='verwaltung'");pg.wait_for_timeout(300);pg.click('[data-atab="kanaele"]');pg.click('#chEdit summary >> nth=0');pg.select_option('#chEdit [data-f="slow"] >> nth=0','30');pg.click('#saveCh');pg.wait_for_timeout(400)
  ok('Langsamer Modus gespeichert',json.loads(get(pg,'config/channels'))['list'][0].get('slow')==30)
  pg.click('[data-atab="system"]');pg.fill('#siteName','Raid Crew');pg.fill('#siteSub','Nur für Freunde');pg.click('#siteSave');pg.wait_for_timeout(400)
  ok('Seitenname',pg.inner_text('a.logo h1')=='Raid Crew' and 'Raid Crew' in pg.title(),pg.title())
  pg.click('[data-atab="rollen"]');pg.click('#autoAdd');pg.click('#autoSave');pg.wait_for_timeout(400);ok('Auto-Rolle gespeichert',len(json.loads(get(pg,'config/autoroles'))['rules'])==1)
  pg.screenshot(path='b5-auto.png')
  # Langsamer Modus im Chat (Admin ist ausgenommen -> Hinweis aus). Als Nicht-Admin nicht testbar.
  # Archiv
  cfgc=json.loads(get(pg,'config/channels'));cfgc['list'][0]['archived']=True;put(pg,'config/channels',cfgc);put(pg,'threads/t1',{'title':'Altes Thema','by':'u-owner','t':now,'last':now,'lastBy':'u-owner'});pg.evaluate('refreshAll()');pg.wait_for_timeout(700)
  pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300);ok('Archivierter Kanal: kein Senden',not pg.is_visible('#chatForm') and pg.is_visible('#archNote'))
  pg.evaluate("location.hash='thread-t1'");pg.wait_for_timeout(400);pg.click('[data-tarch]');pg.wait_for_timeout(500);ok('Thema archiviert','"archived":true' in get(pg,'threads/t1'));pg.wait_for_timeout(300);ok('Antworten gesperrt',not pg.is_visible('#replyForm') and pg.is_visible('#tArchNote'))
  pg.evaluate("location.hash='forum'");pg.wait_for_timeout(300);ok('Archiv-Filter','Archiv' in pg.inner_text('#catbar') and pg.locator('#threads .thread').count()==0)
  pg.set_viewport_size({'width':390,'height':800});pg.evaluate("location.hash='chat'");pg.wait_for_timeout(300);pg.screenshot(path='b5-phone.png')
  print('errors',errs);print(sum(1 for _,c in R if c),'/',len(R),'bestanden')
  b.close()
