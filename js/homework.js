/* homework.js — Handles homework submissions and display */

const Homework = (function() {

  function renderHomework(container, lesson, onSubmit) {
    const hw = lesson.homework;
    container.innerHTML = `
      <div class="lesson-section">
        <h2>📝 Homework: ${Quiz.escapeHtml(lesson.title)}</h2>
        <p>Complete all 4 tasks. When done, click "Homework Complete". Your teacher will check it.</p>

        <div class="exercise">
          <h4>🗣️ Speaking Task</h4>
          <p>${Quiz.escapeHtml(hw.speaking)}</p>
          <label>Write a short note about how it went (optional):</label>
          <textarea id="hw-speaking" rows="2" placeholder="e.g. I practiced 3 times. It felt good."></textarea>
        </div>

        <div class="exercise">
          <h4>✍️ Writing Task</h4>
          <p>${Quiz.escapeHtml(hw.writing)}</p>
          <label>Write your answer here:</label>
          <textarea id="hw-writing" rows="5" placeholder="Write your sentences..."></textarea>
        </div>

        <div class="exercise">
          <h4>📖 Reading Task</h4>
          <p>${Quiz.escapeHtml(hw.reading)}</p>
          <label>Did you complete it? Add notes (optional):</label>
          <textarea id="hw-reading" rows="2" placeholder="e.g. I read it 3 times."></textarea>
        </div>

        <div class="exercise">
          <h4>🎧 Listening Task</h4>
          <p>${Quiz.escapeHtml(hw.listening)}</p>
          <label>What did you listen to? (optional):</label>
          <textarea id="hw-listening" rows="2" placeholder="e.g. I watched a BBC video."></textarea>
        </div>

        <div id="hw-status"></div>

        <div style="display:flex; gap:0.75rem; flex-wrap:wrap; margin-top:1rem;">
          <button id="hw-submit" class="btn btn-primary">✓ Homework Complete</button>
          <a href="../pages/lessons.html" class="btn btn-ghost">Back to Lessons</a>
        </div>
      </div>
    `;

    // Pre-fill if already submitted
    const data = Progress.getAll();
    const existing = data.lessons[lesson.id];
    if (existing && existing.answers) {
      if (existing.answers.speaking) document.getElementById('hw-speaking').value = existing.answers.speaking;
      if (existing.answers.writing) document.getElementById('hw-writing').value = existing.answers.writing;
      if (existing.answers.reading) document.getElementById('hw-reading').value = existing.answers.reading;
      if (existing.answers.listening) document.getElementById('hw-listening').value = existing.answers.listening;
    }

    if (existing && existing.status === 'pending') {
      document.getElementById('hw-status').innerHTML =
        '<div class="feedback show" style="background:#fef3c7;color:#92400e;display:block;margin-top:1rem">⏳ Status: <strong>Pending Approval</strong> — Your teacher will review this.</div>';
    } else if (existing && existing.status === 'approved') {
      document.getElementById('hw-status').innerHTML =
        '<div class="feedback show correct" style="display:block;margin-top:1rem">✓ Status: <strong>Approved!</strong> Great work!' +
        (existing.feedback ? '<br><strong>Teacher comment:</strong> ' + Quiz.escapeHtml(existing.feedback) : '') + '</div>';
    } else if (existing && existing.status === 'needs_practice') {
      document.getElementById('hw-status').innerHTML =
        '<div class="feedback show wrong" style="display:block;margin-top:1rem">⚠️ Status: <strong>Needs More Practice</strong>' +
        (existing.feedback ? '<br><strong>Teacher comment:</strong> ' + Quiz.escapeHtml(existing.feedback) : '') +
        '<br>Please redo the homework and submit again.</div>';
    }

    document.getElementById('hw-submit').addEventListener('click', function() {
      const answers = {
        speaking: document.getElementById('hw-speaking').value.trim(),
        writing: document.getElementById('hw-writing').value.trim(),
        reading: document.getElementById('hw-reading').value.trim(),
        listening: document.getElementById('hw-listening').value.trim()
      };
      Progress.submitHomework(lesson.id, answers);
      showCompletionModal(lesson);
      if (typeof onSubmit === 'function') onSubmit();
    });
  }

  function showCompletionModal(lesson) {
    const modal = document.createElement('div');
    modal.className = 'modal-overlay show';
    modal.innerHTML = `
      <div class="modal">
        <h2>🎉 Well Done!</h2>
        <p>You completed the homework for:</p>
        <p><strong>${Quiz.escapeHtml(lesson.title)}</strong></p>
        <p style="margin-top:1rem">Status: <span class="status status-pending">Pending Approval</span></p>
        <p style="margin-top:1rem">Your teacher will listen to you and approve when ready.</p>
        <p style="font-size:1.1rem;color:var(--secondary);margin-top:1rem">💪 Keep up the great work!</p>
        <div class="modal-actions">
          <a href="../pages/lessons.html" class="btn btn-primary">Back to Lessons</a>
          <a href="../pages/homework.html" class="btn btn-secondary">My Homework</a>
        </div>
      </div>
    `;
    document.body.appendChild(modal);
  }

  return { renderHomework };
})();
