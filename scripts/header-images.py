"""One satellite backdrop per area for the page header.
Source: Sentinel-2 cloudless 2016 by EOX (https://s2maps.eu), contains modified Copernicus Sentinel data 2016 & 2017, CC BY 4.0.
Run from the repository root: python scripts/header-images.py   (needs Pillow). Existing files are skipped."""
import http.client, io, json, math, os, time, urllib.parse, urllib.request
from PIL import Image

# Remaining cloud and haze are damped by compressing the highlights; darker ground is left as it is.
SOFTEN = [v if v <= 95 else round(95 + (v - 95) * 0.42) for v in range(256)]

districts = json.load(open('src/data/geo/sumatera-utara.json', encoding='utf8'))
frames = {}
for d in districts:
    if d['type'] == 'air':
        continue
    pts = [c for p in d['polygons'] for c in p[0]]
    w, e = min(c[0] for c in pts), max(c[0] for c in pts)
    s, n = min(c[1] for c in pts), max(c[1] for c in pts)
    kx = math.cos(math.radians((s + n) / 2))
    # A 16:10 frame with the district in the middle and some of its surroundings.
    height = max(n - s, (e - w) * kx / 1.6) * 1.3
    width = height * 1.6 / kx
    cx, cy = (w + e) / 2, (s + n) / 2
    box = [round(v, 5) for v in (cx - width / 2, cy - height / 2, cx + width / 2, cy + height / 2)]
    frames[d['id']] = box
    out = f"public/headers/{d['id']}.webp"
    if os.path.exists(out):
        continue
    query = urllib.parse.urlencode(dict(service='WMS', version='1.1.1', request='GetMap', layers='s2cloudless', styles='', srs='EPSG:4326',
                                        bbox=','.join(map(str, box)), width=1600, height=round(1600 * height / width), format='image/jpeg'))
    req = urllib.request.Request(f'https://tiles.maps.eox.at/wms?{query}', headers={'User-Agent': 'heritage-atlas-build/0.1'})
    for attempt in range(4):
        try:
            data = urllib.request.urlopen(req, timeout=90).read()
            break
        except (OSError, http.client.HTTPException):
            if attempt == 3:
                raise
            time.sleep(10)
    image = Image.open(io.BytesIO(data)).convert('RGB').resize((1600, 1000), Image.LANCZOS)
    image.point(SOFTEN * 3).save(out, 'WEBP', quality=68, method=6)
    print(d['id'], os.path.getsize(out) // 1024, 'KB', flush=True)
    time.sleep(1.5)
json.dump(frames, open('src/data/geo/header-frames.json', 'w'), separators=(',', ':'))
print(len(frames), 'frames')
