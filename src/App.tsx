import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowRight,
  Check,
  Clock,
  Flame,
  Music2,
  Play,
  Settings,
  Trophy,
  Volume2,
  VolumeX,
  X,
} from 'lucide-react';
import { AdminModal } from './components/AdminModal';
import { AudioSettingsModal } from './components/AudioSettingsModal';
import {
  FestiveQuestionIcon,
  SantaCelebrateSvg,
  SantaConfusedSvg,
  SantaHeroSvg,
} from './components/FestiveArt';
import { QuizResults } from './components/QuizResults';
import { ConfettiBurst, SnowfallBackground } from './components/SnowAndConfetti';
import { AudioSourceMode, quizAudio } from './lib/audio';
import {
  STORAGE_KEYS,
  getOrCreatePlayerId,
  loadLeaderboard,
  loadPlayerName,
  loadQuestions,
  saveLeaderboardEntry,
  savePlayerName,
} from './lib/storage';
import { AnswerRecord, GameScreen, LeaderboardEntry, QuizQuestion } from './types';

const SECONDS_PER_QUESTION = 15;
const OPTION_LETTERS = ['A', 'B', 'C', 'D'] as const;

export default function App() {
  // Shared public state (Rule 1: localStorage + storage event sync)
  const [questions, setQuestions] = useState<QuizQuestion[]>(() => loadQuestions());
  const [leaderboard, setLeaderboard] = useState<LeaderboardEntry[]>(() => loadLeaderboard());

  // Personal current user state (Rule 2: sessionStorage)
  const [playerId] = useState<string>(() => getOrCreatePlayerId());
  const [playerName, setPlayerName] = useState<string>(() => loadPlayerName());
  const [nameError, setNameError] = useState<string | null>(null);

  // Game state machine
  const [screen, setScreen] = useState<GameScreen>('home');
  const [sessionQuestions, setSessionQuestions] = useState<QuizQuestion[]>([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [timeLeft, setTimeLeft] = useState(SECONDS_PER_QUESTION);
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [isTimedOut, setIsTimedOut] = useState(false);
  const [showTransition, setShowTransition] = useState(false);

  const [points, setPoints] = useState(0);
  const [combo, setCombo] = useState(0);
  const [maxCombo, setMaxCombo] = useState(0);
  const [lastPointsEarned, setLastPointsEarned] = useState(0);
  const [answers, setAnswers] = useState<AnswerRecord[]>([]);
  const [lastSavedEntryId, setLastSavedEntryId] = useState('');

  // Celebrations
  const [confettiKey, setConfettiKey] = useState(0);
  const [bounceScreen, setBounceScreen] = useState(false);

  // Audio state
  const [muted, setMuted] = useState(false);
  const [musicVolume, setMusicVolume] = useState(0.28);
  const [sfxVolume, setSfxVolume] = useState(0.55);
  const [audioSourceMode, setAudioSourceMode] = useState<AudioSourceMode>('builtin');
  const [customTrackName, setCustomTrackName] = useState<string | null>(null);

  // Modals
  const [audioModalOpen, setAudioModalOpen] = useState(false);
  const [adminModalOpen, setAdminModalOpen] = useState(false);

  const lastTickRef = useRef<number>(SECONDS_PER_QUESTION);
  const answerLockedRef = useRef<boolean>(false);

  const syncAudioState = useCallback(() => {
    const s = quizAudio.getState();
    setMuted(s.muted);
    setMusicVolume(s.musicVolume);
    setSfxVolume(s.sfxVolume);
    setAudioSourceMode(s.sourceMode);
    setCustomTrackName(s.customTrackName);
  }, []);

  // Listen for cross-tab / Apirama localStorage updates
  useEffect(() => {
    const handleStorage = (event: StorageEvent) => {
      if (!event.key || event.key === STORAGE_KEYS.QUESTIONS) {
        setQuestions(loadQuestions());
      }
      if (!event.key || event.key === STORAGE_KEYS.LEADERBOARD) {
        setLeaderboard(loadLeaderboard());
      }
    };
    window.addEventListener('storage', handleStorage);
    return () => window.removeEventListener('storage', handleStorage);
  }, []);

  // Simple hash sync for subpath-safe navigation
  useEffect(() => {
    const targetHash = screen === 'home' ? '#/' : screen === 'playing' ? '#/igra' : '#/rezultati';
    if (window.location.hash !== targetHash) {
      window.history.replaceState(null, '', targetHash);
    }
  }, [screen]);

  const currentQuestion = sessionQuestions[currentIdx] ?? null;

  const commitAnswer = useCallback(
    (choiceIndex: number | null, timedOut: boolean) => {
      if (answerLockedRef.current || !currentQuestion) return;
      answerLockedRef.current = true;

      const isCorrect = choiceIndex !== null && choiceIndex === currentQuestion.correctIndex;
      const nextCombo = isCorrect ? combo + 1 : 0;
      const timeBonus = isCorrect ? Math.round(timeLeft * 8) : 0;
      const comboBonus = isCorrect && nextCombo >= 2 ? (nextCombo - 1) * 35 : 0;
      const earned = isCorrect ? 100 + timeBonus + comboBonus : 0;

      setSelectedIndex(choiceIndex);
      setIsTimedOut(timedOut);
      setCombo(nextCombo);
      setMaxCombo((prev) => Math.max(prev, nextCombo));
      setLastPointsEarned(earned);
      setPoints((prev) => prev + earned);
      setAnswers((prev) => [
        ...prev,
        {
          questionIndex: currentIdx,
          selectedIndex: choiceIndex,
          correctIndex: currentQuestion.correctIndex,
          isCorrect,
          timeRemaining: timeLeft,
          pointsEarned: earned,
        },
      ]);
      setShowTransition(true);

      if (isCorrect) {
        quizAudio.playCorrect(nextCombo);
        setConfettiKey((k) => k + 1);
        setBounceScreen(true);
        window.setTimeout(() => setBounceScreen(false), 480);
      } else {
        quizAudio.playWrong();
      }
    },
    [combo, currentIdx, currentQuestion, timeLeft]
  );

  // Per-question countdown timer (15s)
  useEffect(() => {
    if (screen !== 'playing' || showTransition || !currentQuestion) return;

    const timer = window.setInterval(() => {
      setTimeLeft((prev) => {
        const next = Math.max(0, prev - 0.1);
        const ceilSec = Math.ceil(next);
        if (ceilSec < lastTickRef.current && ceilSec > 0 && ceilSec <= 10) {
          lastTickRef.current = ceilSec;
          quizAudio.playTick(ceilSec <= 5);
        }
        if (next <= 0) {
          window.clearInterval(timer);
          window.setTimeout(() => commitAnswer(null, true), 0);
        }
        return next;
      });
    }, 100);

    return () => window.clearInterval(timer);
  }, [screen, showTransition, currentQuestion, commitAnswer]);

  const startQuiz = useCallback(() => {
    const trimmed = playerName.trim();
    if (!trimmed) {
      setNameError('Upiši svoj nadimak prije početka kviza.');
      return;
    }
    setNameError(null);
    savePlayerName(trimmed);
    setPlayerName(trimmed);

    quizAudio.unlock();
    quizAudio.playTap();
    quizAudio.startMusic();

    const activePool = questions.length > 0 ? questions : loadQuestions();
    setSessionQuestions(activePool);
    setCurrentIdx(0);
    setTimeLeft(SECONDS_PER_QUESTION);
    lastTickRef.current = SECONDS_PER_QUESTION;
    answerLockedRef.current = false;
    setSelectedIndex(null);
    setIsTimedOut(false);
    setShowTransition(false);
    setPoints(0);
    setCombo(0);
    setMaxCombo(0);
    setLastPointsEarned(0);
    setAnswers([]);
    setScreen('playing');
  }, [playerName, questions]);

  const handleNextQuestion = useCallback(() => {
    quizAudio.playTap();
    if (currentIdx + 1 >= sessionQuestions.length) {
      const correctCount = answers.filter((a) => a.isCorrect).length;
      const entryId = `res_${Date.now().toString(36)}_${Math.random().toString(36).slice(2, 6)}`;
      const entry: LeaderboardEntry = {
        id: entryId,
        playerId,
        name: playerName.trim() || 'Gost',
        correctCount,
        totalQuestions: sessionQuestions.length,
        points,
        maxCombo,
        dateIso: new Date().toISOString(),
      };
      const updated = saveLeaderboardEntry(entry);
      setLeaderboard(updated);
      setLastSavedEntryId(entryId);
      setScreen('results');
      quizAudio.playVictory();
      setConfettiKey((k) => k + 1);
      return;
    }

    setCurrentIdx((prev) => prev + 1);
    setTimeLeft(SECONDS_PER_QUESTION);
    lastTickRef.current = SECONDS_PER_QUESTION;
    answerLockedRef.current = false;
    setSelectedIndex(null);
    setIsTimedOut(false);
    setShowTransition(false);
  }, [answers, currentIdx, maxCombo, playerId, playerName, points, sessionQuestions.length]);

  // Keyboard shortcuts during play
  useEffect(() => {
    if (screen !== 'playing' || audioModalOpen || adminModalOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (showTransition) {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          handleNextQuestion();
        }
        return;
      }
      const key = e.key.toLowerCase();
      if (key === '1' || key === 'a') commitAnswer(0, false);
      else if (key === '2' || key === 'b') commitAnswer(1, false);
      else if (key === '3' || key === 'c') commitAnswer(2, false);
      else if (key === '4' || key === 'd') commitAnswer(3, false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [screen, showTransition, audioModalOpen, adminModalOpen, commitAnswer, handleNextQuestion]);

  const handleToggleMute = () => {
    quizAudio.unlock();
    const nextMuted = !muted;
    quizAudio.setMuted(nextMuted);
    setMuted(nextMuted);
    if (!nextMuted && screen === 'playing') {
      quizAudio.startMusic();
    }
  };

  const handleChangeMusicVolume = (val: number) => {
    quizAudio.unlock();
    quizAudio.setMusicVolume(val);
    setMusicVolume(val);
  };

  const handleChangeSfxVolume = (val: number) => {
    quizAudio.unlock();
    quizAudio.setSfxVolume(val);
    setSfxVolume(val);
  };

  const secondsDisplay = Math.ceil(timeLeft);
  const timerPct = Math.max(0, Math.min(100, (timeLeft / SECONDS_PER_QUESTION) * 100));
  const isUrgent = timeLeft <= 5 && !showTransition;

  const isCorrectCurrent =
    currentQuestion !== null && selectedIndex !== null && selectedIndex === currentQuestion.correctIndex;

  const topThree = useMemo(() => leaderboard.slice(0, 3), [leaderboard]);

  return (
    <div
      className={`min-h-dvh-safe bg-winter-canvas text-[#0F1D3A] flex flex-col relative overflow-x-hidden ${
        bounceScreen ? 'animate-happy-bounce' : ''
      }`}
    >
      <SnowfallBackground />
      <ConfettiBurst burstKey={confettiKey} />

      {/* Compact single-row top bar (56px, well within mobile 15% cap) */}
      <header className="sticky top-0 z-30 h-14 px-4 sm:px-6 flex items-center justify-between gap-4 bg-[#F4F7FB]/88 backdrop-blur-md border-b border-[#E6EDF6]/90">
        <button
          type="button"
          onClick={() => {
            quizAudio.playTap();
            setScreen('home');
          }}
          className="text-lg font-extrabold tracking-tight text-[#0F1D3A] whitespace-nowrap shrink-0 hover:text-[#D62839] transition-colors font-display"
        >
          Kviz 2027.
        </button>

        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={handleToggleMute}
            aria-label={muted ? 'Uključi zvuk' : 'Isključi zvuk'}
            title={muted ? 'Uključi zvuk' : 'Utišaj zvuk'}
            className={`min-w-[44px] min-h-[44px] px-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-semibold transition-colors whitespace-nowrap shrink-0 ${
              muted
                ? 'bg-red-50 text-[#D62839] hover:bg-red-100'
                : 'text-[#0F1D3A] hover:bg-white'
            }`}
          >
            {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            <span className="hidden sm:inline">{muted ? 'Utišano' : 'Zvuk'}</span>
          </button>

          <button
            type="button"
            onClick={() => {
              quizAudio.unlock();
              setAudioModalOpen(true);
            }}
            aria-label="Postavke zvuka"
            title="Postavke zvuka i glazbe"
            className="min-w-[44px] min-h-[44px] px-2.5 rounded-xl flex items-center justify-center gap-1.5 text-xs font-semibold text-[#0F1D3A] hover:bg-white transition-colors whitespace-nowrap shrink-0"
          >
            <Music2 className="w-5 h-5 text-[#D99B00]" />
            <span className="hidden md:inline">Postavke zvuka</span>
          </button>

          <button
            type="button"
            onClick={() => setAdminModalOpen(true)}
            aria-label="Upravljanje kvizom"
            title="Admin panel"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-[#0F1D3A] hover:bg-white transition-colors shrink-0"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="relative z-10 flex-1 flex flex-col justify-center py-4 sm:py-8">
        {screen === 'home' && (
          <div className="w-full max-w-5xl mx-auto px-4 animate-pop-in">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-center">
              {/* Hero Art first on mobile for festive delight, right column on desktop */}
              <div className="lg:col-span-5 lg:order-2 flex flex-col items-center justify-center">
                <div className="animate-santa-float">
                  <SantaHeroSvg className="w-52 h-52 sm:w-64 sm:h-64 lg:w-80 lg:h-80 drop-shadow-md" />
                </div>
              </div>

              {/* Start Form & Copy */}
              <div className="lg:col-span-7 lg:order-1 space-y-6">
                <div className="space-y-3 text-center lg:text-left">
                  <p className="text-sm font-semibold text-[#D62839]">
                    Blagdansko izdanje · {questions.length} pitanja · 15 sekundi po pitanju
                  </p>
                  <h1 className="text-[clamp(2.1rem,5vw,3.5rem)] leading-[1.08] font-extrabold text-[#0F1D3A] tracking-tight text-balance">
                    Novogodišnji kviz 2027.
                  </h1>
                  <p className="text-lg sm:text-xl font-semibold text-[#1E335A]">
                    Djed Mraz iz budućnosti
                  </p>
                  <p className="text-sm sm:text-base text-slate-600 max-w-xl mx-auto lg:mx-0 leading-relaxed">
                    Provjeri svoje novogodišnje znanje uz duhovite činjenice, skupi niz točnih odgovora i otkrij kakva te prognoza čeka u 2027. godini.
                  </p>
                </div>

                {/* Nickname input + Start button */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    startQuiz();
                  }}
                  className="bg-white rounded-3xl p-5 sm:p-6 shadow-sm border border-[#E6EDF6] space-y-4 max-w-xl mx-auto lg:mx-0"
                >
                  <label className="block space-y-1.5">
                    <span className="text-sm font-semibold text-[#0F1D3A]">
                      Tvoj nadimak
                    </span>
                    <input
                      type="text"
                      value={playerName}
                      maxLength={28}
                      onChange={(e) => {
                        const val = e.target.value;
                        setPlayerName(val);
                        savePlayerName(val);
                        if (nameError) setNameError(null);
                      }}
                      placeholder="npr. Pahuljica, Marko, Keks..."
                      autoComplete="nickname"
                      className="w-full min-h-[50px] px-4 rounded-2xl bg-[#F4F7FB] border border-[#CBD5E1] text-[#0F1D3A] placeholder:text-slate-400 text-base font-medium focus:outline-none focus:ring-2 focus:ring-[#D62839] focus:border-[#D62839] transition-all"
                    />
                  </label>

                  {nameError && (
                    <p className="text-xs font-semibold text-[#D62839]" role="alert">
                      {nameError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full min-h-[54px] px-6 rounded-2xl bg-[#D62839] text-white text-base font-bold flex items-center justify-center gap-2.5 shadow-sm hover:bg-[#AE1B29] active:scale-[0.99] transition-all"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    Započni kviz
                  </button>
                </form>

                {/* Quiet top 3 leaderboard preview when results exist */}
                {topThree.length > 0 && (
                  <div className="max-w-xl mx-auto lg:mx-0 pt-1">
                    <div className="flex items-center gap-2 text-xs font-bold text-[#0F1D3A] mb-2">
                      <Trophy className="w-4 h-4 text-[#D99B00]" />
                      <span>Vodeći rezultati</span>
                    </div>
                    <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5 text-sm text-slate-600 tabular-nums">
                      {topThree.map((entry, idx) => (
                        <span key={entry.id} className="whitespace-nowrap">
                          <strong className="text-[#0F1D3A]">{idx + 1}.</strong> {entry.name} ({entry.points})
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {screen === 'playing' && currentQuestion && (
          <div className="w-full max-w-2xl mx-auto px-4 space-y-4">
            {/* Compact HUD */}
            <div className="flex items-center justify-between gap-3 text-sm">
              <div className="font-semibold text-[#0F1D3A] tabular-nums whitespace-nowrap">
                Pitanje {currentIdx + 1} / {sessionQuestions.length}
              </div>

              <div className="flex items-center gap-3 tabular-nums">
                {combo >= 2 && (
                  <span
                    key={combo}
                    className="inline-flex items-center gap-1 font-extrabold text-[#B45309] animate-combo-pulse whitespace-nowrap"
                  >
                    <Flame className="w-4 h-4 text-[#D62839]" aria-hidden="true" />
                    Combo x{combo}
                  </span>
                )}
                <span className="font-extrabold text-[#0F1D3A] whitespace-nowrap">
                  {points} bod.
                </span>
              </div>
            </div>

            {/* Visual 15s Timer Bar */}
            <div className="space-y-1.5">
              <div className="h-2.5 w-full rounded-full bg-[#E6EDF6] overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-100 ease-linear ${
                    isUrgent ? 'bg-[#D62839]' : timeLeft <= 9 ? 'bg-[#D99B00]' : 'bg-[#0E7C5B]'
                  }`}
                  style={{ width: `${timerPct}%` }}
                />
              </div>
              <div className="flex items-center justify-between text-xs text-slate-500">
                <span>{currentQuestion.category}</span>
                <span
                  className={`inline-flex items-center gap-1 font-bold tabular-nums ${
                    isUrgent ? 'text-[#D62839]' : 'text-[#0F1D3A]'
                  }`}
                >
                  <Clock className="w-3.5 h-3.5" aria-hidden="true" />
                  {secondsDisplay} s
                </span>
              </div>
            </div>

            {/* Question or Transition Card */}
            {!showTransition ? (
              <section
                key={currentQuestion.id}
                className="bg-white rounded-3xl shadow-sm border border-[#E6EDF6] p-5 sm:p-7 space-y-5 animate-pop-in"
              >
                <div className="flex items-start gap-4">
                  <FestiveQuestionIcon
                    icon={currentQuestion.icon}
                    className="w-12 h-12 sm:w-14 sm:h-14 shrink-0"
                  />
                  <h2 className="text-lg sm:text-2xl font-bold text-[#0F1D3A] leading-snug text-balance">
                    {currentQuestion.question}
                  </h2>
                </div>

                {/* Touch-friendly answer grid */}
                <div className="grid grid-cols-1 gap-3">
                  {currentQuestion.options.map((option, idx) => (
                    <button
                      key={idx}
                      type="button"
                      onClick={() => commitAnswer(idx, false)}
                      className="w-full min-h-[58px] px-4 py-3.5 rounded-2xl bg-[#F4F7FB] border border-[#E2E8F0] hover:border-[#0F1D3A] hover:bg-white active:scale-[0.99] text-left flex items-center gap-3.5 transition-all group"
                    >
                      <span className="w-8 h-8 rounded-xl bg-white border border-[#CBD5E1] text-[#0F1D3A] text-sm font-extrabold flex items-center justify-center shrink-0 group-hover:bg-[#0F1D3A] group-hover:text-white group-hover:border-[#0F1D3A] transition-colors">
                        {OPTION_LETTERS[idx]}
                      </span>
                      <span className="text-sm sm:text-base font-semibold text-[#0F1D3A] leading-snug">
                        {option}
                      </span>
                    </button>
                  ))}
                </div>
              </section>
            ) : (
              <section
                key={`trans-${currentQuestion.id}`}
                className="bg-white rounded-3xl shadow-sm border border-[#E6EDF6] p-5 sm:p-7 space-y-5 animate-pop-in text-center"
              >
                <div className="flex flex-col items-center">
                  {isCorrectCurrent ? (
                    <SantaCelebrateSvg className="w-32 h-32 sm:w-36 sm:h-36 animate-santa-celebrate" />
                  ) : (
                    <SantaConfusedSvg className="w-32 h-32 sm:w-36 sm:h-36 animate-santa-confused" />
                  )}

                  <div className="mt-2 space-y-1">
                    <h2
                      className={`text-2xl sm:text-3xl font-extrabold flex items-center justify-center gap-2 ${
                        isCorrectCurrent ? 'text-[#0E7C5B]' : 'text-[#D62839]'
                      }`}
                    >
                      {isCorrectCurrent ? (
                        <>
                          <Check className="w-7 h-7 stroke-[3]" aria-hidden="true" />
                          Točno!
                        </>
                      ) : (
                        <>
                          <X className="w-7 h-7 stroke-[3]" aria-hidden="true" />
                          {isTimedOut ? 'Vrijeme je isteklo!' : 'Zamalo!'}
                        </>
                      )}
                    </h2>

                    {isCorrectCurrent ? (
                      <p className="text-sm font-bold text-[#B45309] tabular-nums">
                        +{lastPointsEarned} bodova
                        {combo >= 2 ? ` · Combo x${combo}!` : ''}
                      </p>
                    ) : (
                      <p className="text-sm font-semibold text-[#0F1D3A]">
                        Točan odgovor: {OPTION_LETTERS[currentQuestion.correctIndex]}.{' '}
                        {currentQuestion.options[currentQuestion.correctIndex]}
                      </p>
                    )}
                  </div>
                </div>

                {/* Funny yet informative 1-2 sentence message */}
                <div className="rounded-2xl bg-[#F4F7FB] p-4 sm:p-5 text-sm sm:text-base text-[#1E293B] leading-relaxed text-left sm:text-center">
                  {currentQuestion.fact}
                </div>

                <button
                  type="button"
                  onClick={handleNextQuestion}
                  className="w-full min-h-[54px] px-6 rounded-2xl bg-[#0F1D3A] text-white text-base font-bold flex items-center justify-center gap-2 hover:bg-[#1E335A] active:scale-[0.99] transition-all"
                >
                  <span>
                    {currentIdx + 1 >= sessionQuestions.length
                      ? 'Prikaži rezultate i prognozu'
                      : 'Sljedeće pitanje'}
                  </span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </section>
            )}
          </div>
        )}

        {screen === 'results' && (
          <QuizResults
            playerName={playerName || 'Gost'}
            currentEntryId={lastSavedEntryId}
            totalQuestions={sessionQuestions.length}
            points={points}
            maxCombo={maxCombo}
            answers={answers}
            leaderboard={leaderboard}
            onPlayAgain={startQuiz}
            onBackHome={() => {
              quizAudio.playTap();
              setScreen('home');
            }}
          />
        )}
      </main>

      {/* Modals */}
      <AudioSettingsModal
        open={audioModalOpen}
        muted={muted}
        musicVolume={musicVolume}
        sfxVolume={sfxVolume}
        sourceMode={audioSourceMode}
        customTrackName={customTrackName}
        onClose={() => setAudioModalOpen(false)}
        onToggleMute={handleToggleMute}
        onChangeMusicVolume={handleChangeMusicVolume}
        onChangeSfxVolume={handleChangeSfxVolume}
        onAudioSourceChanged={syncAudioState}
      />

      <AdminModal
        open={adminModalOpen}
        questions={questions}
        leaderboard={leaderboard}
        onClose={() => setAdminModalOpen(false)}
        onQuestionsUpdated={(next) => {
          setQuestions(next);
          if (screen === 'home') {
            setSessionQuestions(next);
          }
        }}
        onLeaderboardReset={() => {
          setLeaderboard([]);
          setLastSavedEntryId('');
        }}
      />
    </div>
  );
}
