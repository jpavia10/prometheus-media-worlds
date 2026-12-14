"""Verify the restoration rows, optionally against the owner's unmodified ZIPs.
Run from the pack root with python3 tools/check-atlas.py [ARCHIVE_DIRECTORY].
"""
from hashlib import sha256
from pathlib import Path
import json
import struct
import sys
from zipfile import ZipFile

pack = json.loads(Path("pack.json").read_text())
rows = [r for r in pack["assets"] if r["id"].startswith("worlds/remaster-")]
ids = set()
sizes = [0, 0]
masters = 0
for row in rows:
    info = row["atlas"]
    name = info["id"]
    assert name not in ids and row["id"] == "worlds/remaster-" + name + "@1"
    ids.add(name)
    assert info["logicalSize"] == [1774, 887]
    for u, xy, span in zip(info["anchorUV"], info["anchor"], info["logicalSize"], strict=True):
        assert 0 <= u <= 1 and abs(xy / span - u) < 1e-7
    for i, (v, quality) in enumerate(zip(row["variants"], ("standard", "high"), strict=True)):
        assert v["quality"] == quality and v["width"] == 2048 << i and v["height"] == 1024 << i
        suffix = {"image/webp": ".webp", "image/jpeg": ".jpg"}[row["mime"]]
        path = "a/" + v["sha256"] + suffix
        assert v["url"] == pack["base"] + path
        data = Path(path).read_bytes()
        assert sha256(data).hexdigest() == v["sha256"] and len(data) == v["bytes"], name
        sizes[i] += len(data)
    if len(sys.argv) == 2:
        assert info["masterFile"] == name + ".png"
        archive = info["masterArchive"]
        assert archive == Path(archive).name and archive.startswith("Prometheus-8K-")
        with ZipFile(Path(sys.argv[1]) / archive) as z:
            meta = json.loads(z.read(archive.removeprefix("Prometheus-8K-")[:-4] + "-sources.json"))
            src = next(r for r in meta["images"] if r["id"] == name)
            assert src["source"] == info["sourceSha256"]
            assert src["webSha256"] == row["variants"][1]["sha256"]
            assert src["registration"] == info["registration"] and src["anchor"] == info["anchor"]
            png = z.read(info["masterFile"])
            assert png[:8] == b"\x89PNG\r\n\x1a\n"
            assert sha256(png).hexdigest() == src["masterSha256"] == info["masterSha256"]
            assert list(struct.unpack(">II", png[16:24])) == info["masterDimensions"] == [8192, 4096]
            masters += 1
assert len(ids) == 51
print(f"Atlas OK, {len(ids)} scenes, {sizes} bytes by tier, {masters} PNG masters checked")
