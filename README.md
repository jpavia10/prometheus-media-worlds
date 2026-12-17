# prometheus-media-worlds

Large media for the Prometheus Hub: world paintings, depth and light maps, district and alternate-world plates, 3d models. Served from the Hub's own site address,
`https://jpavia10.github.io/prometheus-media-worlds/`, so the Hub itself stays small and nothing crosses to another site.

## How it works

- Every file is stored once, named by its SHA-256: `a/<sha256>.<ext>`. Files over 32 MB are split into hashed parts,
  `a/<sha256>.part`, which the Hub downloads one by one and can resume.
- `pack.json` lists every asset: id (`worlds/<name>@<revision>`), quality variants, SHA-256, size, licence and source.
  The same rows are in the Hub's `kit/media/manifest.json`, which is what the Hub actually reads.
- The Hub verifies every file against its SHA-256 before caching it, downloads in the background only on unmetered
  connections, never on Save-Data, and never makes a page wait for media. Big packs are optional downloads.
- Revisions are immutable: a changed file is a new `@revision`, never a replaced one.

Publish with `tools/media/publish.mjs` in jpavia10/prometheus-hub (it writes the file, `pack.json` and the Hub's manifest
together). A check on every push refuses a file that is not listed, a listing whose bytes do not match, and any file
over 95 MB.

## Rules

This repository is public (Joseph's decision, 12 Dec 2026). So:

- Nothing personal or private: no family records, no Kin genealogy, no Titan collection data, no Midas figures, no
  photos of people, nothing derived from private records.
- No keys, tokens or account details of any kind.
- Every asset needs a licence and a source (for generated media, the provenance row Iris Atelier keeps: tool, model as
  reported, prompt, date, reviewer, verdict).
- No paid generation or hosting without Joseph's yes.
- A world painting keeps the town's three-layer format (painting, depth, lights). Plates must match the town contract (docs/town/town-contract.v1.json in prometheus-hub).
- Nothing goes into the town until it has passed the Hub's visual review.

## Atlas restoration candidate

The 51 optional remasters use stable scene IDs and the original logical 1774 × 887 frame. The city remains a separate Hub asset. Each row carries the upstream source digest, a distinct digest of the current Hub fallback, the master archive and internal filename, measured anchor and registration regions, and the PR commit supplying the high tier. The 8192 × 4096 PNGs are registered composites from 1774 × 887 scenes, additional detail studies, material transfer and texture synthesis. Dimensions alone say nothing about native detail.

The standard tier uses Sharp 0.35.6 directly on each verified PNG with Lanczos3, 2048 × 1024, quality 84 and 4:2:0. The high tier preserves the PR's exact 4096 × 2048 WebP or JPEG bytes. Revisions are immutable. The existing Observatory pilot remains separate. No masters or private records are distributed in this pack.

Run `node tools/check.mjs` and `python3 tools/check-atlas.py` here. Pass the directory containing the nine original ZIPs as an argument to the Python check to verify all master digests, dimensions and archived provenance. Keep previews opt-in until public retrieval, independent review and owner acceptance. Publishing this branch alone leaves the Hub fallback unchanged.

## Interiors for the shared preview

The Hub draft [#120](https://github.com/jpavia10/prometheus-hub/pull/120) uses 42 original public illustrations with three WebP sizes each. ImageMagick 7.1.1-43 reads the unmodified 1774 × 887 PNG, strips metadata and writes WebP method 5. Low uses 896 × 448 at quality 78, phone uses 1280 × 640 at 83 and desktop retains 1774 × 887 at 86. The archival 8192 × 4096 versions are separate enlargements in the private archive. This pack contains no personal photographs or private records.

The initial 11,124-byte JSON cue map is authored in the original pixel space. Points and paths approximate windows, flames, water, foliage, reflections and sound anchors. These 2D panoramas have no measured depth. The neutral gateways stay still. A missing cue map leaves the picture usable. A missing picture leaves the Hub's text and existing app routes available.

Run `node tools/check.mjs` for the complete audit, including the shared manifest pin. Independent visual review and the release decision remain outstanding. Publishing media does not activate rooms, applications or the shared runtime.

### Theatre review · 16 December 2026

The active map in the paired Hub preview is `worlds/interior-cues@2` (14,120 bytes). Its coordinates use the original 1774 × 887 plate. The original @1 object remains available. The six Theatre rooms have hand-traced aperture and water corrections. Rain columns limit work to the horizontal spans of the openings. The aperture still clips every drop. Mythos adds islands, the enamel coast, two descending streams and haze within the arch. All other rooms and all picture bytes are unchanged. These are artist estimates. Independent visual acceptance is open.
