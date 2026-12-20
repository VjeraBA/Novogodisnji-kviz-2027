import React, { useRef, useState } from 'react';
import { Music, RotateCcw, Upload, Volume2, VolumeX, X } from 'lucide-react';
import { AudioSourceMode, quizAudio } from '../lib/audio';

interface AudioSettingsModalProps {
  open: boolean;
  muted: boolean;
  musicVolume: number;
  sfxVolume: number;
  sourceMode: AudioSourceMode;
  customTrackName: string | null;
  onClose: () => void;
  onToggleMute: () => void;
  onChangeMusicVolume: (val: number) => void;
  onChangeSfxVolume: (val: number) => void;
  onAudioSourceChanged: () => void;
}

export const AudioSettingsModal: React.FC<AudioSettingsModalProps> = ({
  open,
  muted,
  musicVolume,
  sfxVolume,
  sourceMode,
  customTrackName,
  onClose,
  onToggleMute,
  onChangeMusicVolume,
  onChangeSfxVolume,
  onAudioSourceChanged,
}) => {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [feedback, setFeedback] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [loading, setLoading] = useState(false);

  if (!open) return null;

  const handleFileChange = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setLoading(true);
    setFeedback(null);
    const result = await quizAudio.loadCustomFile(file);
    setLoading(false);
    setFeedback({ type: result.ok ? 'ok' : 'err', text: result.message });
    onAudioSourceChanged();
    if (fileRef.current) fileRef.current.value = '';
  };

  const handleUseDefault = () => {
    quizAudio.useBuiltinMusic();
    setFeedback({ type: 'ok', text: 'Vraćena ugrađena božićna retro melodija.' });
    onAudioSourceChanged();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F1D3A]/55 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="audio-modal-title"
      onClick={onClose}
    >
      <div
        className="w-full sm:max-w-md bg-white rounded-t-3xl sm:rounded-3xl shadow-2xl border border-[#E6EDF6] p-6 animate-pop-in"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Drag affordance on mobile */}
        <div className="w-10 h-1.5 bg-slate-200 rounded-full mx-auto mb-4 sm:hidden" aria-hidden="true" />

        <div className="flex items-center justify-between gap-4 mb-5">
          <div>
            <h2 id="audio-modal-title" className="text-xl font-bold text-[#0F1D3A]">
              Postavke zvuka
            </h2>
            <p className="text-sm text-slate-500">
              Glazba u pozadini i zvučni efekti kviza
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Zatvori postavke zvuka"
            className="min-w-[44px] min-h-[44px] rounded-xl flex items-center justify-center text-slate-500 hover:text-[#0F1D3A] hover:bg-[#F4F7FB] transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Master mute row */}
        <div className="flex items-center justify-between p-4 rounded-2xl bg-[#F4F7FB] mb-5">
          <div className="flex items-center gap-3">
            {muted ? (
              <VolumeX className="w-5 h-5 text-[#D62839]" />
            ) : (
              <Volume2 className="w-5 h-5 text-[#0E7C5B]" />
            )}
            <div>
              <p className="text-sm font-semibold text-[#0F1D3A]">
                {muted ? 'Zvuk je isključen' : 'Zvuk je uključen'}
              </p>
              <p className="text-xs text-slate-500">
                Uključuje melodiju, tajmer i reakcije
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={onToggleMute}
            className={`min-h-[44px] px-4 rounded-xl text-sm font-semibold transition-colors whitespace-nowrap shrink-0 ${
              muted
                ? 'bg-[#D62839] text-white hover:bg-[#AE1B29]'
                : 'bg-[#0F1D3A] text-white hover:bg-[#1E335A]'
            }`}
          >
            {muted ? 'Uključi' : 'Utišaj'}
          </button>
        </div>

        {/* Volume sliders */}
        <div className="space-y-4 mb-6">
          <label className="block">
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="font-medium text-[#0F1D3A]">Glasnoća glazbe</span>
              <span className="tabular-nums text-slate-500 font-medium">
                {Math.round(musicVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(musicVolume * 100)}
              onChange={(e) => onChangeMusicVolume(Number(e.target.value) / 100)}
              className="w-full accent-[#D62839] h-2 cursor-pointer"
            />
          </label>

          <label className="block">
            <div className="flex items-center justify-between text-sm mb-1.5">
              <span className="font-medium text-[#0F1D3A]">Glasnoća efekata</span>
              <span className="tabular-nums text-slate-500 font-medium">
                {Math.round(sfxVolume * 100)}%
              </span>
            </div>
            <input
              type="range"
              min={0}
              max={100}
              value={Math.round(sfxVolume * 100)}
              onChange={(e) => onChangeSfxVolume(Number(e.target.value) / 100)}
              className="w-full accent-[#D99B00] h-2 cursor-pointer"
            />
          </label>

          <button
            type="button"
            onClick={() => {
              quizAudio.unlock();
              quizAudio.playCorrect(2);
            }}
            className="text-sm font-semibold text-[#0F1D3A] underline underline-offset-4 hover:text-[#D62839] transition-colors"
          >
            Testiraj zvuk točnog odgovora
          </button>
        </div>

        {/* Custom audio file upload */}
        <div className="border-t border-[#E6EDF6] pt-5">
          <div className="flex items-start gap-3 mb-3">
            <Music className="w-5 h-5 text-[#D99B00] mt-0.5 shrink-0" />
            <div>
              <p className="text-sm font-semibold text-[#0F1D3A]">Vlastita pozadinska glazba</p>
              <p className="text-xs text-slate-500 leading-relaxed">
                Aktivno:{' '}
                <span className="font-medium text-[#0F1D3A]">
                  {sourceMode === 'builtin'
                    ? 'Ugrađena božićna retro melodija'
                    : customTrackName ?? 'Učitana datoteka'}
                </span>
              </p>
            </div>
          </div>

          <input
            ref={fileRef}
            type="file"
            accept=".mp3,.wav,.ogg,.m4a,.mid,.midi,audio/*"
            onChange={handleFileChange}
            className="hidden"
          />

          <div className="flex flex-wrap gap-2.5">
            <button
              type="button"
              disabled={loading}
              onClick={() => fileRef.current?.click()}
              className="flex-1 min-h-[46px] px-4 rounded-xl bg-[#0F1D3A] text-white text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#1E335A] transition-colors disabled:opacity-60 whitespace-nowrap"
            >
              <Upload className="w-4 h-4" />
              {loading ? 'Učitavanje...' : 'Učitaj .mp3 / .wav / .mid'}
            </button>

            {sourceMode !== 'builtin' && (
              <button
                type="button"
                onClick={handleUseDefault}
                className="min-h-[46px] px-4 rounded-xl border border-[#CBD5E1] text-[#0F1D3A] text-sm font-semibold flex items-center justify-center gap-2 hover:bg-[#F4F7FB] transition-colors whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4" />
                Zadana
              </button>
            )}
          </div>

          {feedback && (
            <p
              className={`mt-3 text-xs font-medium leading-relaxed ${
                feedback.type === 'ok' ? 'text-[#0E7C5B]' : 'text-[#D62839]'
              }`}
            >
              {feedback.text}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
