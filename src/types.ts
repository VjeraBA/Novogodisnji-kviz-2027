export type FestiveIconId =
  | 'sleigh'
  | 'gift'
  | 'bauble'
  | 'champagne'
  | 'snowman'
  | 'star'
  | 'rocket'
  | 'gingerbread'
  | 'tree'
  | 'clock';

export interface QuizQuestion {
  id: string;
  category: string;
  icon: FestiveIconId;
  question: string;
  options: [string, string, string, string];
  correctIndex: number; // 0..3
  fact: string; // Funny yet informative 1-2 sentence transition message
}

export interface LeaderboardEntry {
  id: string;
  playerId: string;
  name: string;
  correctCount: number;
  totalQuestions: number;
  points: number;
  maxCombo: number;
  dateIso: string;
}

export interface AnswerRecord {
  questionIndex: number;
  selectedIndex: number | null; // null if timeout
  correctIndex: number;
  isCorrect: boolean;
  timeRemaining: number;
  pointsEarned: number;
}

export type GameScreen = 'home' | 'playing' | 'results';

export interface ApiramaInbox {
  submit: (topic: string, payload: Record<string, unknown>) => Promise<unknown>;
  count: (topic: string) => Promise<number>;
  isOwner: () => Promise<boolean>;
  list: (topic: string) => Promise<unknown[]>;
}

export interface ApiramaAI {
  chat: (args: { prompt: string; system?: string }) => Promise<string | { text?: string; content?: string; reply?: string }>;
}

declare global {
  interface Window {
    apirama?: {
      inbox?: Partial<ApiramaInbox>;
      ai?: Partial<ApiramaAI>;
    };
  }
}

export interface ForecastResult {
  tier: 'low' | 'mid' | 'high';
  title: string;
  message: string;
  luckyItem: string;
  motto: string;
}
