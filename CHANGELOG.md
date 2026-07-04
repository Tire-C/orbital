# Changelog

Tutte le modifiche rilevanti a questo progetto sono documentate qui.
Il formato segue [Keep a Changelog](https://keepachangelog.com/it/1.1.0/)
e il progetto adotta il [Versionamento Semantico](https://semver.org/lang/it/).

## [1.0.0] — 2026-07-04

Prima versione di produzione: riscrittura completa del prototipo in un'app
professionale, testata e distribuibile.

### Aggiunto

- **Motore scientifico** (`src/core/`) puro e tipizzato: configurazione
  elettronica con regola di Madelung, notazione dei gas nobili, distribuzione
  nei gusci, guscio ed elettroni di valenza, elettroni spaiati.
- Dataset dei **118 elementi** con pesi atomici **IUPAC 2021** e periodi corretti
  per lantanidi e attinidi.
- **20 eccezioni** di configurazione conformi al NIST.
- **45 test** Vitest, inclusa l'invariante Σ elettroni = Z per tutti i 118 elementi.
- **Tavola periodica interattiva** (118 elementi, serie f, colori per categoria).
- **Pannello Aufbau passo-passo** con diagramma di Madelung e confronto delle eccezioni.
- **Confronto tra due elementi** e **modalità quiz** con tre tipologie di esercizi.
- **Modello di Bohr** SVG scalabile con download PNG nativo.
- **Interfaccia quadrilingue** IT / EN / FR / ES con preferenza persistita.
- **Glossario con tooltip** e **disclaimer scientifico**.
- SEO, Open Graph, favicon SVG, header di sicurezza e configurazione Netlify.

### Corretto

- Configurazioni errate del prototipo per **La, Ac, Th** (elettroni in eccesso
  per il sottoguscio f residuo) e **Lr** (eccezione mancante `[Rn] 5f¹⁴ 7s² 7p¹`).
- Periodo mancante per gli elementi delle serie f.
- La funzione "Copia" ora include il prefisso del gas nobile.
- Zoom della pagina riabilitato (rimosso `user-scalable=no`); aggiunto `DOCTYPE`.

### Rimosso

- Codice residuo del contenitore Gemini Canvas (bootstrap Firebase, token
  incorporato, intercettori) e dipendenze CDN (Tailwind runtime, JSZip, FileSaver).
