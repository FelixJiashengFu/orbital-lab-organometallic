"""Rebuild the small orbital-lab table from unmodified tmQM 2024 files.

Run python scripts/prepare-tmqm.py <directory with tmQM_y.csv and tmQM_X1..3.xyz.gz>.
No network, external packages, or upstream structures in the export.
"""
import argparse
import csv
import gzip
import hashlib
import json
import math
import re
from collections import Counter, defaultdict
from pathlib import Path

REVISION = "ece824419c9006fe66436daf233822b75533b82f"
FILES = {
    "tmQM_y.csv": "173dc3f3cb03e675e08b4927f7348f3e606055a4ced798cf6532596d02550b68",
    "tmQM_X1.xyz.gz": "4d19dde85d92496b6da47bffe8ca44b4b6f42ac67f47ac42342352d14c6f5e1c",
    "tmQM_X2.xyz.gz": "582e1d3f2614200c5877c074eeb991027e39bd40ae2d92646b73e1353715a68c",
    "tmQM_X3.xyz.gz": "975c1772bcea10b87059a63da431f8b7a232c16b77590863703a3c3108b8019d",
}
METALS = "Fe Ru Os Co Rh Ir Ni Pd Pt Cu Ag Au".split()
QUOTA = 120

def structures(path):
    with gzip.open(path, "rt", encoding="utf8") as fh:
        for line in fh:
            if not line.strip():
                continue
            count = int(line)
            header = fh.readline().strip()
            fields = dict(re.findall(r"(\w+)\s*=\s*([^|\s]+)", header))
            atoms = [fh.readline().split() for _ in range(count)]
            yield fields, atoms

def describe(fields, atoms):
    # Geometric neighbors need not be chemically bonded donors.
    center = [a for a in atoms if a[0] in METALS]
    if len(center) != 1 or int(fields["S"]) != 0:
        return
    metal = center[0][0]
    origin = list(map(float, center[0][1:4]))
    heavy = [(math.dist(origin, list(map(float,a[1:4]))),a[0]) for a in atoms
             if a is not center[0] and a[0] != "H"]
    if len(heavy) < 4:
        return
    nearest = sorted(heavy)[:4]
    counts = Counter("X" if el in {"F","Cl","Br","I"} else el for _,el in nearest)
    return [metal, fields["Stoichiometry"], int(fields["q"]), int(fields["MND"]), len(heavy),
            *(counts[a] for a in ("C","N","O","P","S","X")),
            *(round(d,4) for d,_ in nearest)]

def rank(code):
    return hashlib.sha256(("orbital-lab-tmqm-v1/" + code).encode()).hexdigest()

def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("source",type=Path)
    parser.add_argument("--check",action="store_true")
    args = parser.parse_args()
    for name, digest in FILES.items():
        with (args.source/name).open("rb") as fh:
            if hashlib.file_digest(fh,"sha256").hexdigest() != digest:
                raise ValueError("Unexpected tmQM revision for " + name)
    with (args.source/"tmQM_y.csv").open(encoding="utf8", newline="") as f:
        props = {r["CSD_code"]:r for r in csv.DictReader(f,delimiter=";")}
    if len(props) != 108541:
        raise ValueError("tmQM table size mismatch")
    families = {}
    for file in list(FILES)[1:]:
        for fields, atoms in structures(args.source / file):
            code = fields["CSD_code"]
            values = describe(fields, atoms)
            if values is None or code not in props:
                continue
            family = code[:6]
            if family not in families or rank(code)<rank(families[family][0]):
                families[family] = (code,values)
    by_metal = defaultdict(list)
    for code,values in families.values():
        by_metal[values[0]].append((code,values))
    rows = []
    for metal in METALS:
        group = sorted(by_metal[metal],key=lambda p:rank(p[0]))[:QUOTA]
        if len(group)!=QUOTA:
            raise ValueError("Insufficient cases for " + metal)
        for code,values in group:
            p = props[code]
            gap = float(p["HL_Gap"])
            if abs(gap - (float(p["LUMO_Energy"])-float(p["HOMO_Energy"]))) > 0.000011:
                raise ValueError("Inconsistent orbital gap " + code)
            rows.append([code, *values, float(p["Metal_q"]),gap])
    path = Path(__file__).resolve().parents[1]/"app/data/ai/tmqm.json"
    text = "[\n"+",\n".join("  "+json.dumps(r,separators=(",",":"),allow_nan=False) for r in rows)+"\n]\n"
    if args.check:
        if path.read_text(encoding="utf8")!=text:
            raise ValueError("Sample is out of date")
    else:
        path.parent.mkdir(exist_ok=True)
        path.write_text(text,encoding="utf8",newline="\n")
    print(len(rows), "rows from", len(props), "tmQM entries at", REVISION)
    print("SHA256",hashlib.sha256(text.encode()).hexdigest())

if __name__ == "__main__":
    main()
