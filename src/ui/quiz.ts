import { el, mount } from './dom';
import { formatConfiguration, getConfiguration } from '../core/configuration';
import { MADELUNG_ORDER } from '../core/constants';
import { getElement } from '../core/elements';
import { ionLabel } from '../core/ions';
import { oxidationStates } from '../core/oxidation';
import { elementName, t } from '../i18n';

type QuestionKind = 'config' | 'nextSubshell' | 'valence' | 'ion';
type Difficulty = 'easy' | 'hard';

interface Question {
  prompt: string;
  options: string[];
  answer: string;
}

const BEST_KEY = 'orbitalpro.quizBest';
const QUESTION_SECONDS = 15;

let host: HTMLElement | null = null;
let score = 0;
let streak = 0;
let best = readBest();
let difficulty: Difficulty = 'easy';
let timed = false;
let answered = false;
let lastCorrect = false;
let chosen: string | null = null;
let question: Question | null = null;
let timerId: number | undefined;
let timeLeft = 0;

function readBest(): number {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
}
function saveBest(): void {
  try {
    localStorage.setItem(BEST_KEY, String(best));
  } catch {
    /* ignore */
  }
}

function maxZ(): number {
  return difficulty === 'easy' ? 36 : 86;
}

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
  const m = maxZ();
  const z = randInt(m) + 1;
  const answer = elementName(z);
  const config = formatConfiguration(getConfiguration(z), { order: 'display', noble: true });
  const exclude = new Set<string>([answer]);
  const distractors = pickDistinct(3, exclude, () => elementName(randInt(m) + 1));
  return { prompt: t('quiz.qConfig', { config }), options: shuffle([answer, ...distractors]), answer };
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
  const mainGroup = [1, 2, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18];
  const m = maxZ();
  let z = randInt(m) + 1;
  let guard = 0;
  while (getElement(z).group !== null && !mainGroup.includes(getElement(z).group!) && guard < 50) {
    z = randInt(m) + 1;
    guard++;
  }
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
    prompt: t('quiz.qValence', { name: elementName(z), symbol: getElement(z).symbol }),
    options: shuffle([answer, ...distractors]),
    answer,
  };
}

function makeIonQuestion(): Question {
  const m = maxZ();
  const candidates: number[] = [];
  for (let z = 1; z <= m; z++) if (oxidationStates(z).length) candidates.push(z);
  const z = candidates[randInt(candidates.length)];
  const states = oxidationStates(z);
  const charge = states[randInt(states.length)];
  const ion = ionLabel(getElement(z).symbol, charge);
  const answer = String(z - charge);
  const exclude = new Set<string>([answer]);
  const distractors = pickDistinct(3, exclude, () => {
    const delta = randInt(5) + 1;
    const sign = randInt(2) === 0 ? -1 : 1;
    const c = z - charge + sign * delta;
    return c >= 1 ? String(c) : String(z + randInt(5) + 1);
  });
  return { prompt: t('quiz.qIonElectrons', { ion }), options: shuffle([answer, ...distractors]), answer };
}

function clearTimer(): void {
  window.clearInterval(timerId);
  timerId = undefined;
}

function startTimer(): void {
  clearTimer();
  if (!timed) return;
  timeLeft = QUESTION_SECONDS;
  timerId = window.setInterval(() => {
    timeLeft -= 1;
    if (timeLeft <= 0) {
      clearTimer();
      resolveTimeout();
    } else {
      draw();
    }
  }, 1000);
}

function nextQuestion(): void {
  answered = false;
  chosen = null;
  const kinds: QuestionKind[] = ['config', 'nextSubshell', 'valence', 'ion'];
  const kind = kinds[randInt(kinds.length)];
  question =
    kind === 'config'
      ? makeConfigQuestion()
      : kind === 'nextSubshell'
        ? makeNextSubshellQuestion()
        : kind === 'valence'
          ? makeValenceQuestion()
          : makeIonQuestion();
  startTimer();
  draw();
}

function registerResult(correct: boolean): void {
  answered = true;
  lastCorrect = correct;
  clearTimer();
  if (correct) {
    score += 1;
    streak += 1;
    if (score > best) {
      best = score;
      saveBest();
    }
  } else {
    streak = 0;
  }
}

function onAnswer(choice: string): void {
  if (answered || !question) return;
  chosen = choice;
  registerResult(choice === question.answer);
  draw();
}

function resolveTimeout(): void {
  if (answered) return;
  chosen = null;
  registerResult(false);
  draw();
}

function pill(label: string, active: boolean, onClick: () => void): HTMLButtonElement {
  const b = el('button', {
    type: 'button',
    class: `rounded-lg border px-3 py-1.5 text-[10px] font-bold uppercase tracking-wide transition-colors ${
      active ? 'border-accent bg-accent text-white' : 'border-lab-700 text-lab-muted hover:text-white'
    }`,
    'aria-pressed': active ? 'true' : 'false',
    text: label,
  }) as HTMLButtonElement;
  b.addEventListener('click', onClick);
  return b;
}

function draw(): void {
  if (!host || !question) return;
  const q = question;

  const stat = (label: string, value: string, color: string) =>
    el('div', { class: 'rounded-lg border border-lab-700 bg-lab-950/50 px-4 py-2' }, [
      el('span', { class: 'block text-[10px] uppercase text-lab-muted', text: label }),
      el('span', { class: `font-mono text-xl font-bold ${color}`, text: value }),
    ]);

  const resetBtn = el('button', {
    type: 'button',
    class: 'btn-ghost ml-auto rounded-lg px-3 py-2 text-xs font-bold uppercase',
    text: t('quiz.reset'),
  });
  resetBtn.addEventListener('click', () => {
    score = 0;
    streak = 0;
    nextQuestion();
  });

  const scoreBar = el('div', { class: 'mb-4 flex flex-wrap items-center gap-3' }, [
    stat(t('quiz.score'), String(score), 'text-accent'),
    stat(t('quiz.streak'), `×${streak}`, 'text-valence'),
    stat(t('quiz.best'), String(best), 'text-white'),
    resetBtn,
  ]);

  const controls = el('div', { class: 'mb-6 flex flex-wrap items-center gap-2' }, [
    el('span', { class: 'text-[10px] font-bold uppercase tracking-wide text-lab-muted', text: t('quiz.difficulty') }),
    pill(t('quiz.easy'), difficulty === 'easy', () => {
      difficulty = 'easy';
      nextQuestion();
    }),
    pill(t('quiz.hard'), difficulty === 'hard', () => {
      difficulty = 'hard';
      nextQuestion();
    }),
    pill(t('quiz.timed'), timed, () => {
      timed = !timed;
      nextQuestion();
    }),
    timed && !answered
      ? el('span', {
          class: 'ml-auto font-mono text-sm font-bold text-valence',
          text: `⏱ ${timeLeft}s`,
        })
      : el('span'),
  ]);

  const optionGrid = el(
    'div',
    { class: 'grid gap-3 sm:grid-cols-2' },
    q.options.map((opt) => {
      let extra = 'border-lab-700 bg-lab-900 hover:border-accent';
      if (answered) {
        if (opt === q.answer) extra = 'border-green-500 bg-green-500/15';
        else if (opt === chosen) extra = 'border-red-500 bg-red-500/15';
        else extra = 'border-lab-700 bg-lab-900 opacity-60';
      }
      const b = el('button', {
        type: 'button',
        class: `rounded-lg border px-4 py-3 text-left font-mono text-sm text-white transition-all disabled:cursor-default ${extra}`,
        disabled: answered,
        text: opt,
      }) as HTMLButtonElement;
      b.addEventListener('click', () => onAnswer(opt));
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
    controls,
    el('div', { class: 'rounded-xl border border-lab-700 bg-lab-950/40 p-6' }, [
      el('p', { class: 'mb-5 text-lg font-medium text-white', text: q.prompt }),
      optionGrid,
      feedback,
    ])
  );
}

/** Initialise / redraw the quiz. Generates the first question if none exists. */
export function renderQuiz(target: HTMLElement): void {
  host = target;
  if (!question) nextQuestion();
  else draw();
}

/** Stop the countdown when the quiz view is left, so it never ticks on a detached node. */
export function pauseQuiz(): void {
  clearTimer();
}
