/* teacher.js — Teacher dashboard and approval workflow */

const Teacher = (function() {

  function findLesson(lessonId) {
    if (typeof ALL_LESSONS_ORDERED === 'undefined') return null;
    return ALL_LESSONS_ORDERED.find(l => l.id === lessonId);
  }

  function renderDashboard(container) {
    const subs = Progress.getAllSubmissions();
    const stats = Progress.getOverallStats();

    container.innerHTML = `
      <div class="lesson-section">
        <h2>👩‍🏫 Teacher Dashboard</h2>
        <p>This is where you (the teacher) review the learner's homework. Listen to them speak the speaking task, then approve or ask them to practice more.</p>

        <div class="card-grid" style="margin-top:1rem">
          <div class="card"><h3>${stats.approved}</h3><p>Approved Lessons</p></div>
          <div class="card"><h3>${stats.pending}</h3><p>Pending Review</p></div>
          <div class="card"><h3>${stats.needsPractice}</h3><p>Needs Practice</p></div>
          <div class="card"><h3>${stats.percent}%</h3><p>Overall Progress</p></div>
        </div>
      </div>

      <div class="lesson-section">
        <h2>📋 Homework Submissions</h2>
        <div id="submissions-list"></div>
      </div>
    `;

    const list = container.querySelector('#submissions-list');
    if (subs.length === 0) {
      list.innerHTML = '<p style="text-align:center;padding:2rem;color:var(--text-light)">No homework submitted yet.</p>';
      return;
    }

    subs.forEach(sub => {
      const lesson = findLesson(sub.lessonId);
      if (!lesson) return;

      const div = document.createElement('div');
      div.className = 'submission ' + (sub.status === 'approved' ? 'approved' : sub.status === 'needs_practice' ? 'needs-practice' : '');

      const statusBadge = sub.status === 'approved'
        ? '<span class="status status-approved">Approved</span>'
        : sub.status === 'needs_practice'
        ? '<span class="status status-needs-practice">Needs Practice</span>'
        : '<span class="status status-pending">Pending Review</span>';

      const date = sub.submittedAt ? new Date(sub.submittedAt).toLocaleDateString() : '—';

      div.innerHTML = `
        <div class="submission-header">
          <div>
            <h3 style="color:var(--primary-dark)">${Quiz.escapeHtml(lesson.title)}</h3>
            <p style="color:var(--text-light);font-size:0.9rem">Level ${lesson.level} · Submitted ${date}</p>
          </div>
          ${statusBadge}
        </div>

        <div class="submission-tasks">
          <p><strong>🗣️ Speaking task:</strong> ${Quiz.escapeHtml(lesson.homework.speaking)}</p>
          ${sub.answers && sub.answers.speaking ? '<p style="color:var(--text-light);margin-left:1rem">Learner note: ' + Quiz.escapeHtml(sub.answers.speaking) + '</p>' : ''}

          <p><strong>✍️ Writing task:</strong> ${Quiz.escapeHtml(lesson.homework.writing)}</p>
          ${sub.answers && sub.answers.writing ? '<div style="background:#fff;padding:0.75rem;border-radius:6px;margin:0.5rem 0 0.5rem 1rem"><strong>Answer:</strong><br>' + Quiz.escapeHtml(sub.answers.writing).replace(/\n/g,'<br>') + '</div>' : ''}

          <p><strong>📖 Reading task:</strong> ${Quiz.escapeHtml(lesson.homework.reading)}</p>
          ${sub.answers && sub.answers.reading ? '<p style="color:var(--text-light);margin-left:1rem">Learner note: ' + Quiz.escapeHtml(sub.answers.reading) + '</p>' : ''}

          <p><strong>🎧 Listening task:</strong> ${Quiz.escapeHtml(lesson.homework.listening)}</p>
          ${sub.answers && sub.answers.listening ? '<p style="color:var(--text-light);margin-left:1rem">Learner note: ' + Quiz.escapeHtml(sub.answers.listening) + '</p>' : ''}
        </div>

        ${sub.feedback ? '<div class="example-box"><strong>Previous comment:</strong> ' + Quiz.escapeHtml(sub.feedback) + '</div>' : ''}

        <div class="form-group">
          <label for="fb-${sub.lessonId}">Add comment (optional):</label>
          <textarea id="fb-${sub.lessonId}" rows="2" placeholder="Write feedback for the learner...">${Quiz.escapeHtml(sub.feedback || '')}</textarea>
        </div>

        <div style="display:flex;gap:0.5rem;flex-wrap:wrap">
          <button class="btn btn-secondary approve-btn" data-id="${sub.lessonId}">✓ Approve</button>
          <button class="btn btn-warning practice-btn" data-id="${sub.lessonId}">⚠ Needs Practice</button>
        </div>
      `;
      list.appendChild(div);
    });

    list.querySelectorAll('.approve-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const fb = document.getElementById('fb-' + id).value.trim();
        Progress.setApproval(id, 'approved', fb || 'Great work! ✓');
        renderDashboard(container);
      });
    });

    list.querySelectorAll('.practice-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const id = btn.dataset.id;
        const fb = document.getElementById('fb-' + id).value.trim();
        if (!fb) {
          alert('Please add a comment to help the learner know what to practice.');
          return;
        }
        Progress.setApproval(id, 'needs_practice', fb);
        renderDashboard(container);
      });
    });
  }

  return { renderDashboard };
})();
