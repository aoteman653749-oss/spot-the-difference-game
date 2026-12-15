// audio.js — every sound is synthesized with WebAudio: no audio files, no network.
// A soft music-box arpeggio loops under play; finds chime up a pentatonic ladder.

export class TwinlightAudio {
  constructor() {
    this.ctx = null;
    this.muted = false;
    this.musicTimer = null;
    this.step = 0;
  }

  ensure() {
    if (!this.ctx) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      this.ctx = new AC();
      this.master = this.ctx.createGain();
      this.master.gain.value = 0.5;
      this.master.connect(this.ctx.destination);
    }
    if (this.ctx.state === 'suspended') this.ctx.resume();
    return true;
  }

  tone(freq, at, dur, type = 'sine', gain = 0.16) {
    if (!this.ctx || this.muted) return;
    const t = this.ctx.currentTime + at;
    const osc = this.ctx.createOscillator();
    const env = this.ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, t);
    env.gain.setValueAtTime(0, t);
    env.gain.linearRampToValueAtTime(gain, t + 0.012);
    env.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    osc.connect(env).connect(this.master);
    osc.start(t);
    osc.stop(t + dur + 0.05);
  }

  // A find rings two notes; higher combos climb the pentatonic ladder.
  playFind(combo = 1) {
    if (!this.ensure()) return;
    const ladder = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51];
    const base = ladder[Math.min(combo - 1, ladder.length - 2)];
    this.tone(base, 0, 0.42, 'sine', 0.2);
    this.tone(base * 1.5, 0.07, 0.5, 'sine', 0.16);
    this.tone(base * 2, 0.14, 0.55, 'triangle', 0.1);
  }

  playWrong() {
    if (!this.ensure()) return;
    this.tone(196, 0, 0.22, 'triangle', 0.16);
    this.tone(185, 0.1, 0.3, 'triangle', 0.14);
  }

  playHint() {
    if (!this.ensure()) return;
    this.tone(1318.51, 0, 0.5, 'sine', 0.1);
    this.tone(1567.98, 0.12, 0.6, 'sine', 0.08);
  }

  playTick() {
    if (!this.ensure()) return;
    this.tone(1174.66, 0, 0.09, 'square', 0.035);
  }

  playClick() {
    if (!this.ensure()) return;
    this.tone(739.99, 0, 0.12, 'triangle', 0.08);
  }

  playLevelComplete() {
    if (!this.ensure()) return;
    [523.25, 659.25, 783.99, 1046.5, 783.99, 1046.5].forEach((f, i) => {
      this.tone(f, i * 0.13, 0.55, 'triangle', 0.16);
    });
  }

  playTimeUp() {
    if (!this.ensure()) return;
    [392, 349.23, 311.13, 261.63].forEach((f, i) => this.tone(f, i * 0.18, 0.5, 'triangle', 0.15));
  }

  // Gentle music-box loop: a slow pentatonic pattern over a soft bass note.
  startMusic() {
    if (!this.ensure() || this.musicTimer) return;
    const melody = [523.25, 659.25, 783.99, 659.25, 587.33, 739.99, 880, 739.99,
      523.25, 659.25, 783.99, 1046.5, 880, 783.99, 659.25, 587.33];
    const bass = [130.81, 98, 110, 98];
    const tick = () => {
      if (!this.muted) {
        this.tone(melody[this.step % melody.length], 0, 0.9, 'sine', 0.045);
        if (this.step % 4 === 0) this.tone(bass[(this.step / 4) % bass.length], 0, 1.8, 'triangle', 0.05);
      }
      this.step++;
    };
    tick();
    this.musicTimer = setInterval(tick, 460);
  }

  stopMusic() {
    if (this.musicTimer) clearInterval(this.musicTimer);
    this.musicTimer = null;
  }

  toggleMute() {
    this.muted = !this.muted;
    if (this.master) this.master.gain.value = this.muted ? 0 : 0.5;
    return this.muted;
  }
}
