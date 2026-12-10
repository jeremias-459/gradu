/* =========================================================
   AUDIO AMBIENTAL Y FANFARRIA SUAVE (WEB AUDIO API)
   Sin archivos MP3 externos — funciona 100% en GitHub Pages
   ========================================================= */

class GradAudio {
  constructor() {
    this.ctx = null;
    this.enabled = false;
    this.loopTimer = null;
    this.step = 0;

    // Progresión luminosa y emotiva en Sol Mayor
    this.notes = [
      392.00, 493.88, 587.33, 739.99, // Gmaj7
      329.63, 392.00, 493.88, 587.33, // Em7
      261.63, 329.63, 392.00, 493.88, // Cmaj7
      293.66, 369.99, 440.00, 587.33  // D6
    ];
  }

  init() {
    if (!this.ctx) {
      const AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (AudioCtx) {
        this.ctx = new AudioCtx();
      }
    }
    if (this.ctx && this.ctx.state === "suspended") {
      this.ctx.resume();
    }
  }

  start() {
    this.init();
    if (!this.ctx || this.enabled) return;
    this.enabled = true;
    this.playNextNote();
    this.loopTimer = setInterval(() => this.playNextNote(), 920);
  }

  stop() {
    this.enabled = false;
    if (this.loopTimer) {
      clearInterval(this.loopTimer);
      this.loopTimer = null;
    }
  }

  toggle() {
    if (this.enabled) {
      this.stop();
    } else {
      this.start();
    }
    return this.enabled;
  }

  playTone(freq, duration = 1.6, volume = 0.04, type = "sine") {
    if (!this.ctx || !this.enabled) return;
    const now = this.ctx.currentTime;
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();

    osc.type = type;
    osc.frequency.setValueAtTime(freq, now);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(volume, now + 0.05);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

    osc.connect(gain);
    gain.connect(this.ctx.destination);

    osc.start(now);
    osc.stop(now + duration + 0.05);
  }

  playNextNote() {
    const freq = this.notes[this.step % this.notes.length];
    this.playTone(freq, 2.1, 0.03, "sine");
    if (this.step % 4 === 0) {
      this.playTone(freq / 2, 2.6, 0.022, "triangle");
    }
    this.step += 1;
  }

  playChime(index = 0) {
    if (!this.enabled) return;
    this.init();
    const scale = [587.33, 659.25, 739.99, 783.99, 880.00, 987.77];
    const f = scale[index % scale.length];
    this.playTone(f, 0.75, 0.04, "sine");
    setTimeout(() => this.playTone(f * 1.25, 0.85, 0.03, "triangle"), 95);
  }

  playFanfare() {
    if (!this.enabled) return;
    this.init();
    const chord = [587.33, 739.99, 880.00, 1174.66];
    chord.forEach((f, idx) => {
      setTimeout(() => this.playTone(f, 1.1, 0.038, "triangle"), idx * 90);
    });
  }
}

window.gradAudio = new GradAudio();
