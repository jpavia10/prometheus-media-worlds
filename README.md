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
