"""Exercise the same scene builder as the browser and the MP4 worker."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright


CHECK = r"""() => {
 L_=L_||{};
 L_.hoa=L_.hoa||Array.from({length:34},()=>[.5,.5,.5,.5]);
 const g=cvs(2048,2048).getContext('2d');
 const result={};
 for(const name of ['lớp học','sân trường','phòng tắm','phòng ngủ','phòng trọ','ký túc xá']){
   const source='TÊN: Test\nCẢNH: '+name+' | Nam\nNam: Xin chào!\nCẢNH: '+name+' | Nam\nNam: Tạm biệt!';
   const base=docKB(source), seen=new Set();
   for(let i=0;i<10;i++){
     const k=docKB('#SET44 '+i+'\n'+source);
     if(k.canh[0].id!==k.canh[1].id)throw Error('Continuity: '+name);
     if(JSON.stringify(k.loi)!==JSON.stringify(base.loi))throw Error('Dialogue: '+name);
     if(gocCanh(k.canh[0].id)!==base.canh[0].id)throw Error('Location: '+name);
     const d=KHO[k.canh[0].id], mesh=new Luoi();
     d.anh(g);d.dung(mesh,d.buoi[0]);
     if(!mesh.v.length||!mesh.v.every(Number.isFinite))throw Error(d.ten);
     seen.add(mesh.v.reduce((x,y)=>Math.imul(31,x)+Math.round(y*1e5)|0,0));
   }
   result[name]=seen.size;
 }
 return result;
}"""


if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page = browser.new_page()
        page.goto(Path(__file__).resolve().with_name('phim.html').as_uri())
        result = page.evaluate(CHECK)
        print(result)
        assert set(result.values()) == {10}
        browser.close()
