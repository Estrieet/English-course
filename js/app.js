/* app.js — Main application logic, lesson page rendering */

const App = (function() {

  function getQueryParam(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
  }

  function escapeHtml(s) {
    if (typeof s !== 'string') return '';
    return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  }

  function findLesson(id) {
    if (typeof ALL_LESSONS_ORDERED === 'undefined') return null;
    return ALL_LESSONS_ORDERED.find(l => l.id === id);
  }

  function getNextLesson(id) {
    const idx = ALL_LESSONS_ORDERED.findIndex(l => l.id === id);
    if (idx === -1 || idx === ALL_LESSONS_ORDERED.length - 1) return null;
    return ALL_LESSONS_ORDERED[idx + 1];
  }

  // Render full lesson view
  function renderLesson(container, lesson) {
    Progress.markViewed(lesson.id);
    const status = Progress.getLessonStatus(lesson.id);

    container.innerHTML = `
      <h1 class="page-title">${escapeHtml(lesson.title)}</h1>
      <p style="margin-bottom:1.5rem"><span class="status status-${status === 'available' ? 'available' : status}">Level ${lesson.level} · ${status.replace('_',' ')}</span></p>

      <section class="lesson-section">
        <h2>🎯 What You Will Learn</h2>
        <p>${escapeHtml(lesson.goal)}</p>
      </section>

      <section class="lesson-section">
        <h2>💡 Simple Explanation</h2>
        <p>${escapeHtml(lesson.explain)}</p>
        <h3>Examples:</h3>
        <ul>${lesson.examples.map(e => '<li>' + escapeHtml(e) + '</li>').join('')}</ul>
      </section>

      <section class="lesson-section">
        <h2>📚 Vocabulary</h2>
        <ul>
          ${lesson.vocab.map(v => '<li><strong>' + escapeHtml(v.word) + ':</strong> ' + escapeHtml(v.meaning) + '</li>').join('')}
        </ul>
      </section>

      <section class="lesson-section">
        <h2>📐 Grammar Tip</h2>
        <div class="tip-box">${escapeHtml(lesson.grammar)}</div>
      </section>

      <section class="lesson-section">
        <h2>📖 Reading Practice</h2>
        <div id="reading-section"></div>
      </section>

      <section class="lesson-section">
        <h2>🎧 Listening Practice</h2>
        <div class="example-box">
          <p>${escapeHtml(lesson.listening.script)}</p>
        </div>
        <p><strong>What to do:</strong> ${escapeHtml(lesson.listening.instruction)}</p>
      </section>

      <section class="lesson-section">
        <h2>✍️ Writing Practice</h2>
        <p><strong>Task:</strong> ${escapeHtml(lesson.writing.prompt)}</p>
        <div class="example-box"><strong>Example:</strong> ${escapeHtml(lesson.writing.example)}</div>
        <textarea rows="5" placeholder="Write your sentences here..." id="writing-practice"></textarea>
        <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" onclick="alert('Great! Save this and use it in your homework.')">Save Practice</button>
      </section>

      <section class="lesson-section">
        <h2>🗣️ Speaking Practice</h2>
        <p>${escapeHtml(lesson.speaking.prompt)}</p>
        <div class="tip-box">💡 Tip: Speak out loud, even if you are alone. Hearing your voice helps you learn!</div>
      </section>

      <section class="lesson-section">
        <h2>🔍 Find and Fix Errors</h2>
        <div id="errors-section"></div>
      </section>

      <section class="lesson-section">
        <h2>📝 Quick Quiz</h2>
        <div id="quiz-section"></div>
        <div id="quiz-result"></div>
      </section>

      <section class="lesson-section" style="text-align:center;background:linear-gradient(135deg,#dbeafe,#ede9fe)">
        <h2>🎉 Lesson Complete!</h2>
        <p>You finished this lesson. Now do the homework to practice more.</p>
        <div style="margin-top:1rem;display:flex;gap:0.75rem;justify-content:center;flex-wrap:wrap">
          <a href="homework.html?lesson=${lesson.id}" class="btn btn-primary">📝 Go to Homework</a>
          <a href="lessons.html" class="btn btn-ghost">All Lessons</a>
        </div>
      </section>
    `;

    Quiz.renderReadingComprehension(container.querySelector('#reading-section'), lesson.reading);
    Quiz.renderErrorExercises(container.querySelector('#errors-section'), lesson.errors);
    Quiz.renderQuiz(container.querySelector('#quiz-section'), lesson.quiz, function(score, total) {
      Progress.saveQuizScore(lesson.id, score, total);
      const result = container.querySelector('#quiz-result');
      const msg = score === total ? '🌟 Perfect!' : score >= total / 2 ? '👍 Good job!' : '💪 Keep practicing!';
      result.innerHTML = `<div class="feedback show correct" style="display:block;margin-top:1rem;text-align:center;font-size:1.2rem">${msg} You scored ${score} out of ${total}.</div>`;
    });
  }

  // Render list of lessons (optionally filtered by level)
  function renderLessonList(container, levelFilter) {
    const levels = levelFilter ? [levelFilter] : ['A1','A2','B1','B2','C1'];
    container.innerHTML = '<h1 class="page-title">📚 Lessons</h1>';

    if (!levelFilter) {
      container.innerHTML += `<p style="margin-bottom:1.5rem">Choose a level to see all lessons. Lessons unlock one by one as the teacher approves your homework.</p>`;
    }

    levels.forEach(level => {
      if (!LESSONS[level]) return;
      const stats = Progress.getLevelStats(level);
      const section = document.createElement('section');
      section.className = 'lesson-section';
      section.innerHTML = `
        <h2>Level ${level} <span style="font-size:1rem;color:var(--text-light);font-weight:normal">— ${stats.approved}/${stats.total} approved (${stats.percent}%)</span></h2>
        <div class="progress-bar"><div class="progress-fill" style="width:${stats.percent}%"></div></div>
        <div class="lesson-list" id="list-${level}" style="margin-top:1rem"></div>
      `;
      container.appendChild(section);

      const list = section.querySelector('#list-' + level);
      LESSONS[level].forEach(lesson => {
        const status = Progress.getLessonStatus(lesson.id);
        const isLocked = status === 'locked';
        const item = document.createElement('div');
        item.className = 'lesson-item' + (isLocked ? ' locked' : '');

        const statusText = {
          'locked': '<span class="status status-locked">🔒 Locked</span>',
          'available': '<span class="status status-available">📖 Available</span>',
          'pending': '<span class="status status-pending">⏳ Pending</span>',
          'approved': '<span class="status status-approved">✓ Approved</span>',
          'needs_practice': '<span class="status status-needs-practice">⚠ Practice More</span>'
        }[status] || '';

        item.innerHTML = `
          <div class="lesson-info">
            <h3>${escapeHtml(lesson.title)}</h3>
            <p>${escapeHtml(lesson.goal)}</p>
            ${statusText}
          </div>
          <div class="lesson-actions">
            ${isLocked
              ? '<button class="btn btn-ghost btn-sm" disabled>🔒 Finish previous lesson first</button>'
              : `<a href="lesson-view.html?id=${lesson.id}" class="btn btn-primary btn-sm">Start Lesson</a>
                 <a href="homework.html?lesson=${lesson.id}" class="btn btn-secondary btn-sm">Homework</a>`
            }
          </div>
        `;
        list.appendChild(item);
      });
    });
  }

  return { renderLesson, renderLessonList, getQueryParam, findLesson, getNextLesson, escapeHtml };
})();
