import React, { useEffect, useState } from 'react';
import { Download, RotateCcw, Shield, Sparkles, Trash2, X } from 'lucide-react';
import { BONUS_DEMO_QUESTIONS } from '../data/defaultQuestions';
import {
  clearLeaderboard,
  downloadLeaderboardCsv,
  loadOwnerPreview,
  resetQuestionsToDefault,
  sanitizeQuestions,
  saveOwnerPreview,
  saveQuestions,
} from '../lib/storage';
import { LeaderboardEntry, QuizQuestion } from '../types';

interface AdminModalProps {
  open: boolean;
  questions: QuizQuestion[];
  leaderboard: LeaderboardEntry[];
  onClose: () => void;
  onQuestionsUpdated: (next: QuizQuestion[]) => void;
  onLeaderboardReset: () => void;
}

function extractJsonArray(rawText: string): unknown {
  const cleaned = rawText
    .replace(/```json\s*/gi, '')
    .replace(/```\s*/g, '')
    .trim();

  try {
    const parsed = JSON.parse(cleaned);
    if (Array.isArray(parsed)) return parsed;
    if (parsed && Array.isArray((parsed as { questions?: unknown }).questions)) {
      return (parsed as { questions: unknown[] }).questions;
    }
  } catch {
    // Try extracting the outermost array substring
    const start = cleaned.indexOf('[');
    const end = cleaned.lastIndexOf(']');
    if (start !== -1 && end > start) {
      return JSON.parse(cleaned.slice(start, end + 1));
    }
    throw new Error('AI odgovor nije u ispravnom JSON formatu.');
  }
  throw new Error('AI odgovor ne sadrži polje pitanja.');
}

export const AdminModal: React.FC<AdminModalProps> = ({
  open,
  questions,
  leaderboard,
  onClose,
  onQuestionsUpdated,
  onLeaderboardReset,
}) => {
  const [checkingOwner, setCheckingOwner] = useState(false);
  const [isRealOwner, setIsRealOwner] = useState(false);
  const [apiramaAvailable, setApiramaAvailable] = useState(false);
  const [localPreview, setLocalPreview] = useState<boolean>(() => loadOwnerPreview());

  const [generating, setGenerating] = useState(false);
  const [statusMsg, setStatusMsg] = useState<{ type: 'ok' | 'info' | 'err'; text: string } | null>(null);
  const [confirmResetBoard, setConfirmResetBoard] = useState(false);

  useEffect(() => {
    if (!open) return;
    let active = true;
    setStatusMsg(null);
    setConfirmResetBoard(false);

    const hasInboxOwner = typeof window.apirama?.inbox?.isOwner === 'function';
    setApiramaAvailable(hasInboxOwner);

    if (hasInboxOwner) {
      setCheckingOwner(true);
      window.apirama!.inbox!.isOwner!()
        .then((res) => {
          if (active) setIsRealOwner(Boolean(res));
        })
        .catch(() => {
          if (active) setIsRealOwner(false);
        })
        .finally(() => {
          if (active) setCheckingOwner(false);
        });
    } else {
      setIsRealOwner(false);
      setCheckingOwner(false);
    }

    return () => {
      active = false;
    };
  }, [open]);

  if (!open) return null;

  const hasAccess = isRealOwner || (!apiramaAvailable && localPreview);

  const togglePreviewMode = () => {
    const next = !localPreview;
    setLocalPreview(next);
    saveOwnerPreview(next);
  };

  const handleGenerateAI = async () => {
    setGenerating(true);
    setStatusMsg(null);

    if (typeof window.apirama?.ai?.chat !== 'function') {
      setGenerating(false);
      setStatusMsg({
        type: 'info',
        text: 'Apirama AI usluga nije dostupna u ovom lokalnom pregledu. Kad aplikaciju objaviš na Apirami, ovaj gumb automatski generira 10 svježih pitanja. Za test možeš odmah učitati rezervni blagdanski set ispod.',
      });
      return;
    }

    try {
      const response = await window.apirama.ai.chat({
        system:
          'Ti si duhoviti hrvatski autor zabavnih novogodišnjih kvizova. Vraćaš isključivo čist JSON niz od točno 10 objekata bez dodatnog teksta.',
        prompt:
          'Generiraj točno 10 novih, duhovitih i zabavnih kviz pitanja na hrvatskom jeziku na temu "Novogodišnji kviz 2027. – Djed Mraz iz budućnosti" (budućnost, tradicije Nove godine, zimska znanost, blagdanski humor). Svaki objekt u JSON nizu mora imati polja: "category" (kratki naziv), "icon" (jedna od vrijednosti: sleigh, gift, bauble, champagne, snowman, star, rocket, gingerbread, tree, clock), "question" (string), "options" (niz od točno 4 stringa), "correctIndex" (cijeli broj 0 do 3), "fact" (smiješna ali poučna poruka od 1-2 rečenice). Vrati SAMO JSON niz.',
      });

      const text =
        typeof response === 'string'
          ? response
          : response?.text ?? response?.content ?? response?.reply ?? '';

      const parsed = extractJsonArray(text);
      const valid = sanitizeQuestions(parsed);
      if (!valid || valid.length < 5) {
        throw new Error('Dobiveno je premalo valjanih pitanja. Pokušaj ponovno.');
      }

      saveQuestions(valid);
      onQuestionsUpdated(valid);
      setStatusMsg({
        type: 'ok',
        text: `Spremljeno ${valid.length} novih AI pitanja za sve igrače!`,
      });
    } catch (err) {
      setStatusMsg({
        type: 'err',
        text: err instanceof Error ? err.message : 'Došlo je do greške pri generiranju pitanja.',
      });
    } finally {
      setGenerating(false);
    }
  };

  const handleLoadBonusSet = () => {
    saveQuestions(BONUS_DEMO_QUESTIONS);
    onQuestionsUpdated(BONUS_DEMO_QUESTIONS);
    setStatusMsg({
      type: 'ok',
      text: 'Učitan je rezervni blagdanski set od 10 novih pitanja i spremljen za sve igrače!',
    });
  };

  const handleResetDefaults = () => {
    const defaults = resetQuestionsToDefault();
    onQuestionsUpdated(defaults);
    setStatusMsg({
      type: 'ok',
      text: 'Vraćena su zadana pitanja za 2027. godinu.',
    });
  };

  const handleResetBoard = () => {
    if (!confirmResetBoard) {
      setConfirmResetBoard(true);
      return;
    }
    clearLeaderboard();
    onLeaderboardReset();
    setConfirmResetBoard(false);
    setStatusMsg({ type: 'ok', text: 'Ljestvica najboljih rezultata je resetirana.' });
  };

  const handleExportCsv = () => {
    downloadLeaderboardCsv(leaderboard);
    setStatusMsg({ type: 'ok', text: 'CSV datoteka s rezultatima je preuzeta.' });
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F1D3A]/60 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="admin-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-lg max-h-[90dvh] flex flex-col bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#E6EDF6] animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 pt-5 pb-4 border-b border-[#E6EDF6] shrink-0">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#D62839]" />
            <div>
              <h2 id="admin-modal-title" className="text-xl font-bold text-[#0F1D3A]">
                Upravljanje kvizom
              </h2>
              <p className="text-xs text-slate-500">
                {questions.length} pitanja · {leaderboard.length} rezultata
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zatvori admin panel"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:text-[#0F1D3A] hover:bg-[#F4F7FB] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Body */}
        <div className="p-6 overflow-y-auto soft-scroll space-y-5">
          {checkingOwner ? (
            <p className="text-sm text-slate-500 py-8 text-center">Provjera ovlasti vlasnika...</p>
          ) : !hasAccess ? (
            <div className="space-y-4">
              <div className="p-4 rounded-2xl bg-[#F4F7FB] text-sm text-[#0F1D3A] leading-relaxed">
                Ovaj panel dostupan je isključivo vlasniku aplikacije putem sigurne provjere{' '}
                <span className="font-mono text-xs bg-white px-1.5 py-0.5 rounded border border-slate-200">
                  window.apirama.inbox.isOwner()
                </span>
                .
              </div>

              {!apiramaAvailable && (
                <div className="p-4 rounded-2xl border border-[#F5B700]/50 bg-[#FEF3C7]/45 space-y-3">
                  <p className="text-sm text-[#78350F] leading-relaxed">
                    U ovom lokalnom pregledu Apirama provjera nije povezana. Bez ikakve lozinke možeš uključiti testni pregled samo za ovu sesiju.
                  </p>
                  <button
                    type="button"
                    onClick={togglePreviewMode}
                    className="w-full min-h-[46px] px-4 rounded-xl bg-[#0F1D3A] text-white text-sm font-semibold hover:bg-[#1E335A] transition-colors"
                  >
                    Uključi lokalni testni pregled
                  </button>
                </div>
              )}
            </div>
          ) : (
            <>
              {!apiramaAvailable && localPreview && (
                <div className="flex items-center justify-between gap-3 px-4 py-2.5 rounded-xl bg-[#FEF3C7]/60 text-xs text-[#78350F]">
                  <span>Aktivan je lokalni testni pregled (sessionStorage).</span>
                  <button
                    type="button"
                    onClick={togglePreviewMode}
                    className="font-semibold underline underline-offset-2 whitespace-nowrap"
                  >
                    Isključi
                  </button>
                </div>
              )}

              {/* AI generator */}
              <div className="space-y-2.5">
                <h3 className="text-sm font-bold text-[#0F1D3A]">Pitanja za sve igrače</h3>
                <button
                  type="button"
                  disabled={generating}
                  onClick={handleGenerateAI}
                  className="w-full min-h-[48px] px-4 rounded-xl bg-[#D62839] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#AE1B29] transition-colors disabled:opacity-60"
                >
                  <Sparkles className="w-4 h-4" />
                  {generating ? 'Generiram nova pitanja...' : 'Generiraj 10 novih pitanja (AI)'}
                </button>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    onClick={handleLoadBonusSet}
                    className="min-h-[44px] px-3 rounded-xl border border-[#CBD5E1] text-[#0F1D3A] text-xs font-semibold hover:bg-[#F4F7FB] transition-colors"
                  >
                    Učitaj rezervni set (10)
                  </button>
                  <button
                    type="button"
                    onClick={handleResetDefaults}
                    className="min-h-[44px] px-3 rounded-xl border border-[#CBD5E1] text-[#0F1D3A] text-xs font-semibold flex items-center justify-center gap-1.5 hover:bg-[#F4F7FB] transition-colors"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    Vrati zadana pitanja
                  </button>
                </div>
              </div>

              {statusMsg && (
                <div
                  className={`p-3.5 rounded-xl text-xs font-medium leading-relaxed ${
                    statusMsg.type === 'ok'
                      ? 'bg-emerald-50 text-[#0E7C5B]'
                      : statusMsg.type === 'info'
                      ? 'bg-[#FEF3C7]/70 text-[#78350F]'
                      : 'bg-red-50 text-[#B91C2C]'
                  }`}
                >
                  {statusMsg.text}
                </div>
              )}

              {/* Leaderboard actions */}
              <div className="border-t border-[#E6EDF6] pt-5 space-y-2.5">
                <h3 className="text-sm font-bold text-[#0F1D3A]">Rezultati i ljestvica</h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  <button
                    type="button"
                    disabled={leaderboard.length === 0}
                    onClick={handleExportCsv}
                    className="min-h-[46px] px-4 rounded-xl bg-[#0F1D3A] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1E335A] transition-colors disabled:opacity-45"
                  >
                    <Download className="w-4 h-4" />
                    Preuzmi CSV
                  </button>

                  <button
                    type="button"
                    onClick={handleResetBoard}
                    className={`min-h-[46px] px-4 rounded-xl text-sm font-semibold flex items-center justify-center gap-2 transition-colors ${
                      confirmResetBoard
                        ? 'bg-[#D62839] text-white hover:bg-[#AE1B29]'
                        : 'border border-red-200 text-[#B91C2C] hover:bg-red-50'
                    }`}
                  >
                    <Trash2 className="w-4 h-4" />
                    {confirmResetBoard ? 'Potvrdi brisanje' : 'Resetiraj ljestvicu'}
                  </button>
                </div>
                {confirmResetBoard && (
                  <button
                    type="button"
                    onClick={() => setConfirmResetBoard(false)}
                    className="text-xs font-medium text-slate-500 hover:text-[#0F1D3A] underline underline-offset-2"
                  >
                    Odustani od brisanja
                  </button>
                )}
              </div>

              {/* Active question preview */}
              <div className="border-t border-[#E6EDF6] pt-5">
                <h3 className="text-sm font-bold text-[#0F1D3A] mb-2.5">
                  Aktivni set pitanja ({questions.length})
                </h3>
                <ol className="space-y-2 text-xs text-slate-600">
                  {questions.map((q, idx) => (
                    <li
                      key={q.id}
                      className="flex items-start gap-2.5 pb-2 border-b border-slate-100 last:border-b-0"
                    >
                      <span className="tabular-nums font-bold text-[#0F1D3A] shrink-0">
                        {idx + 1}.
                      </span>
                      <span className="leading-snug">{q.question}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
