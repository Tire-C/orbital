import { el, mount } from './dom';
import { formatConfiguration, getConfiguration } from '../core/configuration';
import { MADELUNG_ORDER } from '../core/constants';
import { getElement } from '../core/elements';
import { elementName, t } from '../i18n';

type QuestionKind = 'config' | 'nextSubshell' | 'valence';

interface Question {
  prompt: string;
  options: string[];
  answer: string;
}

let host: HTMLElement | null = null;
let score = 0;
let streak = 0;
let answered = false;
let lastCorrect = false;
let question: Question | null = null;

function randInt(max: number): number {
  return Math.floor(Math.random() * max);
}

function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = randInt(i + 1);
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

function pickDistinct(count: number, exclude: Set<string>, gen: () => string): string[] {
  const out: string[] = [];
  let guard = 0;
  while (out.length < count && guard < 500) {
    guard++;
    const v = gen();
    if (!exclude.has(v)) {
      exclude.add(v);
      out.push(v);
    }
  }
  return out;
}

function makeConfigQuestion(): Question {
  const z = randInt(86) + 1; // 1..86, elementi ben caratterizzati
  const answer = elementName(z);
  const config = formatConfiguration(getConfiguration(z), { order: 'display', noble: true });
  const exclude = new Set<string>([answer]);
  const distractors = pickDistinct(3, exclude, () => elementName(randInt(86) + 1));
  return {
    prompt: t('quiz.qConfig', { config }),
    options: shuffle([answer, ...distractors]),
    answer,
  };
}

function makeNextSubshellQuestion(): Question {
  const i = randInt(MADELUNG_ORDER.length - 1);
  const cur = MADELUNG_ORDER[i];
  const next = MADELUNG_ORDER[i + 1];
  const answer = `${next.n}${next.l}`;
  const exclude = new Set<string>([answer, `${cur.n}${cur.l}`]);
  const distractors = pickDistinct(3, exclude, () => {
    const o = MADELUNG_ORDER[randInt(MADELUNG_ORDER.length)];
    return `${o.n}${o.l}`;
  });
  return {
    prompt: t('quiz.qNextSubshell', { sub: `${cur.n}${cur.l}` }),
    options: shuffle([answer, ...distractors]),
    answer,
  };
}

function makeValenceQuestion(): Question {
  // Gruppi principali: valenza chiara e insegnabile
  const mainGroup = [1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  let z = randInt(54) + 1;
  let guard = 0;
  while (getElement(z).group !== null && !mainGroup.includes(getElement(z).group!) && guard < 50) {
    z = randInt(54) + 1;
    guard++;
  }
  const e = getElement(z);
  const v = getConfiguration(z).valenceElectrons;
  const answer = String(v);
  const exclude = new Set<string>([answer]);
  const distractors = pickDistinct(3, exclude, () => {
    const delta = randInt(6) + 1;
    const sign = randInt(2) === 0 ? -1 : 1;
    const candidate = v + sign * delta;
    return candidate >= 1 && candidate <= 8 ? String(candidate) : String(randInt(8) + 1);
  });
  return {
    prompt: t('quiz.qValence', { name: elementName(z), symbol: e.symbol }),
    options: shuffle([answer, ...distractors]),
    answer,
  };
}

function nextQuestion(): void {
  answered = false;
  const kind: QuestionKind = (['config', 'nextSubshell', 'valence'] as const)[randInt(3)];
  question =
    kind === 'config'
      ? makeConfigQuestion()
      : kind === 'nextSubshell'
        ? makeNextSubshellQuestion()
        : makeValenceQuestion();
  draw();
}

function onAnswer(choice: string, buttons: HTMLButtonElement[]): void {
  if (answered || !question) return;
  answered = true;
  lastCorrect = choice === question.answer;
  if (lastCorrect) {
    score++;
    streak++;
  } else {
    streak = 0;
  }
  for (const b of buttons) {
    const val = b.dataset.value!;
    b.disabled = true;
    if (val === question.answer) {
      b.style.borderColor = '#22c55e';
      b.style.background = 'color-mix(in srgb, #22c55e 15%, transparent)';
    } else if (val === choice) {
      b.style.borderColor = '#ef4444';
      b.style.background = 'color-mix(in srgb, #ef4444 15%, transparent)';
    }
  }
  draw();
}

function draw(): void {
  if (!host || !question) return;
  const q = question;

  const scoreBar = el('div', { class: 'mb-6 flex items-center gap-4' }, [
    el('div', { class: 'rounded-lg border border-lab-700 bg-lab-950/50 px-4 py-2' }, [
      el('span', { class: 'block text-[10px] uppercase text-lab-muted', text: t('quiz.score') }),
      el('span', { class: 'font-mono text-xl font-bold text-accent', text: String(score) }),
    ]),
    el('div', { class: 'rounded-lg border border-lab-700 bg-lab-950/50 px-4 py-2' }, [
      el('span', { class: 'block text-[10px] uppercase text-lab-muted', text: t('quiz.streak') }),
      el('span', { class: 'font-mono text-xl font-bold text-valence', text: `×${streak}` }),
    ]),
    (() => {
      const b = el('button', {
        type: 'button',
        class: 'btn-ghost ml-auto rounded-lg px-3 py-2 text-xs font-bold uppercase',
        text: t('quiz.reset'),
      });
      b.addEventListener('click', () => {
        score = 0;
        streak = 0;
        nextQuestion();
      });
      return b;
    })(),
  ]);

  const buttons: HTMLButtonElement[] = [];
  const optionGrid = el(
    'div',
    { class: 'grid gap-3 sm:grid-cols-2' },
    q.options.map((opt) => {
      const b = el('button', {
        type: 'button',
        class:
          'rounded-lg border border-lab-700 bg-lab-900 px-4 py-3 text-left font-mono text-sm text-white transition-all hover:border-accent disabled:cursor-default',
        'data-value': opt,
        text: opt,
      }) as HTMLButtonElement;
      b.addEventListener('click', () => onAnswer(opt, buttons));
      buttons.push(b);
      return b;
    })
  );

  const feedback = el('div', { class: 'mt-4 min-h-[2rem]' });
  if (answered) {
    feedback.append(
      el('p', {
        class: `text-sm font-bold ${lastCorrect ? 'text-green-500' : 'text-red-400'}`,
        text: lastCorrect ? t('quiz.correct') : t('quiz.wrongWas', { answer: q.answer }),
      })
    );
    const nextBtn = el('button', {
      type: 'button',
      class: 'btn-primary mt-3 rounded-lg px-5 py-2.5 text-sm',
      text: t('quiz.next'),
    });
    nextBtn.addEventListener('click', nextQuestion);
    feedback.append(nextBtn);
  }

  mount(
    host,
    scoreBar,
    el('div', { class: 'rounded-xl border border-lab-700 bg-lab-950/40 p-6' }, [
      el('p', { class: 'mb-5 text-lg font-medium text-white', text: q.prompt }),
      optionGrid,
      feedback,
    ])
  );
}

/** Inizializza / ridisegna il quiz. Genera la prima domanda se non presente. */
export function renderQuiz(target: HTMLElement): void {
  host = target;
  if (!question) nextQuestion();
  else draw();
}
