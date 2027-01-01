"""Check camera framing and placement for all school and bedroom cards."""
from pathlib import Path
import os

from playwright.sync_api import sync_playwright

CHECK = r"""()=>{
 const seen=new Set();
 const parse=(i,mode,extra='')=>docKB(extra+'VAI: An = bạn '+(i<=10?'nam':'nữ')+' [mẫu '+i+'] [đồ '+mode+']\n'+['lớp học','sân bóng đá','phòng ngủ','lớp học'].map(s=>'CẢNH: '+s+' | An\nAn: Chào nhé!').join('\n'),{kieu:'duhoc',style:'auto'});
 for(let i=1;i<=20;i++){
  const kb=parse(i,0),id=kb.vai.An,base=VAI[id];
  if(base.toc!==Closet46.faces[i-1][2]||kb.thieu.length||kb.bao.length)throw Error(i+' '+JSON.stringify(kb.bao));
  if(new Set(kb.loi.map(l=>l.giong)).size!==1)throw Error('voice');
  const ids=kb.canh.map(c=>Closet46.dress(id,c.id));
  if(new Set(ids).size!==3||ids[0]!==ids[3])throw Error(ids);
  for(const x of ids)if(VAI[x].mat!==base.mat||VAI[x].toc_!==base.toc_||VAI[x].giong!==base.giong)throw Error('identity');
 }
 for(let i=1;i<=30;i++){
  const kb=parse(1,i,'#CAST23 42\n#LOOK43 3\n#SET44 2\n'),ids=kb.canh.map(c=>Closet46.dress(kb.vai.An,c.id));
  if(new Set(ids).size!==1||VAI[ids[0]].aoK!==Closet46.clothes[i-1][1]||!aoCua(ids[0]))throw Error('costume '+i);
 }
 for(const id of World46.ids){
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
        assert page.evaluate(CHECK) == 30
        print('PASS 30 scenes x 6 camera choices')
        browser.close()
