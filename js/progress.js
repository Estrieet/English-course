/* progress.js — Manages all learner progress in Local Storage */

const Progress = (function() {
  const KEY = 'ielts_learner_progress_v1';

  function getDefault() {
    return {
      currentLevel: 'A1',
      lessons: {},          // {lessonId: {viewed:bool, homeworkSubmitted:bool, status:'locked|pending|approved|needs_practice', submittedAt:..., feedback:''}}
      quizScores: {},       // {lessonId: {score, total, completedAt}}
      achievements: [],
      lastVisit: Date.now()
    };
  }

  function load() {
    try {
      const data = localStorage.getItem(KEY);
      return data ? JSON.parse(data) : getDefault();
    } catch(e) {
      return getDefault();
    }
  }

  function save(data) {
    data.lastVisit = Date.now();
    localStorage.setItem(KEY, JSON.stringify(data));
  }

  function getAll() { return load(); }

  function getLessonStatus(lessonId) {
    const data = load();
    if (data.lessons[lessonId]) return data.lessons[lessonId].status;

    // Determine if unlocked: first lesson always unlocked, others unlock after previous approval
    if (typeof ALL_LESSONS_ORDERED === 'undefined') return 'available';
    const idx = ALL_LESSONS_ORDERED.findIndex(l => l.id === lessonId);
    if (idx === 0) return 'available';
    if (idx === -1) return 'available';
    const prev = ALL_LESSONS_ORDERED[idx - 1];
    const prevStatus = data.lessons[prev.id] ? data.lessons[prev.id].status : 'locked';
    return prevStatus === 'approved' ? 'available' : 'locked';
  }

  function markViewed(lessonId) {
    const data = load();
    if (!data.lessons[lessonId]) data.lessons[lessonId] = {};
    data.lessons[lessonId].viewed = true;
    if (!data.lessons[lessonId].status || data.lessons[lessonId].status === 'locked') {
      data.lessons[lessonId].status = 'available';
    }
    save(data);
  }

  function submitHomework(lessonId, answers) {
    const data = load();
    if (!data.lessons[lessonId]) data.lessons[lessonId] = {};
    data.lessons[lessonId].homeworkSubmitted = true;
    data.lessons[lessonId].status = 'pending';
    data.lessons[lessonId].submittedAt = Date.now();
    data.lessons[lessonId].answers = answers || {};
    data.lessons[lessonId].feedback = '';
    save(data);
  }

  function setApproval(lessonId, status, feedback) {
    const data = load();
    if (!data.lessons[lessonId]) data.lessons[lessonId] = {};
    data.lessons[lessonId].status = status; // 'approved' | 'needs_practice'
    data.lessons[lessonId].feedback = feedback || '';
    data.lessons[lessonId].reviewedAt = Date.now();
    save(data);
  }

  function saveQuizScore(lessonId, score, total) {
    const data = load();
    data.quizScores[lessonId] = {score, total, completedAt: Date.now()};
    save(data);
  }

  function getOverallStats() {
    const data = load();
    const total = (typeof ALL_LESSONS_ORDERED !== 'undefined') ? ALL_LESSONS_ORDERED.length : 15;
    let approved = 0, pending = 0, needsPractice = 0;
    Object.values(data.lessons).forEach(l => {
      if (l.status === 'approved') approved++;
      else if (l.status === 'pending') pending++;
      else if (l.status === 'needs_practice') needsPractice++;
    });
    return {
      total,
      approved,
      pending,
      needsPractice,
      percent: total > 0 ? Math.round((approved / total) * 100) : 0
    };
  }

  function getLevelStats(level) {
    if (typeof LESSONS === 'undefined' || !LESSONS[level]) return {total:0, approved:0, percent:0};
    const data = load();
    const lessons = LESSONS[level];
    let approved = 0;
    lessons.forEach(l => {
      if (data.lessons[l.id] && data.lessons[l.id].status === 'approved') approved++;
    });
    return {
      total: lessons.length,
      approved,
      percent: lessons.length > 0 ? Math.round((approved / lessons.length) * 100) : 0
    };
  }

  function getAllSubmissions() {
    const data = load();
    const subs = [];
    Object.entries(data.lessons).forEach(([id, info]) => {
      if (info.homeworkSubmitted) {
        subs.push({lessonId: id, ...info});
      }
    });
    subs.sort((a,b) => (b.submittedAt || 0) - (a.submittedAt || 0));
    return subs;
  }

  function reset() {
    if (confirm('Are you sure? This will erase all your progress.')) {
      localStorage.removeItem(KEY);
      location.reload();
    }
  }

  return {
    getAll, load, save,
    getLessonStatus, markViewed, submitHomework, setApproval,
    saveQuizScore, getOverallStats, getLevelStats, getAllSubmissions,
    reset
  };
})();
