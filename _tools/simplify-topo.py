"""Simplify a quantized TopoJSON (world-atlas) arc by arc with Douglas-Peucker.
Arc endpoints are kept, so shared borders stay topologically consistent.
data/world.js was made with: python3 _tools/simplify-topo.py ORIGINAL.js data/world.js 0.04 16000
Run it on the original world-atlas countries-50m file, not on the already simplified one.
Usage: python3 simplify-topo.py IN.js OUT.js TOLERANCE_DEGREES QUANT"""
import json, sys, re
src, out, tol, quant = sys.argv[1], sys.argv[2], float(sys.argv[3]), int(sys.argv[4])
text = open(src, encoding='utf-8').read()
header = text.split('window.WORLD_TOPO')[0]
topo = json.loads(text[text.index('{'):text.rstrip().rstrip(';').rindex('}')+1])
sx, sy = topo['transform']['scale']; tx, ty = topo['transform']['translate']
def decode(arc):
    x = y = 0; pts = []
    for dx, dy in arc:
        x += dx; y += dy; pts.append((x*sx+tx, y*sy+ty))
    return pts
def dp(pts, eps):
    if len(pts) < 3: return pts
    keep = [False]*len(pts); keep[0] = keep[-1] = True
    stack = [(0, len(pts)-1)]
    while stack:
        a, b = stack.pop()
        (x1, y1), (x2, y2) = pts[a], pts[b]
        dx, dy = x2-x1, y2-y1; L = (dx*dx+dy*dy) ** .5
        best, idx = -1, -1
        for i in range(a+1, b):
            px, py = pts[i]
            d = abs(dy*px - dx*py + x2*y1 - y2*x1)/L if L else ((px-x1)**2+(py-y1)**2) ** .5
            if d > best: best, idx = d, i
        if best > eps:
            keep[idx] = True; stack += [(a, idx), (idx, b)]
    res = [p for p, k in zip(pts, keep) if k]
    if pts[0] == pts[-1] and len(res) < 4:  # closed ring on a single arc: keep a triangle
        n = len(pts); res = [pts[0], pts[n//3], pts[2*n//3], pts[-1]] if n >= 4 else pts
    return res
def ring_pts(ids, arcs_abs):
    pts = []
    for n, i in enumerate(ids):
        a = arcs_abs[~i][::-1] if i < 0 else arcs_abs[i]
        pts.extend(a if n == 0 else a[1:])
    return pts
def signed_area(pts):
    return sum(x1*y2 - x2*y1 for (x1, y1), (x2, y2) in zip(pts, pts[1:]))
def rings(geom):
    if geom['type'] == 'Polygon': return geom['arcs']
    if geom['type'] == 'MultiPolygon': return [r for poly in geom['arcs'] for r in poly]
    return []
orig_abs = [decode(a) for a in topo['arcs']]
simp_abs = [dp(p, tol) for p in orig_abs]
# Tiny rings can collapse or flip when simplified; d3 (spherical) then reads them as
# "everything except this island". Restore the original points for such rings.
changed = True
while changed:
    changed = False
    for g in topo['objects']['countries']['geometries']:
        for r in rings(g):
            a0 = signed_area(ring_pts(r, orig_abs)); a1 = signed_area(ring_pts(r, simp_abs))
            if a0 == 0: continue
            if a1 == 0 or (a0 > 0) != (a1 > 0) or abs(a1 / a0) < 0.5 or abs(a1 / a0) > 2:
                for i in r:
                    j = ~i if i < 0 else i
                    if simp_abs[j] is not orig_abs[j]:
                        simp_abs[j] = orig_abs[j]; changed = True
# new quantization grid
x0, y0, x1, y1 = topo['bbox']
nsx, nsy = (x1-x0)/(quant-1), (y1-y0)/(quant-1)
new_arcs = []; before = after = 0
for pts, simp in zip(orig_abs, simp_abs):
    before += len(pts)
    q = [(round((x-x0)/nsx), round((y-y0)/nsy)) for x, y in simp]
    # drop consecutive duplicates created by quantization, keep endpoints
    dedup = [q[0]] + [p for i, p in enumerate(q[1:], 1) if p != q[i-1] or i == len(q)-1]
    if len(dedup) < 2: dedup = [q[0], q[-1]]
    enc = [list(dedup[0])] + [[b[0]-a[0], b[1]-a[1]] for a, b in zip(dedup, dedup[1:])]
    after += len(enc); new_arcs.append(enc)
topo['arcs'] = new_arcs
topo['transform'] = {'scale': [nsx, nsy], 'translate': [x0, y0]}
for g in topo['objects']['countries']['geometries']:
    g['properties'] = {'name': g['properties'].get('name', '')}
body = json.dumps(topo, separators=(',', ':'), ensure_ascii=False)
hdr = header.strip().replace('Natural Earth 1:50m (public domain), via world-atlas 2.0.2', 'Natural Earth 1:50m (public domain), via world-atlas 2.0.2, vereinfacht (Douglas-Peucker, %.3f°)' % tol)
open(out, 'w', encoding='utf-8').write(hdr + '\nwindow.WORLD_TOPO = ' + body + ';\n')
print(f'points {before} -> {after}')
