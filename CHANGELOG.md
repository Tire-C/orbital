# Changelog

All notable changes to this project are documented here.
The format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/)
and the project adheres to [Semantic Versioning](https://semver.org/).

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
