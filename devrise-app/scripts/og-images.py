"""Branded 1200x630 share images (og:image) for every page in the sitemap.

Run after `npm run build` (it reads titles from dist/), then commit public/og/:
    python scripts/og-images.py
File names match ogImageFor() in src/data/seo.js.
"""
import html
import pathlib
import re

from PIL import Image, ImageDraw, ImageFilter, ImageFont

ROOT = pathlib.Path(__file__).resolve().parent.parent
DIST = ROOT / 'dist'
OUT = ROOT / 'public' / 'og'
FONTS = pathlib.Path('C:/Windows/Fonts')
W, H = 1200, 630
BRAND = ' | 360DevRise'

# Accent per section, matching the site's brand colours.
ACCENTS = {
    'services': (108, 99, 255), 'projects': (34, 211, 165), 'blog': (244, 114, 182),
    'tools': (34, 211, 165), 'book-a-call': (34, 211, 165),
}
LABELS = {'services': 'Service', 'projects': 'Case study', 'blog': 'Guide', 'tools': 'Free tool', 'book-a-call': 'Free tool'}


def font(name, size):
    return ImageFont.truetype(str(FONTS / name), size)


def wrap(draw, text, fnt, width):
    lines, line = [], ''
    for word in text.split():
        test = f'{line} {word}'.strip()
        if draw.textlength(test, font=fnt) <= width:
            line = test
        else:
            lines.append(line)
            line = word
    lines.append(line)
    return lines


def background(accent):
    img = Image.new('RGB', (W, H), (5, 5, 8))
    glow = Image.new('RGB', (W, H), (5, 5, 8))
    g = ImageDraw.Draw(glow)
    g.ellipse((-200, -260, 620, 420), fill=tuple(int(c * 0.55) for c in accent))
    g.ellipse((760, 300, 1420, 900), fill=(20, 40, 110))
    glow = glow.filter(ImageFilter.GaussianBlur(140))
    img = Image.blend(img, glow, 0.9)
    d = ImageDraw.Draw(img)
    for x in range(0, W, 48):
        d.line([(x, 0), (x, H)], fill=(14, 15, 26))
    for y in range(0, H, 48):
        d.line([(0, y), (W, y)], fill=(14, 15, 26))
    return img


def render(route, title):
    section = route.strip('/').split('/')[0] if route != '/' else ''
    accent = ACCENTS.get(section, (108, 99, 255))
    label = LABELS.get(section, 'Bangalore, India')
    img = background(accent)
    d = ImageDraw.Draw(img)

    logo = Image.open(ROOT / 'public' / 'logo.webp').convert('RGB')
    logo = logo.resize((int(logo.width * 70 / logo.height), 70))
    img.paste(logo, (72, 60), mask=logo.convert('L').point(lambda v: 255 if v > 60 else int(v * 4)))

    d.rounded_rectangle((72, 196, 72 + d.textlength(label.upper(), font=font('segoeuib.ttf', 22)) + 40, 240), radius=22, outline=accent, width=2)
    d.text((92, 203), label.upper(), font=font('segoeuib.ttf', 22), fill=accent)

    size = 76
    while size > 44:
        fnt = font('seguibl.ttf', size)
        lines = wrap(d, title, fnt, W - 144)
        if len(lines) <= 3:
            break
        size -= 4
    y = 270
    for line in lines:
        d.text((72, y), line, font=fnt, fill=(245, 246, 251))
        y += int(size * 1.15)

    d.text((72, H - 78), '360devrise.com', font=font('segoeuib.ttf', 26), fill=(170, 176, 196))
    d.text((W - 72, H - 78), 'Websites · Apps · SEO · AI', font=font('segoeui.ttf', 26), fill=(170, 176, 196), anchor='ra')
    d.rectangle((0, H - 8, W, H), fill=accent)
    return img


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    sitemap = (DIST / 'sitemap.xml').read_text(encoding='utf-8')
    routes = [re.sub(r'^https://www\.360devrise\.com', '', u) or '/' for u in re.findall(r'<loc>([^<]+)</loc>', sitemap)]
    for route in routes:
        page = DIST / ('index.html' if route == '/' else route.strip('/') + '/index.html')
        title = html.unescape(re.search(r'<title>([^<]*)</title>', page.read_text(encoding='utf-8')).group(1))
        if route == '/':
            title = 'Software, Website & App Development Company in Bangalore'
        elif title.endswith(BRAND):
            title = title[: -len(BRAND)]
        name = 'home' if route == '/' else route.strip('/').replace('/', '--')
        render(route, title).save(OUT / f'{name}.jpg', quality=84, optimize=True, progressive=True)
    print(f'wrote {len(routes)} images to {OUT}')


if __name__ == '__main__':
    main()
