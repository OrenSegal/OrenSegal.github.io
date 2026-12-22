# One-off generator for public/ny-noise.svg, the dot map on the ny-noise project page.
# Input is the published web/public/data/cells.json from github.com/OrenSegal/ny-noise:
# one dot per ~250 m hex cell, sized by its count of noise complaints over the window.
# Run: uv run --no-project --with h3 python scripts/generate-noise-map.py <cells.json>
import json
import math
import sys
from pathlib import Path

import h3

data = json.loads(Path(sys.argv[1]).read_text())
points = [(*h3.cell_to_latlng(cell), n) for cell, n in zip(data["h3"], data["complaints"], strict=True) if n > 0]

WIDTH = 1000
lats, lngs = [p[0] for p in points], [p[1] for p in points]
squeeze = math.cos(math.radians((min(lats) + max(lats)) / 2))
scale = WIDTH / ((max(lngs) - min(lngs)) * squeeze)
height = round((max(lats) - min(lats)) * scale)

# Diameter in map units per class; breaks are quantiles, so each class is stated by rank, not by an invented threshold.
CLASSES = [(0.40, 2), (0.70, 3.6), (0.88, 5.4), (0.96, 7.2), (1.0, 9)]
ranked = sorted(points, key=lambda p: p[2])
paths, start = [], 0
for share, diameter in CLASSES:
    end = round(len(ranked) * share)
    d = "".join(f"M{(lng - min(lngs)) * squeeze * scale:.0f} {(max(lats) - lat) * scale:.0f}h0" for lat, lng, _ in ranked[start:end])
    paths.append(f'<path stroke-width="{diameter}" d="{d}"/>')
    start = end

svg = (
    f'<svg xmlns="http://www.w3.org/2000/svg" viewBox="-6 -6 {WIDTH + 12} {height + 12}" '
    f'fill="none" stroke="#fff" stroke-linecap="round">{"".join(paths)}</svg>\n'
)
Path(__file__).parent.parent.joinpath("public/ny-noise.svg").write_text(svg)
print(len(points), "cells", len(svg), "bytes", WIDTH, "x", height)
