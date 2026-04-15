/* navigation.js — Mobile menu and dropdown handling */

document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.getElementById('menuToggle');
  const nav = document.getElementById('mainNav');
  if (toggle && nav) {
    toggle.addEventListener('click', function() {
      nav.classList.toggle('open');
    });
  }

  // Mobile dropdown handling
  document.querySelectorAll('.dropdown > a').forEach(link => {
    link.addEventListener('click', function(e) {
      if (window.innerWidth <= 768) {
        e.preventDefault();
        this.parentElement.classList.toggle('open');
      }
    });
  });

  // Close menu when clicking a link (mobile)
  document.querySelectorAll('.main-nav a').forEach(link => {
    if (!link.parentElement.classList.contains('dropdown')) {
      link.addEventListener('click', function() {
        if (nav && window.innerWidth <= 768) nav.classList.remove('open');
      });
    }
  });
});
