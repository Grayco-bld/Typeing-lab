// Web Audio API High-Definition Mechanical Keyboard Sound Engine
// Pre-synthesized PCM AudioBuffers for ZERO latency (<1ms) and crystal-clear, loud tactile feedback.
// Features distinct authentic mechanical switches (Clicky Tactile Clack vs. Jammed Switch Error).

class SoundManager {
  private ctx: AudioContext | null = null;
  private enabled: boolean = true;
  private masterGain: GainNode | null = null;

  // Pre-rendered AudioBuffers for instantaneous 0-latency playback
  private correctBuffers: AudioBuffer[] = [];
  private spaceBuffers: AudioBuffer[] = [];
  private errorBuffers: AudioBuffer[] = [];
  private isInitialized: boolean = false;

  constructor() {
    if (typeof window !== 'undefined') {
      const initAudio = () => {
        this.ensureContext();
      };
      window.addEventListener('keydown', initAudio, { once: true, passive: true });
      window.addEventListener('pointerdown', initAudio, { once: true, passive: true });
      window.addEventListener('touchstart', initAudio, { once: true, passive: true });
    }
  }

  private ensureContext(): AudioContext | null {
    if (typeof window === 'undefined') return null;

    if (!this.ctx) {
      try {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        if (AudioCtx) {
          this.ctx = new AudioCtx({ latencyHint: 'interactive' });
          this.masterGain = this.ctx.createGain();
          this.masterGain.gain.setValueAtTime(0.75, this.ctx.currentTime); // Punchy, clear audible volume
          this.masterGain.connect(this.ctx.destination);
          this.preRenderSoundBuffers();
        }
      } catch (err) {
        console.warn('Web Audio initialization error:', err);
      }
    }

    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume().catch(() => {});
    }

    return this.ctx;
  }

  /**
   * Pre-generates crisp, physical mechanical keyboard sound waveforms into PCM AudioBuffers.
   * This guarantees 0ms latency on keystroke without runtime allocation or oscillator overhead.
   */
  private preRenderSoundBuffers() {
    if (!this.ctx || this.isInitialized) return;
    this.isInitialized = true;

    const sampleRate = this.ctx.sampleRate;

    // 1. Generate 4 variations of crisp tactile mechanical switch clicks ("Blue/Holy Panda Clack")
    for (let v = 0; v < 4; v++) {
      const duration = 0.055; // 55ms total stroke
      const numSamples = Math.floor(sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, numSamples, sampleRate);
      const data = buffer.getChannelData(0);

      // Pitch variation per switch (2400Hz - 3200Hz keycap snap, 220Hz - 310Hz plate bottom-out)
      const snapFreq = 2600 + (v * 180) - 270;
      const thockFreq = 250 + (v * 20) - 30;

      for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;

        // Phase 1: High transient switch click (crisp snap in the first 12ms)
        const snapEnv = Math.exp(-t * 320);
        const snap = Math.sin(2 * Math.PI * (snapFreq * Math.exp(-t * 80)) * t) * snapEnv * 0.55;

        // Phase 2: Switch leaf tactile friction noise (bandpass texture)
        const noiseEnv = Math.exp(-t * 260);
        const noise = (Math.random() * 2 - 1) * noiseEnv * 0.28;

        // Phase 3: Solid bottom-out plate "Thock" (resonant low-mid body)
        const thockEnv = Math.exp(-t * 85);
        const thock = Math.sin(2 * Math.PI * (thockFreq * Math.exp(-t * 40)) * t) * thockEnv * 0.42;

        // Combine into unified punchy keycap clack
        data[i] = Math.max(-1, Math.min(1, (snap + noise + thock) * 0.9));
      }
      this.correctBuffers.push(buffer);
    }

    // 2. Generate 2 variations of heavy spacebar bottom-out ("Deep Hollow Spacebar")
    for (let v = 0; v < 2; v++) {
      const duration = 0.075; // 75ms
      const numSamples = Math.floor(sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, numSamples, sampleRate);
      const data = buffer.getChannelData(0);

      const thockFreq = 135 + v * 15;

      for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;

        const snapEnv = Math.exp(-t * 220);
        const snap = Math.sin(2 * Math.PI * (1600 * Math.exp(-t * 60)) * t) * snapEnv * 0.35;

        const noiseEnv = Math.exp(-t * 180);
        const noise = (Math.random() * 2 - 1) * noiseEnv * 0.22;

        const thockEnv = Math.exp(-t * 55);
        const thock = Math.sin(2 * Math.PI * (thockFreq * Math.exp(-t * 25)) * t) * thockEnv * 0.65;

        data[i] = Math.max(-1, Math.min(1, (snap + noise + thock) * 0.95));
      }
      this.spaceBuffers.push(buffer);
    }

    // 3. Generate 2 variations of mechanical error misfire ("Dull Jammed Key / Spring Rejection")
    // Highly distinct from the correct click: heavy off-key thud with metallic spring ping
    for (let v = 0; v < 2; v++) {
      const duration = 0.085; // 85ms
      const numSamples = Math.floor(sampleRate * duration);
      const buffer = this.ctx.createBuffer(1, numSamples, sampleRate);
      const data = buffer.getChannelData(0);

      const buzzFreq1 = 160 + v * 10;
      const buzzFreq2 = 218 + v * 15; // Dissonant spring tension

      for (let i = 0; i < numSamples; i++) {
        const t = i / sampleRate;

        // Heavy jammed thud (low damped square-ish thump)
        const thudEnv = Math.exp(-t * 60);
        const thud = Math.sin(2 * Math.PI * (95 * Math.exp(-t * 30)) * t) * thudEnv * 0.55;

        // Dissonant metallic spring vibration / jam
        const springEnv = Math.exp(-t * 70);
        const springA = Math.sin(2 * Math.PI * buzzFreq1 * t) * 0.3;
        const springB = Math.sin(2 * Math.PI * buzzFreq2 * t) * 0.25;
        const spring = (springA + springB) * springEnv;

        // Low-frequency keycap friction
        const noiseEnv = Math.exp(-t * 90);
        const noise = (Math.random() * 2 - 1) * noiseEnv * 0.2;

        data[i] = Math.max(-1, Math.min(1, (thud + spring + noise) * 0.85));
      }
      this.errorBuffers.push(buffer);
    }
  }

  public setEnabled(val: boolean) {
    this.enabled = val;
  }

  public isEnabled(): boolean {
    return this.enabled;
  }

  /**
   * Play pre-rendered buffer instantly with 0ms delay
   */
  private playBuffer(buffer: AudioBuffer, gainFactor: number = 1.0) {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    try {
      if (ctx.state === 'suspended') {
        ctx.resume().catch(() => {});
      }

      const source = ctx.createBufferSource();
      source.buffer = buffer;

      if (gainFactor !== 1.0) {
        const gainNode = ctx.createGain();
        gainNode.gain.setValueAtTime(gainFactor, ctx.currentTime);
        source.connect(gainNode);
        gainNode.connect(this.masterGain);
      } else {
        source.connect(this.masterGain);
      }

      source.start(0);
    } catch {
      // Audio playback failsafe
    }
  }

  /**
   * TRUE / CORRECT KEY TYPING EFFECT:
   * Instantaneous, satisfying mechanical tactile switch clack with authentic plate thock.
   */
  public playCorrectKey(isSpace: boolean = false) {
    if (!this.enabled) return;
    this.ensureContext();

    if (isSpace && this.spaceBuffers.length > 0) {
      const idx = Math.floor(Math.random() * this.spaceBuffers.length);
      this.playBuffer(this.spaceBuffers[idx], 1.0);
    } else if (this.correctBuffers.length > 0) {
      const idx = Math.floor(Math.random() * this.correctBuffers.length);
      this.playBuffer(this.correctBuffers[idx], 1.0);
    }
  }

  /**
   * FALSE / INCORRECT KEY TYPING EFFECT:
   * Instantaneous mechanical switch misfire/jam with distinct metallic spring thud.
   */
  public playIncorrectKey(isSpace: boolean = false) {
    if (!this.enabled) return;
    this.ensureContext();

    if (this.errorBuffers.length > 0) {
      const idx = Math.floor(Math.random() * this.errorBuffers.length);
      this.playBuffer(this.errorBuffers[idx], 1.15); // Slightly prominent for crisp error feedback
    }
  }

  // Aliases for compatibility
  public playKeyClick(isSpace: boolean = false) {
    this.playCorrectKey(isSpace);
  }

  public playError() {
    this.playIncorrectKey(false);
  }

  /**
   * Pleasant harmonic chord when a full line is completed
   */
  public playLineComplete() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99]; // C5, E5, G5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.04);
        gain.gain.setValueAtTime(0.12, now + i * 0.04);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.04 + 0.3);

        osc.connect(gain);
        gain.connect(this.masterGain!);

        osc.start(now + i * 0.04);
        osc.stop(now + i * 0.04 + 0.32);
      });
    } catch {
      // Failsafe
    }
  }

  /**
   * Energetic ascending chord when hitting streak milestones in Arcade Mode
   */
  public playStreakChime() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    try {
      const now = ctx.currentTime;
      const notes = [587.33, 739.99, 880.0, 1174.66]; // D5, F#5, A5, D6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(freq, now + i * 0.05);
        gain.gain.setValueAtTime(0.16, now + i * 0.05);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.05 + 0.35);

        osc.connect(gain);
        gain.connect(this.masterGain!);

        osc.start(now + i * 0.05);
        osc.stop(now + i * 0.05 + 0.36);
      });
    } catch {
      // Failsafe
    }
  }

  /**
   * Victorious celebratory chord when completing an Arcade Stage
   */
  public playStageUp() {
    if (!this.enabled) return;
    const ctx = this.ensureContext();
    if (!ctx || !this.masterGain) return;

    try {
      const now = ctx.currentTime;
      const notes = [523.25, 659.25, 783.99, 1046.5, 1318.51]; // C5, E5, G5, C6, E6
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(freq, now + i * 0.06);
        gain.gain.setValueAtTime(0.2, now + i * 0.06);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.06 + 0.45);

        osc.connect(gain);
        gain.connect(this.masterGain!);

        osc.start(now + i * 0.06);
        osc.stop(now + i * 0.06 + 0.46);
      });
    } catch {
      // Failsafe
    }
  }
}

export const soundManager = new SoundManager();
