# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and the project adheres to [Semantic Versioning](https://semver.org/).

## [1.2.0] — 2026-07-04

### Added

- Third atom visualisation — **Quantum** electron-cloud mode, alongside the existing
  Orbiting and Static Bohr models. A 3D point cloud is sampled from the real
  hydrogen-like orbital probability density |ψ|² (real spherical harmonics l = 0..3
  with the correct nodal structure and hydrogenic radial nodes), projected to a 2D
  canvas with depth shading and a slow rotation.
  - Orbital selector: pick the subshell (default: the element's frontier subshell)
    and the real orbital orientation (s; p_z/p_x/p_y; the five d; the seven f).
  - Quality selector Low/Medium/High, auto-detected from the device — Low is a
    static cloud (lightest), Medium/High rotate. Pure canvas 2D, no WebGL dependency,
    so it runs on any machine; rotation pauses when the tab is hidden.
  - PNG export of the cloud.
- New pure engine module `wavefunction.ts` (radial function, real angular functions,
  |ψ|² sampling) covered by 8 tests.

## [1.1.0] — 2026-07-04

Major educational and product expansion.

### Added

- Extended physical properties on the element card (state, melting/boiling points,
  density, first ionization energy, discovery), sourced from a public dataset.
- Chemical-behaviour panel: a short reactivity summary from category and valence.
- Orbital box diagram (↑↓) illustrating Hund's rule and the Pauli principle, plus
  an s/p/d/f orbital-shape gallery.
- Ions and oxidation states: the electron configuration of common ions, computed
  by a new engine module (cations remove from the highest shell; anions continue
  the Madelung filling), with a curated oxidation-state table.
- Periodic-table heatmap: colour by electronegativity, first ionization energy or
  atomic mass, plus keyboard navigation with a roving tabindex.
- Shareable element URLs (`?z=`) with browser back/forward support.
- Light and dark themes with a persisted preference.
- Installable PWA (web manifest + offline-first service worker) and a print stylesheet.
- Quiz upgrade: a fourth question type (ions), easy/hard difficulty, a timed mode
  and a persisted best score.
- Symmetric electron layout for the static Bohr model (vertical mirror symmetry).
- `sitemap.xml`; six new engine tests (ions, orbital occupancy, oxidation states).

## [1.0.0] — 2026-07-04

First production release: a complete rewrite of the prototype into a
professional, tested and deployable application.

### Added

- Pure, typed scientific engine (`src/core/`): electron configuration with the
  Madelung rule, noble-gas notation, shell distribution, valence shell and
  electrons, and unpaired electrons.
- Dataset of the 118 elements with IUPAC 2021 atomic weights and correct periods
  for the lanthanides and actinides.
- The 20 configuration exceptions, consistent with NIST.
- 45 Vitest tests, including the invariant Σ electrons = Z for all 118 elements.
- Interactive periodic table (118 elements, f-block series, category colours).
- Step-by-step Aufbau panel with a Madelung diagram and exception comparison.
- Element comparison and a quiz mode with three exercise types.
- Scalable SVG Bohr model with CSS-driven electron rotation and native PNG export.
- Multilingual interface (EN / IT / FR / ES) with a persisted preference.
- Glossary tooltips and a scientific disclaimer.
- SEO, Open Graph, SVG favicon, security headers and Netlify configuration.

### Fixed

- Incorrect prototype configurations for La, Ac, Th (extra electrons from the
  residual f subshell) and Lr (missing exception `[Rn] 5f¹⁴ 7s² 7p¹`).
- Missing period for the f-block elements.
- The copy action now includes the noble-gas prefix.
- Page zoom re-enabled (`user-scalable=no` removed); `DOCTYPE` added.

### Removed

- Leftover code from the Gemini Canvas container (Firebase bootstrap, embedded
  token, interceptors) and CDN dependencies (Tailwind runtime, JSZip, FileSaver).
