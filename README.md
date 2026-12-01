# Zolvency Labs — V0.30.1

Independent technology company. Cinematic institutional experience, React/Vite and Three.js.

## Local development

Node.js 22 (22.12 or newer), npm. On the first checkout:

```sh
npm ci
npm run dev
```

On an existing checkout with dependencies installed:

```sh
git pull --ff-only
npm run dev
```

All 21 locked facility GLB/HDR files (7,571,663 bytes at this revision) are included in ordinary Git under `assets/vendor/facility/`. No Git LFS, model-provider access, special environment variables or additional model download is required. The default predev/prebuild stage checks each byte length and SHA-256 against the original locks and restores missing or corrupt generated files using the local verified cache or bundled files. Generated `public/models/` and cache remain ignored, avoiding conflicts with previous local staging. Three.js decoders and typeface are copied from installed npm dependencies. An initial npm ci (and subsequent dependency updates) still requires npm registry access or a populated package cache.

## Verification

```sh
npm test
npm run build
npm run facility:offline
npx playwright install chromium
npm run test:smoke
```

A missing or invalid bundle fails closed; do not disable TLS or integrity checks. To explicitly refresh model bytes during maintenance only, use `FACILITY_SOURCE=upstream npm run facility:stage` or `FACILITY_SOURCE=published npm run facility:stage`. Update the bundled files and locks together after verifying provenance, licenses and integrity. See `assets/vendor/README.md`. No credentials, certificate secrets, dependency directories or cache are committed. `npm run dev:canvas` remains an explicit 2D fallback.

Production build remains strict; no external model network requests by default. See docs/visual-roadmap.md and docs/industrial-art.md. Experimental noindex, not a commercial launch.

## V1 closeout

See [the final roadmap](docs/roadmap-v1-final.md). The approved reference is `ci/cinematic-selected-candidate`; the integrated art candidate is explicit: `/?hybrid=1&release-preview=candidate&v1-preview=candidate`. Global rollback: `&hybrid-perf=control`. Keep glyph/shader experiments off. GitHub Actions builds once and distributes the exact hashed artifact; no Vercel deploy is required for testing. Keep noindex until public launch authorization. Physical Android/iOS and real hosted preview are separate release gates. Do not infer a public contact address, commercial product or customer from this concept site.

### Complete V1 closeout candidate

See [16-front roadmap](docs/roadmap-v1-complete-closeout.md) and [R1 evidence and physical-device protocol](docs/v1-closeout-r1-evidence.md). The full-entry pilot is `/?hybrid=1&release-preview=candidate&v1-preview=candidate&site-entry=complete`. The selected lazy V1 reference is the same route without `site-entry=complete`. Both remain experimental. The full-entry dialog waits for all selected route models, type, GPU preparation and presentation, with reading fallback and experimental 35-second deadline. The motor is released on research exit; returning may prepare it again. Compare the separate `asset-concurrency=candidate` and `type-overlap=candidate` flags only in controlled tests; not selected defaults. Run qualification via GitHub CI branches, not Vercel. The physical-device checklist is an external gate, not a CI substitute.
