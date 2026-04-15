/* quiz.js — Interactive quiz and exercise rendering */

const Quiz = (function() {

  function renderQuiz(container, questions, onComplete) {
    let score = 0;
    let answered = 0;
    container.innerHTML = '';

    questions.forEach((q, i) => {
      const div = document.createElement('div');
      div.className = 'exercise';
      div.innerHTML = `
        <h4>Question ${i+1}: ${escapeHtml(q.q)}</h4>
        <div class="options" id="opts-${i}"></div>
        <div class="feedback" id="fb-${i}"></div>
      `;
      container.appendChild(div);

      const optsDiv = div.querySelector('#opts-' + i);
      const fbDiv = div.querySelector('#fb-' + i);

      q.options.forEach((opt, j) => {
        const btn = document.createElement('button');
        btn.className = 'option-btn';
        btn.textContent = opt;
        btn.addEventListener('click', function() {
          if (btn.dataset.answered === 'true') return;
          // Disable all
          optsDiv.querySelectorAll('.option-btn').forEach(b => b.dataset.answered = 'true');
          if (j === q.answer) {
            btn.classList.add('correct');
            fbDiv.className = 'feedback show correct';
            fbDiv.textContent = '✓ Correct! Well done.';
            score++;
          } else {
            btn.classList.add('wrong');
            optsDiv.querySelectorAll('.option-btn')[q.answer].classList.add('correct');
            fbDiv.className = 'feedback show wrong';
            fbDiv.textContent = '✗ Not quite. The correct answer is: "' + q.options[q.answer] + '". Try to remember it!';
          }
          answered++;
          if (answered === questions.length && typeof onComplete === 'function') {
            setTimeout(() => onComplete(score, questions.length), 600);
          }
        });
        optsDiv.appendChild(btn);
      });
    });
  }

  function renderErrorExercises(container, errors) {
    container.innerHTML = '';
    errors.forEach((err, i) => {
      const div = document.createElement('div');
      div.className = 'exercise';
      div.innerHTML = `
        <h4>Exercise ${i+1}: Find and fix the mistake</h4>
        <p><strong>Sentence:</strong> <em>"${escapeHtml(err.bad)}"</em></p>
        <label>Type the correct sentence:</label>
        <input type="text" id="err-${i}" placeholder="Write the correct version here">
        <button class="btn btn-primary btn-sm" style="margin-top:0.5rem" data-idx="${i}">Check</button>
        <div class="feedback" id="errfb-${i}"></div>
      `;
      container.appendChild(div);
    });

    container.querySelectorAll('button[data-idx]').forEach(btn => {
      btn.addEventListener('click', function() {
        const i = parseInt(btn.dataset.idx);
        const input = document.getElementById('err-' + i);
        const fb = document.getElementById('errfb-' + i);
        const user = input.value.trim().toLowerCase().replace(/[.,!?]$/g, '');
        const correct = errors[i].good.trim().toLowerCase().replace(/[.,!?]$/g, '');
        if (user === correct) {
          fb.className = 'feedback show correct';
          fb.innerHTML = '✓ Correct! <br><strong>Tip:</strong> ' + escapeHtml(errors[i].tip);
        } else {
          fb.className = 'feedback show wrong';
          fb.innerHTML = '✗ Not quite. The correct sentence is: <strong>"' + escapeHtml(errors[i].good) + '"</strong><br><strong>Tip:</strong> ' + escapeHtml(errors[i].tip) + '<br><button class="btn btn-sm btn-ghost" onclick="document.getElementById(\'err-' + i + '\').value=\'\'; this.parentElement.classList.remove(\'show\');">Try again</button>';
        }
      });
    });
  }

  function renderReadingComprehension(container, reading) {
    container.innerHTML = `
      <div class="example-box">
        <p>${escapeHtml(reading.text)}</p>
      </div>
      <h3>Questions about the paragraph:</h3>
      <div id="reading-quiz"></div>
    `;
    renderQuiz(container.querySelector('#reading-quiz'), reading.questions);
  }

  function escapeHtml(s) {
    if (typeof s !== 'string') return '';
    return s.replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
  }

  return { renderQuiz, renderErrorExercises, renderReadingComprehension, escapeHtml };
})();
