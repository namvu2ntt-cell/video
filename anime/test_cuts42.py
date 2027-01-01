"""Run with python anime/test_cuts42.py after installing Chromium for Playwright."""
import os
from pathlib import Path

from playwright.sync_api import sync_playwright

STORIES = [
    """TÊN: Tin nhắn
VAI: Huy = Bạn nam; Linh = Bạn nữ
CẢNH: Phòng ngủ sáng | Huy
KỂ: Sáng nay Huy nhận được tin nhắn của người yêu, lát nữa em qua phòng anh chơi nhé. | Huy (xem điện thoại)
KỂ: Bình thường mất ba ngày chưa chắc dọn phòng, hôm nay đúng mười phút hoàn thành tất cả. | Huy""",
    """TÊN: Chụp ảnh
VAI: My = bạn nữ; Sơn = bạn nam
CẢNH: phòng ngủ, sáng | My
KỂ: My soi gương trước giờ chụp ảnh. | My
CẢNH: sân trường | My, Sơn
Sơn: Tớ đứng ở đâu bây giờ?
My: Cậu đứng cạnh tớ nhé.""",
]
PRODUCT = """
CẬN: Gel [sp_ba1bd8f7e86c4f9b93b3_100]
KỂ: Tuýp gel này."""
CHECK = """([story, marker, style, len])=>{
 const k=docKB(story.replace('VAI:',marker+'VAI:'),{style,kieu:'ke'});
 dungKB(k,k.loi.map(()=>len));
 const s=TL_.shots;
 return {speech:k.loi.map(l=>[l.loi,l.giong]),time:TL_.noi,plan:TL_.cuts42||[],
  valid:s.every((a,i)=>a.t1>a.t0&&(!i||Math.abs(s[i-1].t1-a.t0)<.001)),
  product:s.filter(a=>a.k==='sanPham').map(a=>a.sp.id)};
}"""


def check(page, text, style, seconds):
    story = text + PRODUCT
    base = page.evaluate(CHECK, [story, "", style, seconds])
    assert not base["plan"]
    plans = set()
    for seed in range(100, 105):
        marker = f"#CAST23 {seed}\n#CUT42 {seed} 2 []\n"
        result = page.evaluate(CHECK, [story, marker, style, seconds])
        assert result["speech"] == base["speech"]
        assert result["time"] == base["time"]
        assert result["product"] == ["sp_ba1bd8f7e86c4f9b93b3"]
        assert result["valid"]
        plans.add(str(result["plan"]))
    assert len(plans) >= 3, (style, seconds, plans)


if __name__ == "__main__":
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
        page = browser.new_page()
        page.goto(Path(__file__).resolve().with_name("phim.html").as_uri())
        for story in STORIES:
            for mode in ("auto", "comedy", "explainer", "v3", "fast", "story"):
                for length in (2.1, 4.2):
                    check(page, story, mode, length)
        print("PASS 120 timelines")
        browser.close()
