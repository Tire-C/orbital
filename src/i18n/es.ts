import type { Dict } from './it';

export const es: Dict = {
  'app.title': 'Orbital Pro',
  'app.tagline': 'Laboratorio de estructura atómica',

  'nav.lab': 'Laboratorio',
  'nav.quiz': 'Cuestionario',
  'nav.languageLabel': 'Idioma',

  'search.label': 'Análisis de elemento',
  'search.placeholder': 'Ej: Fe, Hierro, 26',
  'search.button': 'Analizar',
  'search.hint': 'Nombre, símbolo o número atómico (1–118)',
  'search.notFound': 'Elemento no encontrado: prueba con nombre, símbolo o Z entre 1 y 118',

  'standby.title': 'Sistema listo',
  'standby.sub': 'Busca un elemento o selecciónalo en la tabla periódica',

  'card.atomicNumber': 'Número atómico',
  'card.mass': 'Masa (u)',
  'card.massBracketNote': 'Entre corchetes: número másico del isótopo más estable',
  'card.groupPeriod': 'Grupo / Período',
  'card.groupDisputed': 'Serie interna: la asignación al grupo 3 está en debate',
  'card.electronegativity': 'Electronegatividad (Pauling)',
  'card.magnetic': 'Comportamiento magnético (átomo aislado)',
  'card.block': 'Bloque',
  'card.diamagnetic': 'Diamagnético',
  'card.paramagnetic': 'Paramagnético',
  'card.unpairedOne': '1 electrón desapareado',
  'card.unpairedMany': '{n} electrones desapareados',
  'card.ferroNote': 'En estado sólido {name} es ferromagnético: aquí se describe el átomo aislado.',
  'card.predictedBadge': 'Configuración prevista',
  'card.exceptionBadge': 'Excepción de Madelung',

  'config.title': 'Configuración electrónica',
  'config.copy': 'Copiar',
  'config.copied': 'Configuración copiada al portapapeles',
  'config.copyFailed': 'No se pudo copiar',
  'config.orderDisplay': 'Por capa (n)',
  'config.orderFill': 'Orden de llenado',
  'config.valenceLabel': 'Electrones de valencia',
  'config.valenceShellLabel': 'Capa de valencia',
  'config.transitionNote':
    'En los metales de transición los electrones (n−1)d también participan en el enlace; el recuento se refiere a la capa más externa.',

  'table.title': 'Matriz energética',
  'table.subtitle': 'Distribución en capas y subcapas',
  'table.level': 'Nivel (n)',
  'table.shell': 'Capa',
  'table.occupancy': 'Ocupación de subcapas',
  'table.status': 'Estado',
  'table.valence': 'Capa de valencia',
  'table.inner': 'Interna',
  'table.legendValence': 'Leyenda: valencia',

  'atom.title': 'Modelo de Bohr',
  'atom.modeDynamic': 'Orbital',
  'atom.modeStatic': 'Estático',
  'atom.download': 'Descargar PNG',
  'atom.downloaded': 'Imagen descargada',
  'atom.disclaimer':
    'Modelo de Bohr simplificado con fines didácticos: los electrones reales ocupan orbitales cuánticos, no órbitas circulares.',

  'ptable.title': 'Tabla periódica',
  'ptable.subtitle': 'Selecciona un elemento',
  'ptable.lanthanides': 'Lantánidos',
  'ptable.actinides': 'Actínidos',
  'ptable.selectAria': 'Seleccionar {name} (Z = {z})',

  'aufbau.title': 'Principio de Aufbau',
  'aufbau.subtitle': 'Orden de llenado — regla de Madelung',
  'aufbau.explain':
    'Los electrones llenan primero las subcapas de menor energía: gana el menor n + l y, en empate, el menor n. Sigue las diagonales del diagrama.',
  'aufbau.prev': 'Atrás',
  'aufbau.next': 'Siguiente',
  'aufbau.play': 'Reproducir',
  'aufbau.pause': 'Pausa',
  'aufbau.stepOf': 'Paso {k} de {n}',
  'aufbau.orderLabel': 'Secuencia de llenado',
  'aufbau.exceptionTitle': 'Excepción experimental',
  'aufbau.exceptionBody':
    'La configuración medida de {symbol} difiere de la predicción de Madelung: subcapas con energías muy próximas se intercambian, favorecidas por la estabilidad extra de las configuraciones semillenas y llenas.',
  'aufbau.madelung': 'Predicción de Madelung',
  'aufbau.actual': 'Configuración real',
  'aufbau.pickPrompt': 'Selecciona un elemento para ver su llenado paso a paso.',

  'compare.title': 'Comparar elementos',
  'compare.subtitle': 'Analiza dos elementos lado a lado',
  'compare.placeholder': 'Segundo elemento…',
  'compare.empty': 'Busca un segundo elemento para comparar configuración, capas y valencia.',
  'compare.remove': 'Quitar comparación',
  'compare.shellsLabel': 'Capas (K–Q)',

  'quiz.title': 'Modo cuestionario',
  'quiz.subtitle': 'Practica configuraciones, Aufbau y valencia',
  'quiz.score': 'Puntuación',
  'quiz.streak': 'Racha',
  'quiz.reset': 'Reiniciar',
  'quiz.next': 'Siguiente pregunta',
  'quiz.correct': '¡Correcto!',
  'quiz.wrongWas': 'Incorrecto — la respuesta correcta era: {answer}',
  'quiz.qConfig': '¿Qué elemento tiene la configuración {config}?',
  'quiz.qNextSubshell': 'Según la regla de Madelung, ¿qué subcapa se llena justo después de {sub}?',
  'quiz.qValence': '¿Cuántos electrones de valencia tiene {name} ({symbol})?',

  'glossary.title': 'Glosario',
  'glossary.shell': 'Capa',
  'glossary.shellDef':
    'Conjunto de orbitales con el mismo número cuántico principal n (K, L, M…). Fija la distancia media de los electrones al núcleo.',
  'glossary.subshell': 'Subcapa',
  'glossary.subshellDef':
    'Subdivisión de una capa según la forma orbital: s (máx. 2 e⁻), p (6), d (10), f (14).',
  'glossary.orbital': 'Orbital',
  'glossary.orbitalDef':
    'Región del espacio donde es más probable hallar al electrón; alberga como máximo 2 electrones de espín opuesto (principio de Pauli).',
  'glossary.valence': 'Valencia',
  'glossary.valenceDef':
    'Los electrones de la capa más externa gobiernan enlaces y reactividad. En los metales de transición participan también los electrones (n−1)d.',
  'glossary.noble': 'Notación de gas noble',
  'glossary.nobleDef':
    'Escritura abreviada: el núcleo es el gas noble anterior entre corchetes, seguido solo de las subcapas externas. Ej. Na = [Ne] 3s¹.',
  'glossary.aufbau': 'Aufbau',
  'glossary.aufbauDef':
    'Principio de construcción: los electrones llenan las subcapas por energía creciente (regla de Madelung: menor n + l, luego menor n).',

  'specs.title': 'Especificaciones',
  'specs.data': 'Datos',
  'specs.dataValue': 'IUPAC 2021 · NIST ASD',
  'specs.engine': 'Motor',
  'specs.engineValue': 'Madelung + 20 excepciones',
  'specs.range': 'Cobertura',
  'specs.rangeValue': '118 elementos (Z 1–118)',

  'disclaimer.title': 'Nota científica',
  'disclaimer.body':
    'El modelo de Bohr mostrado es una simplificación histórica con fines didácticos: dibuja los electrones en órbitas circulares. En el modelo cuántico actual los electrones ocupan orbitales — regiones de probabilidad descritas por números cuánticos, no trayectorias definidas.',
  'disclaimer.magnetism':
    'El comportamiento dia/paramagnético se refiere al átomo aislado en su estado fundamental: los materiales reales pueden comportarse de otro modo (p. ej. el hierro sólido es ferromagnético).',
  'disclaimer.groups':
    'No se indica el grupo para lantánidos y actínidos: la asignación al grupo 3 (La/Lu, Ac/Lr) está en debate. Las configuraciones para Z ≥ 104 son predicciones teóricas.',

  'footer.rights': '© {year} Orbital Pro · Todos los derechos reservados',
  'footer.note': 'Herramienta educativa — datos IUPAC 2021 y NIST Atomic Spectra Database',

  'cat.alkali-metal': 'Metal alcalino',
  'cat.alkaline-earth': 'Metal alcalinotérreo',
  'cat.transition-metal': 'Metal de transición',
  'cat.post-transition': 'Metal post-transición',
  'cat.metalloid': 'Metaloide',
  'cat.nonmetal': 'No metal',
  'cat.halogen': 'Halógeno',
  'cat.noble-gas': 'Gas noble',
  'cat.lanthanide': 'Lantánido',
  'cat.actinide': 'Actínido',
};
