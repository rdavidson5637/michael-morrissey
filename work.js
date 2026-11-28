// Vanilla JS, no build step. Works from disk (file://) and HTTP.
// Renders homepage featured Work tiles, the Work index page (work.html),
// and the single Project template (project.html?p=<slug>) solely from window.PROJECTS.
(function () {
  'use strict';

  var PROJECTS = Array.isArray(window.PROJECTS) ? window.PROJECTS : [];

  function makePlaceholderDataUri(label, width, height, tone, kickerText) {
    var w = width || 1200;
    var h = height || 800;
    var bg = tone === 'dark' ? '#1C201E' : '#E5E1D7';
    var frame = tone === 'dark' ? '#363C39' : '#CBC5B8';
    var kickerColor = tone === 'dark' ? '#C2BFB6' : '#53524C';
    var labelColor = tone === 'dark' ? '#F6F4EF' : '#161614';
    var rawLabel = String(label || 'artwork/missing-asset');
    var rawKicker = String(kickerText || 'PLACEHOLDER IMAGE');
    var fontSize = rawLabel.length > 42 ? 19 : rawLabel.length > 32 ? 22 : 25;
    var safeLabel = rawLabel
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
    var safeKicker = rawKicker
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
      '<text x="50%" y="45%" text-anchor="middle" fill="' + kickerColor + '" font-family="sans-serif" font-size="22" letter-spacing="4">' + safeKicker + '</text>' +
      '<text x="50%" y="54%" text-anchor="middle" fill="' + labelColor + '" font-family="monospace" font-size="' + fontSize + '">' + safeLabel + '</text>' +
      '</svg>';

    return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  }

  function projectUrl(slug) {
    return 'project.html?p=' + encodeURIComponent(slug || '');
  }

  function getQueryParam(name) {
    var search = window.location.search || '';
    if (typeof URLSearchParams === 'function') {
      return new URLSearchParams(search).get(name);
    }
    var trimmed = search.replace(/^\?/, '');
    if (!trimmed) return null;
    var pairs = trimmed.split('&');
    for (var i = 0; i < pairs.length; i++) {
      var parts = pairs[i].split('=');
      if (decodeURIComponent(parts[0] || '') === name) {
        return decodeURIComponent((parts[1] || '').replace(/\+/g, ' '));
      }
    }
    return null;
  }

  function isSafeExternalUrl(url) {
    return typeof url === 'string' && /^https?:\/\//i.test(url.trim());
  }

  function isPlaceholderEmbed(item) {
    if (!item || !item.id) return true;
    if (item.placeholder === true) return true;
    return /^PLACEHOLDER/i.test(String(item.id).trim());
  }

  function buildEmbedSrc(provider, id) {
    var cleanId = encodeURIComponent(String(id || '').trim());
    if (provider === 'youtube') {
      return 'https://www.youtube-nocookie.com/embed/' + cleanId + '?rel=0';
    }
    if (provider === 'vimeo') {
      return 'https://player.vimeo.com/video/' + cleanId + '?dnt=1';
    }
    return '';
  }

  function createMediaPlaceholderBox(kicker, title, fileText, noteText) {
    var box = document.createElement('div');
    box.className = 'media-placeholder';

    var k = document.createElement('p');
    k.className = 'media-placeholder__kicker';
    k.textContent = kicker;
    box.appendChild(k);

    if (title) {
      var t = document.createElement('p');
      t.className = 'media-placeholder__title';
      t.textContent = title;
      box.appendChild(t);
    }

    if (fileText) {
      var f = document.createElement('p');
      f.className = 'media-placeholder__file';
      f.textContent = fileText;
      box.appendChild(f);
    }

    if (noteText) {
      var n = document.createElement('p');
      n.className = 'media-placeholder__note';
      n.textContent = noteText;
      box.appendChild(n);
    }

    return box;
  }

  // Enhance mobile navigation when running on scaffold main.js (MM-HOME-01 main.js sets .js-enabled)
  function initNavEnhancements() {
    if (document.documentElement.classList.contains('js-enabled')) return;
    var toggle = document.querySelector('.site-nav__toggle');
    var links = document.getElementById('site-nav-links');
    if (!toggle || !links) return;

    function syncLabel() {
      var open = links.classList.contains('is-open');
      var label = toggle.querySelector('.site-nav__toggle-label');
      if (label) label.textContent = open ? 'Close' : 'Menu';
    }

    toggle.addEventListener('click', syncLabel);
    links.addEventListener('click', syncLabel);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && links.classList.contains('is-open')) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        syncLabel();
        toggle.focus();
      }
    });

    document.addEventListener('click', function (e) {
      if (
        links.classList.contains('is-open') &&
        !e.target.closest('.site-nav')
      ) {
        links.classList.remove('is-open');
        toggle.setAttribute('aria-expanded', 'false');
        syncLabel();
      }
    });
  }

  // 1. Homepage My Work tiles (3 featured projects from projects.js)
  function initHomepageTiles() {
    var container = document.querySelector('[data-featured-projects]');
    if (!container) return;
    // Guard against double rendering if MM-HOME-01 main.js already populated tiles
    if (container.querySelector('.work-tile')) return;

    var featured = PROJECTS.filter(function (p) {
      return p && p.featured === true;
    }).slice(0, 3);
    var list = featured.length > 0 ? featured : PROJECTS.slice(0, 3);

    container.textContent = '';

    if (!list.length) {
      var empty = document.createElement('p');
      empty.className = 'work__fallback';
      empty.textContent = 'PLACEHOLDER: Add projects to projects.js to populate My Work.';
      container.appendChild(empty);
      return;
    }

    for (var i = 0; i < list.length; i++) {
      var project = list[i];
      var href = projectUrl(project.slug);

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

  // 2. Work page: list all projects from window.PROJECTS
  function initWorkIndex() {
    var grid = document.querySelector('[data-all-projects]');
    if (!grid) return;

    var countEl = document.querySelector('[data-work-count]');
    var filtersEl = document.querySelector('[data-work-filters]');
    var activeFilter = 'All';

    function formatCount(n, total) {
      var unit = n === 1 ? 'project' : 'projects';
      if (activeFilter === 'All') {
        return n + ' ' + unit;
      }
      return n + ' of ' + total + ' projects (' + activeFilter + ')';
    }

    function renderGrid() {
      var list = activeFilter === 'All'
        ? PROJECTS
        : PROJECTS.filter(function (p) {
            return p && p.output === activeFilter;
          });

      if (countEl) {
        countEl.textContent = formatCount(list.length, PROJECTS.length);
      }

      grid.textContent = '';

      if (!list.length) {
        var empty = document.createElement('p');
        empty.className = 'work__fallback';
        empty.textContent = 'No projects match this filter yet. Add projects in projects.js.';
        grid.appendChild(empty);
        return;
      }

      for (var i = 0; i < list.length; i++) {
        var project = list[i];
        var href = projectUrl(project.slug);

        var card = document.createElement('article');
        card.className = 'work-card';

        var mediaLink = document.createElement('a');
        mediaLink.className = 'work-card__media-link';
        mediaLink.href = href;
        mediaLink.setAttribute('aria-label', 'View project: ' + (project.title || 'Project'));

        var img = document.createElement('img');
        img.className = 'work-card__img';
        img.width = 1200;
        img.height = 800;
        img.loading = i < 2 ? 'eager' : 'lazy';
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
        card.appendChild(mediaLink);

        var body = document.createElement('div');
        body.className = 'work-card__body';

        var eyebrow = document.createElement('div');
        eyebrow.className = 'work-card__eyebrow';

        var outputSpan = document.createElement('span');
        outputSpan.textContent = project.output || '';
        eyebrow.appendChild(outputSpan);

        if (project.date) {
          var dateSpan = document.createElement('span');
          dateSpan.textContent = project.date;
          eyebrow.appendChild(dateSpan);
        }

        body.appendChild(eyebrow);

        var title = document.createElement('h2');
        title.className = 'work-card__title';
        var titleLink = document.createElement('a');
        titleLink.href = href;
        titleLink.textContent = project.title || 'Untitled project';
        title.appendChild(titleLink);
        body.appendChild(title);

        if (project.client) {
          var client = document.createElement('p');
          client.className = 'work-card__client';
          client.textContent = project.client;
          body.appendChild(client);
        }

        var viewLink = document.createElement('a');
        viewLink.className = 'link-arrow work-card__link';
        viewLink.href = href;
        viewLink.appendChild(document.createTextNode('View project '));
        var arrow = document.createElement('span');
        arrow.setAttribute('aria-hidden', 'true');
        arrow.innerHTML = '&rarr;';
        viewLink.appendChild(arrow);
        body.appendChild(viewLink);

        card.appendChild(body);
        grid.appendChild(card);
      }
    }

    // Build filter buttons automatically when projects.js contains multiple distinct output types
    if (filtersEl) {
      var seen = {};
      var outputs = [];
      for (var i = 0; i < PROJECTS.length; i++) {
        var out = PROJECTS[i] && PROJECTS[i].output;
        if (out && !seen[out]) {
          seen[out] = true;
          outputs.push(out);
        }
      }

      if (outputs.length > 1) {
        filtersEl.hidden = false;
        var choices = ['All'].concat(outputs);

        for (var j = 0; j < choices.length; j++) {
          (function (choice) {
            var btn = document.createElement('button');
            btn.type = 'button';
            btn.className = 'work-filter-btn';
            btn.textContent = choice;
            btn.setAttribute('aria-pressed', String(choice === activeFilter));
            btn.addEventListener('click', function () {
              activeFilter = choice;
              var allBtns = filtersEl.querySelectorAll('.work-filter-btn');
              for (var k = 0; k < allBtns.length; k++) {
                allBtns[k].setAttribute('aria-pressed', String(allBtns[k].textContent === activeFilter));
              }
              renderGrid();
            });
            filtersEl.appendChild(btn);
          })(choices[j]);
        }
      }
    }

    renderGrid();
  }

  // 3. Single Project Page Template (project.html?p=<slug>)
  function initProjectPage() {
    var root = document.querySelector('[data-project-page]');
    if (!root) return;

    var article = root.querySelector('[data-project-article]');
    var notFound = root.querySelector('[data-project-not-found]');
    var requestedSlug = getQueryParam('p');

    function showNotFound(slug) {
      if (article) article.remove();
      if (notFound) {
        notFound.hidden = false;
        var oldHeading = notFound.querySelector('#not-found-title');
        if (oldHeading && oldHeading.tagName !== 'H1') {
          var h1 = document.createElement('h1');
          h1.className = oldHeading.className;
          h1.id = oldHeading.id;
          h1.textContent = oldHeading.textContent;
          oldHeading.parentNode.replaceChild(h1, oldHeading);
        }
        var msg = notFound.querySelector('[data-not-found-message]');
        if (msg && slug) {
          msg.textContent = 'No project matching "' + slug + '" was found in projects.js. Browse all available commissions below.';
        }
      }
      document.title = 'Project not found | Michael Morrissey';
    }

    if (!PROJECTS.length) {
      showNotFound(requestedSlug);
      return;
    }

    var currentIndex = -1;
    if (!requestedSlug) {
      currentIndex = 0;
    } else {
      for (var i = 0; i < PROJECTS.length; i++) {
        if (PROJECTS[i] && PROJECTS[i].slug === requestedSlug) {
          currentIndex = i;
          break;
        }
      }
    }

    if (currentIndex === -1) {
      showNotFound(requestedSlug);
      return;
    }

    if (notFound) notFound.remove();

    var project = PROJECTS[currentIndex];
    var titleText = project.title || 'Untitled project';
    var clientText = project.client || '';
    var dateText = project.date || '';
    var outputText = project.output || '';

    // Update page title and meta tags dynamically
    document.title = titleText + ' | Michael Morrissey - Belfast Photographer & Videographer';
    var descContent =
      titleText +
      (clientText ? ' for ' + clientText : '') +
      (outputText ? ' (' + outputText + ')' : '') +
      ' - photographed and filmed by Michael Morrissey, Belfast.';
    var metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute('content', descContent);
    var ogTitle = document.querySelector('meta[property="og:title"]');
    if (ogTitle) ogTitle.setAttribute('content', titleText + ' | Michael Morrissey');
    var ogDesc = document.querySelector('meta[property="og:description"]');
    if (ogDesc) ogDesc.setAttribute('content', descContent);

    // Header text and metadata
    var elTitle = root.querySelector('[data-project-title]');
    var elOutput = root.querySelector('[data-project-output]');
    var elOutputMeta = root.querySelector('[data-project-output-meta]');
    var elClient = root.querySelector('[data-project-client]');
    var elDate = root.querySelector('[data-project-date]');

    if (elTitle) elTitle.textContent = titleText;
    if (elOutput) elOutput.textContent = outputText;
    if (elOutputMeta) elOutputMeta.textContent = outputText;
    if (elClient) elClient.textContent = clientText;
    if (elDate) elDate.textContent = dateText;

    // Hero media: image or video
    var heroStage = root.querySelector('[data-project-hero]');
    if (heroStage) {
      heroStage.textContent = '';
      var hero = project.hero || {
        type: 'image',
        src: project.thumbnail || 'artwork/' + project.slug + '/hero.jpg',
        alt: project.thumbnailAlt || titleText
      };
      var isPlaceholder = Boolean(project.placeholderArtwork || hero.placeholder || !hero.src);

      if (hero.type === 'video') {
        if (isPlaceholder) {
          var fileInfo = (hero.src || 'artwork/' + project.slug + '/hero.mp4') +
            (hero.poster ? '  (poster: ' + hero.poster + ')' : '');
          heroStage.appendChild(
            createMediaPlaceholderBox(
              'PLACEHOLDER HERO VIDEO',
              hero.alt || titleText,
              fileInfo,
              'Drop the supplied video and poster image into artwork/ and set placeholderArtwork: false in projects.js.'
            )
          );
        } else {
          var video = document.createElement('video');
          video.className = 'project-hero__video';
          video.controls = true;
          video.playsInline = true;
          video.preload = 'metadata';
          if (hero.poster) video.poster = hero.poster;
          if (hero.alt) video.setAttribute('aria-label', hero.alt);

          var source = document.createElement('source');
          source.src = hero.src;
          source.type = 'video/mp4';
          video.appendChild(source);
          video.appendChild(document.createTextNode('Your browser does not support HTML5 video playback.'));
          heroStage.appendChild(video);
        }
      } else {
        var heroImg = document.createElement('img');
        heroImg.className = 'project-hero__img';
        heroImg.width = 1600;
        heroImg.height = 900;
        heroImg.loading = 'eager';
        heroImg.alt = hero.alt || titleText;
        heroImg.src = isPlaceholder
          ? makePlaceholderDataUri(
              hero.src || 'artwork/' + project.slug + '/hero.jpg',
              1600,
              900,
              'dark',
              'PLACEHOLDER HERO IMAGE'
            )
          : hero.src;
        heroStage.appendChild(heroImg);
      }
    }

    // Summary: Brief -> Delivered -> Result
    var summary = project.summary || {};
    var elBrief = root.querySelector('[data-summary-brief]');
    var elDelivered = root.querySelector('[data-summary-delivered]');
    var elResult = root.querySelector('[data-summary-result]');
    var elPlaceholderNote = root.querySelector('[data-project-placeholder-note]');

    if (elBrief) elBrief.textContent = summary.brief || '';
    if (elDelivered) elDelivered.textContent = summary.delivered || '';
    if (elResult) elResult.textContent = summary.result || '';

    var combinedText = [dateText, summary.brief, summary.delivered, summary.result].join(' ');
    if (elPlaceholderNote && /PLACEHOLDER/i.test(combinedText)) {
      elPlaceholderNote.hidden = false;
    }

    // Gallery: photos and/or embedded videos (plus local videos)
    var gallerySection = root.querySelector('[data-gallery-section]');
    var galleryGrid = root.querySelector('[data-project-gallery]');
    var galleryCountEl = root.querySelector('[data-gallery-count]');
    var gallery = Array.isArray(project.gallery) ? project.gallery : [];

    if (!gallery.length) {
      if (gallerySection) gallerySection.hidden = true;
    } else if (galleryGrid) {
      galleryGrid.textContent = '';
      var photoCount = 0;
      var videoCount = 0;

      for (var g = 0; g < gallery.length; g++) {
        var item = gallery[g];
        if (!item) continue;

        var fig = document.createElement('figure');
        fig.className = 'gallery-item';

        var frame = document.createElement('div');
        frame.className = 'gallery-item__frame';

        if (item.type === 'embed') {
          videoCount++;
          fig.classList.add('gallery-item--video');
          var providerName = item.provider === 'vimeo' ? 'Vimeo' : 'YouTube';

          if (isPlaceholderEmbed(item)) {
            frame.appendChild(
              createMediaPlaceholderBox(
                'PLACEHOLDER EMBEDDED VIDEO (' + providerName.toUpperCase() + ')',
                item.title || 'Project video',
                'projects.js -> gallery[' + g + '].id (' + providerName + ')',
                'Replace placeholder ID with the real ' + providerName + ' video ID and set placeholder: false in projects.js.'
              )
            );
          } else {
            var embedSrc = buildEmbedSrc(item.provider, item.id);
            if (embedSrc) {
              var iframe = document.createElement('iframe');
              iframe.className = 'gallery-item__iframe';
              iframe.src = embedSrc;
              iframe.title = item.title || titleText + ' video';
              iframe.loading = 'lazy';
              iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture';
              iframe.allowFullscreen = true;
              iframe.referrerPolicy = 'strict-origin-when-cross-origin';
              frame.appendChild(iframe);
            }
          }
        } else if (item.type === 'video') {
          videoCount++;
          fig.classList.add('gallery-item--video');
          var isPlaceholderVid = Boolean(project.placeholderArtwork || item.placeholder || !item.src);
          if (isPlaceholderVid) {
            frame.appendChild(
              createMediaPlaceholderBox(
                'PLACEHOLDER VIDEO CLIP',
                item.title || item.alt || 'Project video clip',
                item.src || 'artwork/' + project.slug + '/clip.mp4',
                'Drop the supplied video into artwork/ and set placeholderArtwork: false in projects.js.'
              )
            );
          } else {
            var clip = document.createElement('video');
            clip.className = 'gallery-item__video';
            clip.controls = true;
            clip.playsInline = true;
            clip.preload = 'metadata';
            if (item.poster) clip.poster = item.poster;
            if (item.alt) clip.setAttribute('aria-label', item.alt);
            var clipSrc = document.createElement('source');
            clipSrc.src = item.src;
            clipSrc.type = 'video/mp4';
            clip.appendChild(clipSrc);
            frame.appendChild(clip);
          }
        } else {
          photoCount++;
          if (photoCount === 1 && gallery.filter(function (x) { return x && x.type === 'image'; }).length % 2 === 1) {
            fig.classList.add('gallery-item--wide');
          }
          var photo = document.createElement('img');
          photo.className = 'gallery-item__img';
          photo.width = 1200;
          photo.height = 800;
          photo.loading = 'lazy';
          photo.alt = item.alt || titleText + ' gallery photograph';
          var isPlaceholderImg = Boolean(project.placeholderArtwork || item.placeholder || !item.src);
          photo.src = isPlaceholderImg
            ? makePlaceholderDataUri(
                item.src || 'artwork/' + project.slug + '/gallery.jpg',
                1200,
                800,
                'light'
              )
            : item.src;
          frame.appendChild(photo);
        }

        fig.appendChild(frame);

        if (item.caption) {
          var cap = document.createElement('figcaption');
          cap.className = 'gallery-item__caption';
          cap.textContent = item.caption;
          fig.appendChild(cap);
        }

        galleryGrid.appendChild(fig);
      }

      if (galleryCountEl) {
        var parts = [];
        if (photoCount > 0) parts.push(photoCount + ' ' + (photoCount === 1 ? 'photo' : 'photos'));
        if (videoCount > 0) parts.push(videoCount + ' ' + (videoCount === 1 ? 'video' : 'videos'));
        galleryCountEl.textContent = parts.join(' / ');
      }
    }

    // Links to published outputs
    var linksSection = root.querySelector('[data-links-section]');
    var linksList = root.querySelector('[data-project-links]');
    var links = Array.isArray(project.links) ? project.links : [];

    if (!links.length) {
      if (linksSection) linksSection.hidden = true;
    } else if (linksList) {
      linksList.textContent = '';

      for (var l = 0; l < links.length; l++) {
        var linkItem = links[l];
        if (!linkItem) continue;

        var li = document.createElement('li');
        li.className = 'output-link-row';

        var hasRealUrl = !linkItem.placeholder && isSafeExternalUrl(linkItem.url);

        if (hasRealUrl) {
          var anchor = document.createElement('a');
          anchor.className = 'output-link';
          anchor.href = linkItem.url.trim();
          anchor.target = '_blank';
          anchor.rel = 'noopener noreferrer';

          var typeEl = document.createElement('span');
          typeEl.className = 'output-link__type';
          typeEl.textContent = linkItem.type || 'Published link';

          var labelEl = document.createElement('span');
          labelEl.className = 'output-link__label';
          labelEl.textContent = linkItem.label || linkItem.url;

          var statusEl = document.createElement('span');
          statusEl.className = 'output-link__status';
          statusEl.appendChild(document.createTextNode('Open '));
          var extArrow = document.createElement('span');
          extArrow.setAttribute('aria-hidden', 'true');
          extArrow.innerHTML = '&#8599;';
          statusEl.appendChild(extArrow);

          var sr = document.createElement('span');
          sr.className = 'sr-only';
          sr.textContent = ' (opens in a new tab)';
          statusEl.appendChild(sr);

          anchor.appendChild(typeEl);
          anchor.appendChild(labelEl);
          anchor.appendChild(statusEl);
          li.appendChild(anchor);
        } else {
          var row = document.createElement('div');
          row.className = 'output-link--placeholder';

          var pType = document.createElement('span');
          pType.className = 'output-link__type';
          pType.textContent = linkItem.type || 'Published link';

          var pLabel = document.createElement('span');
          pLabel.className = 'output-link__label';
          pLabel.textContent = linkItem.label || '[PLACEHOLDER: Published output link]';

          var pStatus = document.createElement('span');
          pStatus.className = 'output-link__status';
          pStatus.textContent = 'PLACEHOLDER - Add URL in projects.js';

          row.appendChild(pType);
          row.appendChild(pLabel);
          row.appendChild(pStatus);
          li.appendChild(row);
        }

        linksList.appendChild(li);
      }
    }

    // Bottom Next project link (wraps cleanly around window.PROJECTS)
    var nextLink = root.querySelector('[data-next-project-link]');
    var nextTitle = root.querySelector('[data-next-project-title]');
    var nextMeta = root.querySelector('[data-next-project-meta]');

    if (nextLink && PROJECTS.length > 1) {
      var nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];
      nextLink.href = projectUrl(nextProject.slug);
      if (nextTitle) nextTitle.textContent = nextProject.title || 'Next project';
      if (nextMeta) {
        var metaBits = [];
        if (nextProject.client) metaBits.push(nextProject.client);
        if (nextProject.output) metaBits.push(nextProject.output);
        nextMeta.textContent = metaBits.join(' - ');
      }
    }
  }

  initNavEnhancements();
  initHomepageTiles();
  initWorkIndex();
  initProjectPage();
})();
