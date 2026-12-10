/* =========================================================
   MOTOR VISUAL DE GRADUACIÓN EN CANVAS:
   Polvo dorado ambiental, confeti realista, birretes
   voladores, estrellas de deseos y fuegos artificiales
   ========================================================= */

class CelebrationEngine {
  constructor(canvas) {
    this.canvas = canvas;
    this.ctx = canvas.getContext("2d");
    this.dpr = Math.min(window.devicePixelRatio || 1, 2);

    this.motes = [];
    this.confetti = [];
    this.caps = [];
    this.fireworks = [];
    this.dreamRibbons = [];

    this.finaleMode = false;
    this.lastAutoBurst = 0;

    this.resize();
    window.addEventListener("resize", () => this.resize());
    this.animate(0);
  }

  resize() {
    this.width = window.innerWidth;
    this.height = window.innerHeight;
    this.canvas.width = Math.floor(this.width * this.dpr);
    this.canvas.height = Math.floor(this.height * this.dpr);
    this.ctx.setTransform(this.dpr, 0, 0, this.dpr, 0, 0);
    this.createMotes();
  }

  createMotes() {
    const count = Math.min(Math.floor((this.width * this.height) / 14000), 95);
    this.motes = Array.from({ length: count }, () => ({
      x: Math.random() * this.width,
      y: Math.random() * this.height,
      r: Math.random() * 2 + 0.6,
      vy: -(Math.random() * 0.25 + 0.08),
      vx: (Math.random() - 0.5) * 0.18,
      alpha: Math.random() * 0.55 + 0.2,
      phase: Math.random() * Math.PI * 2
    }));
  }

  burstConfetti(x, y, count = 42) {
    const colors = ["#fae1a4", "#e9c46a", "#2a9d8f", "#fbf4e4", "#f4a261", "#d95d67"];
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const speed = Math.random() * 6 + 2;
      this.confetti.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 3.2,
        w: Math.random() * 8 + 4,
        h: Math.random() * 5 + 3,
        color: colors[Math.floor(Math.random() * colors.length)],
        rotation: Math.random() * Math.PI * 2,
        rotSpeed: (Math.random() - 0.5) * 0.22,
        life: 1,
        decay: Math.random() * 0.008 + 0.006
      });
    }
  }

  tossCap(originX, originY) {
    const x = originX ?? this.width * (0.25 + Math.random() * 0.5);
    const y = originY ?? this.height * 0.82;
    this.caps.push({
      x,
      y,
      vx: (Math.random() - 0.5) * 5.2,
      vy: -(Math.random() * 6.5 + 9.5),
      size: Math.random() * 14 + 28,
      rotation: (Math.random() - 0.5) * 0.5,
      rotSpeed: (Math.random() - 0.5) * 0.14,
      alpha: 1
    });
  }

  launchFirework(targetX, targetY) {
    const x = targetX ?? Math.random() * this.width * 0.74 + this.width * 0.13;
    const y = targetY ?? Math.random() * this.height * 0.42 + this.height * 0.1;
    const palettes = [
      ["#fff1c1", "#e9c46a", "#f4a261"],
      ["#7de2d1", "#2a9d8f", "#e0fbfc"],
      ["#ffe5a8", "#ffffff", "#e9c46a"]
    ];
    const palette = palettes[Math.floor(Math.random() * palettes.length)];
    const particles = [];
    const count = 42;

    for (let i = 0; i < count; i++) {
      const angle = (Math.PI * 2 * i) / count + (Math.random() - 0.5) * 0.15;
      const speed = Math.random() * 4.2 + 1.4;
      particles.push({
        x,
        y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        color: palette[Math.floor(Math.random() * palette.length)],
        radius: Math.random() * 2.2 + 1.1,
        life: 1,
        decay: Math.random() * 0.015 + 0.011
      });
    }
    this.fireworks.push({ particles });
  }

  launchDreamStar(text) {
    this.dreamRibbons.push({
      x: this.width * (0.22 + Math.random() * 0.56),
      y: this.height + 30,
      vy: -(Math.random() * 0.6 + 0.75),
      swayPhase: Math.random() * Math.PI * 2,
      text: text.trim(),
      alpha: 1
    });
  }

  setFinaleMode(active) {
    this.finaleMode = active;
    if (active) {
      this.burstConfetti(this.width * 0.25, this.height * 0.4, 38);
      this.burstConfetti(this.width * 0.75, this.height * 0.4, 38);
      for (let i = 0; i < 3; i++) {
        setTimeout(() => this.tossCap(), i * 240);
        setTimeout(() => this.launchFirework(), i * 380);
      }
    }
  }

  animate(timestamp) {
    const ctx = this.ctx;
    ctx.clearRect(0, 0, this.width, this.height);

    // 1. Polvo dorado ambiental
    for (const m of this.motes) {
      m.y += m.vy;
      m.x += m.vx;
      m.phase += 0.018;
      if (m.y < -10) {
        m.y = this.height + 10;
        m.x = Math.random() * this.width;
      }
      ctx.globalAlpha = m.alpha * (0.55 + 0.45 * Math.sin(m.phase));
      ctx.fillStyle = "#fae1a4";
      ctx.beginPath();
      ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
      ctx.fill();
    }

    // 2. Estrellas flotantes con sueños de Rocío
    for (let i = this.dreamRibbons.length - 1; i >= 0; i--) {
      const d = this.dreamRibbons[i];
      d.y += d.vy;
      d.swayPhase += 0.02;
      const drawX = d.x + Math.sin(d.swayPhase) * 18;

      const glow = ctx.createRadialGradient(drawX, d.y, 2, drawX, d.y, 26);
      glow.addColorStop(0, "rgba(250, 225, 164, 0.75)");
      glow.addColorStop(1, "rgba(233, 196, 106, 0)");
      ctx.globalAlpha = d.alpha;
      ctx.fillStyle = glow;
      ctx.beginPath();
      ctx.arc(drawX, d.y, 26, 0, Math.PI * 2);
      ctx.fill();

      ctx.font = "20px serif";
      ctx.textAlign = "center";
      ctx.fillStyle = "#fff5d6";
      ctx.fillText("✦", drawX, d.y + 7);

      if (d.text) {
        ctx.font = "500 13px 'Plus Jakarta Sans', sans-serif";
        ctx.fillStyle = "rgba(255, 245, 214, 0.95)";
        ctx.fillText(d.text, drawX, d.y + 28);
      }

      if (d.y < -60) this.dreamRibbons.splice(i, 1);
    }

    // 3. Confeti dorado y esmeralda
    for (let i = this.confetti.length - 1; i >= 0; i--) {
      const c = this.confetti[i];
      c.x += c.vx;
      c.y += c.vy;
      c.vx *= 0.985;
      c.vy += 0.14;
      c.rotation += c.rotSpeed;
      c.life -= c.decay;

      ctx.save();
      ctx.globalAlpha = Math.max(c.life, 0);
      ctx.translate(c.x, c.y);
      ctx.rotate(c.rotation);
      ctx.fillStyle = c.color;
      ctx.fillRect(-c.w / 2, -c.h / 2, c.w, c.h);
      ctx.restore();

      if (c.life <= 0 || c.y > this.height + 40) {
        this.confetti.splice(i, 1);
      }
    }

    // 4. Birretes voladores
    for (let i = this.caps.length - 1; i >= 0; i--) {
      const cap = this.caps[i];
      cap.x += cap.vx;
      cap.y += cap.vy;
      cap.vy += 0.24;
      cap.rotation += cap.rotSpeed;

      ctx.save();
      ctx.globalAlpha = cap.alpha;
      ctx.translate(cap.x, cap.y);
      ctx.rotate(cap.rotation);
      ctx.font = `${cap.size}px serif`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText("🎓", 0, 0);
      ctx.restore();

      if (cap.y > this.height + 60) {
        this.caps.splice(i, 1);
      }
    }

    // 5. Fuegos artificiales en modo celebración
    if (this.finaleMode && timestamp - this.lastAutoBurst > 1900) {
      this.lastAutoBurst = timestamp;
      this.launchFirework();
    }

    for (let i = this.fireworks.length - 1; i >= 0; i--) {
      const fw = this.fireworks[i];
      let alive = false;
      for (const pt of fw.particles) {
        pt.x += pt.vx;
        pt.y += pt.vy;
        pt.vx *= 0.984;
        pt.vy = pt.vy * 0.984 + 0.045;
        pt.life -= pt.decay;

        if (pt.life > 0) {
          alive = true;
          ctx.globalAlpha = pt.life;
          ctx.fillStyle = pt.color;
          ctx.beginPath();
          ctx.arc(pt.x, pt.y, pt.radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }
      if (!alive) this.fireworks.splice(i, 1);
    }

    ctx.globalAlpha = 1;
    requestAnimationFrame((t) => this.animate(t));
  }
}

window.addEventListener("DOMContentLoaded", () => {
  const canvas = document.getElementById("celebration-canvas");
  if (canvas) {
    window.celebrationEngine = new CelebrationEngine(canvas);
  }
});
