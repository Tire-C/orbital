/**
 * Italian dictionary: the reference that defines the `Dict` type.
 * Every other language must provide EXACTLY the same keys (enforced by the compiler).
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
  'atom.modeCloud': 'Quantistica',
  'atom.download': 'Scarica PNG',
  'atom.downloaded': 'Immagine scaricata',
  'atom.disclaimer':
    'Modello di Bohr semplificato a scopo didattico: gli elettroni reali occupano orbitali quantistici, non orbite circolari.',
  'atom.quality': 'Qualità',
  'atom.qualityLow': 'Bassa',
  'atom.qualityMedium': 'Media',
  'atom.qualityHigh': 'Alta',
  'atom.cloudDisclaimer':
    'Nube di probabilità |ψ|² dell’orbitale idrogenoide (forma qualitativa per gli atomi polielettronici).',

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
  'quiz.qIonElectrons': 'Quanti elettroni ha lo ione {ion}?',
  'quiz.best': 'Record',
  'quiz.difficulty': 'Difficoltà',
  'quiz.easy': 'Facile',
  'quiz.hard': 'Difficile',
  'quiz.timed': 'A tempo',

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

  'card.propertiesTitle': 'Proprietà fisiche',
  'card.state': 'Stato (25 °C)',
  'card.stateSolid': 'Solido',
  'card.stateLiquid': 'Liquido',
  'card.stateGas': 'Gassoso',
  'card.stateUnknown': 'Sconosciuto',
  'card.melting': 'Fusione',
  'card.boiling': 'Ebollizione',
  'card.density': 'Densità',
  'card.ionizationEnergy': 'Ionizzazione',
  'card.discovery': 'Scoperta',

  'behavior.title': 'Comportamento chimico',
  'behavior.subtitle': 'Reattività dagli elettroni esterni',
  'behavior.hydrogen': 'Idrogeno: caso speciale, può cedere o acquistare 1 elettrone (forma H⁺ o H⁻).',
  'behavior.alkali-metal': 'Metallo alcalino molto reattivo: cede facilmente 1 elettrone formando cationi +1.',
  'behavior.alkaline-earth': 'Metallo alcalino-terroso reattivo: cede 2 elettroni formando cationi +2.',
  'behavior.transition-metal': 'Metallo di transizione: più stati di ossidazione (partecipano gli elettroni d), spesso ioni colorati.',
  'behavior.post-transition': 'Metallo post-transizione: cede gli elettroni esterni formando cationi.',
  'behavior.metalloid': 'Metalloide: proprietà intermedie tra metalli e non metalli, spesso semiconduttore.',
  'behavior.nonmetal': 'Non metallo: tende ad acquistare o condividere elettroni per completare l’ottetto.',
  'behavior.halogen': 'Alogeno molto reattivo: acquista 1 elettrone formando anioni −1.',
  'behavior.noble-gas': 'Gas nobile: guscio di valenza completo, molto stabile e poco reattivo.',
  'behavior.lanthanide': 'Lantanide: tipicamente stato di ossidazione +3.',
  'behavior.actinide': 'Attinide: radioattivo, con vari stati di ossidazione (spesso +3/+4).',

  'orbitals.title': 'Orbitali',
  'orbitals.subtitle': 'Diagramma a caselle e forme',
  'orbitals.diagram': 'Diagramma orbitale (regola di Hund)',
  'orbitals.shapes': 'Forme degli orbitali',
  'orbitals.hundNote':
    'Ogni casella è un orbitale (max 2 e⁻ con spin opposti): prima si riempiono singolarmente, poi si accoppiano.',
  'orbitals.shapeS': 's — sferico',
  'orbitals.shapeP': 'p — bilobato',
  'orbitals.shapeD': 'd — quadrilobato',
  'orbitals.shapeF': 'f — complesso',

  'ions.title': 'Ioni e stati di ossidazione',
  'ions.subtitle': 'Configurazione degli ioni comuni',
  'ions.neutral': 'Neutro',
  'ions.states': 'Stati di ossidazione comuni',
  'ions.noCommon': 'Nessuno ione comune da mostrare per questo elemento.',

  'ptable.colorBy': 'Colora per',
  'ptable.trendCategory': 'Categoria',
  'ptable.trendEN': 'Elettronegatività',
  'ptable.trendIonization': 'Ionizzazione',
  'ptable.trendMass': 'Massa atomica',
  'ptable.legendLow': 'basso',
  'ptable.legendHigh': 'alto',

  'action.print': 'Stampa',
  'action.theme': 'Cambia tema',
  'action.install': 'Installa app',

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
