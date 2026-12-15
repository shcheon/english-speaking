"""영어스피킹 앱 아이콘을 만든다 — public/ 아래 PNG·SVG·manifest.

토스 블루 그라데이션(#3182F6 → #1B64DA) 위에 입체감 있는 흰 말풍선과 'EN' 한 글자.
아이폰 홈 화면(iOS 는 apple-touch-icon 을 자기 모양으로 잘라 쓰므로 꽉 찬 정사각형)과
북마크·탭(favicon), 안드로이드(manifest)에 같은 그림을 쓴다.

    python3 scripts/make-icons.py
"""

import os
import numpy as np
from PIL import Image, ImageDraw, ImageFilter, ImageFont

HERE = os.path.dirname(os.path.abspath(__file__))
PUBLIC = os.path.join(HERE, '..', 'public')
FONT_BOLD = '/usr/share/fonts/truetype/dejavu/DejaVuSans-Bold.ttf'
if not os.path.exists(FONT_BOLD):
    FONT_BOLD = '/usr/local/lib/python3.12/site-packages/matplotlib/mpl-data/fonts/ttf/DejaVuSans-Bold.ttf'

S = 2048  # 여기서 크게 그린 뒤 줄인다 (계단 없이 매끈하게)

# 토스 블루 — 왼쪽 위는 밝게, 오른쪽 아래는 깊게
C_LIGHT = np.array([0x63, 0xA9, 0xFF], dtype=np.float32)
C_MID = np.array([0x31, 0x82, 0xF6], dtype=np.float32)
C_DEEP = np.array([0x1B, 0x5F, 0xD6], dtype=np.float32)


def background() -> Image.Image:
    yy, xx = np.mgrid[0:S, 0:S].astype(np.float32)
    # 대각선 진행도 — 왼쪽 위 0, 오른쪽 아래 1
    t = np.clip((xx / S) * 0.42 + (yy / S) * 0.72, 0.0, 1.0)
    img = np.zeros((S, S, 3), dtype=np.float32)
    first = t < 0.5
    k = np.where(first, t / 0.5, (t - 0.5) / 0.5)[..., None]
    img[:] = np.where(first[..., None], C_LIGHT + (C_MID - C_LIGHT) * k, C_MID + (C_DEEP - C_MID) * k)

    # 왼쪽 위 부드러운 빛 — 유리처럼 보이게
    gx = (xx / S - 0.24) * 1.25
    gy = (yy / S - 0.16) * 1.25
    glow = np.exp(-(gx * gx + gy * gy) / 0.16)[..., None] * 0.22
    img = img + (255.0 - img) * glow

    # 오른쪽 아래 살짝 가라앉히기
    vx = (xx / S - 0.92) * 1.15
    vy = (yy / S - 1.02) * 1.15
    vign = np.exp(-(vx * vx + vy * vy) / 0.38)[..., None] * 0.20
    img = img * (1.0 - vign)

    return Image.fromarray(np.clip(img, 0, 255).astype(np.uint8), 'RGB').convert('RGBA')


def bubble_mask() -> Image.Image:
    """말풍선(둥근 사각형 + 왼쪽 아래 꼬리) 실루엣."""
    m = Image.new('L', (S, S), 0)
    d = ImageDraw.Draw(m)
    left, right = int(0.180 * S), int(0.820 * S)
    top, bottom = int(0.188 * S), int(0.700 * S)
    r = int(0.152 * S)
    d.rounded_rectangle([left, top, right, bottom], radius=r, fill=255)
    # 꼬리 — 말풍선 왼쪽 아래에 붙은 둥근 삼각형 (아래 끝은 넓적하게)
    tail = [
        (int(0.252 * S), int(0.640 * S)),
        (int(0.448 * S), int(0.640 * S)),
        (int(0.238 * S), int(0.822 * S)),
    ]
    d.polygon(tail, fill=255)
    # 테두리 전체를 살짝 뭉개 문턱으로 다시 잘라 꼬리 끝까지 둥글게
    m = m.filter(ImageFilter.GaussianBlur(int(0.013 * S)))
    m = m.point(lambda v: 255 if v > 127 else 0)
    return m


def build_master() -> Image.Image:
    base = background()
    mask = bubble_mask()

    # 말풍선 그림자 — 아래로 살짝
    shadow = Image.new('RGBA', (S, S), (0, 0, 0, 0))
    shadow.putalpha(mask.filter(ImageFilter.GaussianBlur(int(0.035 * S))))
    shadow = shadow.point(lambda v: int(v * 0.34))
    shadow = Image.composite(shadow, Image.new('RGBA', (S, S), (0, 0, 0, 0)), Image.new('L', (S, S), 255))
    base.alpha_composite(shadow, (0, int(0.012 * S)))

    # 말풍선 본체 — 위는 순백, 아래로 아주 옅은 푸른 기
    fill = np.zeros((S, S, 3), dtype=np.float32)
    yy = np.linspace(0.0, 1.0, S, dtype=np.float32)[:, None, None]
    top_c = np.array([255, 255, 255], dtype=np.float32)
    bot_c = np.array([0xEC, 0xF3, 0xFF], dtype=np.float32)
    fill[:] = top_c + (bot_c - top_c) * np.clip((yy - 0.18) / 0.62, 0, 1)
    body = Image.fromarray(fill.astype(np.uint8), 'RGB').convert('RGBA')
    body.putalpha(mask)
    base.alpha_composite(body)

    # 'EN' — 말풍선 안 가운데
    size = int(0.0105 * S) * 0
    target_w = 0.375 * S
    size = 100
    font = ImageFont.truetype(FONT_BOLD, size)
    bbox = font.getbbox('EN')
    w = bbox[2] - bbox[0]
    size = int(size * target_w / w)
    font = ImageFont.truetype(FONT_BOLD, size)
    bbox = font.getbbox('EN')
    tw, th = bbox[2] - bbox[0], bbox[3] - bbox[1]
    tx = (S - tw) / 2 - bbox[0]
    ty = 0.428 * S - th / 2 - bbox[1]
    ImageDraw.Draw(base).text((tx, ty), 'EN', font=font, fill=(0x1B, 0x64, 0xDA, 255))

    return base


def save(master: Image.Image, name: str, px: int) -> None:
    path = os.path.join(PUBLIC, name)
    master.resize((px, px), Image.LANCZOS).convert('RGB').save(path, optimize=True)
    print('saved', path, px)


def main() -> None:
    master = build_master()
    save(master, 'apple-touch-icon.png', 180)
    save(master, 'icon-192.png', 192)
    save(master, 'icon-512.png', 512)
    save(master, 'favicon-32x32.png', 32)
    save(master, 'favicon-16x16.png', 16)
    master.resize((512, 512), Image.LANCZOS).save(os.path.join(HERE, '..', 'tmp', 'icon-preview.png'), optimize=True)


if __name__ == '__main__':
    main()
