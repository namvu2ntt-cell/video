from .core import (
    Mesh,
    V,
    rot,
    tilt,
    roll,
    unit,
    lathe,
    eye3,
    ease,
    lerp,
    CubicSpline,
    np,
)
import moderngl as gl, os
from PIL import Image, ImageDraw, ImageFont
from math import sin, cos, pi
from functools import lru_cache

ctx = gl.create_standalone_context(backend="egl")
W, H = 720, 1280
target = ctx.simple_framebuffer((W, H), components=3)
target.use()
ctx.enable(gl.DEPTH_TEST)
pr = ctx.program(
    vertex_shader="""#version 330
in vec3 p,n;in float color;out vec3 N,P,K;uniform mat4 vp;
void main(){int a=int(color);K=vec3(a>>16,(a>>8)&255,a&255)/255.;P=p;N=n;gl_Position=vp*vec4(p,1.);}""",
    fragment_shader="""#version 330
in vec3 N,P,K;out vec4 f;uniform mat4 solar; uniform sampler2DShadow shade;uniform sampler2D letters;uniform vec3 eye;
void main(){vec3 n=normalize(N);vec3 l=normalize(vec3(-.68,.83,.72));
float a=clamp(.52+.53*dot(n,l),0.,1.);
float rim=pow(1.-abs(dot(n,normalize(eye-P))),3.)*max(dot(n,normalize(vec3(-.9,.7,-.3))),0.);
vec3 col=K*mix(vec3(.63,.57,.64),vec3(1.035,1.012,.99),a)+vec3(1.,.76,.45)*rim*.48+vec3(.085,.07,.065)*pow(max(dot(n,normalize(vec3(-.45,.61,1.))),0.),16.);
col+=vec3(.065,.032,.018)*max(0.,-n.y);
if(P.y<.02) col*=.89; if(P.z< -1.) col=mix(col,vec3(1.,.92,.74),.13);
if(P.y<.011) {for(int i=-1;i<=1;i+=2){vec2 q=(P.xz-vec2(float(i)*1.01,.0))*vec2(1.4,2.45);col*=1.-.34*exp(-dot(q,q)*2.);}}

vec3 pos=(solar*vec4(P+.017*n,1.)).xyz*.5+.5;
float light=0.;
for(int i=-1;i<=1;i++)for(int j=-1;j<=1;j++)light+=texture(shade,pos+vec3(vec2(i,j)*.0015,-.0022))/9.;
col*=mix(vec3(.77,.76,.84),vec3(1.),light);
if((abs(P.z+3.64)<.005||abs(P.z+2.7435)<.003)&&abs(P.x)<2.&&abs(P.y-3.64)<.36)
col=mix(col,vec3(.99,.93,.74),texture(letters,vec2(.5+P.x/4.,.5-(P.y-3.64)/.72)).r);
col+=vec3(.12,.06,.003)*smoothstep(.0,2.7,-P.x);
vec2 q=gl_FragCoord.xy/vec2(720,1280)-.5;col*=1.-.24*dot(q,q);
f=vec4(col,1.);}""",
)


def show(mesh):
    v, i = mesh.pack()
    vb = ctx.buffer(v)
    ib = ctx.buffer(i)
    va = ctx.vertex_array(pr, [(vb, "3f 3f 12x 1f 4x", "p", "n", "color")], ib)
    va.render()
    va.release()
    ib.release()
    vb.release()


def ball(p, s, c, R=eye3, n=23):
    m.ball(np.array(p), s, c, R=R, n=n, m=max(9, int(n * 0.65)))


def box(p, s, c, R=eye3):
    m.box(np.array(p), s, c, R=R)


def rod(a, b, r, c):
    a = np.array(a)
    b = np.array(b)
    m.rod(a, b, r, c)
    ball(a, r, c, n=12)
    ball(b, r, c, n=12)


def curve(points, r, c, d=1):
    x = np.linspace(0, 1, len(points))
    u = np.linspace(0, 1, 16)
    a = CubicSpline(x, points)(u)
    b = np.gradient(a, axis=0)
    w = unit(np.cross(b, [0, 0, 1]))
    z = unit(np.cross(w, b))
    th = np.linspace(0, 2 * pi, 13)[None, :, None]
    q = a[:, None, :] + np.interp(u, x, r)[:, None, None] * (
        w[:, None, :] * np.cos(th) + z[:, None, :] * np.sin(th) * d
    )
    m.add(q, c, n=unit(q - a[:, None, :]))


navy = 0x273454
white = 0xFFFDF3
ink = 0x281725
teal = 0x138883
gold = 0xF8B433
skin = 0xFFC793
peach = 0xFF996E
pink = 0xF45968

from .camera import Shot, project
from .lighting import sunlight

FONT = os.environ.get("CHIBI_FONT", "DejaVuSans-Bold.ttf")


@lru_cache(None)
def font(n):
    return ImageFont.truetype(FONT, n)


@lru_cache(3)
def room(place):
    global m
    m = Mesh()
    if place:
        sets(place)
        return m
    box((0, 3, -4), (16, 9, 0.1), 0xFFEABC)
    box((0, -0.06, 0), (16, 0.12, 13), 0xF9CA87)
    for i in range(-10, 11):
        box((i * 0.76, 0, 0), (0.012, 0.004, 10), 0xCC975E)
    box((0, 2.6, -3.8), (5.9, 2.95, 0.15), 0x97542F)
    box((0, 2.6, -3.69), (5.74, 2.8, 0.1), 0x176660)
    box((0, 1.13, -3.45), (6, 0.09, 0.47), 0xFFC17A)
    for i in [-1, 1]:
        box((i * 4.18, 2.63, -3.71), (2.06, 3.5, 0.1), 0x97EAFF)
        for j in range(5):
            ball(
                (i * (3.1 + j * 0.48), 1.34 + sin(j) * 0.23, -3.5),
                (0.64, 0.64, 0.07),
                0x93CE76,
            )
        box((i * 4.15, 2.69, -3.35), (0.08, 3.6, 0.09), white)
        box((i * 4.17, 3.3, -3.32), (2.2, 0.09, 0.06), white)
        for j in [0, 1]:
            x = i * (2.2 + j * 0.65)
            z = -2.5 + j * 1.63
            box((x, 0.97, z), (1.57, 0.12, 0.81), 0xD48A46)
            box((x, 0.75, z), (1.42, 0.37, 0.62), 0xC66737)
            for d in [-1, 1]:
                rod((x + d * 0.6, 0.06, z), (x + d * 0.6, 0.94, z), 0.044, navy)
            for k in range(3):
                box(
                    (x, 0.1 * k + 1.085, z), (0.62, 0.085, 0.38), [teal, white, pink][k]
                )
        for j in range(3):
            x = i * (2.03 + 0.28 * j)
            rod((x - 0.15, 3.49, -3.55), (x + 0.12, 3.65, -3.55), 0.012, 0xBBD9BD)
    for j in range(11):
        x = (j - 5) * 0.55
        y = 4.5 + 0.02 * (j - 5) ** 2
        box((x, y, -3.54), (0.29, 0.29, 0.03), [pink, gold, teal][j % 3], roll(pi / 4))
    ball((0, 4.77, -3.55), (0.43, 0.43, 0.08), navy)
    ball((0, 4.77, -3.45), (0.38, 0.38, 0.05), white)
    rod((0, 4.77, -3.34), (-0.19, 4.88, -3.34), 0.023, navy)
    rod((0, 4.77, -3.34), (0.15, 4.98, -3.34), 0.015, navy)
    for i in [-1, 1]:
        box((i * 7.0, 2.0, -3.71), (4.0, 6.0, 0.13), 0xFFEABC)
        box((i * 2.44, 1.04, 2.35), (1.3, 0.11, 0.84), 0xCF7C47)
        box((i * 2.44, 0.62, 2.35), (1.15, 0.78, 0.73), 0x995C44)
        box((i * 2.44, 1.16, 2.35), (0.74, 0.13, 0.53), teal)
        box((i * 2.44, 1.28, 2.35), (0.64, 0.12, 0.46), gold)
    return m


def pulse(t, a, b):
    return sin(pi * ease(a, b, t))


def head(o, R, g, t, shock, closed, speak, pid, sad, glasses):
    def B(p, s, c, A=eye3, n=25):
        ball(o + R @ V(*p), s, c, R @ A, n)

    def C(pts, r, c, d=1):
        curve([o + R @ V(*p) for p in pts], r, c, d)

    hair = [
        0x241927,
        0x37242A,
        0x302627,
        0x773D28,
        0x583026,
        0x382634,
        0x332332,
        0x241724,
        0x5B3027,
        0x793F30,
    ][pid]
    B((0, 0, 0), (0.72, 0.69, 0.64), skin, n=48)
    B((0, 0.21, -0.14), (0.78, 0.71, 0.69), hair, n=37)
    for i in (-1, 1):
        B((i * 0.688, -0.105, 0), (0.115, 0.147, 0.10), skin)
        B((i * 0.726, -0.10, 0.066), (0.058, 0.078, 0.036), peach)
        if g:
            B(
                (i * 0.605, -0.085, -0.099),
                (0.228, 0.571, 0.414),
                hair,
                roll(i * 0.033 * sin(t * 4)),
            )
            B((i * 0.53, -0.427, -0.22), (0.25, 0.239, 0.424), hair)
        C(
            [
                (i * 0.42, 0.62, 0.19),
                (i * 0.64, 0.3, 0.26),
                (i * 0.667, -0.012, 0.26),
                (i * 0.61, -0.19, 0.312),
            ],
            [0.17, 0.117, 0.054, 0.002],
            hair,
        )
        x = 0.274 * i
        B((0.41 * i, -0.185, 0.498), (0.121, 0.052, 0.016), 0xFF937E, rot(i * 0.54))
        if closed:
            C(
                [
                    (x - 0.141, -0.03, 0.556 + i * 0.061),
                    (x, 0.024, 0.609),
                    (x + 0.141, -0.03, 0.556 - i * 0.061),
                ],
                [0.009, 0.027, 0.009],
                ink,
            )
        else:
            h = 0.163 + shock * 0.052
            A = rot(i * 0.33)
            B((x, -0.025, 0.563), (0.148, h, 0.059), white, A)
            X = x + (-0.036 if g else 0.035) * (1 - shock)
            B(
                (X, -0.023, 0.62 - i * (X - x) * 0.31),
                (0.102 - shock * 0.05, h * 0.91 - shock * 0.095, 0.039),
                0x51262A,
                A,
            )
            B(
                (X, -0.008, 0.65 - i * (X - x) * 0.31),
                (0.078 - shock * 0.045, 0.109 - shock * 0.068, 0.023),
                0x211624,
                A,
            )
            B(
                (X - 0.034, 0.045, 0.677 - i * (X - x) * 0.31),
                0.031 - shock * 0.015,
                white,
                n=13,
            )
            B((X + 0.039, -0.064, 0.674 - i * (X - x) * 0.31), 0.014, white, n=12)
            C(
                [
                    (x - i * 0.145, -0.024, 0.63),
                    (x - i * 0.08, h * 0.81, 0.604),
                    (x + i * 0.06, h * 0.82, 0.556),
                    (x + i * 0.165, 0.064 if g else -0.01, 0.499),
                ],
                [0.005, 0.02, 0.024, 0.006],
                ink,
            )
        y = 0.219 + 0.056 * shock + 0.018 * sin(t * 6 + i)
        C(
            [
                (x - i * 0.128, y - 0.02 + 0.057 * shock, 0.607),
                (x, y + 0.037, 0.56),
                (x + i * 0.141, y + 0.013, 0.459),
            ],
            [0.012, 0.028 if g else 0.038, 0.004],
            hair,
        )
    B((0, -0.131, 0.63), (0.042, 0.032, 0.037), 0xFFB283)
    if shock > 0.4 or speak > 0.13:
        h = 0.025 + 0.117 * max(shock, speak)
        w = 0.092 if shock > 0.4 else 0.132
        B((0, -0.294, 0.576), (w, h, 0.041), 0x571C29, tilt(0.37))
        B(
            (0, -0.294 - 0.56 * h, 0.595 - 0.19 * h),
            (0.68 * w, 0.31 * h, 0.018),
            pink,
            tilt(0.37),
        )
    elif sad:
        C(
            [(-0.126, -0.318, 0.557), (0, -0.278, 0.603), (0.132, -0.324, 0.557)],
            [0.006, 0.021, 0.007],
            0x822F32,
        )
    else:
        C(
            [(-0.126, -0.25, 0.587), (0, -0.309, 0.581), (0.132, -0.239, 0.591)],
            [0.006, 0.018, 0.007],
            0x822F32,
        )
    if glasses and pid in (1, 6):
        for i in (-1, 1):
            pts = [
                (i * 0.288 + 0.244 * cos(q), -0.031 + 0.235 * sin(q), 0.731)
                for q in np.linspace(0, 2 * pi, 16)
            ]
            C(pts, [0.024] * 16, 0x211D28)
            C(
                [
                    (i * 0.53, 0.026, 0.732),
                    (i * 0.661, 0.074, 0.402),
                    (i * 0.747, 0.058, 0.064),
                ],
                [0.029, 0.026, 0.02],
                ink,
            )
        C(
            [(-0.046, 0.016, 0.73), (0, 0.042, 0.73), (0.046, 0.016, 0.73)],
            [0.02, 0.025, 0.02],
            ink,
        )

    if pid in (1, 6, 8, 9):
        for j in range(-4, 5):
            x = j * 0.145
            C(
                [
                    (x * 0.63, 0.674, 0.147),
                    (x * 0.84, 0.54, 0.469 - 0.35 * x * x),
                    (x, 0.353, 0.594 - 0.59 * x * x),
                    (x * 1.036, 0.272 - 0.056 * cos(j * 5), 0.595 - 0.51 * x * x),
                ],
                [0.12, 0.13, 0.092, 0.005],
                hair,
                0.73,
            )
    elif pid == 3:
        for j in range(-3, 4):
            x = 0.19 * j
            B(
                (x, 0.56 - 0.53 * x * x + 0.048 * cos(j * 4), 0.409 - 0.66 * x * x),
                (0.24, 0.241, 0.185),
                [hair, 0x87432A, 0x633225][j % 3],
                roll(j * 0.65),
            )
            B(
                (x * 0.93, 0.756 - 0.38 * x * x + 0.062 * sin(j * 3.6), 0.152),
                (0.219, 0.211, 0.236),
                hair,
            )
        for i in (-1, 1):
            B((i * 0.678, 0.212, 0.033), (0.139, 0.246, 0.259), hair)

    else:
        for j in range(-3, 4):
            x = j * 0.184
            d = 1 if j > 0 else -1
            C(
                [
                    (x * 0.4 + 0.14, 0.727, 0.12),
                    (x * 0.8 + 0.07, 0.653, 0.382),
                    (x, 0.483, 0.556 - 0.47 * x * x),
                    (
                        x + d * 0.149,
                        0.233 + 0.165 * (j % 2) + 0.17 * x * x,
                        0.623 - 0.49 * x * x,
                    ),
                ],
                [0.109, 0.173, 0.14, 0.005],
                hair,
                0.81,
            )
    if pid == 2:
        for j in range(-3, 4):
            B(
                (0.142 * j, 0.80 - 0.011 * j * j, 0.173),
                (0.104, 0.225, 0.139),
                hair,
                roll(-j * 0.21),
            )
    if pid in [4, 9]:
        B((0, 0.595, 0.021), (0.81, 0.365, 0.69), teal)
        B((0, 0.47, 0.58), (0.665, 0.066, 0.35), teal)
    if pid == 5:
        B((0.54, 0.733, -0.34), 0.168, gold)
        C(
            [
                (0.53, 0.73, -0.35),
                (0.864, 0.68, -0.37),
                (0.982, 0.02, -0.4),
                (0.885 + 0.13 * sin(t * 4), -0.59, -0.38),
            ],
            [0.21, 0.26, 0.197, 0.008],
            hair,
        )
    if pid == 7:
        B((0.54, 0.433, 0.55), (0.144, 0.043, 0.052), teal, roll(0.56))
        for i in [-1, 1]:
            C(
                [
                    (i * 0.58, 0.28, -0.13),
                    (i * 0.67, -0.32, -0.22),
                    (i * 0.73, -1.04, -0.26),
                    (i * 0.51, -1.45, -0.25),
                ],
                [0.192, 0.226, 0.166, 0.003],
                hair,
            )
    if pid == 8:
        for i in [-1, 1]:
            for j in range(6):
                B(
                    (i * (0.674 + 0.03 * (-1) ** j), -0.37 - j * 0.127, -0.14),
                    0.143 - 0.007 * j,
                    hair,
                )
            B((i * 0.681, -1.13, -0.14), 0.107, pink)


def actor(pid, x, t, u, a, speak, duo):
    g = pid >= 5
    s = 1 if x > 0 else -1
    teal = [
        0x17867B,
        0x45559A,
        0x247BD2,
        0x17867B,
        0xD34335,
        0xF0B224,
        0x128C86,
        0x118277,
        0xD45787,
        0x7761C2,
    ][pid]
    q = ease(0, 0.26, u) * (1 - ease(0.81, 1, u))
    wave = sin(4 * pi * u)
    stride = sin((6 if a == "run" else 4) * pi * u) if a in ("run", "walk") else 0
    if a in ("run", "walk"):
        x += (-s) * (0.34 if duo else 0.92) * (u - 0.5)
    jump = (
        0.37 * pulse(u, 0.13, 0.77)
        if a == "jump"
        else (0.116 * pulse(u, 0, 0.5) if a == "shock" else 0)
    )
    nod = 0.028 * sin(t * 4) + q * (
        {
            "nod": 0.204 * wave,
            "bow": 0.56,
            "think": 0.17,
            "look": 0.26,
            "read": 0.23,
            "write": 0.29,
            "cry": 0.21,
        }.get(a, 0)
    )
    o = V(
        x + 0.033 * sin(3 * t),
        1.32 + 0.055 * abs(stride) + jump + 0.053 * wave * q * (a == "laugh"),
        0,
    )
    P = lambda a, b, c: o + V(a, b, c)
    for i in [-1, 1]:
        foot = V(
            x + i * 0.18,
            0.155 + jump + 0.214 * max(0, i * stride),
            0.02 + 0.24 * i * stride,
        )
        rod(foot, P(i * 0.145, -0.39, 0), 0.11 if g else 0.147, skin if g else navy)
        if g:
            rod(foot, foot + V(0, 0.254, 0), 0.116, white)
        ball(foot + V(0, 0, 0.09), (0.172, 0.128, 0.274), navy)
        ball(foot + V(0, -0.066, 0.09), (0.18, 0.074, 0.278), white)
        for j in range(2):
            rod(
                foot + V(-0.07, 0.09, 0.17 + j * 0.051),
                foot + V(0.07, 0.09, 0.17 + j * 0.051),
                0.012,
                white,
            )
    if pid in (0, 6, 8):
        box(
            P(0, 0, -0.235),
            (0.81, 0.772, 0.39),
            [gold, 0xB390DA, pink][(0, 6, 8).index(pid)],
        )
        ball(
            P(0, 0.235, -0.23),
            (0.398, 0.253, 0.21),
            [gold, 0xB390DA, pink][(0, 6, 8).index(pid)],
        )
    ball(
        o,
        (0.406 if pid == 3 else 0.359, 0.486, 0.302),
        {1: navy, 2: 0x446ABE, 9: 0xE4BFE5}.get(pid, white),
    )
    if g:
        skirt = lathe([0.46, 0.46, 0.299], [0, 0.04, 0.466], 73)
        skirt[:, :, [0, 2]] *= (
            1 + 0.037 * np.cos(np.linspace(0, 32 * pi, 73))[None, :, None]
        )
        skirt[:, :, 2] *= 0.773
        m.add(skirt + P(0, -0.68, 0), navy)
    else:
        ball(P(0, -0.362, 0), (0.375, 0.18, 0.244), navy)
    for i in [-1, 1]:
        if pid in (0, 6, 8):
            curve(
                [
                    P(i * 0.219, 0.382, 0.065),
                    P(i * 0.259, 0.19, 0.192),
                    P(i * 0.255, -0.144, 0.163),
                    P(i * 0.32, -0.28, 0.031),
                ],
                [0.062, 0.059, 0.049, 0.035],
                [gold, 0xB390DA, pink][(0, 6, 8).index(pid)],
            )
        ball(
            P(i * 0.097, 0.22, 0.254),
            (0.128, 0.07, 0.038),
            teal if g else 0xD2DFED,
            roll(i * 0.502),
        )
    ball(P(0, 0.172, 0.295), 0.074, teal)
    if not g:
        ball(P(0.01, -0.035, 0.276), (0.063, 0.208, 0.029), teal, roll(0.11))
    for i in [-1, 1]:
        sh = P(0.29 * i, 0.199, 0)
        hand = P(0.447 * i, -0.36, 0.145)

        lead = i == -s
        if stride:
            hand += V(0, 0.155 * (a == "run"), -0.32 * i * stride)
        target = hand
        if a in ("wash", "rub", "wipe", "cream", "cry", "shy"):
            dx, dy = {
                "wash": (0.21, 0.74 + 0.18 * wave),
                "rub": (
                    0.32 + 0.062 * sin(12 * pi * u),
                    0.78 + 0.062 * cos(12 * pi * u),
                ),
                "wipe": (0.29 + 0.127 * wave, 0.84),
                "cream": (0.348, 0.793 + 0.038 * wave),
                "cry": (0.27, 0.915 + 0.08 * wave),
                "shy": (0.425, 0.736),
            }[a]
            if lead or a not in ("cream", "wipe"):
                target = P(
                    i * dx, dy, 0.655 if a in ("rub", "wash", "cream", "wipe") else 0.79
                )
        if a == "clap":
            target = P(i * (0.112 + 0.173 * (1 + cos(6 * pi * u))), 0.117, 0.50)
        if a == "heart":
            target = P(i * 0.112, 0.12, 0.51)
        if a == "cross":
            target = P(-i * 0.194, 0.035 + i * 0.07, 0.38)
        if a == "shrug":
            target = P(i * 0.699, 0.246 + 0.081 * wave, 0.23)
        if a in ("jump", "shock"):
            target = P(i * 0.653, 0.501, 0.239)
        if a in ("read", "type"):
            target = P(i * (0.258 if a == "read" else 0.119), 0.081, 0.529)
        if lead:
            targets = {
                "spray": (0.511, 0.396, 0.4),
                "hair": (0.38 + 0.16 * wave, 1.68, 0.66),
                "brush": (0.21 + 0.092 * sin(14 * pi * u), 0.625, 0.742),
                "mirror": (0.49, 0.554, 0.914),
                "drink": (0.133, 0.361, 0.762),
                "eat": (0.122, 0.535, 0.725),
                "phone": (0.733, 0.753, 0.239),
                "selfie": (0.594, 0.621, 0.993),
                "write": (0.161 + 0.122 * wave, 0.154, 0.503),
                "sweep": (0.42 + 0.177 * wave, -0.038, 0.459),
                "ball": (0.398, 0.661, 0.462),
                "give": (0.769, 0.082, 0.532),
                "hold": (0.424, 0.046, 0.527),
                "look": (0.343, 0.128, 0.56),
                "wave": (0.644 + 0.135 * sin(6 * pi * u), 0.926, 0.226),
                "point": (0.883, 0.217, 0.319),
                "raise": (0.733, 1.204, 0.146),
                "think": (0.086, 0.431, 0.571),
                "talk": (0.495, 0.025 + 0.11 * wave, 0.32),
                "laugh": (0.169, 0.001, 0.401),
            }
            if a in targets:
                xx, yy, zz = targets[a]
                target = P(i * xx, yy, zz)
        if not lead and a == "write":
            target = P(i * 0.187, 0.02, 0.472)
        hand = lerp(hand, target, q)
        el = (sh + hand) / 2 + V(0.12 * i, -0.131, -0.043)
        rod(sh, el, 0.092, skin)
        rod(el, hand, 0.093, skin)
        rod(sh, lerp(sh, el, 0.58), 0.135, white)
        rod(lerp(sh, el, 0.54), lerp(sh, el, 0.65), 0.128, teal)
        ball(hand, (0.126, 0.131, 0.113), skin)
        ball(hand + V(-i * 0.07, 0.054, 0.061), (0.062, 0.077, 0.054), skin)
        for j in [-1, 0, 1]:
            ball(
                hand + V(i * 0.044, 0.054 * j, 0.073), (0.079, 0.037, 0.052), skin, n=13
            )

        if lead:
            prop(a, hand, i, q, u, wave)
        if not lead and a == "write":
            box(hand + V(-i * 0.16, 0.015, 0.07), (0.51, 0.39, 0.034), 0xF0E1C2)
        if a == "wash" and q > 0.5:
            for j in range(6):
                ball(
                    hand
                    + V(i * 0.064 * j, 0.23 - ((u * 3 + j * 0.167) % 1) * 0.66, 0.11),
                    0.033,
                    0x7ACFF3,
                )
        if a in ("rub", "cream") and q > 0.71:
            ball(hand + V(-0.062 * i, 0.085, 0.05), 0.06, white)
    yaw = -s * (0.274 if duo else 0.039) + 0.035 * sin(t * 4)
    yaw += q * (
        {
            "shake": 0.343 * wave,
            "turn": -0.74 * s,
            "mirror": -0.27 * s,
            "selfie": -0.28 * s,
        }.get(a, 0)
    )
    R = (
        rot(yaw)
        @ tilt(nod)
        @ roll(-s * (0.05 * sin(t * 3) + q * 0.17 * (a in ("think", "shy"))))
    )
    closed = (t + 0.439 * pid) % 3.13 < 0.125 or (
        a in ("laugh", "wash", "cry", "bow") and q > 0.71
    )
    head(
        P(0, 1.012, 0.011),
        R,
        g,
        t,
        q if a == "shock" else 0,
        closed,
        speak,
        pid,
        a == "cry",
        a not in ("rub", "wash", "cream", "wipe"),
    )


def prop(a, h, i, q, u, w):
    p = lambda x, y, z: h + V(i * x, y, z)
    if a in ("spray", "hold", "look", "drink"):
        ball(p(0, 0.124, 0), (0.102, 0.181, 0.097), 0x79CCBD)
        rod(p(0, 0.262, 0), p(0, 0.323, 0), 0.056, white)
        if a == "drink":
            rod(p(0, 0.292, 0), p(-0.075, 0.422, 0), 0.016, pink)
        if a == "spray" and q > 0.8:
            for j in range(12):
                ball(
                    p(
                        -0.26 * ((u * 6 + j / 12) % 1),
                        0.322 + 0.075 * sin(41 * u + j),
                        0,
                    ),
                    0.018,
                    0x9FE9FF,
                )
    elif a in ("phone", "type", "selfie"):
        box(p(-0.082 if a == "type" else 0, 0.089, 0.049), (0.206, 0.354, 0.056), navy)
        ball(p(-0.032, 0.223, 0.081), 0.028, 0x92B6DE)
    elif a == "mirror":
        ball(p(0, 0.202, 0), (0.202, 0.243, 0.04), pink)
        ball(p(0, 0.202, 0.034), (0.178, 0.22, 0.021), 0xB0E8FF)
    elif a == "brush":
        rod(h, p(-0.275, 0.105, 0), 0.022, teal)
        box(p(-0.26, 0.126, 0), (0.103, 0.06, 0.035), white)
    elif a == "wipe":
        box(p(0, 0.03, 0.126), (0.325, 0.285, 0.068), 0xBAF6FE)
    elif a == "hair":
        box(p(-0.122, 0.016, 0), (0.31, 0.054, 0.034), gold)
        for j in range(8):
            box(p(-0.039 * j, -0.038, 0), (0.015, 0.096, 0.034), gold)
    elif a == "eat":
        ball(p(0, 0.12, 0), (0.15, 0.125, 0.087), gold)
    elif a == "read":
        for d in (-1, 1):
            box(
                h + V(-i * 0.261 + d * 0.145, 0.023, 0.082),
                (0.29, 0.377, 0.052),
                0x7467B1,
                rot(-d * 0.21),
            )
    elif a == "write":
        rod(h, p(0.135, 0.188, 0.029), 0.024, 0xF5B238)
    elif a == "give":
        box(p(0, 0.238, 0), (0.379, 0.306, 0.305), pink)
        box(p(0, 0.238, 0), (0.056, 0.321, 0.327), gold)
    elif a == "sweep":
        b = p(0.32 * w, -0.862, 0)
        rod(b, p(-0.163 * w, 1.27, 0), 0.037, 0x954B2A)
        for j in range(-9, 10):
            rod(b, b + V(j * 0.029, -0.303, 0.024), 0.022, gold)
    elif a == "ball":
        b = p(-0.42 * pulse(u, 0.31, 0.81), 0.23 + 0.872 * pulse(u, 0.31, 0.81), 0)
        ball(b, 0.228, 0xF47522)
        rod(b + V(0, -0.187, 0.12), b + V(0, 0.187, 0.12), 0.012, navy)
    elif a == "point":
        rod(h, p(0.201, 0, 0), 0.041, skin)
    elif a == "heart" and q > 0.4:
        for d in (-1, 1):
            ball(
                h + V(-i * 0.109 + d * 0.081, 0.134, 0.153),
                (0.074, 0.143, 0.052),
                pink,
                roll(-d * 0.62),
            )


sm = ctx.depth_texture((1024, 1024))
sm.repeat_x = sm.repeat_y = False
sf = ctx.framebuffer(depth_attachment=sm)
depth = ctx.program(
    vertex_shader="#version 330\nin vec3 p;uniform mat4 solar;void main(){gl_Position=solar*vec4(p,1.);}",
    fragment_shader="#version 330\nvoid main(){}",
)
solar = sunlight(V(0, 1.4, 0), 4.6, unit(V(-0.68, 0.83, 0.72)))
for pg in (depth, pr):
    pg["solar"].write(solar.T.astype("f4").tobytes())
im = Image.new("L", (1024, 184))
ImageDraw.Draw(im).text(
    (512, 92), "THPT Lốp Trưởng", font=font(100), fill=255, anchor="mm"
)
tex = ctx.texture(im.size, 1, im.tobytes())
tex.build_mipmaps()
pr["letters"] = 1
pr["shade"] = 0


@lru_cache(32)
def lens(duo, close, sign, duration):
    # Straight horizon, a slow dolly and no sudden orbit, even for short cues.
    d = 1 if sign else -1
    z, y = (7.76, 2.33) if duo else (4.94, 2.73) if close else (6.43, 2.199)
    span = min(1, duration / 2.4)
    return Shot(
        "school",
        0,
        [
            (0, (-0.52 * d * span, 2.26, z), (0, y, 0), 48),
            (
                duration,
                (0.41 * d * span, 2.26 + 0.135 * span, z - 0.395 * span),
                (0, y, 0),
                48,
            ),
        ],
        sd=0.23,
    )


def frame(row, t, vol):
    global m
    u = min(1, max(0, (t - row["start"]) / row["duration"]))
    duo = len(row["ids"]) > 1
    bg = room(row["room"])
    m = Mesh()
    for k, pid in enumerate(row["ids"]):
        a = row["action"] if pid == row["actor"] else "idle"
        speak = vol if pid == row["lead"] and not row["narr"] else 0.0
        actor(pid, (-1 if k == 0 else 1) if duo else 0, t, u, a, speak, duo)
    s = lens(
        duo,
        row["action"]
        in "cream wash rub cry brush laugh think shock wipe shy mirror phone".split(),
        row["scene"] % 2,
        round(row["duration"], 3),
    )
    v, i = m.pack()
    vb = ctx.buffer(v)
    ib = ctx.buffer(i)
    cast = ctx.vertex_array(depth, [(vb, "3f 32x", "p")], ib)
    people = ctx.vertex_array(pr, [(vb, "3f 3f 12x 1f 4x", "p", "n", "color")], ib)
    sf.use()
    sf.clear()
    cast.render()
    target.use()
    sm.use(0)
    tex.use(1)

    eye, _, _, vp, _ = project(s.spline(t - row["start"]))
    pr["vp"].write(vp.T.astype("f4").tobytes())
    pr["eye"].value = tuple(eye)
    target.clear(0.99, 0.87, 0.7)
    show(bg)
    people.render()
    image = Image.frombytes("RGB", (W, H), target.read(components=3)).transpose(
        Image.Transpose.FLIP_TOP_BOTTOM
    )
    for obj in [cast, people, vb, ib]:
        obj.release()
    return image


def sets(k):
    outdoor = k in (1, 2, 6, 12, 14)
    wood = 0xC87947
    sky = 0x9EE5FF
    green = 0x66AF59
    box((0, -0.072, 0), (24, 0.144, 22), 0x89C574 if outdoor else 0xF4CE95)
    box(
        (0, 3, -5),
        (24, 12, 0.16),
        sky
        if outdoor
        else [
            0,
            0,
            0,
            0xF5EACD,
            0xFFDDA4,
            0xFFE4BB,
            0,
            0xB7E8EC,
            0xC8BBEE,
            0xFFE3CF,
            0xFFE8A3,
            0xC9EED9,
            0,
            0xFBBCA7,
            0,
        ][k],
    )

    def bench(x, z, y):
        box((x, y, z), (2.6, 0.14, 0.84), wood)
        for i in [-1, 1]:
            box((x + i, y / 2, z), (0.135, y, 0.55), navy)

    def window(x):
        box((x, 2.91, -4.8), (2.6, 2.21, 0.15), white)
        for i in [-1, 1]:
            for d in [-1, 1]:
                box(
                    (x + i * 0.616, 2.91 + d * 0.519, -4.71), (1.164, 0.962, 0.044), sky
                )

    def shelf(x, y, z):
        box((x, y, z), (2.25, 3.56, 0.43), wood)
        for j in range(4):
            for i in range(9):
                h = 0.463 + 0.22 * (0.5 + 0.5 * sin(i + 3 * j))
                xx = x + (i - 4) * 0.219
                yy = y - 1.69 + j * 0.852
                box(
                    (xx, yy + h * 0.5, z + 0.263),
                    (0.196, h, 0.26),
                    [pink, gold, teal, white, navy][(i + j) % 5],
                )
                if k != 4:
                    box((xx, yy + h + 0.055, z + 0.26), (0.12, 0.122, 0.156), white)

    if outdoor:
        for j in range(-4, 5):
            x = j * 1.56
            rod((x, 0, -4.42), (x, 2.55, -4.42), 0.111, wood)
            for d in [-1, 0, 1]:
                ball(
                    (x + 0.471 * d, 2.74 + 0.432 * cos(2 * d + j), -4.42),
                    (0.867, 0.956, 0.669),
                    [green, 0xA8D85D, 0x41A775][j % 3],
                )
        box((0, 0.001, -0.09), (2.84, 0.012, 9), 0xFFDAA3)
    if k in (1, 2, 3):
        if k != 2:
            box((0, 2.09, -3.64), (11, 4.18, 0.308), 0xFFDB8A)
            for x in [-4, -2, 0, 2, 4]:
                for h in [1.0, 2.93]:
                    box((x, h, -3.44), (1.352, 1.22, 0.09), 0x5EABB8)
        for i in (-1, 1):
            x = 2.82 * i
            box((x, 2, -2.9), (0.414, 4, 0.414), white)
            if k == 3:
                for z in (-1.47, 0.06, 1.59):
                    box((x, 2, z), (0.36, 4, 0.34), white)
            if k == 2:
                for j in range(7):
                    box((i * (1.32 + 0.21 * j), 1.12, -2.78), (0.077, 2.27, 0.09), teal)
        box((0, 3.71, -2.85), (6.26, 0.87, 0.213), 0x176660)
        if k == 1:
            bench(-2.39, -2, 0.71)
    if k in (4, 11):
        for x in [-2.36, 0, 2.36]:
            shelf(x, 2.07, -3.1)
        if k == 4:
            bench(-2, -1, 0.94)
        else:
            box((1.87, 0.62, -1.91), (2, 0.124 * 10, 0.831), teal)
    if k in (5, 13):
        window(2)
        box((0, 1, -3.12), (8, 1.96, 0.86), 0xF48B52 if k == 5 else wood)
        box((0, 2.01, -3.12), (8, 0.132, 1.03), white)
        for i in range(-4, 5):
            if k == 5:
                ball((i * 0.59, 2.123, -3), (0.278, 0.111, 0.23), white)
                ball((i * 0.59, 2.226, -3), (0.15, 0.095, 0.16), gold)
            else:
                rod(
                    (i * 0.6, 2.135, -3),
                    (i * 0.6, 2.353, -3),
                    0.114,
                    pink if i % 2 else teal,
                )
                rod((i * 0.6, 2.43, -3), (i * 0.6 + 0.083, 2.69, -3), 0.022, white)
        for x in [-1.94, 0, 1.94]:
            rod((x, 4.95, -2), (x, 3.69, -2), 0.022, ink)
            ball((x, 3.68, -2), (0.317, 0.222, 0.317), gold)
    if k == 6:
        box((0, 0.017, -0.07), (8, 0.027, 8), 0xD57448)
        rod((0, 0.01, -3), (0, 3.62, -3), 0.092, navy)
        box((0, 3.6, -2.9), (2.44, 1.31, 0.14), white)
        for i in range(20):
            a = i * pi / 10
            b = a + pi / 10
            rod(
                (0.49 * cos(a), 3.16, -2.28 + 0.49 * sin(a)),
                (0.49 * cos(b), 3.16, -2.28 + 0.49 * sin(b)),
                0.047,
                0xED4A20,
            )
    if k == 7:
        for j in range(11):
            box((0, 0.48 * j, -4.86), (10, 0.026, 0.043), white)
        for j in range(-9, 10):
            box((0.48 * j, 2.46, -4.85), (0.026, 5, 0.043), white)
        box((0, 0.75, -3.43), (6.33, 1.5, 1.244), teal)
        for x in [-1.44, 1.44]:
            ball((x, 3, -4.38), (1.057, 1.28, 0.098), white)
            ball((x, 3, -4.32), (0.976, 1.21, 0.095), sky)
            ball((x, 1.591, -3.4), (0.969, 0.243, 0.62), white)
            rod((x, 1.706, -3.83), (x, 2.14, -3.83), 0.058, navy)
            rod((x, 2.14, -3.83), (x, 2.14, -3.51), 0.058, navy)
    if k in (8, 9):
        window(-1.63)
        box((0, 0.456, -2.67), (5.68, 0.829, 1.54), wood)
        if k == 8:
            box((0, 0.922, -2.67), (5.66, 0.377, 1.54), 0x819ADD)
            ball((-1.973, 1.252, -2.64), (0.818, 0.237, 0.655), white)
            box((-2.708, 1, -2.67), (0.22, 1.9, 1.56), wood)
        else:
            box((0, 1.266, -3.18), (5.64, 1.47, 0.63), 0xFF855E)
            for i in [-1, 1]:
                ball((i * 1.793, 1.317, -2.69), (0.539, 0.534, 0.28), gold)
        rod((2.63, 0.05, -2.14), (2.63, 3.246, -2.14), 0.04, navy)
        ball((2.63, 3.34, -2.14), (0.593, 0.413, 0.55), 0xFFBC42)
    if k == 10:
        window(0)
        box((0, 0.84, -3.14), (8, 1.68, 1), white)
        for x in [-2.7, -1.37, 0, 1.37, 2.7]:
            box((x, 0.82, -2.63), (1.27, 1.48, 0.078), teal)
            box((x, 1.4, -2.57), (0.35, 0.073, 0.071), gold)
        for x in [-2, 2]:
            rod((x, 1.72, -3), (x, 2.166, -3), 0.397, pink)
            ball((x, 2.186, -3), (0.45, 0.097, 0.454), navy)
    if k == 12:
        bench(-1.26, -2, 0.64)
        for j in range(20):
            ball(
                ((-1) ** j * (1.98 + 0.27 * sin(j)), 0.193, -2 + 0.11 * j),
                0.118,
                [gold, pink, white][j % 3],
            )
    if k == 14:
        bench(0, -2, 0.728)
        for i in [-1, 1]:
            rod((i * 2.346, 0, -2.72), (i * 2.346, 3.858, -2.72), 0.086, navy)
        box((0, 3.856, -2.41), (5.66, 0.36, 1.87), teal)
        box((0, 3.29, -2.62), (2.6, 0.767, 0.134), white)
        box((0, 3.36, -2.52), (1.36, 0.42, 0.09), teal)
        for i in [-1, 1]:
            ball((i * 0.42, 3.136, -2.49), 0.114, navy)
