import type { Dict } from './it';

export const en: Dict = {
  'app.title': 'Orbital Pro',
  'app.tagline': 'Atomic structure laboratory',

  'nav.lab': 'Lab',
  'nav.quiz': 'Quiz',
  'nav.languageLabel': 'Language',

  'search.label': 'Element analysis',
  'search.placeholder': 'e.g. Fe, Iron, 26',
  'search.button': 'Analyze',
  'search.hint': 'Name, symbol or atomic number (1–118)',
  'search.notFound': 'Element not found: try a name, symbol or Z between 1 and 118',

  'standby.title': 'System ready',
  'standby.sub': 'Search for an element or pick one from the periodic table',

  'card.atomicNumber': 'Atomic number',
  'card.mass': 'Mass (u)',
  'card.massBracketNote': 'In brackets: mass number of the most stable isotope',
  'card.groupPeriod': 'Group / Period',
  'card.groupDisputed': 'Inner series: group 3 assignment is debated',
  'card.electronegativity': 'Electronegativity (Pauling)',
  'card.magnetic': 'Magnetic behaviour (isolated atom)',
  'card.block': 'Block',
  'card.diamagnetic': 'Diamagnetic',
  'card.paramagnetic': 'Paramagnetic',
  'card.unpairedOne': '1 unpaired electron',
  'card.unpairedMany': '{n} unpaired electrons',
  'card.ferroNote': 'As a solid {name} is ferromagnetic: this describes the isolated atom.',
  'card.predictedBadge': 'Predicted configuration',
  'card.exceptionBadge': 'Madelung exception',

  'config.title': 'Electron configuration',
  'config.copy': 'Copy',
  'config.copied': 'Configuration copied to clipboard',
  'config.copyFailed': 'Copy failed',
  'config.orderDisplay': 'By shell (n)',
  'config.orderFill': 'Filling order',
  'config.valenceLabel': 'Valence electrons',
  'config.valenceShellLabel': 'Valence shell',
  'config.transitionNote':
    'In transition metals the (n−1)d electrons also take part in bonding; the count refers to the outermost shell.',

  'table.title': 'Energy matrix',
  'table.subtitle': 'Distribution across shells and subshells',
  'table.level': 'Level (n)',
  'table.shell': 'Shell',
  'table.occupancy': 'Subshell occupancy',
  'table.status': 'Status',
  'table.valence': 'Valence shell',
  'table.inner': 'Inner',
  'table.legendValence': 'Legend: valence',

  'atom.title': 'Bohr model',
  'atom.modeDynamic': 'Orbiting',
  'atom.modeStatic': 'Static',
  'atom.download': 'Download PNG',
  'atom.downloaded': 'Image downloaded',
  'atom.disclaimer':
    'Simplified Bohr model for teaching: real electrons occupy quantum orbitals, not circular orbits.',

  'ptable.title': 'Periodic table',
  'ptable.subtitle': 'Select an element',
  'ptable.lanthanides': 'Lanthanides',
  'ptable.actinides': 'Actinides',
  'ptable.selectAria': 'Select {name} (Z = {z})',

  'aufbau.title': 'Aufbau principle',
  'aufbau.subtitle': 'Filling order — Madelung rule',
  'aufbau.explain':
    'Electrons fill the lowest-energy subshells first: lowest n + l wins, ties broken by lowest n. Follow the diagram diagonals.',
  'aufbau.prev': 'Back',
  'aufbau.next': 'Next',
  'aufbau.play': 'Play',
  'aufbau.pause': 'Pause',
  'aufbau.stepOf': 'Step {k} of {n}',
  'aufbau.orderLabel': 'Filling sequence',
  'aufbau.exceptionTitle': 'Experimental exception',
  'aufbau.exceptionBody':
    'The measured configuration of {symbol} differs from the Madelung prediction: subshells with very close energies swap, favoured by the extra stability of half-filled and filled configurations.',
  'aufbau.madelung': 'Madelung prediction',
  'aufbau.actual': 'Actual configuration',
  'aufbau.pickPrompt': 'Select an element to see its filling step by step.',

  'compare.title': 'Compare elements',
  'compare.subtitle': 'Analyze two elements side by side',
  'compare.placeholder': 'Second element…',
  'compare.empty': 'Search a second element to compare configuration, shells and valence.',
  'compare.remove': 'Remove comparison',
  'compare.shellsLabel': 'Shells (K–Q)',

  'quiz.title': 'Quiz mode',
  'quiz.subtitle': 'Practise configurations, Aufbau and valence',
  'quiz.score': 'Score',
  'quiz.streak': 'Streak',
  'quiz.reset': 'Reset',
  'quiz.next': 'Next question',
  'quiz.correct': 'Correct!',
  'quiz.wrongWas': 'Wrong — the correct answer was: {answer}',
  'quiz.qConfig': 'Which element has configuration {config}?',
  'quiz.qNextSubshell': 'By the Madelung rule, which subshell fills right after {sub}?',
  'quiz.qValence': 'How many valence electrons does {name} ({symbol}) have?',

  'glossary.title': 'Glossary',
  'glossary.shell': 'Shell',
  'glossary.shellDef':
    'Set of orbitals with the same principal quantum number n (K, L, M…). Sets the average electron distance from the nucleus.',
  'glossary.subshell': 'Subshell',
  'glossary.subshellDef':
    'Subdivision of a shell by orbital shape: s (max 2 e⁻), p (6), d (10), f (14).',
  'glossary.orbital': 'Orbital',
  'glossary.orbitalDef':
    'Region of space where the electron is most likely found; holds at most 2 electrons with opposite spin (Pauli principle).',
  'glossary.valence': 'Valence',
  'glossary.valenceDef':
    'Outermost-shell electrons govern bonding and reactivity. In transition metals the (n−1)d electrons also take part.',
  'glossary.noble': 'Noble-gas notation',
  'glossary.nobleDef':
    'Shorthand: the core is the previous noble gas in square brackets, followed by the outer subshells only. E.g. Na = [Ne] 3s¹.',
  'glossary.aufbau': 'Aufbau',
  'glossary.aufbauDef':
    'Building-up principle: electrons fill subshells in order of increasing energy (Madelung rule: lowest n + l, then lowest n).',

  'specs.title': 'Specs',
  'specs.data': 'Data',
  'specs.dataValue': 'IUPAC 2021 · NIST ASD',
  'specs.engine': 'Engine',
  'specs.engineValue': 'Madelung + 20 exceptions',
  'specs.range': 'Coverage',
  'specs.rangeValue': '118 elements (Z 1–118)',

  'disclaimer.title': 'Scientific note',
  'disclaimer.body':
    'The Bohr model shown is a historical simplification for teaching: it draws electrons on circular orbits. In the modern quantum model electrons occupy orbitals — probability regions described by quantum numbers, not definite trajectories.',
  'disclaimer.magnetism':
    'Dia/paramagnetic behaviour refers to the isolated atom in its ground state: real materials may behave differently (e.g. solid iron is ferromagnetic).',
  'disclaimer.groups':
    'Groups are omitted for lanthanides and actinides: the group 3 assignment (La/Lu, Ac/Lr) is debated. Configurations for Z ≥ 104 are theoretical predictions.',

  'footer.rights': '© {year} Orbital Pro · All rights reserved',
  'footer.note': 'Educational tool — IUPAC 2021 data and NIST Atomic Spectra Database',

  'cat.alkali-metal': 'Alkali metal',
  'cat.alkaline-earth': 'Alkaline earth metal',
  'cat.transition-metal': 'Transition metal',
  'cat.post-transition': 'Post-transition metal',
  'cat.metalloid': 'Metalloid',
  'cat.nonmetal': 'Nonmetal',
  'cat.halogen': 'Halogen',
  'cat.noble-gas': 'Noble gas',
  'cat.lanthanide': 'Lanthanide',
  'cat.actinide': 'Actinide',
};
