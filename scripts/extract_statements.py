"""Transcribe declaration headers in source order without pretty-printing."""
import re
from pathlib import Path

root = Path(__file__).resolve().parents[1]
full, short = [], []
for f in sorted((root / 'lean/hyperbolicity-jets-cert/Certificates').glob('*.lean')):
    s = f.read_text()
    title = '\n-- Certificates.' + f.stem + '\n'
    full.append(title)
    short.append(title)
    for m in re.finditer(r'^namespace .*?$|^theorem .*?(?= := by| :=\n|\n:=)', s, re.M | re.S):
        decl = m[0] + '\n'
        full.append(decl)
        if re.match(r'theorem (tensorBlock|radial|diagonal|plus|minus|rank|symmetry|moving)[1-9]\d* ', decl):
            continue
        if 'Wave4' in f.name and decl.startswith('theorem ') and decl.split()[1] not in (
            'first second coprime capacity independent tangent tangentMap orb8 lowOrder orbitBudget sharpen restricted projection '
            'genusTwo surfaceProjection newWindow centres projA projB projBez costs degree deletion '
            'simpleBound simpleConstants angular budgets moment invariantNine invariantA').split():
            continue
        short.append(decl)
    if 'Wave3' in f.name:
        short.append(s[s.index('def ax (k : Nat)'):s.index('theorem rowReciprocal')])
    if 'Wave4' in f.name:
        short.append('\nnamespace Wave4L\n')
    for name in {
        'Wave4_L': ['evaluate', 'pack', 'cols', 'laplace', 'residues', 'minor', 'fullRank'],
        'Wave5_O': ['term', 'jets'],
        'Wave5_P': ['chi', 'mult', 'gain', 'checkInv'],
        'Wave6_R': ['part', 'euler', 'upper', 'mult', 'gain', 'check', 'block'],
    }.get(f.stem[:7], []):
        m = re.search(r'^def ' + name + r' .*?(?=^\S)', s, re.M | re.S)
        short.append(m[0])
assert sum(d.startswith('theorem ') for d in full) == 237
for name, data in [('all_237_signatures',full),('lean_theorem_statements',short)]:
    out = root / 'evidence' / (name + '.txt')
    out.write_text('-- Verbatim excerpts in file order. Namespace openings mark source locations.\n'
                   '-- See all_237_signatures.txt for every index and auxiliary theorem.\n' + ''.join(data).rstrip('\n') + '\n')
    print(name, out.stat().st_size)
    if name == 'lean_theorem_statements':
        assert out.stat().st_size <= 25000
