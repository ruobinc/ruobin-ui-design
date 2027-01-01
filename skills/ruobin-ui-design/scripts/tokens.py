"""Validate opaque token pairs and optionally emit scoped CSS variables."""
import argparse
import json
from pathlib import Path
import re

def luminance(color):
    if not re.fullmatch('#[0-9a-fA-F]{6}', color):
        raise ValueError(color)
    channels = [int(color[i:i+2], 16)/255 for i in (1, 3, 5)]
    return sum(w * (x/12.92 if x <= .04045 else ((x+.055)/1.055)**2.4)
               for w, x in zip((.2126, .7152, .0722), channels))

def check(colors):
    pairs = [('on-field','field',4.5), ('on-action','action',4.5), ('on-selection','selection',4.5),
             ('focus','selection',3)]
    for bg in ('ground','surface'):
        pairs.extend((fg,bg,4.5) for fg in ('ink','muted','warning'))
        pairs.extend((fg,bg,3) for fg in ('border','focus','action','mark'))
    for fg,bg,minimum in pairs:
        lo,hi = sorted(luminance(colors[k]) for k in (fg,bg))
        ratio = (hi+.05)/(lo+.05)
        if ratio < minimum:
            raise ValueError(f'{fg}/{bg} {ratio:.3f} below {minimum}')
    return len(pairs)

def palette(data, theme, field=None):
    # Preserve prior output when no explicit color is supplied.
    name = field or {'light':'lime', 'dark':'mint'}[theme]
    return {**data[theme], **data['fields'][name]}

def css(data, theme, field=None):
    values = {**data['common'], **palette(data, theme, field)}
    lines = [f'  --ru-{name}: {value};' for name,value in values.items()]
    return f'[data-ru-theme="{theme}"] {{\n'+'\n'.join(lines)+'\n}'

if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--css', choices=['light','dark','both'])

    data = json.loads((Path(__file__).resolve().parents[1]/'references/tokens.json').read_text(encoding='utf8'))
    parser.add_argument('--field', choices=sorted(data['fields']))
    args = parser.parse_args()
    if data['light'].keys() != data['dark'].keys():
        raise ValueError('Theme keys differ')
    for theme in ('light','dark'):
        for field in data['fields']:
            count = check(palette(data, theme, field))
        if not args.css:
            print(theme, count - 1, 'base pairs and', len(data['fields']), 'field pairs OK')
    if args.css:
        for theme in ('light','dark'):
            if args.css in ('both',theme):
                print(css(data,theme,args.field))
