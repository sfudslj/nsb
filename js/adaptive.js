/* =========================================================
   BowlLab Adaptive Mastery & 5-Level Dynamic Difficulty Engine
   ========================================================= */

window.BowlLabAdaptive = (function () {
  const STORAGE_KEY = 'bowllab_state_v1';

  const TIER_NAMES = {
    1: 'Tier 1 • Foundations',
    2: 'Tier 2 • Regional',
    3: 'Tier 3 • Nationals'
  };

  const LEVEL_META = {
    1: { level: 1, name: 'Starter', short: 'Lv 1', desc: 'Warm-up fundamentals & multiple choice' },
    2: { level: 2, name: 'Foundations', short: 'Lv 2', desc: 'Core MS concepts & basic recall' },
    3: { level: 3, name: 'Regional', short: 'Lv 3', desc: 'Multi-step reasoning & NSB traps' },
    4: { level: 4, name: 'State Honors', short: 'Lv 4', desc: 'Hard Regional & Nationals concepts' },
    5: { level: 5, name: 'Nationals Boss', short: 'Lv 5', desc: 'Hardest NSB calculations & short answer' }
  };

  function getQuestionLevel(q) {
    if (!q) return 2;
    if (typeof q.level === 'number' && q.level >= 1 && q.level <= 5) return q.level;
    if (q.difficulty === 1) return q.format === 'mc' ? 1 : 2;
    if (q.difficulty === 2) return q.format === 'mc' ? 3 : 4;
    return q.format === 'mc' ? 4 : 5;
  }

  function getLevelMeta(level) {
    const clamped = Math.max(1, Math.min(5, Math.round(level || 2)));
    return LEVEL_META[clamped];
  }

  function createDefaultState() {
    const topicStats = {};
    Object.keys(window.BOWLLAB_DATA.topics).forEach(tid => {
      topicStats[tid] = {
        mastery: 50,
        tier: 1,
        attempts: 0,
        correct: 0,
        streak: 0,
        recentMisses: 0,
        lastSeen: 0
      };
    });

    return {
      selectedSubjects: ['physical', 'biology'],
      mode: 'adaptive', // 'adaptive' | 'coach' | 'buzzer'
      settings: {
        autoTeach: true,
        interruptPenalty: false,
        includeShort: true,
        readSpeed: 'normal',
        theme: 'light'
      },
      adaptiveLadder: {
        level: 2,
        streakUp: 0,
        peakLevel: 2,
        lastDelta: 0,
        lastNote: 'Answer 2 in a row to level up ▲ — misses ease difficulty ▼',
        history: [] // last 10: { level, correct, delta, topicShort }
      },
      topicStats,
      questionHistory: {},
      reviewQueue: [],
      totals: {
        points: 0,
        streak: 0,
        bestStreak: 0,
        answered: 0,
        correct: 0,
        turnCount: 0
      }
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return createDefaultState();
      const parsed = JSON.parse(raw);
      const fresh = createDefaultState();
      const merged = {
        ...fresh,
        ...parsed,
        settings: { ...fresh.settings, ...(parsed.settings || {}) },
        totals: { ...fresh.totals, ...(parsed.totals || {}) },
        adaptiveLadder: { ...fresh.adaptiveLadder, ...(parsed.adaptiveLadder || {}) },
        topicStats: { ...fresh.topicStats, ...(parsed.topicStats || {}) }
      };
      if (!['adaptive', 'coach', 'buzzer'].includes(merged.mode)) {
        merged.mode = 'adaptive';
      }
      const validSubjs = (merged.selectedSubjects || []).filter(s => window.BOWLLAB_DATA.subjects[s]);
      merged.selectedSubjects = validSubjs.length >= 1 ? validSubjs.slice(0, 4) : ['physical', 'biology'];
      return merged;
    } catch (e) {
      return createDefaultState();
    }
  }

  let state = loadState();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      // Ignore storage quota errors
    }
  }

  function getState() {
    return state;
  }

  function resetAll() {
    const keepTheme = state.settings.theme;
    state = createDefaultState();
    state.settings.theme = keepTheme;
    save();
    return state;
  }

  function toggleSubject(subjectId) {
    if (!window.BOWLLAB_DATA.subjects[subjectId]) return { ok: false };
    const idx = state.selectedSubjects.indexOf(subjectId);
    if (idx >= 0) {
      if (state.selectedSubjects.length <= 1) {
        return { ok: false, message: 'Keep at least 1 subject active!' };
      }
      state.selectedSubjects.splice(idx, 1);
    } else {
      state.selectedSubjects.push(subjectId);
    }
    save();
    return { ok: true, selected: state.selectedSubjects };
  }

  function setSubjects(list) {
    const valid = list.filter(s => window.BOWLLAB_DATA.subjects[s]);
    if (valid.length === 0) return;
    state.selectedSubjects = valid.slice(0, 4);
    save();
  }

  function updateSettings(patch) {
    state.settings = { ...state.settings, ...patch };
    save();
  }

  function setMode(mode) {
    if (['adaptive', 'coach', 'buzzer'].includes(mode)) {
      state.mode = mode;
      save();
    }
  }

  function setAdaptiveLevel(level) {
    const clamped = Math.max(1, Math.min(5, Math.round(level)));
    state.adaptiveLadder.level = clamped;
    state.adaptiveLadder.streakUp = 0;
    state.adaptiveLadder.lastDelta = 0;
    state.adaptiveLadder.lastNote = `Starting at Level ${clamped} (${LEVEL_META[clamped].name})`;
    save();
  }

  function getTierName(tier) {
    return TIER_NAMES[tier] || TIER_NAMES[1];
  }

  function getOverallMastery(subjectFilterList) {
    const activeSet = new Set(subjectFilterList || state.selectedSubjects);
    const topicIds = Object.values(window.BOWLLAB_DATA.topics)
      .filter(t => activeSet.has(t.subject))
      .map(t => t.id);
    if (!topicIds.length) return 50;
    const sum = topicIds.reduce((acc, id) => acc + (state.topicStats[id]?.mastery ?? 50), 0);
    return Math.round(sum / topicIds.length);
  }

  function getRecommendedTopic() {
    const activeSet = new Set(state.selectedSubjects);
    const candidates = Object.values(window.BOWLLAB_DATA.topics).filter(t => activeSet.has(t.subject));
    if (!candidates.length) return null;
    candidates.sort((a, b) => {
      const sa = state.topicStats[a.id];
      const sb = state.topicStats[b.id];
      const scoreA = sa.mastery - sa.recentMisses * 15 - (sa.attempts === 0 ? 5 : 0);
      const scoreB = sb.mastery - sb.recentMisses * 15 - (sb.attempts === 0 ? 5 : 0);
      return scoreA - scoreB;
    });
    return candidates[0];
  }

  function toggleBookmark(questionId) {
    const h = state.questionHistory[questionId] || { attempts: 0, correct: 0, lastSeen: 0, missedCount: 0, bookmarked: false };
    h.bookmarked = !h.bookmarked;
    state.questionHistory[questionId] = h;
    save();
    return h.bookmarked;
  }

  function isBookmarked(questionId) {
    return !!(state.questionHistory[questionId] && state.questionHistory[questionId].bookmarked);
  }

  /* ---------- ADAPTIVE QUESTION SELECTION ---------- */
  function selectNextQuestion(options = {}) {
    const { topicFilter = null, lastQuestionId = null, isBonus = false, bonusSubject = null } = options;
    const activeSet = new Set(state.selectedSubjects);
    const turn = state.totals.turnCount;
    const isAdaptiveMode = state.mode === 'adaptive';

    let pool = window.BOWLLAB_DATA.questions.filter(q => {
      if (topicFilter) return q.topic === topicFilter;
      if (isBonus && bonusSubject) return q.subject === bonusSubject;
      return activeSet.has(q.subject);
    });

    if (!state.settings.includeShort) {
      const mcOnly = pool.filter(q => q.format === 'mc');
      if (mcOnly.length > 0) pool = mcOnly;
    }

    const nonRepeat = pool.filter(q => q.id !== lastQuestionId);
    if (nonRepeat.length > 0) pool = nonRepeat;

    if (!pool.length) return null;

    // 1. Spaced Repetition Review Queue (in Adaptive Mode, only pull review items near current level)
    if (!isBonus) {
      const currentLv = state.adaptiveLadder.level;
      const dueIdx = state.reviewQueue.findIndex(item => {
        if (item.dueAfterTurn > turn) return false;
        const found = pool.find(q => q.id === item.questionId);
        if (!found) return false;
        if (isAdaptiveMode && Math.abs(getQuestionLevel(found) - currentLv) > 1) return false;
        return true;
      });
      if (dueIdx >= 0) {
        const dueItem = state.reviewQueue.splice(dueIdx, 1)[0];
        const q = pool.find(item => item.id === dueItem.questionId);
        if (q) {
          save();
          return {
            question: q,
            reason: 'Spaced Review: Re-testing missed concept'
          };
        }
      }
    }

    // 2. DEDICATED ADAPTIVE DIFFICULTY MODE: strictly match live 1-5 difficulty level
    if (isAdaptiveMode && !isBonus) {
      const targetLevel = state.adaptiveLadder.level;
      const lvMeta = getLevelMeta(targetLevel);

      // Score every question in pool by closeness to targetLevel + subject weight + freshness
      const scored = pool.map(q => {
        const qLv = getQuestionLevel(q);
        const lvDist = Math.abs(qLv - targetLevel);
        const subj = window.BOWLLAB_DATA.subjects[q.subject];
        const topicSt = state.topicStats[q.topic] || { mastery: 50, lastSeen: 0 };
        const hist = state.questionHistory[q.id];

        // Strongly prioritize exact level match!
        let score = 200 - lvDist * 65;
        // Subject focus weighting (Physical Science & Biology primary)
        score += (subj ? subj.weight : 1.0) * 14;
        // Unseen questions strongly preferred
        if (!hist || hist.attempts === 0) {
          score += 48;
        } else {
          const age = Math.min(20, turn - hist.lastSeen);
          score += age * 2 - hist.attempts * 10;
        }
        // Mild boost for weaker topics & topics not seen recently
        score += Math.max(0, (70 - topicSt.mastery) * 0.25);
        score += Math.min(10, Math.max(0, turn - topicSt.lastSeen)) * 1.2;
        score += Math.random() * 18;
        return { q, score };
      });

      scored.sort((a, b) => b.score - a.score);
      const bestQ = scored[0].q;
      const actualLv = getQuestionLevel(bestQ);
      let reason = `Adaptive Level ${targetLevel} (${lvMeta.name})`;
      if (state.adaptiveLadder.lastDelta > 0) reason = `▲ Stepped up to Level ${targetLevel} (${lvMeta.name})`;
      else if (state.adaptiveLadder.lastDelta < 0) reason = `▼ Eased to Level ${targetLevel} (${lvMeta.name})`;
      else if (actualLv !== targetLevel) reason = `Closest match (Lv ${actualLv}) for Lv ${targetLevel}`;

      return { question: bestQ, reason };
    }

    // 3. Coach & Buzzer Modes: Topic-weighted + Per-Topic Tier Adaptation
    const topicsInPool = [...new Set(pool.map(q => q.topic))];
    let chosenTopic = topicFilter;
    let reason = 'Calibrated to your current level';

    if (!chosenTopic) {
      const weighted = topicsInPool.map(tid => {
        const topic = window.BOWLLAB_DATA.topics[tid];
        const subj = window.BOWLLAB_DATA.subjects[topic.subject];
        const st = state.topicStats[tid] || { mastery: 50, attempts: 0, recentMisses: 0, lastSeen: 0 };

        let w = (subj ? subj.weight : 1.0) * 10;
        w += Math.max(0, (75 - st.mastery) * 0.35);
        if (st.attempts === 0) w += 9;
        w += st.recentMisses * 6;
        const turnsSince = Math.min(12, Math.max(0, turn - st.lastSeen));
        w += turnsSince * 0.8;

        return { tid, weight: Math.max(1, w), st };
      });

      const totalW = weighted.reduce((s, x) => s + x.weight, 0);
      let r = Math.random() * totalW;
      let picked = weighted[0];
      for (const item of weighted) {
        r -= item.weight;
        if (r <= 0) { picked = item; break; }
      }
      chosenTopic = picked.tid;

      if (isBonus) {
        reason = 'Bonus Question (+10 pts) • Same subject';
      } else if (picked.st.attempts === 0) {
        reason = `Exploring new topic: ${window.BOWLLAB_DATA.topics[chosenTopic].shortName}`;
      } else if (picked.st.mastery < 48) {
        reason = `Strengthening weak spot: ${window.BOWLLAB_DATA.topics[chosenTopic].shortName}`;
      } else if (picked.st.tier === 3) {
        reason = `Nationals challenge: ${window.BOWLLAB_DATA.topics[chosenTopic].shortName}`;
      } else if (picked.st.tier === 2) {
        reason = `Regional-tier match: ${window.BOWLLAB_DATA.topics[chosenTopic].shortName}`;
      } else {
        reason = `Building foundations: ${window.BOWLLAB_DATA.topics[chosenTopic].shortName}`;
      }
    } else {
      reason = `Focused drill: ${window.BOWLLAB_DATA.topics[chosenTopic].shortName}`;
    }

    const topicSt = state.topicStats[chosenTopic] || { tier: 1 };
    const targetTier = isBonus ? Math.min(3, topicSt.tier + 1) : topicSt.tier;
    const topicQs = pool.filter(q => q.topic === chosenTopic);

    const scored = topicQs.map(q => {
      const hist = state.questionHistory[q.id];
      const tierDist = Math.abs(q.difficulty - targetTier);
      let score = 100 - tierDist * 30;
      if (!hist || hist.attempts === 0) {
        score += 45;
      } else {
        const age = Math.min(20, turn - hist.lastSeen);
        score += age * 2 - hist.attempts * 8;
      }
      score += Math.random() * 14;
      return { q, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return { question: scored[0].q, reason };
  }

  /* ---------- RECORD ANSWER & UPDATE 5-LEVEL ADAPTIVE LADDER ---------- */
  function recordAnswer(question, isCorrect, meta = {}) {
    const { pointsDelta = 0, usedHint = false, isOverride = false } = meta;
    const tid = question.topic;
    const st = state.topicStats[tid];
    const ladder = state.adaptiveLadder;
    state.totals.turnCount += 1;

    if (!isOverride) {
      state.totals.answered += 1;
      st.attempts += 1;
      st.lastSeen = state.totals.turnCount;
    }

    const hist = state.questionHistory[question.id] || {
      attempts: 0,
      correct: 0,
      lastSeen: 0,
      missedCount: 0,
      bookmarked: false
    };
    if (!isOverride) {
      hist.attempts += 1;
      hist.lastSeen = state.totals.turnCount;
    }

    let tierChange = 0;
    let shouldSuggestLesson = false;

    // Track 5-level dynamic difficulty ladder
    const levelBefore = ladder.level;
    let levelDelta = 0;
    let levelNote = '';

    if (isCorrect) {
      state.totals.correct += 1;
      state.totals.streak += 1;
      state.totals.bestStreak = Math.max(state.totals.bestStreak, state.totals.streak);
      state.totals.points = Math.max(0, state.totals.points + pointsDelta);

      st.correct += 1;
      st.streak += 1;
      st.recentMisses = 0;
      hist.correct += 1;

      const gain = usedHint ? 6 : (question.difficulty >= st.tier ? 12 : 8);
      st.mastery = Math.min(100, st.mastery + gain);

      const prevTier = st.tier;
      if (st.mastery >= 84 && st.correct >= 3) st.tier = 3;
      else if (st.mastery >= 64 && st.correct >= 1) st.tier = 2;
      if (st.tier > prevTier) tierChange = 1;

      // Dynamic Difficulty Ladder Progression:
      // If overriding a previous false miss that dropped level, restore the dropped level first
      if (isOverride && ladder.lastDelta === -1 && ladder.level < 5) {
        ladder.level += 1;
      }
      // 2 correct in a row (without hint) -> Level UP ▲ (up to Level 5)
      if (!usedHint) {
        ladder.streakUp += 1;
        if (ladder.streakUp >= 2 && ladder.level < 5) {
          ladder.level += 1;
          ladder.streakUp = 0;
          levelDelta = 1;
          ladder.peakLevel = Math.max(ladder.peakLevel, ladder.level);
          levelNote = `▲ Difficulty increased to Level ${ladder.level} (${LEVEL_META[ladder.level].name})!`;
        } else if (ladder.level === 5) {
          levelNote = `🔥 Holding at max Level 5 (Nationals Boss)!`;
        } else {
          levelNote = `1 more correct in a row to reach Level ${ladder.level + 1} (${LEVEL_META[ladder.level + 1].name}) ▲`;
        }
      } else {
        levelNote = `Hint used — holding steady at Level ${ladder.level} (${LEVEL_META[ladder.level].name})`;
      }
    } else {
      state.totals.streak = 0;
      state.totals.points = Math.max(0, state.totals.points + pointsDelta);

      st.streak = 0;
      st.recentMisses += 1;
      hist.missedCount += 1;

      const drop = question.difficulty <= st.tier ? 11 : 7;
      st.mastery = Math.max(8, st.mastery - drop);

      const prevTier = st.tier;
      if (st.mastery < 44) st.tier = 1;
      else if (st.mastery < 72 && st.tier === 3) st.tier = 2;
      if (st.tier < prevTier) tierChange = -1;

      // Dynamic Difficulty Ladder Drop:
      // Any miss resets streakUp and steps difficulty down 1 level (min Level 1)
      ladder.streakUp = 0;
      if (ladder.level > 1) {
        ladder.level -= 1;
        levelDelta = -1;
        levelNote = `▼ Difficulty eased to Level ${ladder.level} (${LEVEL_META[ladder.level].name}) to rebuild momentum`;
      } else {
        levelNote = `Holding at Level 1 (Starter) — check the explanation or open the Learn Lab!`;
      }

      if (!state.reviewQueue.some(item => item.questionId === question.id)) {
        state.reviewQueue.push({
          questionId: question.id,
          dueAfterTurn: state.totals.turnCount + 3
        });
      }

      if (state.settings.autoTeach && st.recentMisses >= 2) {
        shouldSuggestLesson = true;
      }
    }

    ladder.lastDelta = levelDelta;
    ladder.lastNote = levelNote;

    const topicShort = window.BOWLLAB_DATA.topics[tid]?.shortName || tid;
    if (isOverride && ladder.history.length > 0) {
      ladder.history[ladder.history.length - 1] = {
        level: getQuestionLevel(question),
        correct: true,
        delta: levelDelta,
        topicShort
      };
    } else {
      ladder.history.push({
        level: getQuestionLevel(question),
        correct: isCorrect,
        delta: levelDelta,
        topicShort
      });
      if (ladder.history.length > 10) ladder.history.shift();
    }

    state.questionHistory[question.id] = hist;
    save();

    return {
      topicMastery: st.mastery,
      topicTier: st.tier,
      tierChange,
      shouldSuggestLesson,
      levelBefore,
      levelAfter: ladder.level,
      levelDelta,
      levelNote,
      nextUpIn: ladder.level < 5 ? Math.max(0, 2 - ladder.streakUp) : 0
    };
  }

  /* ---------- FUZZY SHORT ANSWER GRADER ---------- */
  function normalizeText(str) {
    return String(str || '')
      .toLowerCase()
      .trim()
      .replace(/²/g, '^2')
      .replace(/³/g, '^3')
      .replace(/⁹/g, '^9')
      .replace(/π/g, 'pi')
      .replace(/×/g, 'x')
      .replace(/ω/g, 'ohms')
      .replace(/[.,!?]/g, '')
      .replace(/^(a |an |the )/i, '')
      .replace(/\s+/g, ' ');
  }

  function checkShortAnswer(userInput, question) {
    const clean = normalizeText(userInput);
    if (!clean) return false;
    const candidates = [question.answer, ...(question.accept || [])].map(normalizeText);
    if (candidates.includes(clean)) return true;

    const numOnly = clean.replace(/\s*(m\/s\^2|m\/s2|m\/s|n|newtons|j|joules|w|watts|a|amps|amperes|ohms|ohm|cm|m|k|kelvin|g\/cm\^3|g\/cm3|s|seconds|%|percent|atoms)$/i, '').trim();
    if (numOnly && candidates.includes(numOnly)) return true;

    return false;
  }

  return {
    getState,
    resetAll,
    toggleSubject,
    setSubjects,
    updateSettings,
    setMode,
    setAdaptiveLevel,
    getQuestionLevel,
    getLevelMeta,
    getTierName,
    getOverallMastery,
    getRecommendedTopic,
    toggleBookmark,
    isBookmarked,
    selectNextQuestion,
    recordAnswer,
    checkShortAnswer
  };
})();
