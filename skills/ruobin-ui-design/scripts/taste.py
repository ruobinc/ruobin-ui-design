"""Query scoped design guidance or check its structure and reference links."""
import argparse
import json
from pathlib import Path
import re

ROOT = Path(__file__).resolve().parents[1]
SCOPES = 'analytics chat work approval demo'.split()


def validate(rows):
    moves = set()
    seen = set()
    covered = set()
    for row in rows:
        if set(row) - {"move"} != set('id scope basis confidence rule exception'.split()):
            raise ValueError('Unexpected fields')
        key = row['id']
        if not re.fullmatch('[a-z-]+', key) or key in seen:
            raise ValueError(f'Duplicate or invalid decision: {key}')
        seen.add(key)
        scopes = row['scope']
        if not isinstance(scopes, list) or not scopes or set(scopes) - set(SCOPES + ['all']):
            raise ValueError(key)
        covered.update(scopes)
        if "move" in row:
            if len(scopes) != 1 or scopes[0] in moves or not row["move"].strip():
                raise ValueError(key)
            moves.update(scopes)
        if row['basis'] not in ('explicit', 'selection', 'review', 'hypothesis'):
            raise ValueError(key)
        if row['confidence'] not in ('low', 'medium', 'high') or (
                row['confidence'] == 'high' and row['basis'] != 'explicit'):
            raise ValueError(key)
        if not all(row[k].strip() for k in ('rule', 'exception')):
            raise ValueError(key)
    if moves != set(SCOPES):
        raise ValueError("Each scope needs a design hypothesis")
    if covered != set(SCOPES + ['all']):
        raise ValueError('Missing scope')


def links():
    parts = (ROOT / 'SKILL.md').read_text(encoding='utf8').split('---', 2)
    if len(parts) != 3 or parts[0].strip():
        raise ValueError('Missing frontmatter')
    for field in ('name', 'description'):
        values = re.findall('^' + field + r':[ \t]*(.+)$', parts[1], re.M)
        if len(values) != 1 or not values[0].strip():
            raise ValueError(field)
        if field == 'name' and (values[0].strip() != 'ruobin-ui-design' or
                ROOT.name != 'ruobin-ui-design' and not re.fullmatch('skill-[0-9a-f]{32}', ROOT.name)):
            raise ValueError('Unexpected skill or folder name')
    todo = [ROOT / 'SKILL.md']
    seen = set()
    while todo:
        doc = todo.pop()
        if doc in seen:
            continue
        seen.add(doc)
        for href in re.findall(r'\]\(([^)]+)\)', doc.read_text(encoding='utf8')):
            if href.startswith('https://'):
                continue
            name, _, anchor = href.partition('#')
            dest = (doc.parent / name).resolve() if name else doc
            if ROOT not in dest.parents or not dest.is_file():
                raise ValueError(href)
            if anchor and anchor not in [s.lower().replace(' ', '-') for s in
                    re.findall('^#+ (.+)$', dest.read_text(encoding='utf8'), re.M)]:
                raise ValueError(href)
            if dest.suffix == '.md':
                todo.append(dest)
            else:
                seen.add(dest)
    for sub in ('references', 'scripts'):
        for p in (ROOT / sub).rglob('*'):
            if p.is_file() and '__pycache__' not in p.parts and p not in seen:
                raise ValueError(f'Unreachable: {p}')


if __name__ == '__main__':
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('scope', nargs='*')
    parser.add_argument('--check', action='store_true')
    args = parser.parse_args()
    aliases = {'landing':'demo','lp':'demo','booking':'work','return':'approval'}
    args.scope = [aliases.get(x.lower(), x.lower()) for x in args.scope]
    rows = json.loads((ROOT / 'references/profile.json').read_text(encoding='utf8'))
    validate(rows)
    if args.check:
        links()
        print('Profile structure and local links OK')
    if set(args.scope) - set(SCOPES + ['all']):
        parser.error('Choose from ' + ', '.join(SCOPES + ['all']))
    if args.scope or not args.check:
        for r in rows:
            if not args.scope or set(r['scope']).intersection(['all'] + args.scope):
                print(r['id'], r['basis'], r['confidence'], r['rule'], r['exception'])
                if "move" in r:
                    print("  Try (hypothesis):", r["move"])
