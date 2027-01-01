"""Test film-scoped casting with Playwright Chromium, including script reopening."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

SCRIPT = """TÊN: Thằng bạn cùng phòng có bí mật
VAI: Khánh = Bạn nam tóc vàng
VAI: Dũng = Bạn nam
VAI: Mai = Bạn nữ tóc ngắn
CẢNH: ký túc xá | Khánh, Dũng
KỂ: Tôi nghi thằng bạn cùng phòng có người yêu.
Khánh (ngạc nhiên): Mười hai giờ đêm mày còn vào nhà tắm làm gì?
Dũng (lo): Chuyện riêng tư, đừng hỏi!
CẢNH: phòng tắm | Khánh, Dũng
Khánh (ngạc nhiên): Mày đang làm cái gì trên mặt đấy?
Dũng (cười): Tẩy tế bào chết.
CẢNH: lớp học | Khánh, Mai
Mai (cười): Khánh ơi, dạo này ông chăm da à?
Khánh (cười): Sao? Thích tôi rồi chứ gì?
CẢNH: ký túc xá | Khánh
CẬN: tuýp gel tẩy tế bào chết
KỂ: Gel thì tôi để dưới giỏ hàng."""

CHECK = """([script,look,seed])=>{
 const s=look==null?script:script.replace('VAI:', '#CAST23 '+seed+'\\n#LOOK43 '+look+'\\n#CUT42 '+seed+' 2 []\\nVAI:');
 const k=docKB(s,{style:'auto',kieu:'ke'});
 dungKB(k,k.loi.map(l=>3));
 const scenes=TL_.canh.map(c=>Object.values(c.P).map(p=>[p.ten,p.vai]));
 for(const scene of scenes)for(const [n,id] of scene)if(k.vai[n]!==id)throw Error('Wrong actor: '+n);
 return {voice:k.loi.map(l=>[l.loi,l.giong]),cast:Object.fromEntries(Object.entries(k.vai).map(([name,id])=>{
 const v=VAI[id];return [name,[v.toc,v.toc_[0],v.ao[0],!!v.nu,!!v.mat?.kinh]]})),scenes}
}"""

if __name__ == '__main__':
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
        page = browser.new_page()
        page.goto(Path(__file__).resolve().with_name('phim.html').as_uri())
        base = page.evaluate(CHECK,[SCRIPT,None,0])
        films = [page.evaluate(CHECK,[SCRIPT,i,7*i]) for i in range(100,110)]
        assert all(f['voice']==base['voice'] for f in films)
        for name in ('Khánh','Dũng','Mai'):
            roles = [f['cast'][name] for f in films]
            print(name,roles[:3])
            assert len({r[0] for r in roles[:3]})==3
            assert len({r[1] for r in roles})==10
            assert all(r[3]==base['cast'][name][3] for r in roles)
        assert page.evaluate(CHECK,[SCRIPT,100,999])['cast']==films[0]['cast']
        assert page.evaluate(CHECK,[SCRIPT,0,998])['cast']==base['cast']
        browser.close()
