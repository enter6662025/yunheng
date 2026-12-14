"""Export the self-contained, edited web page. Standard library, Python 3.9+."""
from pathlib import Path
import base64
import re

root = Path(__file__).resolve().parent
def local(path):
    source = (root / path).resolve()
    if root not in source.parents:
        raise ValueError(path)
    return source

def embed_asset(match):
    key, name = match.groups()
    path = local(name)
    mime = {
        '.jpg': 'image/jpeg', '.jpeg': 'image/jpeg', '.webp': 'image/webp',
        '.png': 'image/png', '.svg': 'image/svg+xml', '.json': 'application/json',
        '.csv': 'text/csv'
    }[path.suffix.lower()]
    body = base64.b64encode(path.read_bytes()).decode('ascii')
    return f'{key}="data:{mime};base64,{body}"'

def inline(match):
    css, js = match.groups()
    tag = 'style' if css else 'script'
    content = local(css or js).read_text(encoding='utf-8-sig')
    if f'</{tag}' in content.lower():
        raise ValueError(f'请先转义 {css or js} 中的 </{tag} 标签')
    return f'<{tag}>\n{content}\n</{tag}>'

html = local('index.html').read_text(encoding='utf-8-sig')
html = re.sub(r'\b(src|href)="((?:assets|downloads)/[^"]+)"', embed_asset, html)
html = re.sub(r'<link rel="stylesheet" href="(css/[^"]+)">|<script src="((?:js|data)/[^"]+)"></script>', inline, html)
dest = local('dist/云衡-离线演示.html')
dest.parent.mkdir(exist_ok=True)
dest.write_text(html, encoding='utf-8')
print(dest)
