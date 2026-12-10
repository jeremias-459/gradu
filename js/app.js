/* =========================================================
   CONTROLADOR PRINCIPAL · GRADUACIÓN DE ROCÍO
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  const cfg = window.GRAD_CONFIG;

  const scenes = [
    document.getElementById("scene-intro"),
    document.getElementById("scene-journey"),
    document.getElementById("scene-medals"),
    document.getElementById("scene-letter"),
    document.getElementById("scene-finale")
  ];

  const dots = Array.from(document.querySelectorAll("#progress-dots .dot"));
  const audioToggle = document.getElementById("audio-toggle");
  const iconSoundOn = audioToggle.querySelector(".icon-sound-on");
  const iconSoundOff = audioToggle.querySelector(".icon-sound-off");

  let currentScene = 0;
  let milestoneIndex = 0;
  let unlockedMedals = new Set();
  let typewriterTimer = null;
  let letterFinished = false;
  let capTossCount = 0;

  /* -------------------------------------------------------
     1. CARGAR TEXTOS DESDE config.js
     ------------------------------------------------------- */
  document.getElementById("intro-eyebrow").textContent = cfg.introEyebrow;
  document.getElementById("grad-name-hero").textContent = cfg.graduateName;
  document.getElementById("intro-subtitle").textContent = cfg.introSubtitle;
  document.getElementById("scroll-recipient").textContent = cfg.graduateName;
  document.getElementById("scroll-sub").textContent = cfg.scrollSubLabel;

  document.getElementById("diploma-name").textContent = cfg.graduateName;
  document.getElementById("diploma-career").textContent = cfg.careerLine;
  document.getElementById("diploma-promo").textContent = cfg.promoLabel;
  document.getElementById("diploma-uni").textContent = cfg.universityLine;

  document.getElementById("letter-heading").textContent = cfg.letterSalutation;
  document.getElementById("letter-closing").textContent = cfg.letterClosing;
  document.getElementById("letter-signature").textContent = cfg.senderName;
  document.getElementById("letter-date").textContent = cfg.letterDate;

  document.getElementById("finale-name").textContent = cfg.graduateName;
  document.getElementById("finale-message").textContent = cfg.finaleMessage;

  /* -------------------------------------------------------
     2. TRANSICIÓN ENTRE ESCENAS
     ------------------------------------------------------- */
  function showScene(index) {
    const prev = scenes[currentScene];
    const next = scenes[index];
    if (!next) return;

    if (prev && prev !== next) {
      prev.classList.remove("visible");
      setTimeout(() => {
        prev.classList.remove("active");
        activateNext();
      }, 360);
    } else {
      activateNext();
    }

    function activateNext() {
      currentScene = index;
      next.classList.add("active");
      requestAnimationFrame(() => {
        requestAnimationFrame(() => next.classList.add("visible"));
      });

      dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === index);
        dot.classList.toggle("completed", idx < index);
      });

      window.scrollTo({ top: 0, behavior: "smooth" });

      if (window.celebrationEngine) {
        window.celebrationEngine.setFinaleMode(index === 4);
      }

      if (index === 3 && !letterFinished) {
        startLetterReveal();
      }
    }
  }

  requestAnimationFrame(() => scenes[0].classList.add("visible"));

  /* -------------------------------------------------------
     3. AUDIO AMBIENTAL
     ------------------------------------------------------- */
  function syncAudioUI(isOn) {
    iconSoundOn.classList.toggle("hidden", !isOn);
    iconSoundOff.classList.toggle("hidden", isOn);
  }
  syncAudioUI(false);

  audioToggle.addEventListener("click", () => {
    const isOn = window.gradAudio.toggle();
    syncAudioUI(isOn);
  });

  /* -------------------------------------------------------
     4. ESCENA 1: PERGAMINO DE GRADUACIÓN
     ------------------------------------------------------- */
  const scrollBtn = document.getElementById("scroll-btn");
  let scrollOpened = false;

  scrollBtn.addEventListener("click", () => {
    if (scrollOpened) return;
    scrollOpened = true;
    scrollBtn.classList.add("open");

    window.gradAudio.start();
    syncAudioUI(true);
    window.gradAudio.playFanfare();

    const rect = scrollBtn.getBoundingClientRect();
    if (window.celebrationEngine) {
      window.celebrationEngine.burstConfetti(
        rect.left + rect.width / 2,
        rect.top + rect.height / 2,
        55
      );
      window.celebrationEngine.tossCap(rect.left + rect.width / 2, rect.top + 20);
    }

    setTimeout(() => showScene(1), 1200);
  });

  /* -------------------------------------------------------
     5. ESCENA 2: CARRUSEL DEL CAMINO UNIVERSITARIO
     ------------------------------------------------------- */
  const milestoneSlot = document.getElementById("milestone-card-slot");
  const milestoneIndicators = document.getElementById("milestone-indicators");
  const prevMilestoneBtn = document.getElementById("prev-milestone");
  const nextMilestoneBtn = document.getElementById("next-milestone");

  function renderMilestone(idx) {
    const total = cfg.milestones.length;
    milestoneIndex = (idx + total) % total;
    const item = cfg.milestones[milestoneIndex];

    const mediaMarkup = item.image
      ? `<img class="milestone-photo" src="${item.image}" alt="${item.title}" />`
      : `<div class="milestone-icon-badge" aria-hidden="true">${item.icon}</div>`;

    milestoneSlot.innerHTML = `
      <article class="milestone-card glass-card">
        ${mediaMarkup}
        <span class="milestone-tag">${item.tag}</span>
        <h3 class="milestone-title">${item.title}</h3>
        <p class="milestone-text">${item.text}</p>
      </article>
    `;

    const card = milestoneSlot.querySelector(".milestone-card");
    card.addEventListener("mousemove", (e) => {
      const r = card.getBoundingClientRect();
      const x = (e.clientX - r.left) / r.width - 0.5;
      const y = (e.clientY - r.top) / r.height - 0.5;
      card.style.transform = `rotateY(${x * 8}deg) rotateX(${-y * 8}deg)`;
    });
    card.addEventListener("mouseleave", () => {
      card.style.transform = "rotateY(0deg) rotateX(0deg)";
    });

    renderMilestoneIndicators();
  }

  function renderMilestoneIndicators() {
    milestoneIndicators.innerHTML = "";
    cfg.milestones.forEach((_, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = `mem-pill ${idx === milestoneIndex ? "active" : ""}`;
      btn.setAttribute("aria-label", `Ir a la etapa ${idx + 1}`);
      btn.addEventListener("click", () => {
        window.gradAudio.playChime(idx);
        renderMilestone(idx);
      });
      milestoneIndicators.appendChild(btn);
    });
  }

  prevMilestoneBtn.addEventListener("click", () => {
    window.gradAudio.playChime(1);
    renderMilestone(milestoneIndex - 1);
  });

  nextMilestoneBtn.addEventListener("click", () => {
    window.gradAudio.playChime(2);
    renderMilestone(milestoneIndex + 1);
  });

  // Soporte táctil (swipe)
  let touchStartX = 0;
  milestoneSlot.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].clientX;
  }, { passive: true });

  milestoneSlot.addEventListener("touchend", (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (Math.abs(diff) > 45) {
      renderMilestone(diff < 0 ? milestoneIndex + 1 : milestoneIndex - 1);
    }
  }, { passive: true });

  renderMilestone(0);

  document.getElementById("to-medals-btn").addEventListener("click", () => {
    window.gradAudio.playChime(3);
    showScene(2);
  });

  /* -------------------------------------------------------
     6. ESCENA 3: MEDALLAS DE HONOR INTERACTIVAS
     ------------------------------------------------------- */
  const medalsGrid = document.getElementById("medals-grid");
  const medalCounter = document.getElementById("medal-counter");
  const medalTotal = document.getElementById("medal-total");
  const medalBadge = document.getElementById("medal-badge");
  const medalMessageText = document.getElementById("medal-message-text");
  const toLetterBtn = document.getElementById("to-letter-btn");
  const toLetterLabel = document.getElementById("to-letter-label");

  const minMedalsToUnlock = Math.min(3, cfg.medals.length);
  medalTotal.textContent = cfg.medals.length;

  function buildMedals() {
    medalsGrid.innerHTML = "";
    unlockedMedals.clear();
    medalCounter.textContent = "0";
    toLetterBtn.classList.add("locked");
    toLetterLabel.textContent = `Descubre al menos ${minMedalsToUnlock} medallas 🏅`;

    cfg.medals.forEach((medal, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "medal-btn";
      btn.setAttribute("aria-label", medal.title);
      btn.innerHTML = `
        <span class="medal-emblem">${medal.icon}</span>
        <span class="medal-short">${medal.shortTitle}</span>
      `;

      btn.addEventListener("click", () => {
        document.querySelectorAll(".medal-btn").forEach((m) => m.classList.remove("selected"));
        btn.classList.add("selected");

        if (!unlockedMedals.has(idx)) {
          unlockedMedals.add(idx);
          btn.classList.add("unlocked");
          medalCounter.textContent = unlockedMedals.size;

          const rect = btn.getBoundingClientRect();
          if (window.celebrationEngine) {
            window.celebrationEngine.burstConfetti(
              rect.left + rect.width / 2,
              rect.top + rect.height / 2,
              22
            );
          }
        }

        window.gradAudio.playChime(idx);
        medalBadge.textContent = `✦ ${medal.title}`;
        medalMessageText.textContent = medal.message;

        if (unlockedMedals.size >= minMedalsToUnlock) {
          toLetterBtn.classList.remove("locked");
          toLetterLabel.textContent =
            unlockedMedals.size === cfg.medals.length
              ? "Ver tu diploma y carta ✨"
              : "Continuar a tu diploma y carta";
        }
      });

      medalsGrid.appendChild(btn);
    });
  }

  buildMedals();

  toLetterBtn.addEventListener("click", () => {
    if (toLetterBtn.classList.contains("locked")) return;
    window.gradAudio.playFanfare();
    showScene(3);
  });

  /* -------------------------------------------------------
     7. ESCENA 4: CARTA CON EFECTO ESCRITURA
     ------------------------------------------------------- */
  const letterBody = document.getElementById("letter-body");
  const skipTypewriterBtn = document.getElementById("skip-typewriter");

  function renderFullLetter() {
    if (typewriterTimer) {
      clearTimeout(typewriterTimer);
      typewriterTimer = null;
    }
    letterBody.innerHTML = cfg.letterParagraphs.map((p) => `<p>${p}</p>`).join("");
    letterFinished = true;
    skipTypewriterBtn.classList.add("hidden");
  }

  function startLetterReveal() {
    letterBody.innerHTML = "";
    skipTypewriterBtn.classList.remove("hidden");

    let pIndex = 0;
    let charIndex = 0;
    let currentP = document.createElement("p");
    letterBody.appendChild(currentP);

    function typeStep() {
      if (pIndex >= cfg.letterParagraphs.length) {
        letterFinished = true;
        skipTypewriterBtn.classList.add("hidden");
        return;
      }

      const fullText = cfg.letterParagraphs[pIndex];
      if (charIndex < fullText.length) {
        currentP.textContent += fullText[charIndex];
        charIndex += 1;
        typewriterTimer = setTimeout(typeStep, 18);
      } else {
        pIndex += 1;
        charIndex = 0;
        if (pIndex < cfg.letterParagraphs.length) {
          currentP = document.createElement("p");
          letterBody.appendChild(currentP);
          typewriterTimer = setTimeout(typeStep, 260);
        } else {
          letterFinished = true;
          skipTypewriterBtn.classList.add("hidden");
        }
      }
    }

    typeStep();
  }

  skipTypewriterBtn.addEventListener("click", renderFullLetter);

  document.getElementById("to-finale-btn").addEventListener("click", () => {
    window.gradAudio.playFanfare();
    showScene(4);
  });

  /* -------------------------------------------------------
     8. ESCENA 5: LANZAR BIRRETES, CONFETI Y METAS
     ------------------------------------------------------- */
  const tossCapBtn = document.getElementById("toss-cap-btn");
  const capCountEl = document.getElementById("cap-count");
  const dreamForm = document.getElementById("dream-form");
  const dreamInput = document.getElementById("dream-input");
  const dreamFeedback = document.getElementById("dream-feedback");

  tossCapBtn.addEventListener("click", () => {
    capTossCount += 1;
    capCountEl.textContent = capTossCount;
    window.gradAudio.playChime(capTossCount);

    const rect = tossCapBtn.getBoundingClientRect();
    if (window.celebrationEngine) {
      window.celebrationEngine.tossCap(rect.left + rect.width / 2, rect.top);
      window.celebrationEngine.tossCap(rect.left + rect.width / 2 - 40, rect.top);
      window.celebrationEngine.burstConfetti(rect.left + rect.width / 2, rect.top, 26);
    }
  });

  dreamForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const dream = dreamInput.value.trim();
    if (!dream) return;

    if (window.celebrationEngine) {
      window.celebrationEngine.launchDreamStar(dream);
      window.celebrationEngine.launchFirework();
    }
    window.gradAudio.playFanfare();
    dreamFeedback.textContent = `✨ ¡Salud por eso, ${cfg.graduateName}! "${dream}" ya brilla en tu futuro.`;
    dreamInput.value = "";
  });

  document.getElementById("confetti-cannon-btn").addEventListener("click", () => {
    window.gradAudio.playFanfare();
    if (!window.celebrationEngine) return;
    window.celebrationEngine.burstConfetti(window.innerWidth * 0.2, window.innerHeight * 0.45, 45);
    window.celebrationEngine.burstConfetti(window.innerWidth * 0.8, window.innerHeight * 0.45, 45);
    window.celebrationEngine.launchFirework();
  });

  document.addEventListener("click", (e) => {
    if (currentScene !== 4) return;
    if (e.target.closest("button, input, form, .glass-card")) return;
    if (window.celebrationEngine) {
      window.celebrationEngine.burstConfetti(e.clientX, e.clientY, 28);
      window.celebrationEngine.launchFirework(e.clientX, e.clientY);
    }
  });

  document.getElementById("restart-btn").addEventListener("click", () => {
    scrollOpened = false;
    scrollBtn.classList.remove("open");
    letterFinished = false;
    capTossCount = 0;
    capCountEl.textContent = "0";
    renderMilestone(0);
    buildMedals();
    medalBadge.textContent = "✦ Toca una medalla";
    medalMessageText.textContent =
      "Cada insignia representa una de las razones por las que estoy tan orgulloso de verte graduar.";
    dreamFeedback.textContent = "";
    showScene(0);
  });
});
