/**
 * Dizionario italiano: è il riferimento che definisce il tipo `Dict`.
 * Ogni altra lingua deve fornire ESATTAMENTE le stesse chiavi (verificato dal compilatore).
 */
export const it = {
  'app.title': 'Orbital Pro',
  'app.tagline': 'Laboratorio di struttura atomica',

  'nav.lab': 'Laboratorio',
  'nav.quiz': 'Quiz',
  'nav.languageLabel': 'Lingua',

  'search.label': 'Analisi elemento',
  'search.placeholder': 'Es: Fe, Ferro, 26',
  'search.button': 'Analizza',
  'search.hint': 'Nome, simbolo o numero atomico (1–118)',
  'search.notFound': 'Elemento non trovato: prova con nome, simbolo o Z tra 1 e 118',

  'standby.title': 'Sistema pronto',
  'standby.sub': 'Cerca un elemento o selezionalo nella tavola periodica',

  'card.atomicNumber': 'Numero atomico',
  'card.mass': 'Massa (u)',
  'card.massBracketNote': 'Tra parentesi: numero di massa dell’isotopo più stabile',
  'card.groupPeriod': 'Gruppo / Periodo',
  'card.groupDisputed': 'Serie interna: attribuzione al gruppo 3 dibattuta',
  'card.electronegativity': 'Elettronegatività (Pauling)',
  'card.magnetic': 'Comportamento magnetico (atomo isolato)',
  'card.block': 'Blocco',
  'card.diamagnetic': 'Diamagnetico',
  'card.paramagnetic': 'Paramagnetico',
  'card.unpairedOne': '1 elettrone spaiato',
  'card.unpairedMany': '{n} elettroni spaiati',
  'card.ferroNote': 'Allo stato solido {name} è ferromagnetico: qui si descrive l’atomo isolato.',
  'card.predictedBadge': 'Configurazione prevista',
  'card.exceptionBadge': 'Eccezione di Madelung',

  'config.title': 'Configurazione elettronica',
  'config.copy': 'Copia',
  'config.copied': 'Configurazione copiata negli appunti',
  'config.copyFailed': 'Copia non riuscita',
  'config.orderDisplay': 'Ordine per guscio (n)',
  'config.orderFill': 'Ordine di riempimento',
  'config.valenceLabel': 'Elettroni di valenza',
  'config.valenceShellLabel': 'Guscio di valenza',
  'config.transitionNote':
    'Nei metalli di transizione al legame partecipano anche gli elettroni (n−1)d; il conteggio si riferisce al guscio più esterno.',

  'table.title': 'Matrice energetica',
  'table.subtitle': 'Distribuzione nei gusci e nei sottogusci',
  'table.level': 'Livello (n)',
  'table.shell': 'Guscio',
  'table.occupancy': 'Occupazione sottogusci',
  'table.status': 'Stato',
  'table.valence': 'Guscio di valenza',
  'table.inner': 'Interno',
  'table.legendValence': 'Legenda: valenza',

  'atom.title': 'Modello di Bohr',
  'atom.modeDynamic': 'Orbitale',
  'atom.modeStatic': 'Statico',
  'atom.download': 'Scarica PNG',
  'atom.downloaded': 'Immagine scaricata',
  'atom.disclaimer':
    'Modello di Bohr semplificato a scopo didattico: gli elettroni reali occupano orbitali quantistici, non orbite circolari.',

  'ptable.title': 'Tavola periodica',
  'ptable.subtitle': 'Seleziona un elemento',
  'ptable.lanthanides': 'Lantanidi',
  'ptable.actinides': 'Attinidi',
  'ptable.selectAria': 'Seleziona {name} (Z = {z})',

  'aufbau.title': 'Principio di Aufbau',
  'aufbau.subtitle': 'Ordine di riempimento — regola di Madelung',
  'aufbau.explain':
    'Gli elettroni occupano prima i sottogusci a energia più bassa: vince il minor n + l e, a parità, il minor n. Segui le diagonali del diagramma.',
  'aufbau.prev': 'Indietro',
  'aufbau.next': 'Avanti',
  'aufbau.play': 'Riproduci',
  'aufbau.pause': 'Pausa',
  'aufbau.stepOf': 'Passo {k} di {n}',
  'aufbau.orderLabel': 'Sequenza di riempimento',
  'aufbau.exceptionTitle': 'Eccezione sperimentale',
  'aufbau.exceptionBody':
    'La configurazione misurata di {symbol} differisce dalla previsione di Madelung: sottogusci con energie molto vicine si scavalcano, favoriti dalla stabilità extra delle configurazioni semipiene e piene.',
  'aufbau.madelung': 'Previsione di Madelung',
  'aufbau.actual': 'Configurazione reale',
  'aufbau.pickPrompt': 'Seleziona un elemento per vederne il riempimento passo passo.',

  'compare.title': 'Confronto elementi',
  'compare.subtitle': 'Analizza due elementi fianco a fianco',
  'compare.placeholder': 'Secondo elemento…',
  'compare.empty': 'Cerca un secondo elemento per confrontare configurazione, gusci e valenza.',
  'compare.remove': 'Rimuovi confronto',
  'compare.shellsLabel': 'Gusci (K–Q)',

  'quiz.title': 'Modalità quiz',
  'quiz.subtitle': 'Allena configurazioni, Aufbau e valenza',
  'quiz.score': 'Punteggio',
  'quiz.streak': 'Serie',
  'quiz.reset': 'Azzera',
  'quiz.next': 'Prossima domanda',
  'quiz.correct': 'Corretto!',
  'quiz.wrongWas': 'Sbagliato — la risposta corretta era: {answer}',
  'quiz.qConfig': 'Quale elemento ha configurazione {config}?',
  'quiz.qNextSubshell': 'Secondo la regola di Madelung, quale sottoguscio si riempie subito dopo {sub}?',
  'quiz.qValence': 'Quanti elettroni di valenza ha {name} ({symbol})?',

  'glossary.title': 'Glossario',
  'glossary.shell': 'Guscio',
  'glossary.shellDef':
    'Insieme di orbitali con lo stesso numero quantico principale n (K, L, M…). Determina la distanza media degli elettroni dal nucleo.',
  'glossary.subshell': 'Sottoguscio',
  'glossary.subshellDef':
    'Suddivisione di un guscio per forma orbitale: s (max 2 e⁻), p (6), d (10), f (14).',
  'glossary.orbital': 'Orbitale',
  'glossary.orbitalDef':
    'Regione di spazio dove è massima la probabilità di trovare l’elettrone; ospita al più 2 elettroni con spin opposti (principio di Pauli).',
  'glossary.valence': 'Valenza',
  'glossary.valenceDef':
    'Gli elettroni del guscio più esterno governano legami e reattività. Nei metalli di transizione partecipano anche gli elettroni (n−1)d.',
  'glossary.noble': 'Notazione gas nobile',
  'glossary.nobleDef':
    'Scrittura abbreviata: il core coincide con il gas nobile precedente tra parentesi quadre, seguito dai soli sottogusci esterni. Es. Na = [Ne] 3s¹.',
  'glossary.aufbau': 'Aufbau',
  'glossary.aufbauDef':
    'Principio di costruzione: gli elettroni riempiono i sottogusci in ordine di energia crescente (regola di Madelung: minimo n + l, poi minimo n).',

  'specs.title': 'Specifiche',
  'specs.data': 'Dati',
  'specs.dataValue': 'IUPAC 2021 · NIST ASD',
  'specs.engine': 'Motore',
  'specs.engineValue': 'Madelung + 20 eccezioni',
  'specs.range': 'Copertura',
  'specs.rangeValue': '118 elementi (Z 1–118)',

  'disclaimer.title': 'Nota scientifica',
  'disclaimer.body':
    'Il modello di Bohr mostrato è una semplificazione storica a scopo didattico: rappresenta gli elettroni su orbite circolari. Nel modello quantistico attuale gli elettroni occupano orbitali, regioni di probabilità descritte da numeri quantici, non traiettorie definite.',
  'disclaimer.magnetism':
    'Il comportamento dia/paramagnetico si riferisce all’atomo isolato nello stato fondamentale: i materiali reali possono comportarsi diversamente (es. il ferro solido è ferromagnetico).',
  'disclaimer.groups':
    'Per lantanidi e attinidi il gruppo non è indicato: l’attribuzione del gruppo 3 (La/Lu, Ac/Lr) è dibattuta. Le configurazioni per Z ≥ 104 sono previsioni teoriche.',

  'footer.rights': '© {year} Orbital Pro · Tutti i diritti riservati',
  'footer.note': 'Strumento educativo — dati IUPAC 2021 e NIST Atomic Spectra Database',

  'cat.alkali-metal': 'Metallo alcalino',
  'cat.alkaline-earth': 'Metallo alcalino-terroso',
  'cat.transition-metal': 'Metallo di transizione',
  'cat.post-transition': 'Metallo post-transizione',
  'cat.metalloid': 'Metalloide',
  'cat.nonmetal': 'Non metallo',
  'cat.halogen': 'Alogeno',
  'cat.noble-gas': 'Gas nobile',
  'cat.lanthanide': 'Lantanide',
  'cat.actinide': 'Attinide',
} as const;

export type Dict = Record<keyof typeof it, string>;
