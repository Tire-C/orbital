<div align="center">

<img src="./public/favicon.svg" width="88" height="88" alt="Logo Orbital Pro" />

# Orbital Pro

### Laboratorio interattivo di struttura atomica

Configurazione elettronica · Gusci e sottogusci · Notazione dei gas nobili · Principio di Aufbau · Modello di Bohr — per tutti i **118 elementi**.

<br/>

[![Demo](https://img.shields.io/badge/demo-live-3b82f6?style=for-the-badge&logo=netlify&logoColor=white)](https://orbital-pro.netlify.app/)
&nbsp;
![Lingue](https://img.shields.io/badge/lingue-IT_·_EN_·_FR_·_ES-38bdf8?style=for-the-badge)

![TypeScript](https://img.shields.io/badge/TypeScript-strict-3178C6?logo=typescript&logoColor=white)
![Vite](https://img.shields.io/badge/Vite-7-646CFF?logo=vite&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?logo=tailwindcss&logoColor=white)
![Vitest](https://img.shields.io/badge/test-45%20passing-6E9F18?logo=vitest&logoColor=white)
![Runtime deps](https://img.shields.io/badge/dipendenze%20runtime-0-22c55e)
![Licenza](https://img.shields.io/badge/licenza-proprietaria-f59e0b)

</div>

---

## 📑 Indice

- [Panoramica](#-panoramica)
- [Perché non è "solo una tavola periodica"](#-perché-non-è-solo-una-tavola-periodica)
- [Funzionalità](#-funzionalità)
- [Screenshot](#-screenshot)
- [Ambito e accuratezza scientifica](#-ambito-e-accuratezza-scientifica)
- [Architettura](#-architettura)
- [Tech stack](#-tech-stack)
- [Sviluppo locale](#-sviluppo-locale)
- [Test](#-test)
- [Deploy](#-deploy)
- [Roadmap](#-roadmap)
- [Licenza e stato](#-licenza-e-stato)

---

## 🔭 Panoramica

**Orbital Pro** trasforma un numero atomico in una spiegazione visiva e verificabile della struttura elettronica di un atomo. Inserisci un simbolo, un nome (in una delle quattro lingue) o un numero atomico e ottieni istantaneamente la configurazione elettronica completa, la distribuzione negli strati, la notazione abbreviata dei gas nobili, il guscio di valenza e un modello di Bohr animato e scaricabile.

È pensato per **studenti, autodidatti, insegnanti e appassionati** che vogliono collegare **chimica e fisica** attraverso la struttura atomica — dal numero atomico Z al riempimento degli orbitali secondo il principio di Aufbau, fino alle proprietà che ne derivano.

> 🔗 **Demo dal vivo:** https://orbital-pro.netlify.app/

## 🎯 Perché non è "solo una tavola periodica"

La maggior parte delle tavole periodiche mostra *cosa* c'è. Orbital Pro spiega il **perché**:

- calcola la configurazione con il **motore di Aufbau/Madelung**, non da una tabella statica;
- evidenzia e **spiega le eccezioni** (perché l'oro è `…5d¹⁰ 6s¹` e non `…5d⁹ 6s²`);
- collega gli elettroni esterni al **comportamento chimico** e alle proprietà magnetiche;
- dichiara apertamente le **semplificazioni didattiche** e le incertezze.

## ✨ Funzionalità

| | Funzionalità | Descrizione |
|---|---|---|
| 🔍 | **Ricerca intelligente** | Per numero atomico, simbolo o nome, con suggerimenti in tempo reale nelle quattro lingue. |
| 🧪 | **Scheda elemento** | Nome, simbolo, Z, gruppo, periodo, categoria, massa, elettronegatività, blocco e magnetismo dell'atomo isolato. |
| ⚡ | **Configurazione elettronica** | Due viste: ordine per guscio (NIST) e ordine di riempimento (Aufbau); notazione dei gas nobili; copia negli appunti. |
| 📊 | **Matrice energetica** | Tabella della distribuzione negli strati K–Q e nei sottogusci s/p/d/f, con guscio di valenza evidenziato. |
| ⚛️ | **Modello di Bohr** | Interattivo (orbitale/statico), scalabile e scaricabile in PNG; rispetta `prefers-reduced-motion`. |
| 🧭 | **Tavola periodica** | 118 elementi cliccabili, colorati per categoria, con serie dei lantanidi e attinidi. |
| 🪜 | **Aufbau passo-passo** | Diagramma della regola di Madelung con riempimento animato e confronto con le eccezioni reali. |
| 🔀 | **Confronto elementi** | Due elementi affiancati: configurazione, gusci, valenza. |
| 🎓 | **Modalità quiz** | Tre tipologie di esercizi generati dal motore, con punteggio e serie. |
| 💬 | **Glossario + disclaimer** | Tooltip sui termini chiave e nota scientifica sul modello di Bohr. |
| 🌍 | **Quadrilingue** | IT / EN / FR / ES, con preferenza salvata localmente. |

## 🖼️ Screenshot

> _Segnaposto — sostituire con le schermate reali (cartella `docs/` consigliata)._

| Laboratorio | Tavola periodica | Aufbau passo-passo |
| :---: | :---: | :---: |
| _(screenshot)_ | _(screenshot)_ | _(screenshot)_ |

## 🧬 Ambito e accuratezza scientifica

- **118 elementi** con pesi atomici standard **IUPAC 2021** (numero di massa dell'isotopo più stabile tra `[ ]` per gli elementi radioattivi).
- Configurazioni dello stato fondamentale calcolate con la **regola di Madelung** e corrette con le **20 eccezioni sperimentali** note, coerenti con il **NIST Atomic Spectra Database**.
- Nomi degli elementi conformi alla nomenclatura IUPAC nelle quattro lingue.

<details>
<summary><b>Le 20 eccezioni di Madelung gestite</b></summary>

| Blocco d | Blocco f / altre |
|---|---|
| Cr `[Ar]3d⁵4s¹` · Cu `[Ar]3d¹⁰4s¹` | La `[Xe]5d¹6s²` · Ce `[Xe]4f¹5d¹6s²` |
| Nb `[Kr]4d⁴5s¹` · Mo `[Kr]4d⁵5s¹` | Gd `[Xe]4f⁷5d¹6s²` |
| Ru `[Kr]4d⁷5s¹` · Rh `[Kr]4d⁸5s¹` | Ac `[Rn]6d¹7s²` · Th `[Rn]6d²7s²` |
| Pd `[Kr]4d¹⁰` · Ag `[Kr]4d¹⁰5s¹` | Pa `[Rn]5f²6d¹7s²` · U `[Rn]5f³6d¹7s²` |
| Pt `[Xe]4f¹⁴5d⁹6s¹` · Au `[Xe]4f¹⁴5d¹⁰6s¹` | Np `[Rn]5f⁴6d¹7s²` · Cm `[Rn]5f⁷6d¹7s²` |
| | Lr `[Rn]5f¹⁴7s²7p¹` |

</details>

### Semplificazioni e incertezze documentate

- Il **modello di Bohr** è una rappresentazione storica e didattica: gli elettroni reali occupano **orbitali** (regioni di probabilità), non orbite circolari.
- Il comportamento **dia/paramagnetico** si riferisce all'**atomo isolato** nello stato fondamentale; i materiali reali possono differire (il ferro solido è ferromagnetico).
- Per **lantanidi e attinidi** il gruppo non è indicato: l'attribuzione al gruppo 3 (La/Lu, Ac/Lr) è dibattuta.
- Le configurazioni con **Z ≥ 104** sono **previsioni teoriche**, etichettate come tali nell'app.

> ⚠️ **Disclaimer educativo.** Orbital Pro è uno strumento didattico. Pur basandosi su fonti autorevoli (IUPAC, NIST), non sostituisce le fonti primarie per usi professionali o di ricerca.

## 🏗️ Architettura

Separazione netta tra **motore scientifico puro** (testato, indipendente dalla UI), **layer di presentazione** (moduli DOM senza framework) e **internazionalizzazione** (dizionari tipizzati).

```
src/
├─ core/                 # Motore scientifico — puro, tipizzato, testato
│  ├─ elements.ts        #   Dataset dei 118 elementi (IUPAC 2021)
│  ├─ constants.ts       #   Ordine di Madelung, capacità, gas nobili
│  ├─ exceptions.ts      #   Le 20 eccezioni sperimentali (NIST)
│  ├─ configuration.ts   #   Configurazione, gusci, valenza, spaiati
│  ├─ search.ts          #   Ricerca multilingua + suggerimenti
│  └─ configuration.test.ts
├─ i18n/                 # IT / EN / FR / ES (dizionari type-safe) + nomi elementi
├─ ui/                   # Componenti DOM: scheda, atomo, tavola, Aufbau, quiz…
├─ styles/main.css       # Tema "laboratorio" (Tailwind v4)
└─ main.ts               # Bootstrap + orchestrazione stato/lingua
```

**Principio guida:** la logica scientifica non conosce il DOM; la UI consuma il motore tramite funzioni pure. Questo rende il motore verificabile con test unitari e la UI sostituibile.

## 🧰 Tech stack

- **Vite 7** + **TypeScript** (strict) — nessun framework runtime, **zero dipendenze runtime**, bundle minimo.
- **Tailwind CSS v4** (`@tailwindcss/vite`) per il tema.
- **Vitest** per i test del motore scientifico.
- **@fontsource** (Inter, JetBrains Mono) **self-hosted** → nessuna richiesta di rete esterna, funziona offline.
- **ESLint** + **Prettier**.
- Deploy su **Netlify**.

## 💻 Sviluppo locale

Prerequisiti: **Node.js ≥ 20**.

```bash
npm install       # installa le dipendenze
npm run dev       # server di sviluppo (http://localhost:5173)
npm run test      # test del motore (Vitest)
npm run build     # type-check + build di produzione in dist/
npm run preview   # anteprima locale della build
npm run lint      # analisi statica
```

## 🧪 Test

Il motore scientifico è coperto da **45 test** (Vitest) che verificano, tra l'altro:

- l'invariante Σ elettroni = Z per **tutti** i 118 elementi;
- le configurazioni di riferimento NIST per gli elementi critici (H, C, O, Cr, Cu, Pd, Ag, La, Ce, Gd, Pt, Au, Ac, Th, Lr, Og…);
- notazione dei gas nobili, distribuzione nei gusci, elettroni di valenza e spaiati;
- la ricerca esatta e i suggerimenti nelle quattro lingue.

```bash
npm run test
```

## 🚀 Deploy

La build produce una cartella **`dist/`** completamente statica. Viene pubblicata **solo l'app compilata**, mai il codice sorgente.

```bash
npm run build
netlify deploy --prod   # richiede Netlify CLI autenticata
```

Configurazione in [`netlify.toml`](./netlify.toml): comando `npm run build`, cartella `dist`, header di sicurezza inclusi.

## 🗺️ Roadmap

- [ ] Screenshot reali nel README e anteprima social (`og-image`).
- [ ] Ampliamento della modalità quiz (livelli, cronologia).
- [ ] Grafici delle tendenze periodiche (raggio atomico, energia di ionizzazione).
- [ ] Modalità insegnante con esportazione delle schede.

## 📄 Licenza e stato

**Tutti i diritti riservati.** Il codice non può essere copiato, modificato o ridistribuito senza permesso esplicito dell'autore. Vedi [`LICENSE.md`](./LICENSE.md).

Progetto in **sviluppo attivo**, repository **privato**.

---

<div align="center">
<sub>Realizzato da <b>Cheikh Tidiane Tireira</b> · dati IUPAC 2021 e NIST Atomic Spectra Database</sub>
</div>
