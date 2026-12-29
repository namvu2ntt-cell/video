from playwright.sync_api import sync_playwright
from PIL import Image
import io,base64
import os
os.environ['LIBGL_ALWAYS_SOFTWARE']='1'
with sync_playwright() as pl:
 b=pl.chromium.launch(executable_path='/usr/bin/google-chrome',args=['--no-sandbox','--use-angle=gl-egl','--ignore-gpu-blocklist','--disable-accelerated-2d-canvas','--enable-unsafe-swiftshader','--allow-file-access-from-files'])
 p=b.new_page();p.on('pageerror',lambda e: print(e));p.goto('file://'+__import__('os').getcwd()+'/anime/phim.html')
 dst=Image.new("RGB",(6*196,696))
 for j,t in enumerate(['nhìn tờ giấy, rồi anh xé lấy một nửa','nhúng áo vào thau nước xanh lè','đánh răng sáng tối','bật máy lạnh 18 độ ngủ cho mát','xịt thơm phòng','cọ giày bằng bàn chải']):
  print(p.evaluate("""t=>{const k=docKB('VAI: Tuấn = bạn nam\\nCẢNH: Phòng khách | Tuấn\\nKỂ: Tuấn '+t+'.',{style:'auto'});dungKB(k,[4]);ENV_=[.5];return [TL_.canh[0].P.Tuấn.props20,TL_.shots.map(a=>[a.k,a.style20])]}""",t),flush=True)
  for i,u in enumerate([.29,.67] if j in [1,2,5] else [.53]):
   data=p.evaluate("""u=>{const a=TL_.canh[0].P.Tuấn.props20?.[0];veKB(a?a.start+(a.stop-a.start)*u:2);return G0.canvas.toDataURL('image/jpeg',.85).split(',')[1]}""",u)
   dst.paste(Image.open(io.BytesIO(base64.b64decode(data))).resize((196,348)),(j*196,i*348))
  dst.save('check2.jpg')
 from pathlib import Path
 from urllib.parse import urlparse
 web=b.new_page()
 errors=[]
 web.on('pageerror',lambda e:errors.append(str(e)))
 def route(r):
  path=urlparse(r.request.url).path
  if path=='/anime':r.fulfill(path='web/src/anime.html')
  elif path.startswith('/am/') and path.endswith('.js'):r.fulfill(path='anime/'+path[4:])
  elif path.endswith('.txt'):r.fulfill(body='TÊN: Buổi sáng\\nVAI: Tuấn = bạn nam\\nCẢNH: Phòng khách | Tuấn\\nKỂ: Tuấn đánh răng sáng tối. | Tuấn'.replace('\\n','\n'))
  else:r.fulfill(json={'items':[]})
 web.route('**/*',route)
 web.goto('https://example.test/anime')
 web.wait_for_function("document.getElementById('kb').value.length>20",timeout=10000)
 for s in ['story','fast','comedy','classic','auto']:
  v=web.evaluate("""s=>{const a=document.getElementById('style20');a.value=s;a.onchange();return [JSON.parse(localStorage.amweb).style,document.getElementById('motionInfo20').textContent]}""",s)
  print(v,errors,flush=True)
  assert v[0]==s and ('đánh răng' in v[1])==(s!='classic')
 assert not errors,errors
