from .render import frame
import subprocess, json
from PIL import Image


def gallery(path):
    keys = json.loads(
        subprocess.check_output(
            [
                "node",
                "-e",
                "console.log(JSON.stringify(Object.keys(require('./web/src/chibi.html').moves)))",
            ]
        )
    )
    assert len(keys) == 40
    grid = Image.new("RGB", (8 * 144, 5 * 256))
    for i, a in enumerate(keys):
        im = frame(
            dict(
                ids=[i % 10],
                actor=i % 10,
                lead=i % 10,
                scene=i,
                start=0,
                duration=2,
                room=i % 15,
                narr=False,
                action=a,
            ),
            0.94,
            0,
        )
        grid.paste(im.resize((144, 256)), (i % 8 * 144, i // 8 * 256))
    grid.save(path)


if __name__ == "__main__":
    gallery("/tmp/poses.jpg")
