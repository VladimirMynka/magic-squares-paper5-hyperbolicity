from __future__ import annotations
from pathlib import Path
from fractions import Fraction as Fr
from math import comb
import json, re, sys, time
import numpy as np
from magic_squares_logging import ProofRun

def tensors(raw, run):
    body = raw.decode().split("\n", 1)[1]
    data = json.loads(body)["tensors"]
    tens = []
    for n in range(1, 10):
        d = data[f"pp_{n}"]
        tens.append({int(k): {tuple(map(int, xy.split(","))): int(v) for xy, v in dd.items()} for k, dd in d.items()})
    run.check(all(sorted(t) == list(range(25)) for t in tens),
              ok="G1 nine tensors, each with dx-exponents k=0..24", fail="G1 tensor index set wrong")
    return tens
def build_A(tens: list) -> list:
    """A[n][k] = (x^3-x)^a (y^3-y)^b Q_k as a 65x65 object array (row = x exponent)."""
    def cubic_pow(e):
        poly = np.array([1], dtype=object)
        base = np.array([0, -1, 0, 1], dtype=object)
        for _ in range(e):
            poly = np.convolve(poly, base)
        return poly
    cp = [cubic_pow(e) for e in range(13)]
    A = []
    for t in tens:
        row = []
        for k in range(25):
            a, b = 12 - k // 2, 12 - (24 - k) // 2
            Q = np.zeros((65, 65), dtype=object)
            for (x, y), c in t[k].items():
                Q[x, y] += c
            M = np.zeros((65, 65), dtype=object)
            T = np.zeros((65, 65), dtype=object)
            for y in range(65):
                col = Q[:, y]
                if any(col):
                    cv = np.convolve(col, cp[a])
                    assert not any(cv[65:])
                    T[:, y] = cv[:65]
            for x in range(65):
                r = T[x, :]
                if any(r):
                    cv = np.convolve(r, cp[b])
                    assert not any(cv[65:])
                    M[x, :] = cv[:65]
            row.append(M)
        A.append(row)
    return A
def inv_vec(a, p):
    r = np.ones_like(a)
    b = a % p
    e = p - 2
    while e:
        if e & 1:
            r = r * b % p
        b = b * b % p
        e >>= 1
    return r


def rows_mod(A, cs, c, p):
    """Compressed rows on y=c(x-2)+5: R[q][col][row] with row 0=N, 1=N_x+uN_y, 2=N_u as arrays [u][x]."""
    d0 = (5 - 2 * c) % p
    ell = np.array([d0, c % p], dtype=np.int64)

    def restrict(M):  # M object (X,Y) exact -> poly in x mod p
        out = np.zeros(M.shape[0] + M.shape[1], dtype=np.int64)
        for j in range(M.shape[1] - 1, -1, -1):
            out = np.convolve(out, ell)[: len(out)] % p
            col = np.array([int(v) % p for v in M[:, j]], dtype=np.int64)
            out[: len(col)] = (out[: len(col)] + col) % p
        return out[:79]
    tabs = []
    for n in range(9):
        N = np.zeros((25, 79), dtype=np.int64)
        NX = np.zeros((26, 79), dtype=np.int64)
        NU = np.zeros((24, 79), dtype=np.int64)
        NXs = np.zeros((25, 79), dtype=np.int64)
        NYs = np.zeros((25, 79), dtype=np.int64)
        for k in range(25):
            Ak = A[n][k]
            ue = 24 - k
            dx = np.zeros_like(Ak)
            dx[:-1, :] = Ak[1:, :] * np.arange(1, 65, dtype=object)[:, None]
            dy = np.zeros_like(Ak)
            dy[:, :-1] = Ak[:, 1:] * np.arange(1, 65, dtype=object)[None, :]
            rN, rX, rY = restrict(Ak), restrict(dx), restrict(dy)
            N[ue] = (N[ue] + rN) % p
            NX[ue] = (NX[ue] + rX) % p
            NX[ue + 1] = (NX[ue + 1] + rY) % p
            NXs[ue] = (NXs[ue] + rX) % p
            NYs[ue] = (NYs[ue] + rY) % p
            if ue:
                NU[ue - 1] = (NU[ue - 1] + ue * rN) % p
        tabs.append((N, NX, NU, NXs, NYs))
    comp = []
    for q in range(9):
        w = cs[q]
        comp.append(tuple(sum((w[n] % p) * tabs[n][r] for n in range(9)) % p for r in range(3)))
    return tabs, comp


def mul2(a, b, p):
    """bivariate product mod p; arrays [u][x]."""
    out = np.zeros((a.shape[0] + b.shape[0] - 1, a.shape[1] + b.shape[1] - 1), dtype=np.int64)
    for i in range(a.shape[0]):
        if not a[i].any():
            continue
        for j in range(b.shape[0]):
            if b[j].any():
                out[i + j] = (out[i + j] + np.convolve(a[i], b[j]) % p) % p
    return out


def det_mod(cols, p):
    """cols = three compressed columns, each (row0,row1,row2); det of 3x3 [row][col]."""
    tot = None
    for i in range(3):
        j, k = (i + 1) % 3, (i + 2) % 3
        minor = (mul2(cols[j][1], cols[k][2], p) - mul2(cols[k][1], cols[j][2], p)) % p
        term = mul2(cols[i][0], minor, p)
        tot = term if tot is None else (tot + term) % p
    return tot  # [u][x], u up to 72


def eval_x(M, xs, p):
    vals = np.zeros((len(xs), M.shape[0]), dtype=np.int64)
    for d in range(M.shape[1] - 1, -1, -1):
        vals = (vals * xs[:, None] + M[:, d][None, :]) % p
    return vals  # [point][u]


def res_scalar(a, b, p, N=71):
    a = [int(v) for v in a]
    b = [int(v) for v in b]
    while a and a[-1] == 0:
        a.pop()
    while b and b[-1] == 0:
        b.pop()
    if not a or not b:
        return 0
    n, m = len(a) - 1, len(b) - 1
    if n < N and m < N:
        return 0
    z = 1
    if n < N:
        z = pow(b[-1], N - n, p) * (-1) ** (N - n) % p
    if m < N:
        z = pow(a[-1], N - m, p)
    while len(b) > 1:
        n, m = len(a) - 1, len(b) - 1
        inv = pow(b[-1], p - 2, p)
        r = a[:]
        for i in range(len(r) - len(b), -1, -1):
            f = r[i + m] * inv % p
            if f:
                for jj in range(len(b)):
                    r[i + jj] = (r[i + jj] - f * b[jj]) % p
        r = r[:m] if m else []
        while r and r[-1] == 0:
            r.pop()
        if not r:
            return 0
        if (n * m) % 2:
            z = -z % p
        z = z * pow(b[-1], n - (len(r) - 1), p) % p
        a, b = b, r
    return z * pow(b[0], len(a) - 1, p) % p


def res_vec(a, b, p):
    """Formal (71,71) resultants for many points; normal Euclidean degree pattern vectorised,
    every point that leaves the normal pattern recomputed by the general scalar routine."""
    P = a.shape[0]
    a = a[:, :72].copy()
    b = b[:, :72].copy()
    bad = (a[:, 71] == 0) | (b[:, 71] == 0)
    z = np.ones(P, dtype=np.int64)
    # step 1: equal degrees 71: r = a - (a71/b71) b, deg r = 70 expected; factor -b71^(71-70)
    ib = inv_vec(b[:, 71], p)
    f = a[:, 71] * ib % p
    r = (a - f[:, None] * b % p) % p
    bad |= r[:, 70] == 0
    z = (p - b[:, 71]) % p
    A_, B_ = b, r[:, :71]
    deg = 71
    while deg >= 2:  # A_ deg = deg, B_ deg = deg-1
        lb = B_[:, deg - 1]
        bad |= lb == 0
        il = inv_vec(np.where(lb == 0, 1, lb), p)
        R = A_.copy()
        for top in (deg, deg - 1):
            f = R[:, top] * il % p
            sh = top - (deg - 1)
            R[:, sh: sh + deg] = (R[:, sh: sh + deg] - f[:, None] * B_ % p) % p
        bad |= R[:, deg - 2] == 0
        z = z * (lb * lb % p) % p
        A_, B_ = B_, R[:, : deg - 1]
        deg -= 1
    # A_ deg 1, B_ deg 0 constant
    z = z * B_[:, 0] % p
    out = z.copy()
    idx = np.nonzero(bad)[0]
    for i in idx:
        out[i] = res_scalar(a[i], b[i], p)
    return out, len(idx)


def interp(vals, p):
    a = vals.astype(np.int64).copy()
    D = len(a) - 1
    for i in range(1, D + 1):
        a[i:] = (a[i:] - a[i - 1:-1]) % p * pow(i, p - 2, p) % p
    for i in range(D - 1, -1, -1):
        a[i:D] = (a[i:D] + (p - i) * a[i + 1:D + 1]) % p
    poly = a
    nz = np.nonzero(poly)[0]
    return poly[: nz[-1] + 1] if len(nz) else poly[:0]


def polyrem(a, b, p):
    a = a.copy()
    db = len(b) - 1
    ib = pow(int(b[-1]), p - 2, p)
    for i in range(len(a) - 1, db - 1, -1):
        f = int(a[i]) * ib % p
        if f:
            a[i - db: i + 1] = (a[i - db: i + 1] - f * b) % p
    a = a[:db]
    nz = np.nonzero(a)[0]
    return a[: nz[-1] + 1] if len(nz) else a[:0]


def polygcd(a, b, p):
    while len(b):
        a, b = b, polyrem(a, b, p)
    return a


def multiplicity(g, r, p):
    """order of vanishing of g at x=r, via Taylor coefficients g_l = sum_i C(i,l) r^(i-l) g_i."""
    g = np.asarray(g, dtype=np.int64)
    if r % p == 0:
        nz = np.nonzero(g)[0]
        return int(nz[0])
    i = np.arange(len(g), dtype=np.int64)
    w = np.array([pow(int(r), int(k), p) for k in range(len(g))], dtype=np.int64)  # C(i,0) r^i
    ir = pow(int(r), p - 2, p)
    for l in range(len(g)):
        if l:
            w = w * ((i - l + 1) % p) % p * (pow(l, p - 2, p) * ir % p) % p
        if int((w * g % p).sum() % p):
            return l
    return len(g)


def modular(run: ProofRun, A: list, cs: list, c: int, p: int, tag: str, compare_dir: Path | None) -> dict:
    t0 = time.time()
    run.step(f"{tag} MODULAR: specialise the three rows on y={c}(x-2)+5 over F_{p} AFTER differentiation, compress by the "
             "three integer 9x3 matrices, form the determinants M0,M1,M2 as bivariate polynomials, then evaluate the "
             "formal-(71,71) resultants Res_u(M0,M1), Res_u(M0,M2) at the 33087 nodes 0..33086 and interpolate")
    tabs, comp = rows_mod(A, cs, c, p)
    Ms = [det_mod(comp[3 * q: 3 * q + 3], p) for q in range(3)]
    top_ok = all(not M[72:].any() for M in Ms) and all(M.shape[0] >= 72 for M in Ms)
    xdeg = max(int(np.nonzero(M.any(axis=0))[0][-1]) for M in Ms)
    run.check(top_ok and xdeg <= 233, ok=f"{tag} slope slot 72 cancels in all three determinants, x-degree <= 233 (max {xdeg})",
              fail=f"{tag} degree pattern of the determinants wrong")
    out = {"tabs": tabs, "Ms": Ms}
    if compare_dir is not None:
        tab = np.array((compare_dir / "tabH").read_text().split(), dtype=np.int64).reshape(9, 3, 25, 79)
        mine = np.zeros((9, 3, 25, 79), dtype=np.int64)
        for q in range(9):
            for slot, r in ((0, 0), (1, 3), (2, 4)):
                mine[q, slot] = sum((cs[q][n] % p) * tabs[n][r] for n in range(9)) % p
        run.check(np.array_equal(mine, tab), ok=f"{tag} my independently built 9x3x25x79 table equals the Appendix-F `tabH` "
                  "(which compareH.js matched digit-for-digit with the Lean `tab` literals)",
                  fail=f"{tag} specialised table differs from tabH")
    xs = np.arange(33087, dtype=np.int64)
    V = [eval_x(M, xs, p) for M in Ms]
    r1, nb1 = res_vec(V[0], V[1], p)
    r2, nb2 = res_vec(V[0], V[2], p)
    A1, B1 = interp(r1, p), interp(r2, p)
    G = polygcd(A1, B1, p)
    dA, dB, dG = len(A1) - 1, len(B1) - 1, len(G) - 1
    hom = dG + min(33086 - dA, 33086 - dB)
    out.update(A=A1, B=B1, G=G, dA=dA, dB=dB, dG=dG, hom=hom)
    run.result(f"{tag} degrees: Res1 {dA}, Res2 {dB}, affine gcd {dG}, homogeneous gcd {hom} "
               f"(scalar fallbacks {nb1}+{nb2}; {time.time() - t0:.0f}s)")
    if compare_dir is not None:
        ra = np.array((compare_dir / "resultA").read_text().split(), dtype=np.int64)
        rb = np.array((compare_dir / "resultB").read_text().split(), dtype=np.int64)
        run.check(np.array_equal(ra, A1) and np.array_equal(rb, B1),
                  ok=f"{tag} both interpolated resultant coefficient arrays equal the C++ `resultA`,`resultB` "
                     "(and hence the Lean rawA/rawB, by compareH.js)",
                  fail=f"{tag} resultant arrays differ from the C++ output")
    return out
def abscissae(c):
    """intersection abscissae of y=c(x-2)+5 with the 12 finite special lines, with forced multiplicity and gamma."""
    d0 = 5 - 2 * c
    L = [("x=0", Fr(0), 2809, 12), ("x=1", Fr(1), 2539, 3), ("x=-1", Fr(-1), 2539, 3),
         ("y=0", Fr(-d0, c), 2809, 12), ("y=1", Fr(1 - d0, c), 2539, 3), ("y=-1", Fr(-1 - d0, c), 2539, 3),
         ("x+y=2", Fr(2 - d0, c + 1), 2809, 12), ("x+y=-2", Fr(-2 - d0, c + 1), 2809, 12),
         ("x+y=0", Fr(-d0, c + 1), 2565, 3), ("y=x", Fr(-d0, c - 1), 295, 0),
         ("y=x+2", Fr(2 - d0, c - 1), 5, 0), ("y=x-2", Fr(-2 - d0, c - 1), 5, 0)]
    return L

if __name__ == "__main__":
    LEANFILE = Path(sys.argv[1])
    with ProofRun(project_root=Path.cwd(), run_id="second-prime", title="Paper 5 second specialization") as run:
        A = build_A(tensors(Path(sys.argv[2]).read_bytes(), run))
        lean_src = LEANFILE.read_text()
        cs_txt = re.search(r"def matrices : List \(List Int\) := \[\n(.*?)\]\]", lean_src, re.S).group(1) + "]"
        cs = json.loads("[" + re.sub(r"\s", "", cs_txt) + "]")
        c7 = 7
        p7 = 67108859
        L7 = abscissae(c7)
        a7 = [r for _, r, _, _ in L7]
        run.check(len(set(a7)) == 12 and all(r not in (0, 1, -1) or nm in ("x=0", "x=1", "x=-1") for nm, r, _, _ in L7),
                  ok="M2 second specialisation c=7: the 12 special abscissae are distinct", fail="M2 bad specialisation")
        m7 = modular(run, A, cs, c7, p7, "M2[c=7,p=67108859]", None)
        mine7 = [r.numerator * pow(r.denominator, p7 - 2, p7) % p7 for r in a7]
        mults7 = [multiplicity(m7["G"], int(r), p7) for r in mine7]
        run.check(m7["hom"] <= 27184 and mults7 == [m for _, _, m, _ in L7] and sum(mults7) == m7["dG"],
                  ok=f"M2 INDEPENDENT upper bound: at c=7 over F_67108859 Res degrees {m7['dA']}/{m7['dB']}, affine gcd "
                     f"{m7['dG']} = forced multiplicities {mults7} exactly, homogeneous gcd {m7['hom']} <= 27184",
                  fail=f"M2 second specialisation gives homogeneous gcd {m7['hom']} mults {mults7}")
    print("reports/runs/second-prime/report.md")
