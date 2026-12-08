import math, random, subprocess, sys
import cairo
import numpy as np
from PIL import Image, ImageFilter

W, H, FPS, DUR = 1080, 1920, 30, 12.6
FLOOR = 1650
BG_TOP, BG_BOT = (0.09, 0.08, 0.20), (0.05, 0.05, 0.12)
ORANGE = (0.95, 0.47, 0.29)
GREEN = (0.30, 0.85, 0.55)
WHITE = (0.95, 0.95, 0.97)
GREY = (0.45, 0.45, 0.58)
BALL_R = 16
BASKET = dict(top=1450, tl=790, tr=1000, bl=815, br=975)
FONT = "Poppins"
random.seed(7)


def ease(s):
    s = max(0.0, min(1.0, s))
    return s * s * (3 - 2 * s)


def lerp(a, b, s):
    return a + (b - a) * s


def mix(c1, c2, s):
    return tuple(lerp(a, b, s) for a, b in zip(c1, c2))

# ---------- figure ----------
ARM = 185
SH_DROP = 25


def figure_points(x, t_walk=None, arm_phase=None):
    """Return dict of joints. arm_phase 0..1 (0 wind back, ~0.6 release)."""
    hip = (x, FLOOR - 235)
    neck = (x + 30, hip[1] - 215)
    head = (neck[0] + 25, neck[1] - 80)
    sh = (neck[0], neck[1] + SH_DROP)
    if t_walk is not None:
        sw = math.sin(t_walk * 2 * math.pi * 1.6) * 0.45
    else:
        sw = 0.18
    leg = 235
    fl = (hip[0] + math.sin(sw) * leg, hip[1] + math.cos(sw) * leg)
    bl = (hip[0] + math.sin(-sw) * leg, hip[1] + math.cos(-sw) * leg)
    # back arm hanging
    ba = math.radians(110 + (math.sin(t_walk * 2 * math.pi * 1.6) * 20 if t_walk is not None else 0))
    back_hand = (sh[0] + math.cos(ba) * 165, sh[1] + math.sin(ba) * 165)
    # throwing arm angle: 0 deg = pointing right, negative = up
    if arm_phase is None:
        ang = math.radians(15)
    else:
        p = arm_phase
        if p < 0.35:
            ang = math.radians(lerp(15, -200, ease(p / 0.35)))
        elif p < 0.65:
            ang = math.radians(lerp(-200, -15, ease((p - 0.35) / 0.3)))
        else:
            ang = math.radians(lerp(-15, 15, ease((p - 0.65) / 0.35)))
    hand = (sh[0] + math.cos(ang) * ARM, sh[1] + math.sin(ang) * ARM)
    return dict(hip=hip, neck=neck, head=head, sh=sh, fl=fl, bl=bl, back_hand=back_hand, hand=hand)


def release_point(x):
    sh = (x + 30, FLOOR - 235 - 215 + SH_DROP)
    a = math.radians(-15)
    return (sh[0] + math.cos(a) * ARM, sh[1] + math.sin(a) * ARM)


def draw_figure(ctx, pts, color):
    dark = tuple(c * 0.72 for c in color)
    ctx.set_line_cap(cairo.LINE_CAP_ROUND)
    ctx.set_line_join(cairo.LINE_JOIN_ROUND)
    ctx.set_line_width(46)
    # back limbs darker
    ctx.set_source_rgb(*dark)
    for a, b in ((pts["hip"], pts["bl"]), (pts["sh"], pts["back_hand"])):
        ctx.move_to(*a); ctx.line_to(*b); ctx.stroke()
    ctx.set_source_rgb(*color)
    ctx.move_to(*pts["hip"]); ctx.line_to(*pts["neck"]); ctx.stroke()
    ctx.move_to(*pts["hip"]); ctx.line_to(*pts["fl"]); ctx.stroke()
    ctx.move_to(*pts["sh"]); ctx.line_to(*pts["hand"]); ctx.stroke()
    ctx.arc(pts["head"][0], pts["head"][1], 62, 0, 2 * math.pi); ctx.fill()

# ---------- basket ----------

def draw_basket(ctx, color=(0.42, 0.42, 0.65)):
    b = BASKET
    ctx.set_source_rgb(*color)
    ctx.set_line_width(5)
    ctx.move_to(b["tl"], b["top"]); ctx.line_to(b["tr"], b["top"])
    ctx.line_to(b["br"], FLOOR); ctx.line_to(b["bl"], FLOOR); ctx.close_path(); ctx.stroke()
    n = 9
    ctx.set_line_width(3)
    for i in range(1, n):
        s = i / n
        ctx.move_to(lerp(b["tl"], b["tr"], s), b["top"])
        ctx.line_to(lerp(b["bl"], b["br"], s), FLOOR)
        ctx.stroke()
    ctx.move_to(lerp(b["tl"], b["bl"], 0.5), (b["top"] + FLOOR) / 2)
    ctx.line_to(lerp(b["tr"], b["br"], 0.5), (b["top"] + FLOOR) / 2)
    ctx.stroke()

# ---------- balls ----------
BASKET_SLOTS = [(860, FLOOR - 20), (895, FLOOR - 20), (930, FLOOR - 20), (877, FLOOR - 52), (912, FLOOR - 52)]


def miss_slots_A():
    slots = []
    rows = [(395, 12), (412, 11), (428, 10), (445, 9)]
    for r, (x0, n) in enumerate(rows):
        row = [(x0 + i * 33, FLOOR - BALL_R - r * 29) for i in range(n)]
        random.shuffle(row)
        slots += row
    right = [(1012, FLOOR - BALL_R), (1045, FLOOR - BALL_R), (1028, FLOOR - BALL_R - 29)]
    # interleave right-side overshoots
    out = []
    for i, s in enumerate(slots):
        out.append(s)
        if i in (5, 14, 25):
            out.append(right.pop(0))
    return out


class Ball:
    def __init__(self, t0, p0, target, hit, flight, phase, basket_slot=None):
        self.t0, self.p0, self.target, self.hit = t0, p0, target, hit
        self.flight, self.phase, self.basket_slot = flight, phase, basket_slot
        self.drop = 0.18

    def land_time(self):
        return self.t0 + self.flight + (self.drop if self.hit else 0)

    def pos(self, t):
        if t < self.t0:
            return None
        s = (t - self.t0) / self.flight
        if s <= 1:
            x = lerp(self.p0[0], self.target[0], s)
            base = lerp(self.p0[1], self.target[1], s)
            top = min(self.p0[1], self.target[1])
            h = (base - (top - 300)) if False else 300 + (self.p0[1] - top) * 0.2
            y = base - 4 * h * s * (1 - s)
            return (x, y)
        if self.hit:
            d = min(1.0, (t - self.t0 - self.flight) / self.drop)
            return (lerp(self.target[0], self.basket_slot[0], d), lerp(self.target[1], self.basket_slot[1], d * d))
        return self.target


balls = []
FIG_A, FIG_B = 175, 530
# Phase A: 40 throws, 1 hit
slotsA = miss_slots_A()
tA0, dtA, nA, hitA = 0.25, 0.108, 40, 26
mi = 0
for i in range(nA):
    t0 = tA0 + i * dtA
    p0 = release_point(FIG_A)
    if i == hitA:
        balls.append(Ball(t0, p0, (895, BASKET["top"] - 10), True, 0.7, "A", BASKET_SLOTS[0]))
    else:
        balls.append(Ball(t0, p0, slotsA[mi], False, 0.62 + random.uniform(-0.05, 0.08), "A")); mi += 1
# Phase B: 6 throws, 4 hits
tB0, dtB = 7.05, 0.52
hitsB = [True, True, False, True, False, True]
missB = [(745, FLOOR - BALL_R), (712, FLOOR - BALL_R)]
bs = 1
for i, h in enumerate(hitsB):
    t0 = tB0 + i * dtB
    p0 = release_point(FIG_B)
    if h:
        balls.append(Ball(t0, p0, (895 + random.uniform(-15, 15), BASKET["top"] - 10), True, 0.55, "B", BASKET_SLOTS[bs])); bs += 1
    else:
        balls.append(Ball(t0, p0, missB.pop(0), False, 0.5, "B"))

# ---------- timeline ----------
T_FADE_A = (5.0, 5.5)     # phase A misses fade out
T_RESET = 5.35
T_WALK = (5.45, 6.85)
T_END = 10.65


HIT_TIMES = sorted(b.land_time() - b.drop for b in balls if b.hit)  # moment ball enters basket
MISS_B = [(b.land_time(), b.target) for b in balls if b.phase == "B" and not b.hit]
_rng = random.Random(3)
BURSTS = []
for ht in HIT_TIMES:
    parts = []
    for k in range(26):
        a = _rng.uniform(math.pi * 1.05, math.pi * 1.95)
        v = _rng.uniform(250, 720)
        parts.append((math.cos(a) * v, math.sin(a) * v, _rng.uniform(4, 9)))
    BURSTS.append((ht, parts))


def last_event(t, times):
    past = [x for x in times if x <= t]
    return t - past[-1] if past else 99.0


def camera(t):
    """returns (dx, dy, zoom)"""
    d = last_event(t, HIT_TIMES)
    amp = 14 * math.exp(-d * 18) if d < 0.4 else 0
    dx = amp * math.sin(t * 90); dy = amp * math.cos(t * 77)
    d2 = t - T_RESET
    if 0 <= d2 < 0.35:
        k = 22 * math.exp(-d2 * 12); dx += k * math.sin(t * 120); dy += k * math.cos(t * 97)
    zoom = 1.0 + 0.07 * ease((t - T_END) / 1.6)
    return dx, dy, zoom


def apply_camera(ctx, t):
    dx, dy, z = camera(t)
    ctx.translate(W / 2 + dx, 1100 + dy); ctx.scale(z, z); ctx.translate(-W / 2, -1100)


def draw_fx(ctx, t, glow=False):
    for ht, parts in BURSTS:
        d = t - ht
        if not (0 <= d < 0.9):
            continue
        col = ORANGE if ht < T_RESET else GREEN
        a = 1 - d / 0.9
        cx, cy = 895, BASKET["top"] - 8
        for vx, vy, r in parts:
            x = cx + vx * d; y = cy + vy * d + 900 * d * d
            ctx.set_source_rgba(*col, a)
            ctx.arc(x, y, r * (1 - d * 0.6), 0, 2 * math.pi); ctx.fill()
        # ring
        ctx.set_source_rgba(*col, a * 0.8); ctx.set_line_width(6)
        ctx.arc(cx, cy, 30 + d * 260, 0, 2 * math.pi); ctx.stroke()
        if not glow:
            ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
            ctx.set_font_size(64)
            ctx.set_source_rgba(*col, min(1, a * 1.6))
            ctx.move_to(cx - 40, cy - 90 - d * 160); ctx.show_text("+1")
    if not glow:
        for lt, (x, y) in MISS_B:
            d = t - lt
            if 0 <= d < 0.5:
                for k in range(7):
                    ang = math.pi + k * math.pi / 6
                    ctx.set_source_rgba(0.6, 0.6, 0.75, 0.6 * (1 - d / 0.5))
                    ctx.arc(x + math.cos(ang) * d * 120, y + math.sin(ang) * d * 50, 5, 0, 2 * math.pi); ctx.fill()


def flash_alpha(t):
    a = 0
    for ft, strength in ((T_RESET, 0.3), (T_END, 0.25)):
        d = t - ft
        if 0 <= d < 0.3:
            a = max(a, strength * (1 - d / 0.3))
    return a


def counters(t):
    if t < T_RESET:
        tries = sum(1 for b in balls if b.phase == "A" and b.t0 <= t)
        ins = sum(1 for b in balls if b.phase == "A" and b.hit and b.land_time() <= t)
    else:
        tries = sum(1 for b in balls if b.phase == "B" and b.t0 <= t)
        ins = sum(1 for b in balls if b.phase == "B" and b.hit and b.land_time() <= t)
    return tries, ins


def arm_phase(t):
    if t < tA0 - 0.06:
        return None
    if t < tA0 + nA * dtA:
        k = (t - (tA0 - 0.065)) / dtA
        return k - math.floor(k)
    for i in range(len(hitsB)):
        start = tB0 + i * dtB - 0.21
        if start <= t < start + 0.42:
            return (t - start) / 0.42 * 1.0
    return None


def title_for(t):
    """returns list of (lines, color, alpha)"""
    A = (["Einfach mehr", "bewerben?"], ORANGE)
    B = (["Oder", "gezielter?"], GREEN)
    E = (["Weniger", "Bewerbungen.", "Bessere."], GREEN)
    out = []
    if t < 5.6:
        out.append((A, 1 - ease((t - 5.3) / 0.3)))
    if 5.45 <= t < T_END:
        a = ease((t - 5.45) / 0.3) * (1 - ease((t - (T_END - 0.2)) / 0.2))
        out.append((B, a))
    if t >= T_END:
        out.append((E, ease((t - T_END) / 0.35)))
    return out


def text_fit(ctx, lines, maxw, size):
    ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    while True:
        ctx.set_font_size(size)
        if max(ctx.text_extents(l).x_advance for l in lines) <= maxw or size < 40:
            return size
        size -= 4


def draw_title(ctx, t):
    for (lines, color), a in title_for(t):
        if a <= 0:
            continue
        size = text_fit(ctx, lines, 960, 150 if len(lines) == 2 else 130)
        lh = size * 1.05
        y0 = 470 - (len(lines) - 1) * lh / 2
        ctx.save()
        sc = 1 + 0.25 * (1 - a) if a < 1 else 1
        ctx.translate(W / 2, 470); ctx.scale(sc, sc); ctx.translate(-W / 2, -470)
        ctx.set_source_rgba(*color, a)
        for i, l in enumerate(lines):
            e = ctx.text_extents(l)
            ctx.move_to(W / 2 - e.x_advance / 2, y0 + i * lh + size * 0.35)
            ctx.show_text(l)
        ctx.restore()


def rounded_rect(ctx, x, y, w, h, r):
    ctx.new_sub_path()
    ctx.arc(x + w - r, y + r, r, -math.pi / 2, 0)
    ctx.arc(x + w - r, y + h - r, r, 0, math.pi / 2)
    ctx.arc(x + r, y + h - r, r, math.pi / 2, math.pi)
    ctx.arc(x + r, y + r, r, math.pi, 3 * math.pi / 2)
    ctx.close_path()


def spaced(ctx, text, cx, y, spacing):
    widths = [ctx.text_extents(c).x_advance for c in text]
    total = sum(widths) + spacing * (len(text) - 1)
    x = cx - total / 2
    for c, w in zip(text, widths):
        ctx.move_to(x, y); ctx.show_text(c); x += w + spacing


def accent_color(t):
    return mix(ORANGE, GREEN, ease((t - 5.3) / 0.3))


BOX_Y, BOX_W, BOX_H = 760, 320, 170
BOXES = [(W / 2 - BOX_W - 20, "BEWERBUNGEN"), (W / 2 + 20, "GESPRÄCHE")]


def draw_counter_boxes(ctx, t, accent_only=False):
    tries, ins = counters(t)
    acc = accent_color(t)
    t_tries = [b.t0 for b in balls] + [T_RESET]
    t_ins = HIT_TIMES
    for idx, (x, label) in enumerate(BOXES):
        if accent_only and idx == 0:
            continue
        d = last_event(t, t_ins if idx == 1 else t_tries)
        pop = 1 + (0.16 if idx == 1 else 0.06) * math.exp(-d * 14) if d < 0.5 else 1
        ctx.save()
        cx, cy = x + BOX_W / 2, BOX_Y + BOX_H / 2
        ctx.translate(cx, cy); ctx.scale(pop, pop); ctx.translate(-cx, -cy)
        col = acc if idx == 1 else (0.30, 0.30, 0.48)
        ctx.set_source_rgb(*col)
        ctx.set_line_width(5 if idx == 1 else 4)
        rounded_rect(ctx, x, BOX_Y, BOX_W, BOX_H, 24); ctx.stroke()
        if accent_only:
            ctx.restore(); continue
        ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
        ctx.set_font_size(30)
        ctx.set_source_rgb(*(acc if idx == 1 else (0.72, 0.72, 0.85)))
        spaced(ctx, label, x + BOX_W / 2, BOX_Y + 52, 4)
        ctx.set_font_size(86)
        num = str(tries if idx == 0 else ins)
        ctx.set_source_rgb(*(acc if idx == 1 else WHITE))
        e = ctx.text_extents(num)
        ctx.move_to(x + BOX_W / 2 - e.x_advance / 2, BOX_Y + 145)
        ctx.show_text(num)
        ctx.restore()


def draw_balls(ctx, t, in_basket):
    for b in balls:
        p = b.pos(t)
        if p is None:
            continue
        inside = b.hit and t >= b.t0 + b.flight
        if inside != in_basket:
            continue
        a = 1.0
        if b.phase == "A" and not b.hit and t > T_FADE_A[0] and t >= b.land_time():
            a = 1 - ease((t - T_FADE_A[0]) / (T_FADE_A[1] - T_FADE_A[0]))
        if a <= 0:
            continue
        flying = t < b.t0 + b.flight
        if flying:
            for k in range(1, 6):
                q = b.pos(t - k * 0.018)
                if q is None:
                    break
                ctx.set_source_rgba(*WHITE, a * (0.35 - k * 0.06))
                ctx.arc(q[0], q[1], BALL_R * (1 - k * 0.12), 0, 2 * math.pi); ctx.fill()
        ctx.set_source_rgba(*WHITE, a)
        ctx.arc(p[0], p[1], BALL_R, 0, 2 * math.pi); ctx.fill()


def figure_now(t):
    if t < T_WALK[0]:
        return figure_points(FIG_A, None, arm_phase(t))
    if t < T_WALK[1]:
        s = (t - T_WALK[0]) / (T_WALK[1] - T_WALK[0])
        x = lerp(FIG_A, FIG_B, ease(s))
        return figure_points(x, t - T_WALK[0], None)
    return figure_points(FIG_B, None, arm_phase(t))


def draw_floor(ctx, t):
    g = cairo.LinearGradient(0, 0, W, 0)
    g.add_color_stop_rgba(0, 0.4, 0.4, 0.6, 0)
    g.add_color_stop_rgba(0.5, 0.45, 0.45, 0.7, 0.55)
    g.add_color_stop_rgba(1, 0.4, 0.4, 0.6, 0)
    ctx.set_source(g); ctx.set_line_width(3)
    ctx.move_to(40, FLOOR + 2); ctx.line_to(W - 40, FLOOR + 2); ctx.stroke()


def draw_footer(ctx, t):
    ctx.select_font_face(FONT, cairo.FONT_SLANT_NORMAL, cairo.FONT_WEIGHT_BOLD)
    ctx.set_font_size(30)
    ctx.set_source_rgba(0.75, 0.75, 0.88, 0.9)
    spaced(ctx, "GLEIS.WECHSEL", W / 2, 1765, 9)
    ctx.set_font_size(22)
    ctx.set_source_rgba(*GREY, 0.9)
    e = ctx.text_extents("Zahlen sind ein Beispiel")
    ctx.move_to(W / 2 - e.x_advance / 2, BOX_Y + BOX_H + 48)
    ctx.show_text("Zahlen sind ein Beispiel")


def surface_to_np(s):
    buf = np.frombuffer(s.get_data(), np.uint8).reshape(H, W, 4)
    return buf[:, :, [2, 1, 0, 3]].copy()  # BGRA -> RGBA


def render(t):
    # accent layer for glow
    gs = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    g = cairo.Context(gs)
    apply_camera(g, t)
    draw_fx(g, t, glow=True)
    draw_title(g, t)
    draw_figure(g, figure_now(t), ORANGE)
    draw_counter_boxes(g, t, accent_only=True)
    glow = Image.fromarray(surface_to_np(gs), "RGBA").resize((W // 4, H // 4), Image.BILINEAR)
    glow = glow.filter(ImageFilter.GaussianBlur(12)).resize((W, H), Image.BILINEAR)

    # main
    s = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(s)
    bg = cairo.LinearGradient(0, 0, 0, H)
    bg.add_color_stop_rgb(0, *BG_TOP); bg.add_color_stop_rgb(1, *BG_BOT)
    c.set_source(bg); c.paint()
    rg = cairo.RadialGradient(W / 2, 1150, 50, W / 2, 1150, 800)
    rg.add_color_stop_rgba(0, 0.25, 0.2, 0.45, 0.35); rg.add_color_stop_rgba(1, 0, 0, 0, 0)
    c.set_source(rg); c.paint()
    base = Image.fromarray(surface_to_np(s), "RGBA").convert("RGB")
    arr = np.asarray(base).astype(np.float32)
    ga = np.asarray(glow).astype(np.float32)
    arr += ga[:, :, :3] * (ga[:, :, 3:4] / 255.0) * 1.6
    arr = np.clip(arr, 0, 255).astype(np.uint8)

    # draw crisp layer on top
    top = cairo.ImageSurface(cairo.FORMAT_ARGB32, W, H)
    c = cairo.Context(top)
    apply_camera(c, t)
    draw_floor(c, t)
    draw_balls(c, t, in_basket=True)
    draw_basket(c)
    draw_balls(c, t, in_basket=False)
    draw_counter_boxes(c, t)
    draw_figure(c, figure_now(t), ORANGE)
    draw_fx(c, t)
    draw_title(c, t)
    c.identity_matrix()
    draw_footer(c, t)
    fa = flash_alpha(t)
    if fa > 0:
        c.identity_matrix(); c.set_source_rgba(1, 1, 1, fa); c.paint()
    ta = surface_to_np(top).astype(np.float32)
    # cairo is premultiplied: out = top + base*(1-a)
    a = ta[:, :, 3:4] / 255.0
    out = ta[:, :, :3] + arr.astype(np.float32) * (1 - a)
    return np.clip(out, 0, 255).astype(np.uint8)


if __name__ == "__main__":
    out = sys.argv[1]
    if len(sys.argv) > 2:  # stills
        for ts in sys.argv[2:]:
            Image.fromarray(render(float(ts))).save(f"{out}_{ts}.png")
        sys.exit()
    n = int(DUR * FPS)
    p = subprocess.Popen(["ffmpeg", "-y", "-loglevel", "error", "-f", "rawvideo", "-pix_fmt", "rgb24", "-s", f"{W}x{H}",
                          "-r", str(FPS), "-i", "-", "-f", "lavfi", "-i", "anullsrc=r=44100:cl=stereo",
                          "-shortest", "-c:v", "libx264", "-preset", "veryfast", "-crf", "18", "-pix_fmt", "yuv420p",
                          "-c:a", "aac", "-movflags", "+faststart", out], stdin=subprocess.PIPE)
    for i in range(n):
        p.stdin.write(render(i / FPS).tobytes())
    p.stdin.close(); p.wait()
    print("done", out)
