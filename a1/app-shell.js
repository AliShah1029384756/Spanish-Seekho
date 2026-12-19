(() => {
  const labels = { roman: "Roman Urdu", urdu: "اردو", english: "English" };
  const valid = ["roman", "urdu", "english"];

  // Remember the most recently opened lesson without changing completion data.
  // This single key lets the homepage resume the learner's actual last activity.
  (() => {
    const match = location.pathname.match(/\/(a1|a2|b1|b2|c1|c2)\/lesson-(\d{2})\.html$/i);
    if (!match) return;
    const level = match[1].toUpperCase();
    const lesson = Number(match[2]);
    const totals = { A1: 25, A2: 23, B1: 24, B2: 24, C1: 24, C2: 24 };
    if (!totals[level] || lesson < 1 || lesson > totals[level]) return;
    const heading = document.querySelector("main h1");
    const title = heading ? heading.textContent.replace(/\s+/g, " ").trim().replace(/[.!?]+$/, "") : "";
    try {
      localStorage.setItem("ss-last-lesson", JSON.stringify({ level, lesson, title }));
    } catch (_) {
      // Continue to work normally if storage is unavailable or full.
    }
  })();
  const shellCopy = {
    roman: { heading: "Reading preference", sub: "Lesson text is currently shown in Roman Urdu with Spanish and English support. This setting does not translate lesson content.", close: "Close", home: "Home", learn: "Learn", practice: "Practice", progress: "Progress", language: "Language" },
    urdu: { heading: "مطالعے کی ترجیح", sub: "اس وقت اسباق رومن اردو کے ساتھ ہسپانوی اور انگریزی معاونت میں ہیں۔ یہ ترتیب اسباق کا ترجمہ نہیں کرتی۔", close: "بند کریں", home: "گھر", learn: "سیکھیں", practice: "مشق", progress: "پیش رفت", language: "زبان" },
    english: { heading: "Reading preference", sub: "Lesson text is currently shown in Roman Urdu with Spanish and English support. This setting does not translate lesson content.", close: "Close", home: "Home", learn: "Learn", practice: "Practice", progress: "Progress", language: "Language" }
  };
  let language = localStorage.getItem("ss-language") || "roman";
  if (!valid.includes(language)) language = "roman";

  // Use one shared logo asset across every course, lesson, practice and footer brand.
  function normalizeBrandLogos() {
    document.querySelectorAll(".brand").forEach(brand => {
      const existing = brand.querySelector(".brand-logo");
      if (existing) {
        existing.src = "../assets/1797645856825.png";
        existing.alt = "Spanish Seekho";
        return;
      }
      const logo = document.createElement("img");
      logo.className = "brand-logo";
      logo.src = "../assets/1797645856825.png";
      logo.alt = "Spanish Seekho";
      brand.setAttribute("aria-label", "Spanish Seekho home");
      brand.replaceChildren(logo);
    });
  }
  normalizeBrandLogos();

  function applyLanguage() {
    const copy = shellCopy[language] || shellCopy.roman;
    // Keep the page's reading flow left-to-right. Urdu passages already carry
    // their own lang="ur" and dir="rtl" attributes; flipping the whole lesson
    // also reverses Spanish and Roman Urdu learning content.
    document.documentElement.lang = language === "urdu" ? "ur" : language === "roman" ? "ur-Latn" : "en";
    document.documentElement.dir = "ltr";
    document.body.dir = "ltr";
    document.querySelectorAll(".es").forEach(el => {
      if (!el.hasAttribute("lang")) el.setAttribute("lang", "es");
    });
    document.querySelectorAll(".urdu-text").forEach(el => {
      el.setAttribute("lang", "ur");
      el.setAttribute("dir", "rtl");
    });
    const button = document.getElementById("languageButton");
    if (button) button.textContent = labels[language] + " ▾";
    document.querySelectorAll("[data-language-choice]").forEach(choice => {
      choice.setAttribute("aria-pressed", String(choice.dataset.languageChoice === language));
    });
    document.querySelectorAll("[data-shell-copy]").forEach(el => {
      const key = el.dataset.shellCopy;
      if (copy[key]) el.textContent = copy[key];
    });
    if (typeof window.ssRefreshLessonSteps === "function") window.ssRefreshLessonSteps(language);
    if (typeof window.ssRefreshLessonQuiz === "function") window.ssRefreshLessonQuiz(language);
  }

  function openPicker() {
    let dialog = document.getElementById("languageDialog");
    if (!dialog) {
      dialog = document.createElement("dialog");
      dialog.id = "languageDialog";
      dialog.className = "language-dialog";
      dialog.innerHTML =
        '<form method="dialog" class="language-sheet"><div class="sheet-handle"></div><div class="sheet-heading"><div><span class="eyebrow">LANGUAGE / \u0632\u0628\u0627\u0646</span><h2 data-shell-copy="heading">Reading preference</h2><p data-shell-copy="sub">Lesson text is currently shown in Roman Urdu with Spanish and English support. This setting does not translate lesson content.</p></div><button class="sheet-close" aria-label="Close">\u00D7</button></div><div class="language-options"><button type="button" data-language-choice="roman"><span>Roman Urdu</span><small>Roman Urdu layout</small><b>\u2713</b></button><button type="button" data-language-choice="urdu"><span lang="ur" dir="rtl">\u0627\u0631\u062F\u0648</span><small>\u0627\u0631\u062F\u0648 \u06A9\u06CC \u0633\u0645\u062A \u0645\u06CC\u06BA \u0635\u0641\u062D\u06C1</small><b>\u2713</b></button><button type="button" data-language-choice="english"><span>English</span><small>Left-to-right layout</small><b>\u2713</b></button></div></form>';
      document.body.append(dialog);
      dialog.addEventListener("click", event => {
        if (event.target === dialog) dialog.close();
        const choice = event.target.closest("[data-language-choice]");
        if (!choice) return;
        language = choice.dataset.languageChoice;
        localStorage.setItem("ss-language", language);
        applyLanguage();
        dialog.close();
      });
    }
    applyLanguage();
    dialog.showModal();
  }

  const languageButton = document.getElementById("languageButton");
  if (languageButton) languageButton.addEventListener("click", openPicker);
  applyLanguage();

  if (!document.querySelector(".mobile-nav")) {
    const inB1 = /\/b1(\/|$)/.test(location.pathname);
    const inLaterLevel = /\/(?:a2|b1|b2|c1|c2)(\/|$)/.test(location.pathname);
    const levelIndexPrefix = "";
    const practiceHref = inLaterLevel ? "../a1/practice.html" : "practice.html";
    const homeHref = "../index.html";
    const path = location.pathname;
    const isLesson = /lesson-\d+\.html$/.test(path);
    const isPractice = /practice\.html$/.test(path);
    const nav = document.createElement("nav");
    nav.className = "mobile-nav";
    nav.setAttribute("aria-label", "Main navigation");
    nav.innerHTML =
      '<a href="' + homeHref + '"><span aria-hidden="true">\u2302</span><small data-shell-copy="home">Home</small></a>' +
      '<a class="' + (!isLesson && !isPractice ? "active" : "") + '" href="' + levelIndexPrefix + 'index.html"' + (!isLesson && !isPractice ? ' aria-current="page"' : "") + '><span aria-hidden="true">\u25A4</span><small data-shell-copy="learn">Learn</small></a>' +
      '<a class="' + (isPractice ? "active" : "") + '" href="' + practiceHref + '"' + (isPractice ? ' aria-current="page"' : "") + '><span aria-hidden="true">\u2726</span><small data-shell-copy="practice">Practice</small></a>' +
      '<a href="' + levelIndexPrefix + 'index.html#progressText"><span aria-hidden="true">\u25D4</span><small data-shell-copy="progress">Progress</small></a>' +
      '<button type="button" id="navLanguage"><span aria-hidden="true">\u6587</span><small data-shell-copy="language">Language</small></button>';
    document.body.append(nav);
    document.getElementById("navLanguage").addEventListener("click", openPicker);
  }
  // Apply the saved preference after the mobile navigation has been created.
  applyLanguage();

  let spanishVoice = null;
  let voicesReady = false;

  function pickSpanishVoice() {
    if (!("speechSynthesis" in window)) return null;
    const voices = speechSynthesis.getVoices() || [];
    if (!voices.length) return null;
    const prefer = [
      v => /es-ES/i.test(v.lang) && /google|microsoft|sabina|jorge|enrique|monica|paulina/i.test(v.name),
      v => /es-ES/i.test(v.lang),
      v => /^es[-_]/i.test(v.lang) && /google|microsoft/i.test(v.name),
      v => /^es[-_]/i.test(v.lang),
      v => /spanish/i.test(v.name)
    ];
    for (const test of prefer) {
      const found = voices.find(test);
      if (found) return found;
    }
    return null;
  }

  function refreshVoices() {
    spanishVoice = pickSpanishVoice();
    voicesReady = !!(speechSynthesis.getVoices() || []).length;
  }

  if ("speechSynthesis" in window) {
    refreshVoices();
    speechSynthesis.addEventListener("voiceschanged", refreshVoices);
    setTimeout(refreshVoices, 250);
    setTimeout(refreshVoices, 1000);
  }

  function speakSpanish(text, btn) {
    if (!text || !String(text).trim()) return;
    if (!("speechSynthesis" in window)) {
      alert("Is browser mein speech support nahi hai. Chrome / Edge try karein, ya device Settings \u2192 Language mein Spanish voice install karein.");
      return;
    }
    refreshVoices();
    try { speechSynthesis.cancel(); } catch (e) {}
    const utter = new SpeechSynthesisUtterance(String(text).trim());
    utter.lang = spanishVoice && spanishVoice.lang ? spanishVoice.lang : "es-ES";
    utter.rate = 0.85;
    utter.pitch = 1;
    if (spanishVoice) utter.voice = spanishVoice;
    if (btn) {
      btn.classList.add("speaking");
      btn.setAttribute("aria-busy", "true");
      const clear = () => { btn.classList.remove("speaking"); btn.removeAttribute("aria-busy"); };
      utter.onend = clear;
      utter.onerror = clear;
    }
    const run = () => {
      try { speechSynthesis.speak(utter); }
      catch (err) {
        if (btn) { btn.classList.remove("speaking"); btn.removeAttribute("aria-busy"); }
        alert("Audio play nahi ho saka. Device par Spanish voice install karein.");
      }
    };
    if (!voicesReady) {
      setTimeout(() => {
        refreshVoices();
        if (spanishVoice) utter.voice = spanishVoice;
        if (spanishVoice && spanishVoice.lang) utter.lang = spanishVoice.lang;
        run();
      }, 150);
    } else {
      setTimeout(run, 40);
    }
  }

  document.addEventListener("click", event => {
    const btn = event.target.closest("[data-say]");
    if (!btn) return;
    event.preventDefault();
    speakSpanish(btn.getAttribute("data-say"), btn);
  }, true);

  if (!document.getElementById("ss-speak-style")) {
    const style = document.createElement("style");
    style.id = "ss-speak-style";
    style.textContent = ".speak.speaking,.speak[aria-busy=true]{opacity:.7;outline:2px solid #c4a574;outline-offset:2px}button.speak.speaking::after{content:' \u2026'}";
    document.head.append(style);
  }

  window.ssSpeakSpanish = speakSpanish;
})();

// Give dynamically rendered multiple-choice quiz buttons an accessible group
// name and expose the selected answer state to assistive technology.
(() => {
  document.querySelectorAll(".quiz-options").forEach((group, index) => {
    const question = group.closest(".quiz-question")?.querySelector("b, strong, h2, h3");
    if (question) {
      if (!question.id) question.id = "ss-quiz-question-" + index;
      group.setAttribute("role", "group");
      group.setAttribute("aria-labelledby", question.id);
    }
    group.querySelectorAll('button[data-q][data-a]').forEach(button => {
      if (!button.hasAttribute("aria-pressed")) button.setAttribute("aria-pressed", "false");
    });
  });
  document.addEventListener("click", event => {
    const button = event.target.closest('.quiz-options button[data-q][data-a]');
    if (!button) return;
    const group = button.closest(".quiz-options");
    if (!group) return;
    group.querySelectorAll('button[data-q="' + button.dataset.q + '"]').forEach(option => {
      option.setAttribute("aria-pressed", String(option === button));
    });
  }, true);
})();

(() => {
  // Shuffle displayed answer buttons without changing their original data-a answer keys.
  // This reduces predictable correct-option positions across every lesson using the shared shell.
  document.querySelectorAll(".quiz-options").forEach(group => {
    if (group.dataset.optionOrderShuffled === "true") return;
    const buttons = Array.from(group.querySelectorAll('button[data-q][data-a]'));
    for (let i = buttons.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [buttons[i], buttons[j]] = [buttons[j], buttons[i]];
    }
    buttons.forEach(button => group.appendChild(button));
    group.dataset.optionOrderShuffled = "true";
  });
})();

(() => {
  const finish = document.getElementById("finishQuiz");
  if (!finish) return;
  finish.addEventListener("click", () => {
    if (document.getElementById("retryQuiz")) return;
    const retry = document.createElement("button");
    retry.type = "button";
    retry.id = "retryQuiz";
    retry.className = "primary-btn";
    retry.textContent = "Try again \u21BB";
    retry.addEventListener("click", () => location.reload());
    finish.insertAdjacentElement("afterend", retry);
  });
})();


// Safely record a completed lesson/activity without destroying unreadable saved data.
// Returns true only when the completion is confirmed written to localStorage.
(() => {
  window.ssSaveProgress = function (key, id) {
    if (typeof key !== "string" || typeof id !== "string" || !key || !id) return false;
    try {
      const raw = localStorage.getItem(key);
      const parsed = raw === null ? [] : JSON.parse(raw);
      if (!Array.isArray(parsed)) { alert("Progress could not be saved because existing progress data is unreadable. Your saved data was left unchanged."); return false; }
      if (!parsed.includes(id)) parsed.push(id);
      localStorage.setItem(key, JSON.stringify(parsed));
      return true;
    } catch (error) {
      alert("Progress could not be saved on this device. Your existing saved data was left unchanged.");
      return false;
    }
  };
})();


// Show lesson completion and the next suggested lesson on every level index.
// Reads the existing per-level keys only; never migrates, clears or rewrites progress.
(() => {
  const match = location.pathname.match(/(?:^|\/)(a1|a2|b1|b2|c1|c2)(?:\/index\.html|\/)?$/i);
  if (!match) return;

  const level = match[1].toLowerCase();
  let saved;
  try {
    saved = JSON.parse(localStorage.getItem("ss-" + level + "-done") || "[]");
  } catch (_) {
    return;
  }
  if (!Array.isArray(saved)) return;

  const completed = new Set(saved.filter(value => typeof value === "string"));
  const cards = Array.from(document.querySelectorAll("a.unit-card[href]"))
    .map(card => {
      const match = card.getAttribute("href").match(/lesson-(\d+)\.html(?:[?#]|$)/i);
      if (!match) return null;
      const id = "lesson-" + String(Number(match[1])).padStart(2, "0");
      return { card, id };
    })
    .filter(Boolean);

  let nextCard = null;
  cards.forEach(({ card, id }) => {
    const state = card.querySelector(".unit-state");
    if (completed.has(id)) {
      card.classList.add("is-complete");
      if (state) state.textContent = "Mukammal ✓ · Dobara dekhein";
      card.setAttribute("data-lesson-status", "completed");
    } else if (!nextCard) {
      nextCard = card;
    }
  });

  if (nextCard) {
    nextCard.classList.add("is-next");
    nextCard.setAttribute("aria-current", "step");
    nextCard.setAttribute("data-lesson-status", "next");
    const state = nextCard.querySelector(".unit-state");
    if (state) state.textContent = "Agla lesson →";
  }
})();


// Add a small, sticky lesson-position bar without moving or rewriting lesson content.
(() => {
  if (!/\/(?:a1|a2|b1|b2|c1|c2)\/lesson-\d+\.html$/i.test(location.pathname)) return;
  if (document.querySelector(".lesson-stepbar")) return;

  const main = document.querySelector(".lesson-wrap") || document.querySelector("main");
  if (!main) return;
  const top = main.querySelector(".lesson-top");
  const boxes = Array.from(main.querySelectorAll(".learning-box"));
  const learnTarget = boxes.find(box => box.querySelector(".phrase-list, .phrase")) || boxes[0];
  const audioButton = main.querySelector("button[data-say]");
  const listenTarget = audioButton ? (audioButton.closest(".phrase") || audioButton) : null;
  const quizNode = main.querySelector("#quiz, .quiz-area, #finishQuiz");
  const quizTarget = quizNode ? (quizNode.closest(".learning-box") || quizNode.closest("section") || quizNode) : null;
  if (!learnTarget || !quizTarget) return;

  const targetId = (element, id) => {
    if (!element.id) element.id = id;
    return element.id;
  };
  const steps = [
    { key: "learn", target: learnTarget, id: targetId(learnTarget, "ss-step-learn") }
  ];
  if (listenTarget) steps.push({ key: "listen", target: listenTarget, id: targetId(listenTarget, "ss-step-listen") });
  if (quizTarget !== learnTarget && (!listenTarget || quizTarget !== listenTarget)) {
    steps.push({ key: "quiz", target: quizTarget, id: targetId(quizTarget, "ss-step-quiz") });
  }
  if (steps.length < 2) return;

  const nav = document.createElement("nav");
  nav.className = "lesson-stepbar";
  nav.setAttribute("aria-label", "Lesson steps");
  const links = {};
  steps.forEach((step, index) => {
    const link = document.createElement("a");
    link.href = "#" + step.id;
    link.dataset.step = step.key;
    const number = document.createElement("span");
    number.textContent = String(index + 1);
    const label = document.createElement("b");
    link.append(number, label);
    nav.append(link);
    links[step.key] = { link, label };
  });
  if (top) top.insertAdjacentElement("afterend", nav);
  else main.prepend(nav);

  const labels = {
    roman: { learn: "Seekhein", listen: "Sunein", quiz: "Quiz" },
    urdu: { learn: "سیکھیں", listen: "سنیں", quiz: "کوئز" },
    english: { learn: "Learn", listen: "Listen", quiz: "Quiz" }
  };
  window.ssRefreshLessonSteps = function (language) {
    const words = labels[language] || labels.roman;
    steps.forEach(step => {
      if (links[step.key]) links[step.key].label.textContent = words[step.key];
    });
  };
  let preferredLanguage = "roman";
  try { preferredLanguage = localStorage.getItem("ss-language") || "roman"; } catch (_) {}
  window.ssRefreshLessonSteps(preferredLanguage);

  function updateActiveStep() {
    const threshold = Math.min(window.innerHeight * 0.42, 320);
    let active = steps[0].key;
    steps.forEach(step => {
      if (step.target.getBoundingClientRect().top <= threshold) active = step.key;
    });
    steps.forEach(step => {
      const link = links[step.key].link;
      if (step.key === active) link.setAttribute("aria-current", "step");
      else link.removeAttribute("aria-current");
    });
  }
  window.addEventListener("scroll", updateActiveStep, { passive: true });
  window.addEventListener("resize", updateActiveStep);
  updateActiveStep();
})();
