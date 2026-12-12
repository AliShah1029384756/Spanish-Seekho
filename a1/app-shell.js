(() => {
  const labels = { roman: "Roman Urdu", urdu: "اردو", english: "English" };
  const valid = ["roman", "urdu", "english"];
  const shellCopy = {
    roman: { heading: "Reading preference", sub: "Lesson text is currently shown in Roman Urdu with Spanish and English support. This setting does not translate lesson content.", close: "Close", home: "Home", learn: "Learn", practice: "Practice", practiceA1: "Practice · A1", progress: "Progress", language: "Language" },
    urdu: { heading: "مطالعے کی ترجیح", sub: "اس وقت اسباق رومن اردو کے ساتھ ہسپانوی اور انگریزی معاونت میں ہیں۔ یہ ترتیب اسباق کا ترجمہ نہیں کرتی۔", close: "بند کریں", home: "گھر", learn: "سیکھیں", practice: "مشق", practiceA1: "مشق · A1", progress: "پیش رفت", language: "زبان" },
    english: { heading: "Reading preference", sub: "Lesson text is currently shown in Roman Urdu with Spanish and English support. This setting does not translate lesson content.", close: "Close", home: "Home", learn: "Learn", practice: "Practice", progress: "Progress", language: "Language" }
  };
  let language = localStorage.getItem("ss-language") || "roman";
  if (!valid.includes(language)) language = "roman";

  // Use one shared logo asset across every course, lesson, practice and footer brand.
  function normalizeBrandLogos() {
    document.querySelectorAll(".brand").forEach(brand => {
      if (brand.querySelector(".brand-logo")) return;
      const logo = document.createElement("img");
      logo.className = "brand-logo";
      logo.src = "../assets/logo-horizontal.svg";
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

  const desktopHeader = document.querySelector(".topbar");
  const desktopPath = location.pathname;
  const desktopInLaterLevel = /\/(?:a2|b1|b2|c1|c2)(\/|$)/.test(desktopPath);
  const desktopPracticeHref = desktopInLaterLevel ? "../a1/practice.html" : "practice.html";
  const desktopHomeHref = "../index.html";
  if (desktopHeader && !desktopHeader.querySelector(".desktop-nav")) {
    const desktopNav = document.createElement("nav");
    desktopNav.className = "desktop-nav";
    desktopNav.setAttribute("aria-label", "Main navigation");
    desktopNav.innerHTML =
      '<a href="' + desktopHomeHref + '" data-shell-copy="home">Home</a>' +
      '<a href="index.html" data-shell-copy="learn">Learn</a>' +
      '<a href="' + desktopPracticeHref + '" data-shell-copy="' + (desktopInLaterLevel ? "practiceA1" : "practice") + '">Practice</a>' +
      '<a href="' + desktopHomeHref + '#progress" data-shell-copy="progress">Progress</a>';
    const languageControl = desktopHeader.querySelector("#languageButton");
    desktopHeader.insertBefore(desktopNav, languageControl || null);
  }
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
      '<a class="' + (isPractice ? "active" : "") + '" href="' + practiceHref + '"' + (isPractice ? ' aria-current="page"' : "") + '><span aria-hidden="true">\u2726</span><small data-shell-copy="' + (inLaterLevel ? "practiceA1" : "practice") + '">Practice</small></a>' +
      '<a href="' + homeHref + '#progress"><span aria-hidden="true">\u25D4</span><small data-shell-copy="progress">Progress</small></a>' +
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


// Remember the most recently opened core lesson so Continue returns to the learner's actual place.
(() => {
  const match = location.pathname.match(/\/(a1|a2|b1|b2|c1|c2)\/lesson-(\d{2})\.html$/i);
  if (!match) return;
  const folders = { a1: "A1", a2: "A2", b1: "B1", b2: "B2", c1: "C1", c2: "C2" };
  const level = folders[match[1].toLowerCase()];
  if (!level) return;
  const lessonId = "lesson-" + match[2];
  try {
    localStorage.setItem("ss-last-lesson", JSON.stringify({ level, folder: match[1].toLowerCase(), lessonId, visitedAt: Date.now() }));
  } catch (_) {
    // Continue remains available through the existing saved-completion fallback.
  }
})();


// Add a compact three-step orientation bar to long lesson pages without hiding or rewriting content.
(() => {
  if (!/\/(?:a1|a2|b1|b2|c1|c2)\/lesson-\d+\.html$/i.test(location.pathname)) return;
  const wrap = document.querySelector(".lesson-wrap");
  const intro = wrap?.querySelector(".lesson-top");
  if (!wrap || !intro || wrap.querySelector(".lesson-stepbar")) return;
  const sections = Array.from(wrap.querySelectorAll("section.learning-box"));
  if (sections.length < 3) return;
  const learnTarget = sections[0];
  const quizNode = wrap.querySelector("#quiz, .quiz-area, #quizBox");
  const quizTarget = quizNode?.closest("section.learning-box") || sections[sections.length - 1];
  const listenTarget = sections.find((section, index) => index > 0 && section !== quizTarget && section.querySelector("[data-say], [data-speak]")) || sections.find((section, index) => index > 0 && section !== quizTarget) || sections[1];
  const targets = [learnTarget, listenTarget, quizTarget];
  if (new Set(targets).size !== 3) return;
  const ids = ["lesson-step-learn", "lesson-step-listen", "lesson-step-quiz"];
  targets.forEach((target, index) => { if (!target.id) target.id = ids[index]; });
  let language = "roman";
  try { language = localStorage.getItem("ss-language") || "roman"; } catch (_) {}
  const labels = language === "urdu"
    ? ["سیکھیں", "سنیں", "کوئز"]
    : language === "english"
      ? ["Learn", "Listen", "Quiz"]
      : ["Seekhein", "Sunein", "Quiz"];
  const nav = document.createElement("nav");
  nav.className = "lesson-stepbar";
  nav.setAttribute("aria-label", language === "urdu" ? "سبق کے مراحل" : "Lesson steps");
  nav.innerHTML = targets.map((target, index) =>
    '<a href="#' + target.id + '"' + (index === 0 ? ' aria-current="step"' : '') + '><span>' + (index + 1) + '</span><b>' + labels[index] + '</b></a>'
  ).join("");
  intro.insertAdjacentElement("afterend", nav);
  nav.addEventListener("click", event => {
    const link = event.target.closest("a[href^='#']");
    if (!link) return;
    nav.querySelectorAll("a").forEach(item => item.removeAttribute("aria-current"));
    link.setAttribute("aria-current", "step");
  });
})();
