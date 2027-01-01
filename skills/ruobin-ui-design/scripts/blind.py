"""Assign neutral labels locally and decode multi-pick or ranked ballots."""
import argparse
import json
from pathlib import Path
from random import SystemRandom
import re
import sys

AXES = ('第一印象・美しさ', 'データ表現の魅力', '動いている感', '実際に使いたい', '作品としての完成度')


def assign(names):
    if not 2 <= len(names) <= 99 or len(set(names)) != len(names) or any(not n.strip() for n in names):
        raise ValueError('Use 2–99 distinct, nonempty candidate names')
    order = sorted(names)
    SystemRandom().shuffle(order)
    return {f'{i:02}': name for i, name in enumerate(order, 1)}


def decode(key, answers):
    if not isinstance(key, dict) or not 2 <= len(key) <= 99 or set(key) != {f'{i:02}' for i in range(1,len(key)+1)}:
        raise ValueError('Invalid key')
    if not all(isinstance(x,str) and x.strip() for x in key.values()) or len(set(key.values())) != len(key):
        raise ValueError('Invalid candidate names')
    if not isinstance(answers, dict) or not answers:
        raise ValueError('Provide a JSON object with one string per criterion')
    result = {}
    for axis, raw in answers.items():
        if not axis.strip() or not isinstance(raw,str):
            raise ValueError('Invalid criterion or answer')
        value = raw.strip()
        if value in ('差なし','該当なし','未評価'):
            result[axis] = {'status':value}
            continue
        groups = [[s.strip() for s in re.split('[、,，]', part)] for part in re.split('[>＞]',value)]
        labels = [s for group in groups for s in group]
        if len(set(labels)) != len(labels) or not set(labels) <= key.keys():
            raise ValueError('Unknown, missing or duplicate label in '+axis)
        result[axis] = {'ordered_groups' if len(groups)>1 else 'selected_groups':
                        [[key[s] for s in group] for group in groups]}
    return result


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('key', type=Path)
    group = parser.add_mutually_exclusive_group(required=True)
    group.add_argument('--assign', nargs='+')
    group.add_argument('--decode', type=Path)
    args = parser.parse_args()
    try:
        if args.assign:
            key = assign(args.assign)
            args.key.touch(mode=0o600, exist_ok=False)
            args.key.write_text(json.dumps(key, ensure_ascii=False),encoding='utf8')
            print(' / '.join(key), file=sys.stderr)
            output = dict.fromkeys(AXES,'未評価')
        else:
            output = decode(*(json.loads(p.read_text(encoding='utf8')) for p in (args.key,args.decode)))
        print(json.dumps(output, ensure_ascii=False, indent=2))
    except (ValueError,OSError) as error:
        parser.error(str(error))


if __name__ == '__main__':
    main()
