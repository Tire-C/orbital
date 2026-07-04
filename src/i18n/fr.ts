import type { Dict } from './it';

export const fr: Dict = {
  'app.title': 'Orbital Pro',
  'app.tagline': 'Laboratoire de structure atomique',

  'nav.lab': 'Labo',
  'nav.quiz': 'Quiz',
  'nav.languageLabel': 'Langue',

  'search.label': 'Analyse d’un élément',
  'search.placeholder': 'Ex : Fe, Fer, 26',
  'search.button': 'Analyser',
  'search.hint': 'Nom, symbole ou numéro atomique (1–118)',
  'search.notFound': 'Élément introuvable : essayez un nom, un symbole ou un Z entre 1 et 118',

  'standby.title': 'Système prêt',
  'standby.sub': 'Cherchez un élément ou choisissez-le dans le tableau périodique',

  'card.atomicNumber': 'Numéro atomique',
  'card.mass': 'Masse (u)',
  'card.massBracketNote': 'Entre crochets : nombre de masse de l’isotope le plus stable',
  'card.groupPeriod': 'Groupe / Période',
  'card.groupDisputed': 'Série interne : attribution au groupe 3 débattue',
  'card.electronegativity': 'Électronégativité (Pauling)',
  'card.magnetic': 'Comportement magnétique (atome isolé)',
  'card.block': 'Bloc',
  'card.diamagnetic': 'Diamagnétique',
  'card.paramagnetic': 'Paramagnétique',
  'card.unpairedOne': '1 électron célibataire',
  'card.unpairedMany': '{n} électrons célibataires',
  'card.ferroNote': 'À l’état solide, {name} est ferromagnétique : ici on décrit l’atome isolé.',
  'card.predictedBadge': 'Configuration prévue',
  'card.exceptionBadge': 'Exception de Madelung',

  'config.title': 'Configuration électronique',
  'config.copy': 'Copier',
  'config.copied': 'Configuration copiée dans le presse-papiers',
  'config.copyFailed': 'Échec de la copie',
  'config.orderDisplay': 'Par couche (n)',
  'config.orderFill': 'Ordre de remplissage',
  'config.valenceLabel': 'Électrons de valence',
  'config.valenceShellLabel': 'Couche de valence',
  'config.transitionNote':
    'Dans les métaux de transition, les électrons (n−1)d participent aussi aux liaisons ; le compte se réfère à la couche externe.',

  'table.title': 'Matrice énergétique',
  'table.subtitle': 'Répartition dans les couches et sous-couches',
  'table.level': 'Niveau (n)',
  'table.shell': 'Couche',
  'table.occupancy': 'Occupation des sous-couches',
  'table.status': 'État',
  'table.valence': 'Couche de valence',
  'table.inner': 'Interne',
  'table.legendValence': 'Légende : valence',

  'atom.title': 'Modèle de Bohr',
  'atom.modeDynamic': 'Orbital',
  'atom.modeStatic': 'Statique',
  'atom.download': 'Télécharger PNG',
  'atom.downloaded': 'Image téléchargée',
  'atom.disclaimer':
    'Modèle de Bohr simplifié à but pédagogique : les électrons réels occupent des orbitales quantiques, non des orbites circulaires.',

  'ptable.title': 'Tableau périodique',
  'ptable.subtitle': 'Sélectionnez un élément',
  'ptable.lanthanides': 'Lanthanides',
  'ptable.actinides': 'Actinides',
  'ptable.selectAria': 'Sélectionner {name} (Z = {z})',

  'aufbau.title': 'Principe d’Aufbau',
  'aufbau.subtitle': 'Ordre de remplissage — règle de Madelung',
  'aufbau.explain':
    'Les électrons remplissent d’abord les sous-couches de plus basse énergie : le plus petit n + l l’emporte, puis le plus petit n. Suivez les diagonales du diagramme.',
  'aufbau.prev': 'Précédent',
  'aufbau.next': 'Suivant',
  'aufbau.play': 'Lecture',
  'aufbau.pause': 'Pause',
  'aufbau.stepOf': 'Étape {k} sur {n}',
  'aufbau.orderLabel': 'Séquence de remplissage',
  'aufbau.exceptionTitle': 'Exception expérimentale',
  'aufbau.exceptionBody':
    'La configuration mesurée de {symbol} diffère de la prévision de Madelung : des sous-couches d’énergies très proches s’intervertissent, favorisées par la stabilité des configurations à demi remplies ou remplies.',
  'aufbau.madelung': 'Prévision de Madelung',
  'aufbau.actual': 'Configuration réelle',
  'aufbau.pickPrompt': 'Sélectionnez un élément pour voir son remplissage pas à pas.',

  'compare.title': 'Comparer les éléments',
  'compare.subtitle': 'Analysez deux éléments côte à côte',
  'compare.placeholder': 'Deuxième élément…',
  'compare.empty': 'Cherchez un deuxième élément pour comparer configuration, couches et valence.',
  'compare.remove': 'Retirer la comparaison',
  'compare.shellsLabel': 'Couches (K–Q)',

  'quiz.title': 'Mode quiz',
  'quiz.subtitle': 'Entraînez configurations, Aufbau et valence',
  'quiz.score': 'Score',
  'quiz.streak': 'Série',
  'quiz.reset': 'Réinitialiser',
  'quiz.next': 'Question suivante',
  'quiz.correct': 'Correct !',
  'quiz.wrongWas': 'Faux — la bonne réponse était : {answer}',
  'quiz.qConfig': 'Quel élément a la configuration {config} ?',
  'quiz.qNextSubshell': 'D’après la règle de Madelung, quelle sous-couche se remplit juste après {sub} ?',
  'quiz.qValence': 'Combien d’électrons de valence possède {name} ({symbol}) ?',

  'glossary.title': 'Glossaire',
  'glossary.shell': 'Couche',
  'glossary.shellDef':
    'Ensemble d’orbitales de même nombre quantique principal n (K, L, M…). Fixe la distance moyenne des électrons au noyau.',
  'glossary.subshell': 'Sous-couche',
  'glossary.subshellDef':
    'Subdivision d’une couche selon la forme orbitale : s (max 2 e⁻), p (6), d (10), f (14).',
  'glossary.orbital': 'Orbitale',
  'glossary.orbitalDef':
    'Région de l’espace où l’électron est le plus probable ; contient au plus 2 électrons de spins opposés (principe de Pauli).',
  'glossary.valence': 'Valence',
  'glossary.valenceDef':
    'Les électrons de la couche externe gouvernent liaisons et réactivité. Dans les métaux de transition, les électrons (n−1)d participent aussi.',
  'glossary.noble': 'Notation du gaz noble',
  'glossary.nobleDef':
    'Écriture abrégée : le cœur est le gaz noble précédent entre crochets, suivi des seules sous-couches externes. Ex. Na = [Ne] 3s¹.',
  'glossary.aufbau': 'Aufbau',
  'glossary.aufbauDef':
    'Principe de construction : les électrons remplissent les sous-couches par énergie croissante (règle de Madelung : plus petit n + l, puis plus petit n).',

  'specs.title': 'Spécifications',
  'specs.data': 'Données',
  'specs.dataValue': 'IUPAC 2021 · NIST ASD',
  'specs.engine': 'Moteur',
  'specs.engineValue': 'Madelung + 20 exceptions',
  'specs.range': 'Couverture',
  'specs.rangeValue': '118 éléments (Z 1–118)',

  'disclaimer.title': 'Note scientifique',
  'disclaimer.body':
    'Le modèle de Bohr présenté est une simplification historique à but pédagogique : il dessine les électrons sur des orbites circulaires. Dans le modèle quantique actuel, les électrons occupent des orbitales — des régions de probabilité décrites par des nombres quantiques, non des trajectoires définies.',
  'disclaimer.magnetism':
    'Le comportement dia/paramagnétique concerne l’atome isolé dans son état fondamental : les matériaux réels peuvent différer (ex. le fer solide est ferromagnétique).',
  'disclaimer.groups':
    'Les groupes ne sont pas indiqués pour les lanthanides et actinides : l’attribution au groupe 3 (La/Lu, Ac/Lr) est débattue. Les configurations pour Z ≥ 104 sont des prévisions théoriques.',

  'footer.rights': '© {year} Orbital Pro · Tous droits réservés',
  'footer.note': 'Outil pédagogique — données IUPAC 2021 et NIST Atomic Spectra Database',

  'cat.alkali-metal': 'Métal alcalin',
  'cat.alkaline-earth': 'Métal alcalino-terreux',
  'cat.transition-metal': 'Métal de transition',
  'cat.post-transition': 'Métal post-transition',
  'cat.metalloid': 'Métalloïde',
  'cat.nonmetal': 'Non-métal',
  'cat.halogen': 'Halogène',
  'cat.noble-gas': 'Gaz noble',
  'cat.lanthanide': 'Lanthanide',
  'cat.actinide': 'Actinide',
};
