// Pure Web Audio API festive synthesizer, SFX engine, custom audio & simple SMF (.mid) player.

export interface MidiNote {
  time: number; // seconds
  duration: number;
  freq: number;
  velocity: number;
}

export type AudioSourceMode = 'builtin' | 'file' | 'midi';

function midiNoteToFreq(note: number): number {
  return 440 * Math.pow(2, (note - 69) / 12);
}

// Lightweight Standard MIDI File parser (supports Format 0 & 1 basic note-on/off + tempo).
export function parseSimpleMidi(buffer: ArrayBuffer): { notes: MidiNote[]; totalDuration: number } | null {
  try {
    const view = new DataView(buffer);
    if (view.byteLength < 14) return null;

    const readStr = (offset: number, len: number) => {
      let s = '';
      for (let i = 0; i < len; i++) s += String.fromCharCode(view.getUint8(offset + i));
      return s;
    };

    if (readStr(0, 4) !== 'MThd') return null;
    const headerLen = view.getUint32(4, false);
    const trackCount = view.getUint16(10, false);
    const division = view.getUint16(12, false);
    if (division & 0x8000) return null; // SMPTE not supported in simple parser
    const ticksPerQuarter = division || 480;

    let offset = 8 + headerLen;
    let microsecondsPerQuarter = 500000; // default 120 BPM
    const rawEvents: Array<{ tick: number; type: 'on' | 'off'; note: number; velocity: number }> = [];

    for (let t = 0; t < trackCount; t++) {
      if (offset + 8 > view.byteLength) break;
      const chunkId = readStr(offset, 4);
      const chunkLen = view.getUint32(offset + 4, false);
      offset += 8;
      if (chunkId !== 'MTrk') {
        offset += chunkLen;
        continue;
      }

      const trackEnd = Math.min(offset + chunkLen, view.byteLength);
      let pos = offset;
      let tick = 0;
      let runningStatus = 0;

      const readVarLen = () => {
        let value = 0;
        while (pos < trackEnd) {
          const byte = view.getUint8(pos++);
          value = (value << 7) | (byte & 0x7f);
          if ((byte & 0x80) === 0) break;
        }
        return value;
      };

      while (pos < trackEnd) {
        const delta = readVarLen();
        tick += delta;
        if (pos >= trackEnd) break;

        let status = view.getUint8(pos);
        if (status < 0x80) {
          status = runningStatus;
        } else {
          pos++;
          if (status < 0xf0) runningStatus = status;
        }

        if (status === 0xff) {
          // Meta event
          if (pos >= trackEnd) break;
          const metaType = view.getUint8(pos++);
          const len = readVarLen();
          if (metaType === 0x51 && len === 3 && pos + 3 <= trackEnd) {
            microsecondsPerQuarter =
              (view.getUint8(pos) << 16) | (view.getUint8(pos + 1) << 8) | view.getUint8(pos + 2);
          }
          pos += len;
        } else if (status === 0xf0 || status === 0xf7) {
          const len = readVarLen();
          pos += len;
        } else {
          const eventType = status & 0xf0;
          if (eventType === 0x90 || eventType === 0x80) {
            if (pos + 2 > trackEnd) break;
            const note = view.getUint8(pos++);
            const velocity = view.getUint8(pos++);
            if (eventType === 0x90 && velocity > 0) {
              rawEvents.push({ tick, type: 'on', note, velocity });
            } else {
              rawEvents.push({ tick, type: 'off', note, velocity: 0 });
            }
          } else if (eventType === 0xc0 || eventType === 0xd0) {
            pos += 1;
          } else {
            pos += 2;
          }
        }
      }

      offset += chunkLen;
    }

    if (rawEvents.length === 0) return null;
    rawEvents.sort((a, b) => a.tick - b.tick);

    const secondsPerTick = microsecondsPerQuarter / 1_000_000 / ticksPerQuarter;
    const activeNotes = new Map<number, { startTime: number; velocity: number }>();
    const notes: MidiNote[] = [];

    for (const ev of rawEvents) {
      const time = ev.tick * secondsPerTick;
      if (ev.type === 'on') {
        activeNotes.set(ev.note, { startTime: time, velocity: ev.velocity / 127 });
      } else {
        const started = activeNotes.get(ev.note);
        if (started) {
          const dur = Math.max(0.08, Math.min(2.5, time - started.startTime));
          notes.push({
            time: started.startTime,
            duration: dur,
            freq: midiNoteToFreq(ev.note),
            velocity: Math.max(0.15, started.velocity),
          });
          activeNotes.delete(ev.note);
        }
      }
    }

    // Cap to keep playback snappy and memory safe
    const trimmed = notes.slice(0, 600);
    if (trimmed.length === 0) return null;
    const totalDuration = trimmed.reduce((max, n) => Math.max(max, n.time + n.duration), 0);
    return { notes: trimmed, totalDuration: Math.max(1, totalDuration) };
  } catch {
    return null;
  }
}

// Original cheerful festive retro melody (Jingle-inspired major loop, ~140 BPM)
const MELODY_SEQ: Array<[number, number]> = [
  // [MIDI note (0 = rest), duration in beats]
  [76, 0.5], [76, 0.5], [76, 1],
  [76, 0.5], [76, 0.5], [76, 1],
  [76, 0.5], [79, 0.5], [72, 0.75], [74, 0.25], [76, 1.5], [0, 0.5],
  [77, 0.5], [77, 0.5], [77, 0.75], [77, 0.25],
  [77, 0.5], [76, 0.5], [76, 0.5], [76, 0.25], [76, 0.25],
  [76, 0.5], [74, 0.5], [74, 0.5], [76, 0.5],
  [74, 1], [79, 1],

  [76, 0.5], [76, 0.5], [76, 1],
  [76, 0.5], [76, 0.5], [76, 1],
  [76, 0.5], [79, 0.5], [72, 0.75], [74, 0.25], [76, 1.5], [0, 0.5],
  [77, 0.5], [77, 0.5], [77, 0.75], [77, 0.25],
  [77, 0.5], [76, 0.5], [76, 0.5], [76, 0.25], [76, 0.25],
  [79, 0.5], [79, 0.5], [77, 0.5], [74, 0.5],
  [72, 1.5], [0, 0.5],
];

const BASS_SEQ: Array<[number, number]> = [
  [48, 2], [55, 2],
  [48, 2], [55, 2],
  [48, 2], [52, 2],
  [48, 2], [55, 2],
  [53, 2], [53, 2],
  [48, 2], [48, 2],
  [50, 2], [55, 2],
  [55, 2], [55, 2],
  [48, 2], [55, 2],
  [48, 2], [55, 2],
  [48, 2], [52, 2],
  [48, 2], [55, 2],
  [53, 2], [53, 2],
  [48, 2], [48, 2],
  [55, 2], [55, 2],
  [48, 2], [48, 2],
];

class QuizAudioEngine {
  private ctx: AudioContext | null = null;
  private musicGain: GainNode | null = null;
  private sfxGain: GainNode | null = null;
  private muted = false;
  private musicVolume = 0.28;
  private sfxVolume = 0.55;
  private sourceMode: AudioSourceMode = 'builtin';
  private isMusicPlaying = false;

  // Built-in loop scheduler
  private loopTimer: number | null = null;
  private stepIdx = 0;
  private nextStepTime = 0;
  private bassIdx = 0;
  private nextBassTime = 0;

  // Custom HTML audio file
  private audioEl: HTMLAudioElement | null = null;
  private customFileUrl: string | null = null;
  private customTrackName: string | null = null;

  // Custom MIDI playback
  private customMidi: { notes: MidiNote[]; totalDuration: number } | null = null;
  private midiTimer: number | null = null;
  private midiNoteIdx = 0;
  private midiLoopStart = 0;

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;
    if (!this.ctx) {
      const AudioCtx =
        window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      if (!AudioCtx) return null;
      this.ctx = new AudioCtx();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.musicGain.gain.value = this.muted ? 0 : this.musicVolume;
      this.sfxGain.gain.value = this.muted ? 0 : this.sfxVolume;
      this.musicGain.connect(this.ctx.destination);
      this.sfxGain.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') {
      void this.ctx.resume();
    }
    return this.ctx;
  }

  public unlock(): void {
    this.ensureContext();
  }

  public getState() {
    return {
      muted: this.muted,
      musicVolume: this.musicVolume,
      sfxVolume: this.sfxVolume,
      sourceMode: this.sourceMode,
      customTrackName: this.customTrackName,
      isMusicPlaying: this.isMusicPlaying,
    };
  }

  public setMuted(muted: boolean): void {
    this.muted = muted;
    const now = this.ctx?.currentTime ?? 0;
    if (this.musicGain && this.ctx) {
      this.musicGain.gain.setTargetAtTime(muted ? 0 : this.musicVolume, now, 0.03);
    }
    if (this.sfxGain && this.ctx) {
      this.sfxGain.gain.setTargetAtTime(muted ? 0 : this.sfxVolume, now, 0.03);
    }
    if (this.audioEl) {
      this.audioEl.muted = muted;
      this.audioEl.volume = this.musicVolume;
    }
  }

  public setMusicVolume(vol: number): void {
    this.musicVolume = Math.max(0, Math.min(1, vol));
    if (this.musicGain && this.ctx && !this.muted) {
      this.musicGain.gain.setTargetAtTime(this.musicVolume, this.ctx.currentTime, 0.03);
    }
    if (this.audioEl) {
      this.audioEl.volume = this.musicVolume;
    }
  }

  public setSfxVolume(vol: number): void {
    this.sfxVolume = Math.max(0, Math.min(1, vol));
    if (this.sfxGain && this.ctx && !this.muted) {
      this.sfxGain.gain.setTargetAtTime(this.sfxVolume, this.ctx.currentTime, 0.03);
    }
  }

  public startMusic(): void {
    if (this.isMusicPlaying) return;
    this.isMusicPlaying = true;
    this.ensureContext();

    if (this.sourceMode === 'file' && this.audioEl) {
      this.audioEl.muted = this.muted;
      this.audioEl.volume = this.musicVolume;
      void this.audioEl.play().catch(() => {
        // Autoplay blocked until next user gesture
      });
      return;
    }

    if (this.sourceMode === 'midi' && this.customMidi) {
      this.startMidiLoop();
      return;
    }

    this.startBuiltinLoop();
  }

  public stopMusic(): void {
    this.isMusicPlaying = false;
    if (this.loopTimer !== null) {
      window.clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
    if (this.midiTimer !== null) {
      window.clearInterval(this.midiTimer);
      this.midiTimer = null;
    }
    if (this.audioEl) {
      this.audioEl.pause();
    }
  }

  public useBuiltinMusic(): void {
    const wasPlaying = this.isMusicPlaying;
    this.stopMusic();
    this.sourceMode = 'builtin';
    this.customTrackName = null;
    if (wasPlaying) this.startMusic();
  }

  public async loadCustomFile(file: File): Promise<{ ok: boolean; message: string; mode?: AudioSourceMode }> {
    const lower = file.name.toLowerCase();
    const isMidi = lower.endsWith('.mid') || lower.endsWith('.midi');

    if (isMidi) {
      try {
        const buffer = await file.arrayBuffer();
        const parsed = parseSimpleMidi(buffer);
        if (!parsed) {
          return {
            ok: false,
            message: 'Ovu .mid datoteku nije moguće očitati. Pokušaj jednostavniji MIDI ili .mp3/.wav/.ogg.',
          };
        }
        const wasPlaying = this.isMusicPlaying;
        this.stopMusic();
        this.customMidi = parsed;
        this.sourceMode = 'midi';
        this.customTrackName = file.name;
        if (wasPlaying || !this.muted) this.startMusic();
        return { ok: true, message: `Učitana MIDI melodija: ${file.name}`, mode: 'midi' };
      } catch {
        return { ok: false, message: 'Greška pri čitanju MIDI datoteke.' };
      }
    }

    if (!/\.(mp3|wav|ogg|m4a|webm)$/.test(lower) && !file.type.startsWith('audio/')) {
      return {
        ok: false,
        message: 'Podržani formati su .mp3, .wav, .ogg i jednostavne .mid datoteke.',
      };
    }

    const wasPlaying = this.isMusicPlaying;
    this.stopMusic();

    if (this.customFileUrl) {
      URL.revokeObjectURL(this.customFileUrl);
      this.customFileUrl = null;
    }

    const url = URL.createObjectURL(file);
    this.customFileUrl = url;
    const el = new Audio(url);
    el.loop = true;
    el.volume = this.musicVolume;
    el.muted = this.muted;
    this.audioEl = el;
    this.sourceMode = 'file';
    this.customTrackName = file.name;

    if (wasPlaying || !this.muted) {
      this.startMusic();
    }

    return { ok: true, message: `Učitana glazba: ${file.name}`, mode: 'file' };
  }

  private scheduleNote(
    freq: number,
    startTime: number,
    duration: number,
    type: OscillatorType,
    volume: number,
    destination: GainNode
  ): void {
    if (!this.ctx) return;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, startTime);

    env.gain.setValueAtTime(0.0001, startTime);
    env.gain.exponentialRampToValueAtTime(volume, startTime + 0.015);
    env.gain.exponentialRampToValueAtTime(0.0001, startTime + Math.max(0.04, duration));

    osc.connect(env);
    env.connect(destination);
    osc.start(startTime);
    osc.stop(startTime + duration + 0.04);
  }

  private startBuiltinLoop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain) return;
    if (this.loopTimer !== null) window.clearInterval(this.loopTimer);

    const beatSec = 60 / 152;
    this.stepIdx = 0;
    this.bassIdx = 0;
    this.nextStepTime = ctx.currentTime + 0.05;
    this.nextBassTime = ctx.currentTime + 0.05;

    const tick = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGain) return;
      const ahead = this.ctx.currentTime + 0.25;

      while (this.nextStepTime < ahead) {
        const [midi, beats] = MELODY_SEQ[this.stepIdx];
        const dur = beats * beatSec;
        if (midi > 0) {
          const freq = midiNoteToFreq(midi);
          // Main retro chime voice
          this.scheduleNote(freq, this.nextStepTime, dur * 0.85, 'triangle', 0.24, this.musicGain);
          // Subtle sparkling sleigh-bell overtone
          this.scheduleNote(freq * 2, this.nextStepTime, dur * 0.35, 'sine', 0.06, this.musicGain);
        }
        this.nextStepTime += dur;
        this.stepIdx = (this.stepIdx + 1) % MELODY_SEQ.length;
      }

      while (this.nextBassTime < ahead) {
        const [midi, beats] = BASS_SEQ[this.bassIdx];
        const dur = beats * beatSec;
        if (midi > 0) {
          this.scheduleNote(
            midiNoteToFreq(midi),
            this.nextBassTime,
            dur * 0.72,
            'sine',
            0.16,
            this.musicGain
          );
        }
        this.nextBassTime += dur;
        this.bassIdx = (this.bassIdx + 1) % BASS_SEQ.length;
      }
    };

    tick();
    this.loopTimer = window.setInterval(tick, 60);
  }

  private startMidiLoop(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.musicGain || !this.customMidi) return;
    if (this.midiTimer !== null) window.clearInterval(this.midiTimer);

    const midiData = this.customMidi;
    this.midiNoteIdx = 0;
    this.midiLoopStart = ctx.currentTime + 0.06;

    const tick = () => {
      if (!this.isMusicPlaying || !this.ctx || !this.musicGain) return;
      const now = this.ctx.currentTime;
      const lookahead = now + 0.25;

      while (this.midiNoteIdx < midiData.notes.length) {
        const note = midiData.notes[this.midiNoteIdx];
        const when = this.midiLoopStart + note.time;
        if (when > lookahead) break;
        if (when >= now - 0.05) {
          this.scheduleNote(
            note.freq,
            Math.max(when, now),
            note.duration,
            'triangle',
            0.22 * note.velocity,
            this.musicGain
          );
        }
        this.midiNoteIdx++;
      }

      if (now >= this.midiLoopStart + midiData.totalDuration + 0.4) {
        this.midiNoteIdx = 0;
        this.midiLoopStart = now + 0.1;
      }
    };

    tick();
    this.midiTimer = window.setInterval(tick, 60);
  }

  // --- Sound Effects ---
  public playTap(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;
    this.scheduleNote(640, ctx.currentTime, 0.07, 'sine', 0.14, this.sfxGain);
  }

  public playTick(urgent: boolean): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;
    const t = ctx.currentTime;
    this.scheduleNote(urgent ? 980 : 660, t, urgent ? 0.08 : 0.05, urgent ? 'square' : 'sine', urgent ? 0.09 : 0.05, this.sfxGain);
  }

  public playCorrect(combo: number): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;
    const t = ctx.currentTime;
    const boost = Math.min(6, Math.max(0, combo - 1));
    const base = 60 + boost; // MIDI C4 shifted up slightly per combo
    const chord = [0, 4, 7, 12];
    chord.forEach((interval, idx) => {
      this.scheduleNote(
        midiNoteToFreq(base + interval),
        t + idx * 0.065,
        idx === chord.length - 1 ? 0.42 : 0.18,
        'triangle',
        0.24,
        this.sfxGain!
      );
    });
    // Sparkle overtone
    this.scheduleNote(midiNoteToFreq(base + 19), t + 0.2, 0.36, 'sine', 0.12, this.sfxGain);
  }

  public playWrong(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;
    const t = ctx.currentTime;
    const osc = ctx.createOscillator();
    const env = ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(290, t);
    osc.frequency.exponentialRampToValueAtTime(140, t + 0.28);

    env.gain.setValueAtTime(0.001, t);
    env.gain.exponentialRampToValueAtTime(0.14, t + 0.02);
    env.gain.exponentialRampToValueAtTime(0.0001, t + 0.32);

    const filter = ctx.createBiquadFilter();
    filter.type = 'lowpass';
    filter.frequency.value = 900;

    osc.connect(filter);
    filter.connect(env);
    env.connect(this.sfxGain);
    osc.start(t);
    osc.stop(t + 0.35);

    this.scheduleNote(165, t + 0.18, 0.28, 'triangle', 0.18, this.sfxGain);
  }

  public playVictory(): void {
    const ctx = this.ensureContext();
    if (!ctx || !this.sfxGain || this.muted) return;
    const t = ctx.currentTime;
    const notes = [60, 64, 67, 72, 67, 72, 76];
    const times = [0, 0.1, 0.2, 0.32, 0.48, 0.58, 0.72];
    const durs = [0.12, 0.12, 0.12, 0.18, 0.1, 0.12, 0.55];
    notes.forEach((n, i) => {
      this.scheduleNote(midiNoteToFreq(n), t + times[i], durs[i], 'triangle', 0.22, this.sfxGain!);
    });
  }
}

export const quizAudio = new QuizAudioEngine();
