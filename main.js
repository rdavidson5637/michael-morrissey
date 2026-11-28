// Vanilla JS, no build step. Works when index.html is opened directly from disk (file://).
(function () {
  'use strict';

  var root = document.documentElement;
  root.classList.add('js-enabled');

  var reducedMotionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
  var coarsePointerQuery = window.matchMedia('(hover: none), (pointer: coarse)');

  function prefersReducedMotion() {
    return reducedMotionQuery.matches;
  }

  function isTouchOrMobile() {
    return (
      coarsePointerQuery.matches ||
      window.innerWidth <= 720 ||
      ('ontouchstart' in window && navigator.maxTouchPoints > 0)
    );
  }

  // Neutral, clearly labelled inline SVG placeholder so missing artwork files
  // never trigger 404 or ERR_FILE_NOT_FOUND console errors on file:// or HTTP.
  function makePlaceholderDataUri(label, width, height, tone) {
    var w = width || 1200;
    var h = height || 800;
    var bg = tone === 'dark' ? '#1C201E' : '#E5E1D7';
    var frame = tone === 'dark' ? '#363C39' : '#CBC5B8';
    var kickerColor = tone === 'dark' ? '#C2BFB6' : '#53524C';
    var labelColor = tone === 'dark' ? '#F6F4EF' : '#161614';
    var rawLabel = String(label || 'artwork/missing-asset');
    var fontSize = rawLabel.length > 36 ? 21 : 25;
    var safeLabel = rawLabel
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');

    var svg =
      '<svg xmlns="http://www.w3.org/2000/svg" width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<rect width="100%" height="100%" fill="' + bg + '"/>' +
      '<rect x="32" y="32" width="' + (w - 64) + '" height="' + (h - 64) + '" fill="none" stroke="' + frame + '" stroke-width="2"/>' +
      '<line x1="32" y1="32" x2="80" y2="32" stroke="#8F3A1E" stroke-width="3"/>' +
      '<line x1="32" y1="32" x2="32" y2="80" stroke="#8F3A1E" stroke-width="3"/>' +
      '<text x="50%" y="45%" text-anchor="middle" fill="' + kickerColor + '" font-family="sans-serif" font-size="22" letter-spacing="4">PLACEHOLDER IMAGE</text>' +
      '<text x="50%" y="54%" text-anchor="middle" fill="' + labelColor + '" font-family="monospace" font-size="' + fontSize + '">' + safeLabel + '</text>' +
      '</svg>';

    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  // Hydrate static placeholder images (e.g. About carousel) until artwork is supplied
  function initPlaceholderImages() {
    var imgs = document.querySelectorAll('img[data-placeholder-image]');
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      if (img.getAttribute('data-artwork-ready') === 'true') {
        img.src = img.getAttribute('data-artwork-src') || '';
        continue;
      }
      var label = img.getAttribute('data-placeholder-label') || img.getAttribute('data-artwork-src');
      var w = parseInt(img.getAttribute('width'), 10) || 1200;
      var h = parseInt(img.getAttribute('height'), 10) || 900;
      var tone = img.getAttribute('data-placeholder-tone') || 'light';
      img.src = makePlaceholderDataUri(label, w, h, tone);
    }
  }

  // Hydrate header video reel: show neutral placeholder poster until real artwork is flagged ready
  function initHeroVideo() {
    var video = document.querySelector('.hero__video');
    if (!video) return;
    if (video.getAttribute('data-artwork-ready') === 'true') {
      var src = video.getAttribute('data-artwork-src');
      var poster = video.getAttribute('data-artwork-poster');
      if (poster) video.setAttribute('poster', poster);
      if (src) {
        video.setAttribute('src', src);
        video.classList.add('is-ready');
      }
      return;
    }
    if (!video.getAttribute('poster')) {
      video.setAttribute(
        'poster',
        makePlaceholderDataUri(
          video.getAttribute('data-artwork-poster') || 'artwork/reel_poster.jpg',
          1920,
          1080,
          'dark'
        )
      );
    }
    video.classList.add('is-ready');
  }

  // Mobile navigation toggle
  function initNav() {
    var toggle = document.querySelector('.site-nav__toggle');
    var links = document.getElementById('site-nav-links');
    if (!toggle || !links) return;

    function setOpen(open) {
      links.classList.toggle('is-open', open);
      toggle.setAttribute('aria-expanded', String(open));
      var label = toggle.querySelector('.site-nav__toggle-label');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    }

    toggle.addEventListener('click', function () {
      var isOpen = links.classList.contains('is-open');
      setOpen(!isOpen);
    });

    links.addEventListener('click', function (e) {
      if (e.target.closest('a')) {
        setOpen(false);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        setOpen(false);
        toggle.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (
        links.classList.contains('is-open') &&
        !e.target.closest('.site-nav')
      ) {
        setOpen(false);
      }
    });
  }

  // About image carousel: 5s auto-advance, soft crossfade, dot indicators, pause on hover/focus
  function initCarousel() {
    var carousel = document.querySelector('[data-carousel]');
    if (!carousel) return;

    var slides = carousel.querySelectorAll('[data-carousel-slide]');
    var dots = carousel.querySelectorAll('[data-carousel-dot]');
    var status = carousel.querySelector('[data-carousel-status]');
    if (!slides.length) return;

    var current = 0;
    var timer = null;
    var paused = false;
    var INTERVAL_MS = 5000;

    function show(index) {
      current = (index + slides.length) % slides.length;
      for (var i = 0; i < slides.length; i++) {
        var active = i === current;
        slides[i].classList.toggle('is-active', active);
        slides[i].setAttribute('aria-hidden', String(!active));
      }
      for (var j = 0; j < dots.length; j++) {
        var isDotActive = j === current;
        dots[j].classList.toggle('is-active', isDotActive);
        dots[j].setAttribute('aria-current', String(isDotActive));
      }
      if (status) {
        status.textContent = String(current + 1) + ' / ' + String(slides.length);
      }
    }

    function stopTimer() {
      if (timer) {
        window.clearInterval(timer);
        timer = null;
      }
    }

    function startTimer() {
      stopTimer();
      if (paused || prefersReducedMotion()) return;
      timer = window.setInterval(function () {
        show(current + 1);
      }, INTERVAL_MS);
    }

    for (var d = 0; d < dots.length; d++) {
      (function (idx) {
        dots[idx].addEventListener('click', function () {
          show(idx);
          startTimer();
        });
      })(d);
    }

    carousel.addEventListener('mouseenter', function () {
      paused = true;
      stopTimer();
    });

    carousel.addEventListener('mouseleave', function () {
      paused = false;
      startTimer();
    });

    carousel.addEventListener('focusin', function () {
      paused = true;
      stopTimer();
    });

    carousel.addEventListener('focusout', function (e) {
      if (!carousel.contains(e.relatedTarget)) {
        paused = false;
        startTimer();
      }
    });

    if (typeof reducedMotionQuery.addEventListener === 'function') {
      reducedMotionQuery.addEventListener('change', function () {
        if (prefersReducedMotion()) {
          stopTimer();
        } else {
          startTimer();
        }
      });
    }

    show(0);
    startTimer();
  }

  // Render three featured project tiles from window.PROJECTS (projects.js)
  function initFeaturedProjects() {
    var container = document.querySelector('[data-featured-projects]');
    if (!container) return;

    var all = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];
    var featured = all.filter(function (item) {
      return item && item.featured === true;
    });
    var list = (featured.length >= 3 ? featured : all).slice(0, 3);

    container.innerHTML = '';

    if (!list.length) {
      var empty = document.createElement('p');
      empty.className = 'work__fallback';
      empty.textContent = 'PLACEHOLDER: Add projects to projects.js to populate My Work.';
      container.appendChild(empty);
      return;
    }

    for (var i = 0; i < list.length; i++) {
      var project = list[i];
      var href = 'project.html?p=' + encodeURIComponent(project.slug || '');

      var article = document.createElement('article');
      article.className = 'work-tile';

      var mediaLink = document.createElement('a');
      mediaLink.className = 'work-tile__media-link';
      mediaLink.href = href;
      mediaLink.setAttribute('aria-label', 'View project: ' + (project.title || 'Project'));

      var img = document.createElement('img');
      img.className = 'work-tile__img';
      img.width = 1200;
      img.height = 800;
      img.loading = 'lazy';
      img.alt = project.thumbnailAlt || project.title || 'Project image';

      if (project.placeholderArtwork || !project.thumbnail) {
        img.src = makePlaceholderDataUri(
          project.thumbnail || 'artwork/' + (project.slug || 'project') + '/thumb.jpg',
          1200,
          800,
          'light'
        );
      } else {
        img.src = project.thumbnail;
      }

      mediaLink.appendChild(img);
      article.appendChild(mediaLink);

      var meta = document.createElement('div');
      meta.className = 'work-tile__meta';

      var heading = document.createElement('h3');
      heading.className = 'work-tile__title';

      var titleLink = document.createElement('a');
      titleLink.href = href;
      titleLink.textContent = project.title || 'Untitled project';
      heading.appendChild(titleLink);

      var output = document.createElement('p');
      output.className = 'work-tile__output';
      output.textContent = project.output || '';

      meta.appendChild(heading);
      meta.appendChild(output);
      article.appendChild(meta);

      container.appendChild(article);
    }
  }

  // Scroll-into-view fade-up (IntersectionObserver, 0->100%, ~40px, ~0.8s)
  function initRevealAnimations() {
    var nodes = document.querySelectorAll('[data-reveal]');
    if (!nodes.length) return;

    if (prefersReducedMotion() || !('IntersectionObserver' in window)) {
      for (var i = 0; i < nodes.length; i++) {
        nodes[i].classList.add('is-visible');
      }
      return;
    }

    var observer = new IntersectionObserver(
      function (entries, obs) {
        for (var j = 0; j < entries.length; j++) {
          if (entries[j].isIntersecting) {
            entries[j].target.classList.add('is-visible');
            obs.unobserve(entries[j].target);
          }
        }
      },
      {
        rootMargin: '0px 0px -2% 0px',
        threshold: 0.02
      }
    );

    for (var k = 0; k < nodes.length; k++) {
      observer.observe(nodes[k]);
    }
  }

  // Subtle GPU-composited desktop parallax for Hero and My Work (off on touch and reduced-motion)
  function initParallax() {
    var heroInner = document.querySelector('[data-parallax-hero]');
    var workSection = document.getElementById('work');
    var workParallax = document.querySelector('[data-parallax-work]');
    if (!heroInner && !workParallax) return;

    var ticking = false;

    function resetTransforms() {
      if (heroInner) heroInner.style.transform = '';
      if (workParallax) workParallax.style.transform = '';
    }

    function update() {
      ticking = false;
      if (prefersReducedMotion() || isTouchOrMobile()) {
        resetTransforms();
        return;
      }

      var vh = window.innerHeight || 900;
      var scrollY = window.scrollY || window.pageYOffset || 0;

      if (heroInner) {
        var heroOffset = Math.min(scrollY * 0.18, 96);
        heroInner.style.transform = 'translate3d(0, ' + heroOffset.toFixed(1) + 'px, 0)';
      }

      if (workSection && workParallax) {
        var rect = workSection.getBoundingClientRect();
        var progress = (rect.top - vh * 0.5) / vh;
        var clamped = Math.max(-1, Math.min(1, progress));
        var workOffset = clamped * 24;
        workParallax.style.transform = 'translate3d(0, ' + workOffset.toFixed(1) + 'px, 0)';
      }
    }

    function onScroll() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(update);
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    update();
  }

  // Footer copyright year
  function initFooterYear() {
    var year = document.querySelector('[data-year]');
    if (year) {
      year.textContent = String(new Date().getFullYear());
    }
  }

  initPlaceholderImages();
  initHeroVideo();
  initNav();
  initCarousel();
  initFeaturedProjects();
  initRevealAnimations();
  initParallax();
  initFooterYear();
})();
