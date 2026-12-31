/* =========================================================
   BowlLab Adaptive Mastery & Spaced Repetition Engine
   ========================================================= */

window.BowlLabAdaptive = (function () {
  const STORAGE_KEY = 'bowllab_state_v1';

  const TIER_NAMES = {
    1: 'Tier 1 • Foundations',
    2: 'Tier 2 • Regional',
    3: 'Tier 3 • Nationals'
  };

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
      mode: 'coach',
      settings: {
        autoTeach: true,
        interruptPenalty: false,
        includeShort: true,
        readSpeed: 'normal',
        theme: 'light'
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
        topicStats: { ...fresh.topicStats, ...(parsed.topicStats || {}) }
      };
      // Enforce 1-4 valid subjects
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
    state.mode = mode === 'buzzer' ? 'buzzer' : 'coach';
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
      // Prioritize topics with recent misses, then lowest mastery, then unseen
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

    let pool = window.BOWLLAB_DATA.questions.filter(q => {
      if (topicFilter) return q.topic === topicFilter;
      if (isBonus && bonusSubject) return q.subject === bonusSubject;
      return activeSet.has(q.subject);
    });

    if (!state.settings.includeShort) {
      const mcOnly = pool.filter(q => q.format === 'mc');
      if (mcOnly.length > 0) pool = mcOnly;
    }

    // Avoid repeating the immediate previous question
    const nonRepeat = pool.filter(q => q.id !== lastQuestionId);
    if (nonRepeat.length > 0) pool = nonRepeat;

    if (!pool.length) return null;

    // 1. Check Spaced Repetition Review Queue (unless in a Bonus round)
    if (!isBonus) {
      const dueIdx = state.reviewQueue.findIndex(item => item.dueAfterTurn <= turn && pool.some(q => q.id === item.questionId));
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

    // 2. Choose Target Topic weighted by subject focus + weakness + freshness
    const topicsInPool = [...new Set(pool.map(q => q.topic))];
    let chosenTopic = topicFilter;
    let reason = 'Calibrated to your current level';

    if (!chosenTopic) {
      const weighted = topicsInPool.map(tid => {
        const topic = window.BOWLLAB_DATA.topics[tid];
        const subj = window.BOWLLAB_DATA.subjects[topic.subject];
        const st = state.topicStats[tid] || { mastery: 50, attempts: 0, recentMisses: 0, lastSeen: 0 };

        // Base weight honors Physical Science & Biology priority when multiple subjects are active
        let w = (subj ? subj.weight : 1.0) * 10;
        // Weak topics get stronger weight
        w += Math.max(0, (75 - st.mastery) * 0.35);
        // Unseen topics get exploration boost
        if (st.attempts === 0) w += 9;
        // Recent misses boost
        w += st.recentMisses * 6;
        // Freshness bonus for topics not seen recently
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

    // 3. Pick best question inside chosenTopic matching adaptive difficulty tier
    const topicSt = state.topicStats[chosenTopic] || { tier: 1 };
    const targetTier = isBonus ? Math.min(3, topicSt.tier + 1) : topicSt.tier;
    const topicQs = pool.filter(q => q.topic === chosenTopic);

    const scored = topicQs.map(q => {
      const hist = state.questionHistory[q.id];
      const tierDist = Math.abs(q.difficulty - targetTier);
      let score = 100 - tierDist * 30;
      if (!hist || hist.attempts === 0) {
        score += 45; // Strongly prefer unseen questions
      } else {
        const age = Math.min(20, turn - hist.lastSeen);
        score += age * 2 - hist.attempts * 8;
      }
      score += Math.random() * 14; // Small tie-breaker jitter
      return { q, score };
    });

    scored.sort((a, b) => b.score - a.score);
    return { question: scored[0].q, reason };
  }

  /* ---------- RECORD ANSWER & ADAPT DIFFICULTY ---------- */
  function recordAnswer(question, isCorrect, meta = {}) {
    const { pointsDelta = 0, usedHint = false, isOverride = false } = meta;
    const tid = question.topic;
    const st = state.topicStats[tid];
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

      // Promote difficulty tier when mastery rises
      const prevTier = st.tier;
      if (st.mastery >= 84 && st.correct >= 3) st.tier = 3;
      else if (st.mastery >= 64 && st.correct >= 1) st.tier = 2;
      if (st.tier > prevTier) tierChange = 1;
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

      // Schedule spaced repetition review 3 turns later (avoid duplicates)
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

    state.questionHistory[question.id] = hist;
    save();

    return {
      topicMastery: st.mastery,
      topicTier: st.tier,
      tierChange,
      shouldSuggestLesson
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

    // Also allow matching just the numeric core when units are optional (e.g. "24" vs "24 n")
    const numOnly = clean.replace(/\s*(m\/s\^2|m\/s2|m\/s|n|newtons|j|joules|w|watts|a|amps|amperes|ohms|ohm|cm|m|k|kelvin|g\/cm\^3|g\/cm3|s|seconds|%|percent)$/i, '').trim();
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
