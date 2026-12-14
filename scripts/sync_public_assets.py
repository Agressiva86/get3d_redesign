"""Kopiuj assets/ → public/assets/ (Astro publicDir; brak junction na CI)."""
import os
import shutil
import stat
from pathlib import Path

root = Path(__file__).resolve().parents[1]
src = root / "assets"
dst = root / "public" / "assets"


def remove_public_assets(path: Path) -> None:
    if not path.exists() and not path.is_symlink():
        return
    if path.is_symlink():
        path.unlink()
        return
    if os.name == "nt" and path.is_dir():
        if path.lstat().st_file_attributes & stat.FILE_ATTRIBUTE_REPARSE_POINT:
            path.rmdir()
            return
    shutil.rmtree(path)


if not src.is_dir():
    raise SystemExit(f"Brak katalogu: {src}")

remove_public_assets(dst)

shutil.copytree(
    src,
    dst,
    ignore=shutil.ignore_patterns("_pick"),
)
print(f"Skopiowano {src} → {dst}")