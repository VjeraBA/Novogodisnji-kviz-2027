import { DEFAULT_QUESTIONS } from '../data/defaultQuestions';
import { FestiveIconId, LeaderboardEntry, QuizQuestion } from '../types';

export const STORAGE_KEYS = {
  QUESTIONS: 'kviz2027_questions_v1',
  LEADERBOARD: 'kviz2027_leaderboard_v1',
} as const;

export const SESSION_KEYS = {
  PLAYER_ID: 'kviz2027_player_id',
  PLAYER_NAME: 'kviz2027_player_name',
  OWNER_PREVIEW: 'kviz2027_owner_preview',
} as const;

const VALID_ICONS: FestiveIconId[] = [
  'sleigh',
  'gift',
  'bauble',
  'champagne',
  'snowman',
  'star',
  'rocket',
  'gingerbread',
  'tree',
  'clock',
];

function safeGetLocal(key: string): string | null {
  try {
    return window.localStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetLocal(key: string, value: string): void {
  try {
    window.localStorage.setItem(key, value);
  } catch {
    // Ignore quota/storage restrictions gracefully
  }
}

function safeGetSession(key: string): string | null {
  try {
    return window.sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function safeSetSession(key: string, value: string): void {
  try {
    window.sessionStorage.setItem(key, value);
  } catch {
    // Ignore restrictions gracefully
  }
}

export function getOrCreatePlayerId(): string {
  const existing = safeGetSession(SESSION_KEYS.PLAYER_ID);
  if (existing) return existing;
  const generated = `p_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 8)}`;
  safeSetSession(SESSION_KEYS.PLAYER_ID, generated);
  return generated;
}

export function loadPlayerName(): string {
  return safeGetSession(SESSION_KEYS.PLAYER_NAME) ?? '';
}

export function savePlayerName(name: string): void {
  safeSetSession(SESSION_KEYS.PLAYER_NAME, name.trim());
}

export function loadOwnerPreview(): boolean {
  return safeGetSession(SESSION_KEYS.OWNER_PREVIEW) === '1';
}

export function saveOwnerPreview(enabled: boolean): void {
  safeSetSession(SESSION_KEYS.OWNER_PREVIEW, enabled ? '1' : '0');
}

export function sanitizeQuestions(raw: unknown): QuizQuestion[] | null {
  if (!Array.isArray(raw) || raw.length === 0) return null;
  const cleaned: QuizQuestion[] = [];

  for (let i = 0; i < raw.length; i++) {
    const item = raw[i] as Record<string, unknown> | null;
    if (!item || typeof item !== 'object') continue;

    const question = typeof item.question === 'string' ? item.question.trim() : '';
    const rawOptions = Array.isArray(item.options) ? item.options : [];
    const options = rawOptions
      .slice(0, 4)
      .map((opt) => (typeof opt === 'string' ? opt.trim() : String(opt ?? '').trim()));

    if (!question || options.length !== 4 || options.some((opt) => !opt)) continue;

    const rawCorrect = Number(item.correctIndex);
    const correctIndex =
      Number.isInteger(rawCorrect) && rawCorrect >= 0 && rawCorrect <= 3 ? rawCorrect : 0;

    const category =
      typeof item.category === 'string' && item.category.trim()
        ? item.category.trim()
        : 'Blagdanski izazov';

    const fact =
      typeof item.fact === 'string' && item.fact.trim()
        ? item.fact.trim()
        : 'Djed Mraz kaže da je svaki dobar pokušaj korak bliže boljoj 2027.!';

    const iconCandidate = typeof item.icon === 'string' ? (item.icon as FestiveIconId) : undefined;
    const icon =
      iconCandidate && VALID_ICONS.includes(iconCandidate)
        ? iconCandidate
        : VALID_ICONS[i % VALID_ICONS.length];

    cleaned.push({
      id: typeof item.id === 'string' && item.id.trim() ? item.id.trim() : `ai-${Date.now()}-${i}`,
      category,
      icon,
      question,
      options: options as [string, string, string, string],
      correctIndex,
      fact,
    });
  }

  return cleaned.length > 0 ? cleaned.slice(0, 10) : null;
}

export function loadQuestions(): QuizQuestion[] {
  const raw = safeGetLocal(STORAGE_KEYS.QUESTIONS);
  if (!raw) return DEFAULT_QUESTIONS;
  try {
    const parsed = JSON.parse(raw);
    const valid = sanitizeQuestions(parsed);
    return valid ?? DEFAULT_QUESTIONS;
  } catch {
    return DEFAULT_QUESTIONS;
  }
}

export function saveQuestions(questions: QuizQuestion[]): void {
  safeSetLocal(STORAGE_KEYS.QUESTIONS, JSON.stringify(questions));
}

export function resetQuestionsToDefault(): QuizQuestion[] {
  try {
    window.localStorage.removeItem(STORAGE_KEYS.QUESTIONS);
  } catch {
    // Ignore
  }
  return DEFAULT_QUESTIONS;
}

export function loadLeaderboard(): LeaderboardEntry[] {
  const raw = safeGetLocal(STORAGE_KEYS.LEADERBOARD);
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (entry): entry is LeaderboardEntry =>
          Boolean(entry) &&
          typeof entry.id === 'string' &&
          typeof entry.name === 'string' &&
          typeof entry.points === 'number' &&
          typeof entry.correctCount === 'number'
      )
      .sort((a, b) => {
        if (b.points !== a.points) return b.points - a.points;
        if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
        return b.dateIso.localeCompare(a.dateIso);
      });
  } catch {
    return [];
  }
}

export function saveLeaderboardEntry(entry: LeaderboardEntry): LeaderboardEntry[] {
  const current = loadLeaderboard();
  const next = [...current, entry]
    .sort((a, b) => {
      if (b.points !== a.points) return b.points - a.points;
      if (b.correctCount !== a.correctCount) return b.correctCount - a.correctCount;
      return b.dateIso.localeCompare(a.dateIso);
    })
    .slice(0, 100);
  safeSetLocal(STORAGE_KEYS.LEADERBOARD, JSON.stringify(next));
  return next;
}

export function clearLeaderboard(): void {
  try {
    window.localStorage.setItem(STORAGE_KEYS.LEADERBOARD, JSON.stringify([]));
  } catch {
    // Ignore
  }
}

function escapeCsvCell(value: string | number): string {
  const str = String(value);
  // Neutralize formula injection in spreadsheet tools
  const safe = /^[=+\-@\t\r]/.test(str) ? `'${str}` : str;
  if (/[",;\n\r]/.test(safe)) {
    return `"${safe.replace(/"/g, '""')}"`;
  }
  return safe;
}

export function downloadLeaderboardCsv(entries: LeaderboardEntry[]): void {
  const header = ['Pozicija', 'Igrač', 'Točnih', 'Ukupno pitanja', 'Bodovi', 'Najveći niz', 'Datum'];
  const rows = entries.map((entry, idx) => {
    const formattedDate = new Date(entry.dateIso).toLocaleString('hr-HR');
    return [
      idx + 1,
      entry.name,
      entry.correctCount,
      entry.totalQuestions,
      entry.points,
      entry.maxCombo,
      formattedDate,
    ]
      .map(escapeCsvCell)
      .join(';');
  });

  // UTF-8 BOM + semicolon separator works seamlessly with Croatian Excel locales
  const csvContent = `\uFEFF${header.join(';')}\n${rows.join('\n')}`;
  const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `novogodisnji-kviz-2027-rezultati.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
