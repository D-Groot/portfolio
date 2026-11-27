import numpy as np
from PIL import Image, ImageEnhance, ImageFilter

SOURCE_FILE = "avatar.png"
OUTPUT_SVG = "binary-portrait2.svg"

# Resolution & cell spacing: crisp digits without bloating SVG size
COLS, ROWS = 74, 74
CELL_PX = 8
SVG_W, SVG_H = COLS * CELL_PX, ROWS * CELL_PX

# Load image, apply slight sharpening & contrast so facial contours read clearly
raw = Image.open(SOURCE_FILE).convert("RGB")
enhanced = ImageEnhance.Contrast(raw).enhance(1.4)
enhanced = ImageEnhance.Sharpness(enhanced).enhance(1.25)

sampled = np.array(enhanced.resize((COLS, ROWS), Image.Resampling.LANCZOS), dtype=np.float32)
luminance = sampled.mean(axis=2)

# High-contrast AI/ML palette (white highlights, electric cyan, teal, indigo)
COLOR_PALETTE = [
    (248, 250, 252, "#F8FAFC"),
    (56, 189, 248, "#38BDF8"),
    (45, 212, 191, "#2DD4BF"),
    (129, 140, 248, "#818CF8"),
    (59, 130, 246, "#3B82F6"),
]


def match_palette(r: float, g: float, b: float) -> str:
    closest = "#38BDF8"
    min_d = float("inf")
    for pr, pg, pb, hex_code in COLOR_PALETTE:
        d = (r - pr) ** 2 + (g - pg) ** 2 + (b - pb) ** 2
        if d < min_d:
            min_d = d
            closest = hex_code
    return closest


bit_elements = []

for row in range(ROWS):
    for col in range(COLS):
        lum_val = float(luminance[row, col])
        # Filter out dark background pixels so your silhouette stands out cleanly
        if lum_val < 35:
            continue

        r_val, g_val, b_val = sampled[row, col]
        fill_hex = match_palette(r_val, g_val, b_val)

        # Deterministic mix of '1' and '0' digits across the portrait
        digit = "1" if ((col * 5 + row * 9 + int(lum_val)) % 2 == 0) else "0"

        target_x = col * CELL_PX + 1.5
        target_y = row * CELL_PX + 6.5

        # Drop downward into place while keeping initial visibility above 0
        fall_offset = -30 - ((col * 7 + row * 3) % 48)
        stagger_delay = round(((col + row) % 28) * 0.022, 3)
        font_sz = 7.3 if lum_val > 155 else 6.5

        bit_elements.append(
            f'<text x="{target_x:.1f}" y="{target_y:.1f}" fill="{fill_hex}" '
            f'font-size="{font_sz}" style="--fall-y:{fall_offset}px;animation-delay:{stagger_delay}s">'
            f"{digit}</text>"
        )

svg_markup = f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 {SVG_W} {SVG_H}" width="{SVG_W}" height="{SVG_H}" role="img" aria-label="Animated binary portrait made of 1 and 0 bits">
  <defs>
    <linearGradient id="canvasBg" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#060A13" />
      <stop offset="100%" stop-color="#0F172A" />
    </linearGradient>
    <clipPath id="roundedClip">
      <rect x="4" y="4" width="{SVG_W - 8}" height="{SVG_H - 8}" rx="28" ry="28" />
    </clipPath>
  </defs>

  <style>
    text {{
      font-family: 'Fira Code', 'JetBrains Mono', 'Consolas', 'Courier New', monospace;
      font-weight: 700;
      user-select: none;
      animation: bitDrop 1.15s cubic-bezier(0.22, 1, 0.36, 1) both;
    }}

    @keyframes bitDrop {{
      0% {{
        opacity: 0.35;
        transform: translateY(var(--fall-y));
      }}
      100% {{
        opacity: 1;
        transform: translateY(0px);
      }}
    }}
  </style>

  <rect x="0" y="0" width="{SVG_W}" height="{SVG_H}" rx="32" ry="32" fill="url(#canvasBg)" stroke="#1E293B" stroke-width="2" />
  <g clip-path="url(#roundedClip)">
    {"".join(bit_elements)}
  </g>
</svg>
"""

with open(OUTPUT_SVG, "w", encoding="utf-8") as out_file:
    out_file.write(svg_markup)

print(f"Generated {OUTPUT_SVG} with {len(bit_elements)} binary bits ({len(svg_markup) / 1024:.1f} KB).")