/* shared-header.js — Injects the same header on every sub-page */

document.addEventListener('DOMContentLoaded', function() {
  const placeholder = document.getElementById('header-placeholder');
  if (!placeholder) return;
  placeholder.outerHTML = `
<header class="site-header">
  <div class="brand"><a href="../index.html">📚 My English Journey</a></div>
  <button class="menu-toggle" id="menuToggle" aria-label="Open menu">☰</button>
  <nav class="main-nav" id="mainNav">
    <ul>
      <li><a href="../index.html" title="Go to home">Home</a></li>
      <li class="dropdown">
        <a href="lessons.html" title="Choose a level">Levels ▾</a>
        <ul class="dropdown-menu">
          <li><a href="lessons.html?level=A1">A1 — Beginner</a></li>
          <li><a href="lessons.html?level=A2">A2 — Elementary</a></li>
          <li><a href="lessons.html?level=B1">B1 — Intermediate</a></li>
          <li><a href="lessons.html?level=B2">B2 — Upper Intermediate</a></li>
          <li><a href="lessons.html?level=C1">C1 — Advanced</a></li>
        </ul>
      </li>
      <li><a href="lessons.html" title="See all lessons">Lessons</a></li>
      <li class="dropdown">
        <a href="practice.html" title="Practice activities">Practice ▾</a>
        <ul class="dropdown-menu">
          <li><a href="listening.html">Listening</a></li>
          <li><a href="reading.html">Reading</a></li>
          <li><a href="writing.html">Writing</a></li>
          <li><a href="speaking.html">Speaking</a></li>
        </ul>
      </li>
      <li><a href="homework.html" title="Your homework">Homework</a></li>
      <li><a href="progress.html" title="See your progress">Progress</a></li>
      <li><a href="teacher.html" title="Teacher area">Teacher</a></li>
      <li><a href="help.html" title="How to use this site">Help</a></li>
    </ul>
  </nav>
</header>`;
  // Re-init nav handlers
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', () => nav.classList.toggle('open'));
  }
  document.querySelectorAll('.dropdown > a').forEach(link => {
    link.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle('open');
      }
    });
  });
});
