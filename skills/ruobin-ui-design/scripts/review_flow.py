"""Build a private, offline contact sheet from authorized UI captures."""
import argparse
import base64
from html import escape
from pathlib import Path
import sys
from io import BytesIO
try:
    from PIL import Image
except ImportError:
    sys.exit("Pillow is required to decode captures. Alternatively inspect originals directly.")

STATES = ('start', 'action', 'result')
EXTRA = ('error', 'return')
FORMATS = {'.png': ('png', b'\x89PNG\r\n\x1a\n'), '.jpg': ('jpeg', b'\xff\xd8\xff'),
           '.jpeg': ('jpeg', b'\xff\xd8\xff'), '.webp': ('webp', b'RIFF')}

def read_image(path):
    fmt, magic = FORMATS[path.suffix.lower()]
    data = path.read_bytes()
    if not data.startswith(magic) or (fmt == 'webp' and data[8:12] != b'WEBP'):
        raise ValueError(f'Unexpected format: {path}')
    with Image.open(BytesIO(data)) as image:
        if image.format.lower() != fmt:
            raise ValueError(f'Unexpected format: {path}')
        image.load()
        width = image.width
    return width, f'data:image/{fmt};base64,' + base64.b64encode(data).decode('ascii')

def build(dirs, full=False):
    if len({p.resolve() for p in dirs}) != len(dirs):
        raise ValueError('Use distinct input directories')
    if len({p.resolve().name.casefold() for p in dirs}) != len(dirs):
        raise ValueError('Use distinct folder labels')
    widths = set()
    rows = []
    for folder in dirs:
        cells = {}
        for path in sorted(folder.iterdir()):
            if path.stem.lower() in STATES + EXTRA and path.stem != path.stem.lower():
                raise ValueError(f'Use lowercase state names: {path.name}')
            if path.stem not in STATES + EXTRA or path.suffix.lower() not in FORMATS:
                continue
            if path.stem in cells:
                raise ValueError(f'Duplicate {path.stem} in {folder}')
            width, cells[path.stem] = read_image(path)
            widths.add(width)
        rows.append(cells)
    if len(widths) > 1:
        raise ValueError('Mixed pixel widths. Separate sheets by viewport and device scale.')
    columns = tuple(s for s in ('start', 'action', 'error', 'result', 'return')
                    if full or s in STATES or any(s in r for r in rows))
    missing = [f'{p}/{s}' for p, r in zip(dirs, rows) for s in columns if s not in r]
    if missing:
        raise ValueError('Missing captures: ' + ', '.join(missing))
    page = ['''<!doctype html><html lang="ja"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; img-src data:; style-src 'unsafe-inline'">
<title>操作フローの比較</title><style>
body{font:15px system-ui;background:#ececec;color:#181818;margin:16px}
label{display:inline-block;padding:12px}table{border-spacing:8px;table-layout:fixed;width:100%}
th{font-weight:600;overflow-wrap:anywhere}td{vertical-align:top}img{width:100%;display:block}
#mono:checked~table img{filter:grayscale(1)}
#small:checked~table{max-width:760px;min-width:0}
@media(max-width:700px){table{min-width:820px}}
#native:checked~table{table-layout:auto;width:max-content;max-width:none}
#native:checked~table img{width:auto;max-width:none}
</style><body><input id="mono" type="checkbox"><label for="mono">白黒</label>
<input id="small" type="checkbox"><label for="small">縮小</label>
<input id="native" type="checkbox"><label for="native">原寸</label>
<table><thead><tr><th style="width:12%">案</th>''']
    names = dict(start='開始', action='操作中', result='結果', error='エラー', **{'return':'戻った後'})
    page.extend(f'<th scope="col">{names[s]}</th>' for s in columns)
    page.append('</tr></thead><tbody>')
    for folder, cells in zip(dirs, rows):
        label = escape(folder.resolve().name)
        page.append(f'<tr><th scope="row">{label}</th>')
        for s in columns:
            page.append(f'<td><img alt="{label} {names[s]}" src="{cells[s]}"></td>')
        page.append('</tr>')
    return ''.join(page) + '</tbody></table></body></html>'

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('folders', nargs='+', type=Path)
    parser.add_argument('-o', '--output', type=Path, required=True)
    parser.add_argument('--full', action='store_true', help='Require all five states in recovery order')
    args = parser.parse_args()
    try:
        page = build(args.folders, args.full)
        with args.output.open('x', encoding='utf-8') as out:
            out.write(page)
    except (ValueError, OSError) as exc:
        sys.exit(str(exc))
    print('Local sheet created. Check every image visually before drawing conclusions.')

if __name__ == '__main__':
    main()
