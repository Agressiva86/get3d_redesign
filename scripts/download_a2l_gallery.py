"""Pobierz galerię A2L z get3d.pl do assets/images/products/bambu-lab-a2l/."""
from __future__ import annotations

import re
import urllib.request
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "assets" / "images" / "products" / "bambu-lab-a2l"
URL = "https://get3d.pl/bambu-lab/drukarka-3d-bambu-lab-a2l/"

SHORT_NAMES = {
    "3.jpg": "bambu-lab-a2l-shot-03.jpg",
    "4.jpg": "bambu-lab-a2l-shot-04.jpg",
    "5.jpg": "bambu-lab-a2l-shot-05.jpg",
    "6.jpg": "bambu-lab-a2l-shot-06.jpg",
    "7.jpg": "bambu-lab-a2l-shot-07.jpg",
    "8.jpg": "bambu-lab-a2l-shot-08.jpg",
    "9.jpg": "bambu-lab-a2l-shot-09.jpg",
    "10.jpg": "bambu-lab-a2l-shot-10.jpg",
    "11.jpg": "bambu-lab-a2l-shot-11.jpg",
    "Bambu-Lab-A2L-Combo.jpg": "bambu-lab-a2l-combo.jpg",
    "chuchuang0602a.jpg": "bambu-lab-a2l-chuchuang0602a.jpg",
    "Drukarka-3D-Bambu-Lab-A2L-Silent.jpg": "bambu-lab-a2l-silent.jpg",
    "Drukarka-3D-Bambu-Lab-A2L-Cutter-Module.jpg": "bambu-lab-a2l-cutter-module.jpg",
    "Drukarka-3D-Bambu-Lab-A2L-Smartphone-Align.jpg": "bambu-lab-a2l-smartphone-align.jpg",
    "Drukarka-3D-Bambu-Lab-A2L-Polaczenia.jpg": "bambu-lab-a2l-polaczenia.jpg",
    "Drukarka-3D-Bambu-Lab-A2L-AMS-Support.jpg": "bambu-lab-a2l-ams-support.jpg",
}


def main() -> None:
    req = urllib.request.Request(URL, headers={"User-Agent": "Mozilla/5.0 (compatible; get3d-redesign/1.0)"})
    html = urllib.request.urlopen(req, timeout=60).read().decode("utf-8", "replace")
    large = re.findall(r'data-large_image="([^"]+)"', html)
    OUT.mkdir(parents=True, exist_ok=True)

    paths: list[str] = []
    seen: set[str] = set()
    for raw in large:
        full = re.sub(r"-\d+x\d+(?=\.\w+$)", "", raw)
        full = re.sub(r"\.jpg\.webp$", ".jpg", full)
        if full in seen:
            continue
        seen.add(full)
        base = full.rsplit("/", 1)[-1]
        fname = SHORT_NAMES.get(base, base.lower().replace(" ", "-"))
        dest = OUT / fname
        print(f"GET {full} -> {dest.name}")
        img_req = urllib.request.Request(full, headers={"User-Agent": "Mozilla/5.0"})
        dest.write_bytes(urllib.request.urlopen(img_req, timeout=120).read())
        paths.append(f"assets/images/products/bambu-lab-a2l/{fname}")

    manifest = OUT / "_gallery-paths.txt"
    manifest.write_text("\n".join(paths), encoding="utf-8")
    print(f"\nSaved {len(paths)} images → {OUT}")
    print("\n".join(paths))


if __name__ == "__main__":
    main()