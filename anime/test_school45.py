"""Check camera framing and placement for all school and bedroom cards."""
from pathlib import Path
import os

from playwright.sync_api import sync_playwright

CHECK = r"""()=>{
 const seen=new Set();
 for(const id of School45.ids){
  const name=KHO[id].ten;
  const raw='CẢNH: '+name+' | Nam, Linh\nNam: Xin chào!\nLinh: Chào bạn!';
  const base=docKB(raw,{kieu:'duhoc',style:'auto'});
  if(base.canh[0].id!==id||base.thieu.length)throw Error(name);
  seen.add(id);
  for(let a=1;a<=6;a++){
   const k=docKB(raw.replace(name,name+' [góc máy: '+School45.angles[a]+']'),{kieu:'duhoc',style:'auto'});
   dungKB(k,[3,3]);
   const c=TL_.canh[0],P=Object.values(c.P);
   if(c.id!==id||c.angle45!==a||P.length!==2||P.some(p=>!p.cho))throw Error(name+' placement');
   if(JSON.stringify(k.loi)!==JSON.stringify(base.loi))throw Error(name+' dialogue');
   for(const s of TL_.shots){
    const cam=mayQuay(s,c,KHO[id],P,(s.t1+s.t0)/2);
    if(!['x','y','z','hor','f'].every(q=>Number.isFinite(cam[q])))throw Error(name+' camera');
   }
  }
 }
 return seen.size;
}"""

if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page = browser.new_page()
        page.goto(Path(__file__).resolve().with_name('phim.html').as_uri())
        assert page.evaluate(CHECK) == 24
        print('PASS 24 scenes x 6 camera choices')
        browser.close()
