"""Share one planner and keep the SonStudio job/artifact protocol."""

import json, os, subprocess, time, re
from pathlib import Path
from functools import lru_cache
from PIL import Image, ImageDraw, ImageFilter
from . import render as R
from .core import ease

ROOT = Path(__file__).resolve().parents[2]
FPS = 24
FF = os.getenv("FFMPEG", "ffmpeg")


def plan(job):
    code = """const C=require('./web/src/chibi.html'),job=JSON.parse(require('fs').readFileSync(0,'utf8'));
 process.stdout.write(JSON.stringify(C.parse(job.script,{kieu:job.che,giongKe:job.giong_ke})))"""
    p = subprocess.run(
        ["node", "-e", code],
        cwd=ROOT,
        input=json.dumps(job),
        capture_output=True,
        text=True,
        timeout=30,
    )
    if p.returncode:
        raise ValueError(
            next(
                (s for s in p.stderr.splitlines() if s.startswith("Error:")),
                "Kịch bản chưa hợp lệ",
            )
        )
    k = json.loads(p.stdout)
    if not k["loi"]:
        raise ValueError("Thiếu lời thoại hoặc lời kể.")
    if k["thieuAnh"]:
        raise ValueError("Chưa gắn ảnh cho " + ", ".join(k["thieuAnh"]))
    for r in k["loi"]:
        if r["photo"]:
            product(r["photo"]["id"])
    return k


@lru_cache(4)
def product(code):
    if not re.fullmatch(r"sp_[0-9a-f]{20}", code):
        raise ValueError("Sai mã sản phẩm")
    p = ROOT / "ke_chuyen" / "nen" / (code + ".png")
    if not p.is_file():
        raise ValueError("Thiếu ảnh " + code + ". Hãy gắn lại ảnh.")
    with Image.open(p, formats=["PNG"]) as im:
        if im.width * im.height > 18000000:
            raise ValueError("Ảnh quá lớn")
        im = im.convert("RGBA")
        bounds = im.getbbox()
        if not bounds:
            raise ValueError("Ảnh sản phẩm trống")
        return im.crop(bounds)


def time_rows(rows, lengths):
    f = 0
    for r, length in zip(rows, lengths, strict=True):
        r["start"] = f / FPS
        r["duration"] = (
            round(max(1.42 if r["photo"] else 1.1, length + 0.3) * FPS) / FPS
        )
        f += round(r["duration"] * FPS)
    return f


def caption(im, row, u):
    words = row["loi"].replace("*", "").split()
    if not words:
        return
    groups = [words[i : i + 5] for i in range(0, len(words), 5)]
    idx = min(len(words) - 1, int(len(words) * min(1, max(0, (u - 0.04) / 0.81))))
    group = groups[idx // 5]
    d = ImageDraw.Draw(im)
    font = R.font(48)
    w = font.getlength(" ".join(group))
    font = R.font(max(14, min(48, int(48 * 644 / max(1, w)))))
    x = (720 - font.getlength(" ".join(group))) * 0.5
    y = 273 if row["photo"] else 349
    for j, word in enumerate(group):
        d.text(
            (x, y),
            word,
            font=font,
            anchor="lm",
            fill="#ffdf42" if j == idx % 5 else "white",
            stroke_width=5,
            stroke_fill="#241828",
        )
        x += font.getlength(word + " ")


def paint(r, t, vol):
    u = (t - r["start"]) / r["duration"]
    im = R.frame(r, t, vol)
    if r["photo"]:
        # A dedicated product cutaway: never map a label onto the wrong prop.
        item = product(r["photo"]["id"])
        scale = (
            min(590 / item.width, 704 / item.height)
            * min(1.15, r["photo"]["size"] / 100)
            * (0.94 + 0.055 * ease(0, 1, u))
        )
        obj = item.resize(
            (max(1, round(item.width * scale)), max(1, round(item.height * scale))),
            Image.Resampling.LANCZOS,
        )
        im = Image.blend(
            im.filter(ImageFilter.GaussianBlur(26)),
            Image.new("RGB", im.size, "#fff4dd"),
            0.82,
        )
        d = ImageDraw.Draw(im)
        d.ellipse((62, 404, 658, 1000), fill="#ffdd96")
        x = (720 - obj.width) // 2
        y = 705 - obj.height // 2
        shadow = Image.new("L", im.size)
        shadow.paste(obj.getchannel("A"), (x + 6, y + 18))
        im.paste(
            "#a98165", (0, 0, 720, 1280), shadow.filter(ImageFilter.GaussianBlur(22))
        )
        im.paste(obj, (x, y), obj)
        name = r["photo"]["name"][:50]
        font = R.font(
            max(15, min(36, int(36 * 628 / max(1, R.font(36).getlength(name)))))
        )
        d.text((360, 1148), name, anchor="mm", font=font, fill="#22263c")
    caption(im, r, u)
    return im


def preview(job, out):
    k = plan(job)
    rows = k["loi"][:60]
    n = len(rows)
    cols = min(n, 5)
    time_rows(rows, [2] * n)
    sheet = Image.new("RGB", (288 * cols, 512 * ((n + cols - 1) // cols)), "#fffaed")
    for j, r in enumerate(rows):
        im = paint(r, r["start"] + 0.5 * r["duration"], 0.42)
        sheet.paste(im.resize((288, 512)), (288 * (j % cols), 512 * (j // cols)))
    sheet.save(Path(out) / "xem.jpg", quality=91)
    return dict(ok=True, n=n, tong=n, cot=cols, ve=[], ten=k["ten"])


def prepare(job, tmp, D, chunk):
    started = time.time()
    k = plan(job)
    rows = k["loi"]
    voices, checks = D.doc_giong(rows, tmp)
    if any(x.get("mat_tieng") for x in checks):
        raise RuntimeError("Có câu không đọc được. Kiểm tra lại lời thoại.")
    n = time_rows(rows, [len(v) / D.SR for v in voices])
    tl = dict(
        T=n / FPS + 0.65,
        noi=[{"t": r["start"] + 0.07} for r in rows],
        am=[],
        shots=[],
        canh=[],
    )
    music = job.get("nhac") or k["nhac"]
    if music == "voice" or not re.fullmatch("[a-z0-9_]{1,50}", music):
        music = "tat"
    wave, env = D.tron_tieng(tl, voices, music, job.get("nhac_vol", 50), tmp)
    subprocess.run(
        [
            FF,
            "-y",
            "-loglevel",
            "error",
            "-i",
            wave,
            "-af",
            "loudnorm=I=-15:TP=-1.5",
            "-t",
            str(n / FPS),
            "-ar",
            "44100",
            "-c:a",
            "aac",
            tmp + "/tieng.m4a",
        ],
        check=True,
    )
    parts = min(20, max(1, -(-n // max(1, int(chunk * FPS)))))
    data = dict(
        job=job,
        env=env,
        rows=rows,
        moc=[n * i // parts for i in range(parts + 1)],
        T=n / FPS,
        kb={a: k[a] for a in ("ten", "kieu", "bao", "bai")},
        t0=started,
        doc_chua_ro=[c["cau"] for c in checks if c["diem"] < 0.8][:20],
        cau_mat_tieng=[],
        chua_kiem_giong=any(c["chua_kiem"] for c in checks),
    )
    for name, value in [("du_lieu", data), ("viec", list(range(parts)))]:
        (Path(tmp) / (name + ".json")).write_text(
            json.dumps(value, ensure_ascii=False), encoding="utf8"
        )
    paint(rows[0], rows[0]["duration"] * 0.45, 0.21).save(
        Path(tmp) / "bia_doc.jpg", quality=93
    )
    return parts


def segment(d, a, b, file):
    p = subprocess.Popen(
        [
            FF,
            "-v",
            "error",
            "-y",
            "-f",
            "rawvideo",
            "-s",
            "720x1280",
            "-pix_fmt",
            "rgb24",
            "-framerate",
            str(FPS),
            "-i",
            "-",
            "-c:v",
            "libx264",
            "-preset",
            "veryfast",
            "-crf",
            "17",
            "-pix_fmt",
            "yuv420p",
            file + ".tmp.mp4",
        ],
        stdin=subprocess.PIPE,
    )
    try:
        index = 0
        for f in range(a, b):
            t = f / FPS
            while index + 1 < len(d["rows"]) and d["rows"][index + 1]["start"] <= t:
                index += 1
            p.stdin.write(paint(d["rows"][index], t, d["env"][int(60 * t)]).tobytes())
        p.stdin.close()
        if p.wait():
            raise RuntimeError("Không ghi được phim")
        os.replace(file + ".tmp.mp4", file)
    finally:
        if p.poll() is None:
            p.kill()
            p.wait()
