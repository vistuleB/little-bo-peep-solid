"""Compare editable SVGs with their last explicitly recorded cleanup."""
import argparse
import hashlib
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
MANIFEST = ROOT / "svg-cleanup-sha256.json"


def digest(path):
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--record", nargs="+", metavar="SVG",
                        help="mark only the named files as cleaned")
    parser.add_argument("--all", action="store_true", help="also list unrecorded SVGs")
    args = parser.parse_args()
    hashes = json.loads(MANIFEST.read_text(encoding="utf-8"))
    if args.record:
        updates = {}
        for name in args.record:
            path = Path(name).resolve()
            if (ROOT / "images" not in path.parents or path.suffix != ".svg"
                    or not path.is_file()):
                parser.error("expected an existing SVG under images/ — " + name)
            updates[path.relative_to(ROOT).as_posix()] = digest(path)
        hashes.update(updates)
        MANIFEST.write_text(json.dumps(hashes, indent=2, sort_keys=True) + "\n",
                            encoding="utf-8")
        print(f"Recorded {len(updates)} SVGs")
        return 0

    files = {p.relative_to(ROOT).as_posix() for p in (ROOT / "images").rglob("*.svg")
             if p.is_file()}
    missing = hashes.keys() - files
    changed = sorted(p for p in files & hashes.keys() if digest(ROOT / p) != hashes[p])
    unknown = files - hashes.keys()
    for path in changed:
        print("Changed", path)
    for path in sorted(missing):
        print("Missing", path)
    if args.all:
        for path in sorted(unknown):
            print("Unrecorded", path)
    print(f"{len(hashes)} recorded, {len(changed)} changed, {len(missing)} missing, "
          f"{len(unknown)} unrecorded")
    return int(bool(changed or missing))


if __name__ == "__main__":
    raise SystemExit(main())
