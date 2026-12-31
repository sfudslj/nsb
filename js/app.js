/* =========================================================
   BowlLab Main Application Controller
   ========================================================= */

(function () {
  const DATA = window.BOWLLAB_DATA;
  const Adaptive = window.BowlLabAdaptive;
  const Labs = window.BowlLabLabs;

  // Runtime session state
  const session = {
    view: 'home',
    topicFilter: null,
    currentQ: null,
    currentReason: '',
    isBonus: false,
    pendingBonusSubject: null,
    answered: false,
    usedHint: false,
    lastAnswerWasCorrect: false,
    lastPointsDelta: 0,
    score: 0,
    answeredCount: 0,
    correctCount: 0,
    suggestedLessonTopicId: null,

    // Buzzer runtime state
    buzzPhase: 'idle', // idle | reading | waiting_buzz | buzzed | bonus | done
    wasInterrupt: false,
    streamTimer: null,
    countdownTimer: null,
    timeRemaining: 0,
    timeTotal: 5,
    words: [],
    wordIndex: 0,

    // Learn Lab state
    learnSubjectFilter: 'all',
    activeLessonId: 'phys-forces'
  };

  const SPEED_MS = { slow: 250, normal: 155, fast: 95 };
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  let toastTimer = null;
  function showToast(msg) {
    const el = $('#toast');
    el.textContent = msg;
    el.classList.remove('hidden');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.add('hidden'), 2600);
  }

  /* ==================== THEME & NAVIGATION ==================== */
  function applyTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    $('#theme-icon').textContent = theme === 'dark' ? '☀' : '☾';
  }

  function switchView(viewName) {
    stopBuzzerTimers();
    session.view = viewName;
    $$('.view').forEach(v => v.classList.toggle('active', v.id === `view-${viewName}`));
    $$('.nav-tab').forEach(t => t.classList.toggle('active', t.dataset.view === viewName));

    if (viewName === 'home') renderHome();
    if (viewName === 'practice') {
      renderPracticeSidebar();
      syncPracticeChrome();
      if (!session.currentQ || !isQuestionInActiveScope(session.currentQ)) {
        loadNextQuestion();
      } else if (Adaptive.getState().mode === 'buzzer' && !session.answered && session.buzzPhase === 'idle') {
        startCurrentQuestionPresentation();
      }
    }
    if (viewName === 'learn') renderLearnLab();
    if (viewName === 'progress') renderProgress();

    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function isQuestionInActiveScope(q) {
    if (!q) return false;
    if (session.topicFilter) return q.topic === session.topicFilter;
    return Adaptive.getState().selectedSubjects.includes(q.subject);
  }

  function updateHeaderStats() {
    const st = Adaptive.getState();
    $('#hdr-streak').textContent = st.totals.streak;
    $('#hdr-points').textContent = st.totals.points;
    $('#practice-subj-count').textContent = st.selectedSubjects.length;
  }

  /* ==================== HOME / SETUP VIEW ==================== */
  function renderSubjectCards(containerEl) {
    const st = Adaptive.getState();
    const order = ['physical', 'biology', 'earth', 'energy'];

    containerEl.innerHTML = order.map(id => {
      const subj = DATA.subjects[id];
      const selected = st.selectedSubjects.includes(id);
      const topics = Object.values(DATA.topics).filter(t => t.subject === id);
      const qCount = DATA.questions.filter(q => q.subject === id).length;
      const mastery = Adaptive.getOverallMastery([id]);
      const labCount = topics.filter(t => t.hasLab).length;

      return `
        <button type="button" class="subject-card ${selected ? 'selected' : ''}" data-subject="${id}">
          <div class="subj-top">
            <span class="subj-icon ${id}">${subj.icon}</span>
            <span class="subj-check" aria-hidden="true">✓</span>
          </div>
          <div>
            <div class="subj-title">${subj.name}</div>
            <span class="depth-pill ${subj.depth}" style="margin-top:0.25rem;">${subj.depthLabel}</span>
          </div>
          <p class="subj-desc">${subj.description}</p>
          <div class="subj-footer">
            <span>${qCount} Qs${labCount ? ` • ${labCount} Labs` : ''}</span>
            <span class="mono">${mastery}% mastery</span>
          </div>
        </button>
      `;
    }).join('');

    containerEl.querySelectorAll('.subject-card').forEach(card => {
      card.addEventListener('click', () => {
        const res = Adaptive.toggleSubject(card.dataset.subject);
        if (!res.ok && res.message) {
          showToast(res.message);
          return;
        }
        renderHome();
        if (!$('#subject-modal').classList.contains('hidden')) {
          renderSubjectCards($('#modal-subject-grid'));
        }
        updateHeaderStats();
      });
    });
  }

  function renderHome() {
    const st = Adaptive.getState();
    updateHeaderStats();
    $('#subject-count-badge').textContent = `${st.selectedSubjects.length} of 4 active`;
    renderSubjectCards($('#subject-selector-grid'));

    // Mode & settings sync
    $$('#mode-selector .mode-card').forEach(c => {
      c.classList.toggle('selected', c.dataset.mode === st.mode);
    });
    $('#opt-auto-teach').checked = st.settings.autoTeach;
    $('#opt-interrupt-penalty').checked = st.settings.interruptPenalty;
    $('#opt-include-short').checked = st.settings.includeShort;

    // Hero Readiness Panel
    const overall = Adaptive.getOverallMastery();
    const tierLabel = overall >= 82 ? 'Nationals Ready' : (overall >= 62 ? 'Regional Contender' : 'Foundations Builder');
    const acc = st.totals.answered > 0 ? Math.round((st.totals.correct / st.totals.answered) * 100) + '%' : '—';
    const rec = Adaptive.getRecommendedTopic();

    $('#home-readiness-panel').innerHTML = `
      <div class="readiness-top">
        <div>
          <span class="small muted" style="font-weight:600;">Your Adaptive Level</span>
          <div class="readiness-tier">${tierLabel}</div>
        </div>
        <span class="count-badge">${overall}% mastery</span>
      </div>
      <div class="readiness-stats">
        <div class="r-stat">
          <span class="r-stat-val">${st.totals.answered}</span>
          <span class="r-stat-lbl">Answered</span>
        </div>
        <div class="r-stat">
          <span class="r-stat-val">${acc}</span>
          <span class="r-stat-lbl">Accuracy</span>
        </div>
        <div class="r-stat">
          <span class="r-stat-val">${st.reviewQueue.length}</span>
          <span class="r-stat-lbl">Due Review</span>
        </div>
      </div>
      ${rec ? `
        <div class="recommended-box">
          <div>
            <div class="small muted" style="font-weight:600;">Recommended Next</div>
            <div style="font-weight:700; font-size:0.93rem;">${rec.shortName}</div>
          </div>
          <button type="button" class="btn btn-sm btn-primary" id="btn-rec-study">
            ${rec.hasLab ? 'Open Lab' : 'Study'}
          </button>
        </div>
      ` : ''}
    `;

    const recBtn = $('#btn-rec-study');
    if (recBtn && rec) {
      recBtn.addEventListener('click', () => openLesson(rec.id));
    }
  }

  /* ==================== PRACTICE / BUZZER ARENA ==================== */
  function syncPracticeChrome() {
    const st = Adaptive.getState();
    $$('[data-switch-mode]').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.switchMode === st.mode);
    });
    $$('.speed-chip').forEach(btn => {
      btn.classList.toggle('active', btn.dataset.speed === st.settings.readSpeed);
    });

    renderAdaptiveLadderHud();

    const pill = $('#active-topic-filter-pill');
    if (session.topicFilter && DATA.topics[session.topicFilter]) {
      pill.classList.remove('hidden');
      $('#active-topic-filter-text').textContent = `Focus: ${DATA.topics[session.topicFilter].shortName}`;
    } else {
      pill.classList.add('hidden');
    }

    $('#sess-score').textContent = `${session.score} pts`;
    $('#sess-acc').textContent = session.answeredCount > 0
      ? `${Math.round((session.correctCount / session.answeredCount) * 100)}%`
      : '—';
    updateHeaderStats();
  }

  function renderAdaptiveLadderHud() {
    const st = Adaptive.getState();
    const hud = $('#adaptive-ladder-hud');
    if (!hud) return;

    const isAdaptive = st.mode === 'adaptive';
    hud.classList.toggle('hidden', !isAdaptive);
    if (!isAdaptive) return;

    const ladder = st.adaptiveLadder;
    const meta = Adaptive.getLevelMeta(ladder.level);
    $('#hud-level-pill').textContent = `Level ${ladder.level} / 5 • ${meta.name}`;
    $('#hud-level-note').textContent = ladder.lastNote;

    const deltaEl = $('#hud-delta-badge');
    if (ladder.lastDelta > 0) {
      deltaEl.textContent = '▲ LEVEL UP!';
      deltaEl.className = 'adaptive-delta-badge up';
    } else if (ladder.lastDelta < 0) {
      deltaEl.textContent = '▼ EASED DOWN';
      deltaEl.className = 'adaptive-delta-badge down';
    } else {
      deltaEl.className = 'adaptive-delta-badge hidden';
    }

    const stepsEl = $('#hud-ladder-steps');
    stepsEl.innerHTML = [1, 2, 3, 4, 5].map(lv => {
      const m = Adaptive.getLevelMeta(lv);
      const cls = lv === ladder.level ? 'current' : (lv < ladder.level ? 'passed' : '');
      return `
        <button type="button" class="ladder-step ${cls}" data-set-lv="${lv}" title="Click to jump to Level ${lv} (${m.name}): ${m.desc}">
          <span class="ladder-step-num">Lv ${lv}</span>
          <span class="ladder-step-lbl">${m.name}</span>
        </button>
      `;
    }).join('');

    stepsEl.querySelectorAll('[data-set-lv]').forEach(btn => {
      btn.addEventListener('click', () => {
        const targetLv = Number(btn.dataset.setLv);
        if (targetLv === Adaptive.getState().adaptiveLadder.level) return;
        Adaptive.setAdaptiveLevel(targetLv);
        showToast(`Adaptive difficulty set to Level ${targetLv} (${Adaptive.getLevelMeta(targetLv).name})`);
        loadNextQuestion();
      });
    });

    const pipsEl = $('#hud-trajectory-pips');
    if (!ladder.history.length) {
      pipsEl.innerHTML = '<span class="small muted">Answer questions to watch difficulty adapt in real time</span>';
    } else {
      pipsEl.innerHTML = ladder.history.map(item => {
        const arrow = item.delta > 0 ? '▲' : (item.delta < 0 ? '▼' : '');
        return `<span class="traj-pip ${item.correct ? 'ok' : 'miss'}" title="${item.topicShort} (Level ${item.level})">${item.correct ? '✓' : '✕'} L${item.level}${arrow}</span>`;
      }).join('');
    }
  }

  function renderPracticeSidebar() {
    const st = Adaptive.getState();
    const overall = Adaptive.getOverallMastery();
    const circumference = 2 * Math.PI * 42;
    const offset = circumference * (1 - overall / 100);

    $('#sidebar-gauge-fg').style.strokeDashoffset = offset.toFixed(1);
    $('#sidebar-mastery-pct').textContent = `${overall}%`;

    let tierTitle = 'Foundations';
    let tip = 'Focus on clean concepts and buzzword cues to advance to Regional difficulty.';
    if (overall >= 82) {
      tierTitle = 'Nationals Tier';
      tip = 'Strong mastery! Try Buzzer Match mode at Fast speed with interrupt penalties.';
    } else if (overall >= 62) {
      tierTitle = 'Regional Tier';
      tip = 'You\'re leveling up! Use the Learn Lab on any topic below 60% to close gaps quickly.';
    }
    $('#sidebar-tier-name').textContent = tierTitle;
    $('#sidebar-coach-tip').textContent = tip;

    const activeTopics = Object.values(DATA.topics).filter(t => st.selectedSubjects.includes(t.subject));
    $('#sidebar-topic-list').innerHTML = activeTopics.map(t => {
      const ts = st.topicStats[t.id] || { mastery: 50, tier: 1 };
      const isFocused = session.topicFilter === t.id;
      return `
        <button type="button" class="topic-row-btn ${isFocused ? 'active' : ''}" data-focus-topic="${t.id}">
          <div class="topic-row-top">
            <span>${t.shortName}</span>
            <span class="mono">${ts.mastery}%</span>
          </div>
          <div class="mini-bar">
            <div class="mini-bar-fill ${t.subject}" style="width:${ts.mastery}%"></div>
          </div>
        </button>
      `;
    }).join('');

    $$('[data-focus-topic]').forEach(btn => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.focusTopic;
        session.topicFilter = session.topicFilter === tid ? null : tid;
        session.pendingBonusSubject = null;
        loadNextQuestion();
      });
    });
  }

  function stopBuzzerTimers() {
    if (session.streamTimer) {
      clearInterval(session.streamTimer);
      session.streamTimer = null;
    }
    if (session.countdownTimer) {
      clearInterval(session.countdownTimer);
      session.countdownTimer = null;
    }
  }

  function loadNextQuestion() {
    stopBuzzerTimers();
    const st = Adaptive.getState();

    // Check if we unlocked a 10-point Bonus question in Buzzer Mode!
    const isBonus = st.mode === 'buzzer' && !!session.pendingBonusSubject;
    const bonusSubj = session.pendingBonusSubject;
    session.pendingBonusSubject = null;

    const pick = Adaptive.selectNextQuestion({
      topicFilter: isBonus ? null : session.topicFilter,
      lastQuestionId: session.currentQ ? session.currentQ.id : null,
      isBonus,
      bonusSubject: bonusSubj
    });

    if (!pick) {
      $('#q-stem').textContent = 'No questions found for the current filters. Try selecting another subject!';
      return;
    }

    session.currentQ = pick.question;
    session.currentReason = pick.reason;
    session.isBonus = isBonus;
    session.answered = false;
    session.usedHint = false;
    session.wasInterrupt = false;
    session.buzzPhase = 'idle';

    startCurrentQuestionPresentation();
  }

  function startCurrentQuestionPresentation() {
    stopBuzzerTimers();
    const q = session.currentQ;
    const st = Adaptive.getState();
    const topic = DATA.topics[q.topic];
    const subj = DATA.subjects[q.subject];
    const topicSt = st.topicStats[q.topic] || { mastery: 50, tier: 1 };

    // Meta badges
    const roundBadge = $('#q-round-badge');
    if (session.isBonus) {
      roundBadge.textContent = 'BONUS • 10 PTS';
      roundBadge.className = 'q-round-badge bonus';
    } else {
      roundBadge.textContent = 'TOSS-UP • 4 PTS';
      roundBadge.className = 'q-round-badge tossup';
    }

    const subjBadge = $('#q-subject-badge');
    subjBadge.textContent = subj.shortName;
    subjBadge.className = `q-subject-badge ${q.subject}`;

    $('#q-topic-badge').textContent = topic.shortName;
    if (st.mode === 'adaptive') {
      const qLv = Adaptive.getQuestionLevel(q);
      $('#q-diff-badge').textContent = `Level ${qLv} • ${Adaptive.getLevelMeta(qLv).name}`;
    } else {
      $('#q-diff-badge').textContent = Adaptive.getTierName(q.difficulty);
    }
    const srcBadge = $('#q-source-badge');
    if (srcBadge) {
      if (q.source) {
        srcBadge.textContent = q.source;
        srcBadge.classList.remove('hidden');
      } else {
        srcBadge.classList.add('hidden');
      }
    }
    $('#q-adaptive-reason').textContent = session.currentReason;
    $('#q-format-tag').textContent = q.format === 'mc' ? 'Multiple Choice (W, X, Y, Z)' : 'Short Answer';
    $('#q-topic-mastery').textContent = `Topic Mastery: ${topicSt.mastery}%`;

    const bmBtn = $('#btn-bookmark-q');
    bmBtn.textContent = Adaptive.isBookmarked(q.id) ? '★' : '☆';
    bmBtn.style.color = Adaptive.isBookmarked(q.id) ? 'var(--earth)' : '';

    // Hide feedback & hint
    $('#feedback-panel').classList.add('hidden');
    $('#hint-box').classList.add('hidden');
    $('#hint-box').textContent = '';
    $('#btn-override-correct').classList.add('hidden');
    $('#short-answer-input').value = '';
    $('#short-answer-input').disabled = false;
    $('#btn-submit-short').disabled = false;

    renderAnswerInputs(q);
    syncPracticeChrome();
    renderPracticeSidebar();

    if (st.mode === 'coach' || st.mode === 'adaptive') {
      // Adaptive Difficulty & Guided Coach Modes: full question & inputs visible immediately
      $('#buzzer-hud').classList.add('hidden');
      $('#buzzer-action-area').classList.add('hidden');
      $('#hint-row').classList.remove('hidden');
      $('#q-stem').textContent = q.stem;
      showAnswerInputs(q, true);
      if (q.format === 'sa') $('#short-answer-input').focus();
    } else {
      // Buzzer Mode!
      $('#hint-row').classList.add('hidden');
      $('#buzzer-hud').classList.remove('hidden');

      if (session.isBonus) {
        // Bonus round: full stem immediately, 20-second timer, no buzz needed!
        session.buzzPhase = 'bonus';
        $('#buzzer-action-area').classList.add('hidden');
        $('#q-stem').textContent = q.stem;
        showAnswerInputs(q, true);
        $('#buzzer-state-label').textContent = 'BONUS ROUND! Answer within 20 seconds for +10 pts!';
        startCountdown(20, () => handleTimeout());
        if (q.format === 'sa') $('#short-answer-input').focus();
      } else {
        // Toss-up round: stream question word-by-word!
        session.buzzPhase = 'reading';
        showAnswerInputs(q, false);
        $('#buzzer-action-area').classList.remove('hidden');
        $('#buzzer-state-label').textContent = 'Moderator reading... Press SPACE or click BUZZ IN!';
        $('#buzzer-timer-text').textContent = 'LIVE';
        $('#buzzer-timer-text').classList.remove('urgent');
        $('#buzzer-timer-fill').style.width = '100%';
        $('#buzzer-timer-fill').classList.remove('urgent');

        startWordStream(q);
      }
    }
  }

  function renderAnswerInputs(q) {
    const grid = $('#choices-grid');
    if (q.format === 'mc') {
      grid.innerHTML = ['W', 'X', 'Y', 'Z'].map(letter => `
        <button type="button" class="choice-btn" data-choice="${letter}">
          <span class="choice-letter">${letter}</span>
          <span>${q.choices[letter]}</span>
        </button>
      `).join('');

      grid.querySelectorAll('.choice-btn').forEach(btn => {
        btn.addEventListener('click', () => handleAnswerSubmit(btn.dataset.choice));
      });
    } else {
      grid.innerHTML = '';
    }
  }

  function showAnswerInputs(q, visible) {
    if (q.format === 'mc') {
      $('#choices-grid').classList.toggle('hidden', !visible);
      $('#short-answer-form').classList.add('hidden');
    } else {
      $('#choices-grid').classList.add('hidden');
      $('#short-answer-form').classList.toggle('hidden', !visible);
    }
  }

  function startWordStream(q) {
    let fullText = q.stem;
    if (q.format === 'mc') {
      fullText += `  W) ${q.choices.W}   X) ${q.choices.X}   Y) ${q.choices.Y}   Z) ${q.choices.Z}`;
    }
    session.words = fullText.split(/\s+/);
    session.wordIndex = 0;
    $('#q-stem').innerHTML = '<span class="stream-cursor"></span>';

    const speed = SPEED_MS[Adaptive.getState().settings.readSpeed] || 155;
    session.streamTimer = setInterval(() => {
      session.wordIndex++;
      const shown = session.words.slice(0, session.wordIndex).join(' ');
      if (session.wordIndex >= session.words.length) {
        clearInterval(session.streamTimer);
        session.streamTimer = null;
        $('#q-stem').textContent = q.stem;
        if (q.format === 'mc') {
          showAnswerInputs(q, true);
          // Disable choice clicks until user buzzes in!
          $$('#choices-grid .choice-btn').forEach(b => (b.disabled = true));
        }
        session.buzzPhase = 'waiting_buzz';
        $('#buzzer-state-label').textContent = 'Reading complete! Buzz in within 5.0 seconds!';
        startCountdown(5, () => handleTimeout());
      } else {
        $('#q-stem').innerHTML = `${shown}<span class="stream-cursor"></span>`;
      }
    }, speed);
  }

  function triggerBuzz() {
    if (Adaptive.getState().mode !== 'buzzer' || session.answered) return;
    if (session.buzzPhase !== 'reading' && session.buzzPhase !== 'waiting_buzz') return;

    session.wasInterrupt = (session.buzzPhase === 'reading');
    stopBuzzerTimers();
    session.buzzPhase = 'buzzed';

    const q = session.currentQ;
    $('#buzzer-action-area').classList.add('hidden');
    $('#q-stem').textContent = session.wasInterrupt
      ? `${session.words.slice(0, session.wordIndex).join(' ')} — [INTERRUPTED]`
      : q.stem;

    showAnswerInputs(q, true);
    $$('#choices-grid .choice-btn').forEach(b => (b.disabled = false));
    if (q.format === 'sa') $('#short-answer-input').focus();

    $('#buzzer-state-label').textContent = session.wasInterrupt
      ? '⚡ INTERRUPT BUZZ! Answer now (5.0s)...'
      : '⚡ BUZZED IN! Give your answer (5.0s)...';
    startCountdown(5, () => handleTimeout());
  }

  function startCountdown(seconds, onExpire) {
    stopBuzzerTimers();
    session.timeTotal = seconds;
    session.timeRemaining = seconds;
    updateTimerBar();

    session.countdownTimer = setInterval(() => {
      session.timeRemaining = Math.max(0, session.timeRemaining - 0.1);
      updateTimerBar();
      if (session.timeRemaining <= 0.001) {
        stopBuzzerTimers();
        onExpire();
      }
    }, 100);
  }

  function updateTimerBar() {
    const pct = Math.max(0, (session.timeRemaining / session.timeTotal) * 100);
    const urgent = session.timeRemaining <= 2.0;
    $('#buzzer-timer-text').textContent = `${session.timeRemaining.toFixed(1)}s`;
    $('#buzzer-timer-text').classList.toggle('urgent', urgent);
    $('#buzzer-timer-fill').style.width = `${pct}%`;
    $('#buzzer-timer-fill').classList.toggle('urgent', urgent);
  }

  function handleTimeout() {
    if (session.answered) return;
    const q = session.currentQ;
    $('#q-stem').textContent = q.stem;
    showAnswerInputs(q, true);
    $('#buzzer-action-area').classList.add('hidden');
    finalizeAnswer(false, 'Time expired!', true);
  }

  function handleAnswerSubmit(submittedValue) {
    if (session.answered) return;
    const q = session.currentQ;
    const st = Adaptive.getState();

    // In Buzzer Mode during reading/waiting_buzz, must buzz first
    if (st.mode === 'buzzer' && !session.isBonus && session.buzzPhase !== 'buzzed') {
      return;
    }

    stopBuzzerTimers();
    $('#q-stem').textContent = q.stem;

    let isCorrect = false;
    if (q.format === 'mc') {
      isCorrect = submittedValue === q.answer;
      $$('#choices-grid .choice-btn').forEach(btn => {
        btn.disabled = true;
        if (btn.dataset.choice === q.answer) btn.classList.add('correct');
        else if (btn.dataset.choice === submittedValue && !isCorrect) btn.classList.add('wrong');
      });
    } else {
      isCorrect = Adaptive.checkShortAnswer(submittedValue, q);
      $('#short-answer-input').disabled = true;
      $('#btn-submit-short').disabled = true;
    }

    finalizeAnswer(isCorrect, submittedValue, false);
  }

  function finalizeAnswer(isCorrect, submittedValue, timedOut) {
    session.answered = true;
    session.buzzPhase = 'done';
    session.lastAnswerWasCorrect = isCorrect;

    const q = session.currentQ;
    const st = Adaptive.getState();

    let pts = 0;
    if (isCorrect) {
      pts = session.isBonus ? 10 : 4;
    } else if (st.mode === 'buzzer' && session.wasInterrupt && st.settings.interruptPenalty && !session.isBonus) {
      pts = -4;
    }
    session.lastPointsDelta = pts;

    session.answeredCount += 1;
    if (isCorrect) session.correctCount += 1;
    session.score = Math.max(0, session.score + pts);

    const outcome = Adaptive.recordAnswer(q, isCorrect, {
      pointsDelta: pts,
      usedHint: session.usedHint
    });

    // If correct on a Buzzer Toss-Up, unlock Bonus!
    if (st.mode === 'buzzer' && isCorrect && !session.isBonus) {
      session.pendingBonusSubject = q.subject;
    } else {
      session.pendingBonusSubject = null;
    }

    // Populate Feedback & Teaching Breakdown
    const fbHeader = $('#feedback-header');
    fbHeader.className = `feedback-header ${isCorrect ? 'correct' : 'wrong'}`;
    $('#verdict-icon').textContent = isCorrect ? '✓' : '✕';

    const canonicalAns = q.format === 'mc' ? `${q.answer}) ${q.choices[q.answer]}` : q.answer;
    if (isCorrect) {
      $('#verdict-title').textContent = `Correct! +${pts} Points`;
      let sub = `Topic Mastery is now ${outcome.topicMastery}%`;
      if (st.mode === 'adaptive') {
        sub = outcome.levelNote;
      } else if (outcome.tierChange > 0) {
        sub += ` • 🎉 Leveled up to ${Adaptive.getTierName(outcome.topicTier)}!`;
      }
      $('#verdict-subtitle').textContent = sub;
      if (st.mode === 'adaptive' && outcome.levelDelta > 0) {
        showToast(`▲ Level Up! Now at Level ${outcome.levelAfter} (${Adaptive.getLevelMeta(outcome.levelAfter).name})`);
      }
    } else {
      const penText = pts < 0 ? ` (${pts} pt interrupt penalty)` : '';
      $('#verdict-title').textContent = timedOut ? `Time's Up!${penText}` : `Not quite!${penText}`;
      const adaptNote = st.mode === 'adaptive' ? ` • ${outcome.levelNote}` : ' • Scheduled for spaced review';
      $('#verdict-subtitle').textContent = `Correct answer: ${canonicalAns}${adaptNote}`;
    }

    // Allow self-override on Short Answer misses (if student actually typed something)
    const canOverride = !isCorrect && !timedOut && q.format === 'sa' && String(submittedValue || '').trim().length > 0;
    $('#btn-override-correct').classList.toggle('hidden', !canOverride);

    $('#btn-next-question').textContent = session.pendingBonusSubject
      ? '⚡ Unlock 10-Point Bonus →'
      : 'Next Question →';

    $('#fb-explanation').textContent = q.explanation;
    $('#fb-buzzwords').innerHTML = (q.buzzwords || []).map(w => `<span class="buzzword-chip">${w}</span>`).join('');
    $('#fb-strategy').textContent = q.strategy || '';
    $('#fb-takeaway').textContent = q.takeaway || '';

    const formulaBox = $('#fb-formula');
    if (q.formula) {
      formulaBox.textContent = q.formula;
      formulaBox.classList.remove('hidden');
    } else {
      formulaBox.classList.add('hidden');
    }

    const topic = DATA.topics[q.topic];
    $('#btn-open-topic-lesson').textContent = topic.hasLab
      ? `Open ${topic.shortName} Interactive Lab →`
      : `Open ${topic.shortName} Lesson →`;

    $('#feedback-panel').classList.remove('hidden');

    // Coach Auto-Teach Banner if student missed 2 in same topic
    if (outcome.shouldSuggestLesson) {
      session.suggestedLessonTopicId = q.topic;
      $('#teach-banner-title').textContent = `Coach Suggestion: Master ${topic.shortName} First`;
      $('#teach-banner-desc').textContent = topic.hasLab
        ? `You missed 2 recent questions in ${topic.shortName}. Spend 60 seconds in its Interactive Lab to lock in the concept!`
        : `You missed 2 recent questions in ${topic.shortName}. Review the quick concept guide and buzzword table!`;
      $('#adaptive-teach-banner').classList.remove('hidden');
    }

    syncPracticeChrome();
    renderPracticeSidebar();
  }

  function handleSelfOverride() {
    if (!session.currentQ || session.lastAnswerWasCorrect) return;
    const q = session.currentQ;
    const pts = session.isBonus ? 10 : 4;
    const refund = pts - session.lastPointsDelta;

    session.lastAnswerWasCorrect = true;
    session.correctCount += 1;
    session.score += refund;

    Adaptive.recordAnswer(q, true, { pointsDelta: refund, isOverride: true });
    if (Adaptive.getState().mode === 'buzzer' && !session.isBonus) {
      session.pendingBonusSubject = q.subject;
      $('#btn-next-question').textContent = '⚡ Unlock 10-Point Bonus →';
    }

    $('#feedback-header').className = 'feedback-header correct';
    $('#verdict-icon').textContent = '✓';
    $('#verdict-title').textContent = `Counted as Correct! +${pts} Points`;
    $('#verdict-subtitle').textContent = 'Nice self-check — mastery updated.';
    $('#btn-override-correct').classList.add('hidden');
    syncPracticeChrome();
    renderPracticeSidebar();
    showToast('Answer overridden as correct!');
  }

  /* ==================== LEARN LAB VIEW ==================== */
  function openLesson(topicId) {
    session.activeLessonId = topicId;
    session.learnSubjectFilter = 'all';
    $('#adaptive-teach-banner').classList.add('hidden');
    switchView('learn');
  }

  function renderLearnLab() {
    const st = Adaptive.getState();
    const filterOrder = [
      { id: 'all', label: 'All Topics' },
      { id: 'physical', label: '⚛ Physical Science' },
      { id: 'biology', label: '🧬 Biology' },
      { id: 'earth', label: '🪐 Earth & Space' },
      { id: 'energy', label: '⚡ Energy & Math' }
    ];

    $('#learn-subject-filters').innerHTML = filterOrder.map(f => `
      <button type="button" class="filter-pill ${session.learnSubjectFilter === f.id ? 'active' : ''}" data-lfilter="${f.id}">
        ${f.label}
      </button>
    `).join('');

    $$('[data-lfilter]').forEach(btn => {
      btn.addEventListener('click', () => {
        session.learnSubjectFilter = btn.dataset.lfilter;
        const visible = getFilteredTopicsForLearn();
        if (visible.length && !visible.some(t => t.id === session.activeLessonId)) {
          session.activeLessonId = visible[0].id;
        }
        renderLearnLab();
      });
    });

    const topics = getFilteredTopicsForLearn();
    if (!topics.some(t => t.id === session.activeLessonId) && topics.length) {
      session.activeLessonId = topics[0].id;
    }

    $('#learn-topic-rail').innerHTML = topics.map(t => {
      const subj = DATA.subjects[t.subject];
      const ts = st.topicStats[t.id] || { mastery: 50 };
      return `
        <button type="button" class="rail-item ${t.id === session.activeLessonId ? 'active' : ''}" data-lesson-id="${t.id}">
          <div class="rail-item-top">
            <span class="rail-subj-dot ${t.subject}">${subj.shortName}</span>
            ${t.hasLab ? '<span class="rail-lab-tag">Interactive Lab</span>' : ''}
          </div>
          <h4>${t.shortName}</h4>
          <div class="small muted">Mastery: <span class="mono">${ts.mastery}%</span></div>
        </button>
      `;
    }).join('');

    $$('[data-lesson-id]').forEach(btn => {
      btn.addEventListener('click', () => {
        session.activeLessonId = btn.dataset.lessonId;
        renderLearnLab();
      });
    });

    renderLessonStage(session.activeLessonId);
  }

  function getFilteredTopicsForLearn() {
    const all = Object.values(DATA.topics);
    if (session.learnSubjectFilter === 'all') return all;
    return all.filter(t => t.subject === session.learnSubjectFilter);
  }

  function renderLessonStage(topicId) {
    const lesson = DATA.lessons[topicId];
    const topic = DATA.topics[topicId];
    if (!lesson || !topic) return;

    const subj = DATA.subjects[topic.subject];
    const ts = Adaptive.getState().topicStats[topicId] || { mastery: 50, tier: 1 };
    const stage = $('#lesson-stage');

    stage.innerHTML = `
      <div class="lesson-top-bar">
        <div>
          <span class="q-subject-badge ${topic.subject}">${subj.name}</span>
          <span class="q-diff-badge" style="margin-left:0.35rem;">${Adaptive.getTierName(ts.tier)} • ${ts.mastery}% Mastery</span>
          <h2>${lesson.title}</h2>
          <p class="muted">${lesson.subtitle}</p>
        </div>
        <button type="button" class="btn btn-primary" id="btn-drill-this-topic">
          Practice This Topic →
        </button>
      </div>

      <div class="lesson-sections">
        <!-- Interactive Lab Mount Point -->
        <div id="lesson-lab-mount"></div>

        <!-- Core Concepts Grid -->
        <div>
          <h3 style="margin-bottom:0.75rem;">Core Mental Models &amp; Formulas</h3>
          <div class="lesson-card-grid">
            ${lesson.concepts.map(c => `
              <div class="concept-tile">
                <h4>${c.title}</h4>
                <p>${c.body}</p>
                ${c.formula ? `<div class="tile-formula">${c.formula}</div>` : ''}
              </div>
            `).join('')}
          </div>
        </div>

        <!-- NSB Buzzword Cheat Sheet -->
        <div>
          <h3 style="margin-bottom:0.65rem;">🎯 Science Bowl Buzzword Triggers</h3>
          <div style="overflow-x:auto; border:1px solid var(--border); border-radius:12px;">
            <table class="buzz-table">
              <thead>
                <tr><th>When the Moderator Says...</th><th>Think / Buzz Immediately</th></tr>
              </thead>
              <tbody>
                ${lesson.buzzwords.map(b => `
                  <tr>
                    <td class="buzz-cue">${b.cue}</td>
                    <td><strong>${b.answer}</strong></td>
                  </tr>
                `).join('')}
              </tbody>
            </table>
          </div>
        </div>

        <!-- Quick Concept Check -->
        ${lesson.quickCheck ? `
          <div class="lesson-check-box">
            <h3>⚡ Quick Understanding Check</h3>
            <p style="margin-bottom:0.85rem; color:var(--text-secondary);">${lesson.quickCheck.question}</p>
            <div class="choices-grid" id="lesson-qc-grid" style="margin-bottom:0.5rem;">
              ${lesson.quickCheck.choices.map((ch, idx) => `
                <button type="button" class="choice-btn" data-qc-idx="${idx}">
                  <span>${ch}</span>
                </button>
              `).join('')}
            </div>
            <div id="lesson-qc-fb" class="hint-box hidden"></div>
          </div>
        ` : ''}
      </div>
    `;

    // Mount Interactive Lab if this topic has one
    if (lesson.labId) {
      Labs.renderLab(lesson.labId, stage.querySelector('#lesson-lab-mount'));
    }

    // Practice This Topic button
    stage.querySelector('#btn-drill-this-topic').addEventListener('click', () => {
      // Ensure this topic's subject is active
      if (!Adaptive.getState().selectedSubjects.includes(topic.subject)) {
        Adaptive.toggleSubject(topic.subject);
      }
      session.topicFilter = topicId;
      session.pendingBonusSubject = null;
      session.currentQ = null;
      switchView('practice');
    });

    // Quick Check interaction
    if (lesson.quickCheck) {
      const qcBtns = stage.querySelectorAll('[data-qc-idx]');
      qcBtns.forEach(btn => {
        btn.addEventListener('click', () => {
          const picked = Number(btn.dataset.qcIdx);
          const right = picked === lesson.quickCheck.correctIndex;
          qcBtns.forEach((b, i) => {
            b.disabled = true;
            if (i === lesson.quickCheck.correctIndex) b.classList.add('correct');
            else if (i === picked && !right) b.classList.add('wrong');
          });
          const fb = stage.querySelector('#lesson-qc-fb');
          fb.innerHTML = `<strong>${right ? '✓ Spot on!' : '✕ Good learning moment!'}</strong> ${lesson.quickCheck.feedback}`;
          fb.classList.remove('hidden');
        });
      });
    }
  }

  /* ==================== PROGRESS / MASTERY VIEW ==================== */
  function renderProgress() {
    const st = Adaptive.getState();
    const acc = st.totals.answered > 0 ? Math.round((st.totals.correct / st.totals.answered) * 100) + '%' : '—';
    const allTopics = Object.values(DATA.topics);
    const masteredCount = allTopics.filter(t => (st.topicStats[t.id]?.mastery || 0) >= 75).length;

    $('#progress-kpi-grid').innerHTML = `
      <div class="kpi-card">
        <div class="kpi-label">Total Science Bowl Points</div>
        <div class="kpi-val" style="color:var(--accent);">${st.totals.points}</div>
        <div class="kpi-sub">${st.totals.answered} questions answered</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Overall Accuracy</div>
        <div class="kpi-val">${acc}</div>
        <div class="kpi-sub">${st.totals.correct} correct responses</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Best Answer Streak</div>
        <div class="kpi-val">${st.totals.bestStreak} 🔥</div>
        <div class="kpi-sub">Current streak: ${st.totals.streak}</div>
      </div>
      <div class="kpi-card">
        <div class="kpi-label">Adaptive Peak Level</div>
        <div class="kpi-val">Lv ${st.adaptiveLadder.peakLevel} / 5</div>
        <div class="kpi-sub">Current: Lv ${st.adaptiveLadder.level} (${Adaptive.getLevelMeta(st.adaptiveLadder.level).name}) • ${masteredCount}/${allTopics.length} mastered</div>
      </div>
    `;

    // Topic Mastery sorted by weakest first
    const sortedTopics = [...allTopics].sort((a, b) => {
      const ma = st.topicStats[a.id]?.mastery ?? 50;
      const mb = st.topicStats[b.id]?.mastery ?? 50;
      return ma - mb;
    });

    $('#mastery-heatmap-list').innerHTML = sortedTopics.map(t => {
      const ts = st.topicStats[t.id] || { mastery: 50, tier: 1, attempts: 0, correct: 0 };
      const subj = DATA.subjects[t.subject];
      const tAcc = ts.attempts > 0 ? `${Math.round((ts.correct / ts.attempts) * 100)}% (${ts.correct}/${ts.attempts})` : 'Not practiced yet';
      return `
        <div class="heatmap-row">
          <div class="heatmap-top">
            <div class="heatmap-title">
              <span class="q-subject-badge ${t.subject}">${subj.shortName}</span>
              <span>${t.shortName}</span>
            </div>
            <div class="heatmap-actions">
              <span class="mono small" style="font-weight:700;">${ts.mastery}%</span>
              <button type="button" class="btn btn-sm btn-ghost" data-hm-study="${t.id}">Study</button>
              <button type="button" class="btn btn-sm btn-secondary" data-hm-drill="${t.id}">Drill</button>
            </div>
          </div>
          <div class="mini-bar">
            <div class="mini-bar-fill ${t.subject}" style="width:${ts.mastery}%"></div>
          </div>
          <div class="small muted" style="display:flex; justify-content:space-between;">
            <span>${Adaptive.getTierName(ts.tier)}</span>
            <span>Accuracy: ${tAcc}</span>
          </div>
        </div>
      `;
    }).join('');

    $$('[data-hm-study]').forEach(btn => btn.addEventListener('click', () => openLesson(btn.dataset.hmStudy)));
    $$('[data-hm-drill]').forEach(btn => btn.addEventListener('click', () => {
      const tid = btn.dataset.hmDrill;
      const t = DATA.topics[tid];
      if (!Adaptive.getState().selectedSubjects.includes(t.subject)) Adaptive.toggleSubject(t.subject);
      session.topicFilter = tid;
      session.currentQ = null;
      switchView('practice');
    }));

    // Review Deck: bookmarked or missed questions
    const deckQs = DATA.questions.filter(q => {
      const h = st.questionHistory[q.id];
      return h && (h.bookmarked || h.missedCount > 0);
    });
    $('#bookmark-count-badge').textContent = `${deckQs.length} saved`;

    if (!deckQs.length) {
      $('#review-deck-list').innerHTML = `
        <div class="review-item">
          <p class="muted small">Your review deck is empty! Star (☆) tricky questions during practice or miss a question, and it will automatically appear here for fast review.</p>
        </div>
      `;
    } else {
      $('#review-deck-list').innerHTML = deckQs.map(q => {
        const h = st.questionHistory[q.id];
        const ans = q.format === 'mc' ? `${q.answer}) ${q.choices[q.answer]}` : q.answer;
        return `
          <div class="review-item">
            <div class="review-item-meta">
              <span class="q-subject-badge ${q.subject}">${DATA.topics[q.topic].shortName}</span>
              <span class="muted">${h.bookmarked ? '★ Bookmarked' : `Missed ${h.missedCount}×`}</span>
            </div>
            <div class="review-item-q">${q.stem}</div>
            <div class="review-item-ans">Answer: ${ans}</div>
            <p class="small muted" style="margin-top:0.35rem;">${q.takeaway}</p>
          </div>
        `;
      }).join('');
    }
  }

  /* ==================== WIRE EVENT LISTENERS ==================== */
  function initEvents() {
    // Top nav
    $$('.nav-tab').forEach(tab => {
      tab.addEventListener('click', () => switchView(tab.dataset.view));
    });
    $('#nav-home-brand').addEventListener('click', () => switchView('home'));

    // Theme toggle
    $('#theme-toggle').addEventListener('click', () => {
      const next = Adaptive.getState().settings.theme === 'dark' ? 'light' : 'dark';
      Adaptive.updateSettings({ theme: next });
      applyTheme(next);
    });

    // Home CTAs
    $('#btn-start-adaptive').addEventListener('click', () => {
      Adaptive.setMode('adaptive');
      session.topicFilter = null;
      session.pendingBonusSubject = null;
      session.currentQ = null;
      switchView('practice');
    });
    $('#btn-start-buzzer').addEventListener('click', () => {
      Adaptive.setMode('buzzer');
      session.topicFilter = null;
      session.pendingBonusSubject = null;
      session.currentQ = null;
      switchView('practice');
    });
    $('#btn-open-learn').addEventListener('click', () => switchView('learn'));

    // Subject presets
    $$('[data-preset]').forEach(btn => {
      btn.addEventListener('click', () => {
        const p = btn.dataset.preset;
        if (p === 'core') Adaptive.setSubjects(['physical', 'biology']);
        if (p === 'physical') Adaptive.setSubjects(['physical']);
        if (p === 'all') Adaptive.setSubjects(['physical', 'biology', 'earth', 'energy']);
        renderHome();
        showToast(`Updated subjects: ${Adaptive.getState().selectedSubjects.length} active`);
      });
    });

    // Home mode cards
    $$('#mode-selector .mode-card').forEach(card => {
      card.addEventListener('click', () => {
        Adaptive.setMode(card.dataset.mode);
        renderHome();
      });
    });

    // Settings checkboxes
    $('#opt-auto-teach').addEventListener('change', e => Adaptive.updateSettings({ autoTeach: e.target.checked }));
    $('#opt-interrupt-penalty').addEventListener('change', e => Adaptive.updateSettings({ interruptPenalty: e.target.checked }));
    $('#opt-include-short').addEventListener('change', e => Adaptive.updateSettings({ includeShort: e.target.checked }));

    // Practice mode switcher
    $$('[data-switch-mode]').forEach(btn => {
      btn.addEventListener('click', () => {
        const newMode = btn.dataset.switchMode;
        if (Adaptive.getState().mode === newMode) return;
        Adaptive.setMode(newMode);
        session.pendingBonusSubject = null;
        loadNextQuestion();
      });
    });

    // Read speed chips
    $$('.speed-chip').forEach(btn => {
      btn.addEventListener('click', () => {
        Adaptive.updateSettings({ readSpeed: btn.dataset.speed });
        syncPracticeChrome();
      });
    });

    // Clear topic filter
    $('#btn-clear-topic-filter').addEventListener('click', () => {
      session.topicFilter = null;
      loadNextQuestion();
    });

    // Quick Subject Modal from Practice Bar
    $('#btn-quick-subjects').addEventListener('click', () => {
      renderSubjectCards($('#modal-subject-grid'));
      $('#subject-modal').classList.remove('hidden');
    });
    $('#btn-close-subject-modal').addEventListener('click', () => $('#subject-modal').classList.add('hidden'));
    $('#btn-apply-subjects').addEventListener('click', () => {
      $('#subject-modal').classList.add('hidden');
      session.topicFilter = null;
      renderPracticeSidebar();
      syncPracticeChrome();
      if (!isQuestionInActiveScope(session.currentQ)) loadNextQuestion();
    });

    // Buzzer button
    $('#btn-buzz').addEventListener('click', triggerBuzz);

    // Short answer submit
    $('#short-answer-form').addEventListener('submit', (e) => {
      e.preventDefault();
      const val = $('#short-answer-input').value.trim();
      if (!val) return;
      handleAnswerSubmit(val);
    });

    // Coach controls: Hint, Study Topic, Skip, Bookmark
    $('#btn-show-hint').addEventListener('click', () => {
      if (!session.currentQ || session.answered) return;
      session.usedHint = true;
      $('#hint-box').innerHTML = `<strong>💡 Coach Hint:</strong> ${session.currentQ.hint}`;
      $('#hint-box').classList.remove('hidden');
    });

    $('#btn-teach-topic-now').addEventListener('click', () => {
      if (session.currentQ) openLesson(session.currentQ.topic);
    });

    $('#btn-skip-q').addEventListener('click', () => loadNextQuestion());

    $('#btn-bookmark-q').addEventListener('click', () => {
      if (!session.currentQ) return;
      const saved = Adaptive.toggleBookmark(session.currentQ.id);
      $('#btn-bookmark-q').textContent = saved ? '★' : '☆';
      $('#btn-bookmark-q').style.color = saved ? 'var(--earth)' : '';
      showToast(saved ? 'Saved to Review Deck ★' : 'Removed from Review Deck');
    });

    // Feedback actions
    $('#btn-next-question').addEventListener('click', () => loadNextQuestion());
    $('#btn-override-correct').addEventListener('click', handleSelfOverride);
    $('#btn-open-topic-lesson').addEventListener('click', () => {
      if (session.currentQ) openLesson(session.currentQ.topic);
    });

    // Coach suggestion banner
    $('#btn-open-suggested-lesson').addEventListener('click', () => {
      if (session.suggestedLessonTopicId) openLesson(session.suggestedLessonTopicId);
    });
    $('#btn-dismiss-teach-banner').addEventListener('click', () => {
      $('#adaptive-teach-banner').classList.add('hidden');
    });

    // Reset progress
    $('#btn-reset-progress').addEventListener('click', () => {
      if (confirm('Reset all mastery scores, points, and bookmarks?')) {
        Adaptive.resetAll();
        session.score = 0;
        session.answeredCount = 0;
        session.correctCount = 0;
        session.currentQ = null;
        renderProgress();
        updateHeaderStats();
        showToast('Progress reset!');
      }
    });

    // Global Keyboard Shortcuts inside Practice View
    document.addEventListener('keydown', (e) => {
      if (session.view !== 'practice') return;
      if (!$('#subject-modal').classList.contains('hidden')) return;

      const tag = document.activeElement?.tagName;
      const typingInInput = tag === 'INPUT' || tag === 'TEXTAREA';

      if (e.code === 'Space' && !typingInInput) {
        if (Adaptive.getState().mode === 'buzzer' && (session.buzzPhase === 'reading' || session.buzzPhase === 'waiting_buzz')) {
          e.preventDefault();
          triggerBuzz();
        }
        return;
      }

      if (e.key === 'Enter' && session.answered && !typingInInput) {
        e.preventDefault();
        loadNextQuestion();
        return;
      }

      if (typingInInput || session.answered) return;

      const k = e.key.toUpperCase();
      if (['W', 'X', 'Y', 'Z'].includes(k) && session.currentQ?.format === 'mc') {
        const st = Adaptive.getState();
        if (st.mode === 'coach' || st.mode === 'adaptive' || session.isBonus || session.buzzPhase === 'buzzed') {
          e.preventDefault();
          handleAnswerSubmit(k);
        }
      } else if (k === 'H' && (Adaptive.getState().mode === 'coach' || Adaptive.getState().mode === 'adaptive')) {
        e.preventDefault();
        $('#btn-show-hint').click();
      }
    });
  }

  /* ==================== BOOTSTRAP ==================== */
  function init() {
    applyTheme(Adaptive.getState().settings.theme);
    initEvents();
    renderHome();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
