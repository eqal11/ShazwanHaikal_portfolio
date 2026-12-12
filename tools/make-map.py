"""Build tools/malaysia-map.json for the hero map.

Source: Natural Earth 1:50m Admin 0 countries (public domain), v5.1.2
  https://raw.githubusercontent.com/nvkelso/natural-earth-vector/v5.1.2/geojson/ne_50m_admin_0_countries.geojson

Usage:
  python tools/make-map.py path/to/ne_50m_admin_0_countries.geojson

Layout: two panels at the same scale (equirectangular, 44 px per degree).
Peninsular Malaysia on the left, East Malaysia on the right; the South China
Sea between them is compressed and marked with a break line in the page.
"""
import json
import sys

K = 44.0                 # pixels per degree
LAT_TOP, LAT_BOTTOM = 7.5, 0.7
GAP = 18.0
PANELS = [
    {"id": "peninsular", "label": "Peninsular Malaysia", "lon0": 99.5, "lon1": 104.9},
    {"id": "east", "label": "East Malaysia", "lon0": 109.4, "lon1": 119.4},
]
NEIGHBOURS = {"THA", "IDN", "SGP", "BRN", "PHL"}
TOLERANCE = 0.45         # simplification tolerance in pixels


def layout():
    x = 0.0
    for p in PANELS:
        p["x"] = round(x, 2)
        p["w"] = round((p["lon1"] - p["lon0"]) * K, 2)
        p["y"] = 0.0
        p["h"] = round((LAT_TOP - LAT_BOTTOM) * K, 2)
        x += p["w"] + GAP
    return x - GAP


def project(panel, lon, lat):
    return (panel["x"] + (lon - panel["lon0"]) * K, (LAT_TOP - lat) * K)


def simplify(points, tol):
    """Iterative Douglas-Peucker on projected points."""
    if len(points) < 4:
        return points
    keep = [False] * len(points)
    keep[0] = keep[-1] = True
    stack = [(0, len(points) - 1)]
    while stack:
        a, b = stack.pop()
        ax, ay = points[a]
        bx, by = points[b]
        dx, dy = bx - ax, by - ay
        norm = (dx * dx + dy * dy) ** 0.5 or 1e-9
        best, idx = 0.0, None
        for i in range(a + 1, b):
            px, py = points[i]
            d = abs(dy * px - dx * py + bx * ay - by * ax) / norm
            if d > best:
                best, idx = d, i
        if idx is not None and best > tol:
            keep[idx] = True
            stack.append((a, idx))
            stack.append((idx, b))
    return [p for p, k in zip(points, keep) if k]


def rings(geom):
    if geom["type"] == "Polygon":
        return [geom["coordinates"][0]]
    return [poly[0] for poly in geom["coordinates"]]


def path_for(panel, ring_list):
    out = []
    pad = 2.0  # degrees of margin when testing whether a ring touches the panel
    for ring in ring_list:
        lons = [c[0] for c in ring]
        lats = [c[1] for c in ring]
        if max(lons) < panel["lon0"] - pad or min(lons) > panel["lon1"] + pad:
            continue
        if max(lats) < LAT_BOTTOM - pad or min(lats) > LAT_TOP + pad:
            continue
        proj = [project(panel, lon, lat) for lon, lat in ring]
        # A closed ring starts and ends on the same point, which gives
        # Douglas-Peucker a zero-length baseline; simplify each half instead.
        mid = len(proj) // 2
        pts = simplify(proj[:mid + 1], TOLERANCE)[:-1] + simplify(proj[mid:], TOLERANCE)
        if len(pts) < 3:
            continue
        xs = [p[0] for p in pts]
        ys = [p[1] for p in pts]
        if max(xs) - min(xs) < 1.2 and max(ys) - min(ys) < 1.2:
            continue  # drop specks smaller than a pixel
        out.append("M" + "L".join(f"{x:.1f},{y:.1f}" for x, y in pts) + "Z")
    return "".join(out)


def main(src):
    width = layout()
    data = json.load(open(src, encoding="utf-8"))
    my, nb = [], []
    for f in data["features"]:
        code = f["properties"].get("ADM0_A3")
        if code == "MYS":
            my.extend(rings(f["geometry"]))
        elif code in NEIGHBOURS:
            nb.extend(rings(f["geometry"]))
    result = {
        "source": "Natural Earth 1:50m Admin 0 countries v5.1.2 (public domain)",
        "pxPerDegree": K,
        "latTop": LAT_TOP,
        "latBottom": LAT_BOTTOM,
        "width": round(width, 2),
        "height": round((LAT_TOP - LAT_BOTTOM) * K, 2),
        "panels": [],
    }
    for p in PANELS:
        result["panels"].append({
            **{k: p[k] for k in ("id", "label", "lon0", "lon1", "x", "y", "w", "h")},
            "malaysia": path_for(p, my),
            "neighbours": path_for(p, nb),
        })
    out = "tools/malaysia-map.json"
    json.dump(result, open(out, "w", encoding="utf-8"), separators=(",", ":"))
    print(out, "width", result["width"], "height", result["height"],
          "bytes", sum(len(p["malaysia"]) + len(p["neighbours"]) for p in result["panels"]))


if __name__ == "__main__":
    main(sys.argv[1])
