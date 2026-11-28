// Vanilla JS, no build step. Works when index.html is opened directly from disk.
(function () {
  'use strict';

  // Mobile nav toggle
  var toggle = document.querySelector('.site-nav__toggle');
  var links = document.getElementById('site-nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('is-open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  // Footer year
  var year = document.querySelector('[data-year]');
  if (year) year.textContent = String(new Date().getFullYear());
})();
