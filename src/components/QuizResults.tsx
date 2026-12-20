import React, { useMemo, useState } from 'react';
import { Check, RotateCcw, Share2, Trophy, X } from 'lucide-react';
import { getForecastForScore } from '../data/defaultQuestions';
import { shareOrDownloadResultCard } from '../lib/shareCard';
import { AnswerRecord, LeaderboardEntry } from '../types';
import { SantaCelebrateSvg, SantaConfusedSvg } from './FestiveArt';

interface QuizResultsProps {
  playerName: string;
  currentEntryId: string;
  totalQuestions: number;
  points: number;
  maxCombo: number;
  answers: AnswerRecord[];
  leaderboard: LeaderboardEntry[];
  onPlayAgain: () => void;
  onBackHome: () => void;
}

export const QuizResults: React.FC<QuizResultsProps> = ({
  playerName,
  currentEntryId,
  totalQuestions,
  points,
  maxCombo,
  answers,
  leaderboard,
  onPlayAgain,
  onBackHome,
}) => {
  const [sharing, setSharing] = useState(false);
  const [shareMsg, setShareMsg] = useState<string | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);

  const correctCount = useMemo(() => answers.filter((a) => a.isCorrect).length, [answers]);
  const accuracy = totalQuestions > 0 ? Math.round((correctCount / totalQuestions) * 100) : 0;
  const forecast = useMemo(
    () => getForecastForScore(correctCount, totalQuestions),
    [correctCount, totalQuestions]
  );

  // Donut chart geometry
  const radius = 56;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (accuracy / 100) * circumference;

  const currentUrl = typeof window !== 'undefined' ? window.location.href.split('#')[0] : '';

  const handleShare = async () => {
    setSharing(true);
    setShareMsg(null);
    try {
      const result = await shareOrDownloadResultCard({
        playerName,
        correctCount,
        totalQuestions,
        points,
        maxCombo,
        forecast,
        gameUrl: currentUrl,
      });
      setShareMsg(result.message);
      if (previewUrl) URL.revokeObjectURL(previewUrl);
      setPreviewUrl(URL.createObjectURL(result.blob));
    } catch {
      setShareMsg('Nije moguće generirati karticu rezultata na ovom uređaju.');
    } finally {
      setSharing(false);
    }
  };

  const topEntries = leaderboard.slice(0, 8);

  return (
    <div className="w-full max-w-5xl mx-auto px-4 pb-10 pt-2 animate-pop-in">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Primary Result + Forecast Column */}
        <section className="lg:col-span-7 bg-white rounded-3xl shadow-sm border border-[#E6EDF6] p-6 sm:p-8 space-y-6">
          <div className="flex flex-col sm:flex-row items-center gap-5 text-center sm:text-left">
            <div className="shrink-0">
              {correctCount >= Math.ceil(totalQuestions * 0.4) ? (
                <SantaCelebrateSvg className="w-28 h-28 sm:w-32 sm:h-32 animate-santa-celebrate" />
              ) : (
                <SantaConfusedSvg className="w-28 h-28 sm:w-32 sm:h-32 animate-santa-confused" />
              )}
            </div>

            <div className="space-y-1.5">
              <p className="text-xs font-semibold text-[#D62839]">
                Kviz završen · {playerName}
              </p>
              <h1 className="text-3xl sm:text-4xl font-extrabold text-[#0F1D3A] tracking-tight tabular-nums">
                {correctCount} / {totalQuestions} točno
              </h1>
              <p className="text-sm text-slate-600 tabular-nums">
                {points} bodova · Najveći niz: x{Math.max(1, maxCombo)}
              </p>
            </div>
          </div>

          {/* Accuracy Donut Chart + Per-question strip */}
          <div className="flex flex-col sm:flex-row items-center gap-6 py-5 border-y border-[#E6EDF6]">
            <div className="relative w-36 h-36 shrink-0 flex items-center justify-center">
              <svg viewBox="0 0 140 140" className="w-full h-full -rotate-90" aria-hidden="true">
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke="#E6EDF6"
                  strokeWidth="14"
                />
                <circle
                  cx="70"
                  cy="70"
                  r={radius}
                  fill="none"
                  stroke={accuracy >= 70 ? '#0E7C5B' : accuracy >= 40 ? '#D99B00' : '#D62839'}
                  strokeWidth="14"
                  strokeLinecap="round"
                  strokeDasharray={circumference}
                  strokeDashoffset={dashOffset}
                  className="transition-all duration-700 ease-out"
                />
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <span className="text-2xl font-extrabold text-[#0F1D3A] tabular-nums">
                  {accuracy}%
                </span>
                <span className="text-xs text-slate-500">Točnost</span>
              </div>
            </div>

            <div className="flex-1 w-full space-y-2.5">
              <p className="text-sm font-semibold text-[#0F1D3A] text-center sm:text-left">
                Pregled po pitanjima
              </p>
              <div className="grid grid-cols-5 gap-2">
                {answers.map((ans, idx) => (
                  <div
                    key={idx}
                    title={`Pitanje ${idx + 1}: ${ans.isCorrect ? 'Točno' : 'Netočno'}`}
                    className={`h-10 rounded-xl flex items-center justify-center gap-1 text-xs font-bold tabular-nums ${
                      ans.isCorrect
                        ? 'bg-emerald-50 text-[#0E7C5B]'
                        : 'bg-red-50 text-[#B91C2C]'
                    }`}
                  >
                    <span>{idx + 1}</span>
                    {ans.isCorrect ? (
                      <Check className="w-3.5 h-3.5" aria-hidden="true" />
                    ) : (
                      <X className="w-3.5 h-3.5" aria-hidden="true" />
                    )}
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Forecast 2027 */}
          <div className="rounded-2xl bg-[#FEF3C7]/65 p-5 space-y-2">
            <p className="text-xs font-bold text-[#92400E]">Prognoza za 2027.</p>
            <h2 className="text-xl sm:text-2xl font-extrabold text-[#0F1D3A]">
              {forecast.title}
            </h2>
            <p className="text-sm sm:text-base text-[#1E293B] leading-relaxed">
              {forecast.message}
            </p>
            <p className="text-xs font-semibold text-[#92400E] pt-1">
              Sretni predmet: {forecast.luckyItem} · Moto: „{forecast.motto}”
            </p>
          </div>

          {/* Primary Actions */}
          <div className="space-y-3">
            <button
              type="button"
              disabled={sharing}
              onClick={handleShare}
              className="w-full min-h-[52px] px-5 rounded-2xl bg-[#D62839] text-white text-base font-bold flex items-center justify-center gap-2.5 shadow-sm hover:bg-[#AE1B29] active:scale-[0.99] transition-all disabled:opacity-60"
            >
              <Share2 className="w-5 h-5" />
              {sharing ? 'Pripremam sliku...' : 'Podijeli rezultat (Slika + Link)'}
            </button>

            {shareMsg && (
              <p className="text-xs font-semibold text-center text-[#0E7C5B] leading-relaxed">
                {shareMsg}
              </p>
            )}

            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={onPlayAgain}
                className="min-h-[48px] px-4 rounded-2xl bg-[#0F1D3A] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1E335A] transition-colors"
              >
                <RotateCcw className="w-4 h-4" />
                Igraj ponovno
              </button>
              <button
                type="button"
                onClick={onBackHome}
                className="min-h-[48px] px-4 rounded-2xl border border-[#CBD5E1] text-[#0F1D3A] text-sm font-semibold hover:bg-[#F4F7FB] transition-colors"
              >
                Početna
              </button>
            </div>
          </div>

          {previewUrl && (
            <div className="pt-2">
              <p className="text-xs font-semibold text-slate-500 mb-2">
                Pregled generirane kartice za dijeljenje
              </p>
              <img
                src={previewUrl}
                alt="Generirana PNG kartica rezultata Novogodišnjeg kviza 2027."
                className="w-48 sm:w-56 mx-auto rounded-2xl border border-[#E6EDF6] shadow-md"
              />
            </div>
          )}
        </section>

        {/* Leaderboard Column */}
        <aside className="lg:col-span-5 bg-white rounded-3xl shadow-sm border border-[#E6EDF6] p-6 space-y-4">
          <div className="flex items-center gap-2.5">
            <Trophy className="w-5 h-5 text-[#D99B00]" />
            <div>
              <h2 className="text-xl font-bold text-[#0F1D3A]">Najbolji rezultati</h2>
              <p className="text-xs text-slate-500">Zajednička ljestvica svih igrača</p>
            </div>
          </div>

          {topEntries.length === 0 ? (
            <p className="text-sm text-slate-500 py-6 text-center">
              Još nema spremljenih rezultata.
            </p>
          ) : (
            <ol className="divide-y divide-[#E6EDF6]">
              {topEntries.map((entry, idx) => {
                const isCurrent = entry.id === currentEntryId;
                return (
                  <li
                    key={entry.id}
                    className={`flex items-center gap-3 py-3 px-2 rounded-xl ${
                      isCurrent ? 'bg-[#FEF3C7]/60' : ''
                    }`}
                  >
                    <span
                      className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold tabular-nums shrink-0 ${
                        idx === 0
                          ? 'bg-[#F5B700] text-[#0F1D3A]'
                          : idx === 1
                          ? 'bg-slate-200 text-[#0F1D3A]'
                          : idx === 2
                          ? 'bg-amber-200 text-[#78350F]'
                          : 'bg-[#F4F7FB] text-slate-600'
                      }`}
                    >
                      {idx + 1}
                    </span>

                    <div className="flex-1 min-w-0">
                      <p className="text-sm font-semibold text-[#0F1D3A] truncate">
                        {entry.name}
                        {isCurrent ? ' (ti)' : ''}
                      </p>
                      <p className="text-xs text-slate-500 tabular-nums">
                        {entry.correctCount}/{entry.totalQuestions} točno · niz x
                        {Math.max(1, entry.maxCombo)}
                      </p>
                    </div>

                    <span className="text-sm font-extrabold text-[#0F1D3A] tabular-nums shrink-0">
                      {entry.points}
                    </span>
                  </li>
                );
              })}
            </ol>
          )}
        </aside>
      </div>
    </div>
  );
};
