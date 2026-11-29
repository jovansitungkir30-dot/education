"""Draws the category illustrations used where no suitable photograph exists.  python scripts/make-illustrations.py
Flat, obviously drawn scenes: they can never be mistaken for a photograph of a particular object."""
import os

OUT = 'public/illustrations'
SKY, SKY2, LAND, LEAF, DARK, GOLD, RED, CREAM, WATER, WOOD, WHITE = (
    '#e9dfc6', '#d9c9a3', '#2f5a45', '#4f7d5b', '#12261d', '#c9a24b', '#a94f32', '#f6f0e1', '#5f93a3', '#7a4a2b', '#fffaf0')


def poly(points, fill, extra=''):
    return f'<polygon points="{points}" fill="{fill}" {extra}/>'


def rect(x, y, w, h, fill, r=0, extra=''):
    return f'<rect x="{x}" y="{y}" width="{w}" height="{h}" rx="{r}" fill="{fill}" {extra}/>'


def circ(x, y, r, fill, extra=''):
    return f'<circle cx="{x}" cy="{y}" r="{r}" fill="{fill}" {extra}/>'


def ell(x, y, rx, ry, fill, extra=''):
    return f'<ellipse cx="{x}" cy="{y}" rx="{rx}" ry="{ry}" fill="{fill}" {extra}/>'


def path(d, fill='none', stroke=None, w=0, extra=''):
    s = f'stroke="{stroke}" stroke-width="{w}" stroke-linecap="round" stroke-linejoin="round"' if stroke else ''
    return f'<path d="{d}" fill="{fill}" {s} {extra}/>'


def outdoor():
    return rect(0, 0, 800, 600, SKY) + circ(640, 130, 62, GOLD) + poly('0,380 190,190 330,330 480,170 800,390 800,600 0,600', LEAF) + poly('0,440 260,330 520,430 700,350 800,400 800,600 0,600', LAND)


def table():
    return rect(0, 0, 800, 600, SKY2) + rect(0, 400, 800, 200, WOOD) + ''.join(rect(x, 400, 4, 200, DARK, extra='opacity=".25"') for x in range(60, 800, 130))


def weave(y):
    return ''.join(poly(f'{x},{y} {x+20},{y-16} {x+40},{y} {x+20},{y+16}', GOLD if (x // 40) % 2 else RED) for x in range(0, 800, 40))


def room():
    return rect(0, 0, 800, 600, DARK) + rect(0, 470, 800, 130, '#0b1812') + weave(40)


def person(x, y, cloth, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})">' + circ(0, -150, 30, WOOD) + poly('-30,-168 0,-200 30,-168', GOLD)
            + poly('-42,-115 42,-115 62,20 -62,20', cloth) + path('M-38,-100 L-95,-65 L-110,-100', stroke=WOOD, w=15)
            + path('M38,-100 L95,-65 L110,-100', stroke=WOOD, w=15) + rect(-62, -20, 124, 10, GOLD) + '</g>')


def stilt_house(x, y, s=1.0):
    return (f'<g transform="translate({x} {y}) scale({s})">' + poly('-230,-90 -160,-210 0,-150 160,-210 230,-90', DARK)
            + poly('-160,-90 160,-90 150,20 -150,20', WOOD) + ''.join(rect(i, 20, 20, 90, DARK) for i in range(-135, 130, 62))
            + rect(-150, -40, 300, 14, GOLD) + rect(-150, -24, 300, 8, RED) + ''.join(rect(i, -80, 36, 34, DARK) for i in (-100, -18, 64)) + '</g>')


def bowl(inner, content):
    return table() + ell(400, 440, 270, 46, '#00000033') + path('M150,300 Q170,470 400,470 Q630,470 650,300 Z', CREAM) + ell(400, 300, 250, 74, WHITE) + ell(400, 300, 218, 58, inner) + content


def leaf(x, y, a, fill=LEAF, s=1.0):
    return f'<g transform="translate({x} {y}) rotate({a}) scale({s})">' + path('M0,0 Q40,-42 100,0 Q40,42 0,0Z', fill) + path('M4,0 L90,0', stroke=CREAM, w=3) + '</g>'


def steam():
    return ''.join(path(f'M{x},200 q-30,-40 0,-75 t0,-75', stroke=WHITE, w=8, extra='opacity=".7"') for x in (330, 400, 470))


SCENES = {
    'lanskap': outdoor() + path('M330,600 Q420,500 380,440 T470,370', stroke=WATER, w=26),
    'air-terjun': outdoor() + poly('250,180 560,180 600,600 220,600', DARK) + poly('370,180 440,180 475,480 340,480', WATER) + path('M390,200 L378,470 M420,200 L440,470', stroke=WHITE, w=9) + ell(405, 500, 190, 45, WATER) + ell(405, 485, 90, 18, WHITE),
    'pantai': rect(0, 0, 800, 600, SKY) + circ(600, 150, 70, GOLD) + rect(0, 300, 800, 300, WATER) + path('M0,330 q60,-20 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0', stroke=WHITE, w=6) + path('M0,470 Q300,380 800,520 V600 H0Z', SKY2) + path('M170,500 Q190,360 150,250', stroke=WOOD, w=20) + ''.join(leaf(150, 250, a, LAND, 1.5) for a in (-160, -110, -45, 5, 50)),
    'gua': outdoor() + path('M170,600 Q180,200 400,190 Q630,200 640,600Z', DARK) + path('M270,600 Q280,300 405,290 Q540,300 545,600Z', '#06100b') + poly('330,310 345,380 362,305', LAND) + poly('440,300 452,360 470,305', LAND),
    'rumah-adat': outdoor() + stilt_house(400, 420, 1.25),
    'kampung': outdoor() + stilt_house(215, 450, .72) + stilt_house(575, 440, .78) + path('M360,600 L395,450 L430,600Z', SKY2),
    'ibadah': outdoor() + rect(230, 320, 340, 170, CREAM) + path('M300,320 Q300,200 400,170 Q500,200 500,320Z', GOLD) + rect(394, 130, 12, 45, GOLD) + rect(175, 230, 45, 260, CREAM) + rect(580, 230, 45, 260, CREAM) + poly('170,230 197,180 225,230', RED) + poly('575,230 602,180 630,230', RED) + ''.join(path(f'M{x},490 v-70 q28,-45 56,0 v70Z', DARK) for x in (265, 372, 479)),
    'situs': outdoor() + ''.join(rect(x, y, w, 46, RED, 4) for x, y, w in ((210, 450, 380), (250, 404, 300), (290, 358, 220))) + rect(325, 245, 150, 113, WOOD) + path('M350,358 v-65 q50,-55 100,0 v65Z', DARK) + poly('305,245 400,150 495,245', RED) + rect(388, 112, 24, 42, GOLD),
    'bangunan': outdoor() + rect(180, 300, 440, 190, CREAM) + poly('150,300 400,185 650,300', RED) + rect(360, 215, 80, 60, GOLD, 6) + ''.join(rect(x, 335, 46, 80, DARK, 20) for x in (215, 295, 459, 539)) + rect(370, 380, 60, 110, WOOD, 24),
    'museum': room() + ''.join(rect(x, 170, 190, 250, '#1d3a2d', 8, f'stroke="{GOLD}" stroke-width="5"') for x in (60, 305, 550)) + path('M115,370 q-25,-75 40,-95 q65,20 40,95Z', RED) + circ(400, 270, 38, CREAM) + rect(370, 305, 60, 75, CREAM, 10) + poly('600,375 645,235 690,375', GOLD) + ''.join(rect(x, 430, 190, 26, WOOD) for x in (60, 305, 550)),
    'tari': room() + person(220, 440, RED, 1.15) + person(400, 460, GOLD, 1.3) + person(580, 440, RED, 1.15),
    'musik': room() + ''.join(rect(95 + i * 70, 220 + i * 8, 52, 220 - i * 14, WOOD, 22) + ell(121 + i * 70, 222 + i * 8, 26, 12, CREAM) + rect(95 + i * 70, 300 + i * 4, 52, 8, RED) for i in range(9)) + rect(70, 440, 660, 18, GOLD),
    'tenun': table() + rect(150, 120, 500, 360, DARK) + ''.join(rect(150, y, 500, 18, c) for y, c in zip(range(140, 460, 40), (RED, GOLD, CREAM, RED, GOLD, CREAM, RED, GOLD))) + ''.join(poly(f'{x},270 {x+25},245 {x+50},270 {x+25},295', GOLD) for x in range(170, 620, 75)) + rect(125, 105, 550, 20, WOOD, 8) + rect(125, 475, 550, 20, WOOD, 8) + ''.join(path(f'M{x},495 v55', stroke=CREAM, w=4) for x in range(165, 650, 22)),
    'anyaman': table() + path('M220,250 L580,250 L540,480 L260,480Z', GOLD) + ''.join(path(f'M{235+i*4},{285+i*40} L{565-i*4},{285+i*40}', stroke=WOOD, w=12) for i in range(5)) + ''.join(path(f'M{x},255 L{400+(x-400)*.88},478', stroke=CREAM, w=7) for x in range(250, 580, 55)) + path('M280,250 Q400,90 520,250', stroke=WOOD, w=18),
    'naskah': table() + rect(150, 190, 245, 290, CREAM, 6) + rect(405, 190, 245, 290, CREAM, 6) + ''.join(path(f'M{x},{y} q14,-14 28,0 t28,0 t28,0 t28,0 t28,0 t28,0', stroke=WOOD, w=5) for x in (190, 445) for y in range(240, 450, 34)) + rect(394, 180, 12, 310, WOOD),
    'upacara': room() + ell(400, 420, 250, 60, RED) + ell(400, 400, 200, 46, GOLD) + ''.join(leaf(400, 385, a, LEAF, 1.5) for a in (-170, -130, -90, -50, -10)) + ''.join(rect(x, 300, 16, 90, CREAM) + ell(x + 8, 285, 10, 18, GOLD) for x in (220, 565)) + circ(400, 380, 38, CREAM),
    'sawah': outdoor() + ''.join(path(f'M0,{y} Q400,{y-46} 800,{y}', stroke=GOLD if i % 2 else '#8fae5d', w=24) for i, y in enumerate(range(455, 610, 34))) + poly('485,390 540,345 595,390', GOLD) + circ(540, 395, 16, WOOD) + poly('520,408 560,408 575,480 505,480', RED),
    'pasar': outdoor() + ''.join(rect(x, 330, 12, 170, WOOD) + rect(x + 188, 330, 12, 170, WOOD) + ''.join(poly(f'{x+i*40},270 {x+i*40+40},270 {x+i*40+40},335 {x+i*40+20},352 {x+i*40},335', RED if i % 2 else CREAM) for i in range(5)) + rect(x, 430, 200, 70, WOOD) + ''.join(circ(x + 24 + j * 30, 422, 17, (GOLD, LEAF, RED)[j % 3]) for j in range(6)) for x in (70, 300, 530)),
    'pelabuhan': rect(0, 0, 800, 600, SKY) + circ(630, 140, 60, GOLD) + poly('0,330 200,250 420,330', LAND) + rect(0, 330, 800, 270, WATER) + path('M170,400 L630,400 L560,490 L240,490Z', WOOD) + rect(240, 345, 150, 55, CREAM, 6) + rect(470, 190, 10, 210, DARK) + poly('480,200 480,350 600,350', RED) + path('M0,530 q60,-20 120,0 t120,0 t120,0 t120,0 t120,0 t120,0 t120,0', stroke=WHITE, w=6),
    'kuliner': bowl('#b9792f', ''.join(circ(x, y, r, c) for x, y, r, c in ((320, 295, 42, RED), (400, 285, 50, GOLD), (485, 300, 40, WOOD), (375, 318, 28, LEAF), (450, 278, 22, RED))) + leaf(520, 275, -25) + steam()),
    'ikan': bowl('#c98a2e', path('M240,300 Q330,230 480,290 L560,250 L548,305 L565,355 L480,312 Q330,370 240,300Z', RED) + circ(290, 292, 9, DARK) + ''.join(path(f'M{x},280 q18,20 0,42', stroke=GOLD, w=6) for x in (350, 385, 420)) + leaf(430, 340, 10) + steam()),
    'mi': bowl('#d9a441', ''.join(path(f'M{250+i*8},{290+(i%3)*14} q50,-40 100,0 t100,0 t80,0', stroke='#f3d98b', w=9) for i in range(8)) + ell(480, 285, 40, 28, WHITE) + circ(480, 285, 13, GOLD) + leaf(300, 270, -15) + steam()),
    'sayur': bowl('#3f6b3f', ''.join(leaf(x, y, a, c) for x, y, a, c in ((260, 300, -20, LEAF), (330, 275, 15, '#7ea04f'), (390, 315, -35, LAND), (440, 280, 25, LEAF), (360, 305, 60, '#7ea04f'))) + circ(330, 320, 10, RED) + circ(470, 315, 10, RED) + circ(420, 330, 10, CREAM)),
    'kue': table() + ell(400, 440, 270, 60, CREAM) + ''.join(poly(f'{x-75},430 {x},290 {x+75},430', LEAF) + path(f'M{x},295 L{x},428', stroke=LAND, w=6) for x in (290, 510)) + rect(345, 360, 110, 80, WOOD, 20) + ell(400, 362, 55, 18, '#a0673c') + ''.join(circ(x, y, 4, CREAM) for x, y in ((375, 358), (400, 366), (425, 356), (390, 352))),
    'minuman': table() + path('M290,170 L510,170 L475,470 L325,470Z', CREAM, extra='opacity=".55"') + path('M300,255 L500,255 L475,460 L325,460Z', '#8a5530') + ell(400, 255, 100, 20, CREAM) + ''.join(circ(x, y, 17, c) for x, y, c in ((350, 400, LEAF), (400, 430, WHITE), (445, 395, RED), (380, 345, GOLD), (435, 335, LEAF))) + path('M440,260 L520,90', stroke=RED, w=16),
    'kopi': table() + ell(380, 450, 200, 38, CREAM) + path('M260,270 H500 Q500,440 380,440 Q260,440 260,270Z', WHITE) + path('M495,300 q80,0 60,55 q-15,45 -80,35', stroke=WHITE, w=24) + ell(380, 272, 120, 26, WOOD) + steam() + ''.join(ell(x, y, 24, 17, '#4a2a18') + path(f'M{x-16},{y} q16,-9 32,0', stroke=GOLD, w=3) for x, y in ((630, 480), (680, 450), (150, 490))),
    'buah': table() + ell(400, 450, 260, 50, CREAM) + ''.join(circ(x, y, 56, RED) + ''.join(path(f'M{x+dx},{y+dy} l{dx//5},{dy//5}', stroke=GOLD, w=5) for dx, dy in ((-56, 0), (56, 0), (0, -56), (-40, -40), (40, -40), (-40, 40), (40, 40), (0, 56))) for x, y in ((300, 380), (500, 385), (400, 330), (410, 420))) + leaf(400, 275, -40, LEAF, 1.2),
    'umbi': table() + ell(400, 450, 260, 55, LEAF) + ''.join(ell(x, y, 105, 55, c, f'transform="rotate({a} {x} {y})"') for x, y, a, c in ((320, 400, -18, WOOD), (480, 405, 14, '#8d5a36'), (405, 345, -5, '#9c6a43'))) + circ(555, 470, 40, CREAM),
}

os.makedirs(OUT, exist_ok=True)
for name, body in SCENES.items():
    with open(f'{OUT}/{name}.svg', 'w', encoding='utf8', newline='') as f:
        f.write(f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 800 600" width="800" height="600">{body}</svg>')
print(len(SCENES), 'illustrations')
