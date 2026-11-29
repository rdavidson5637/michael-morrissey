/*
 * MM-FONT-01 font preview helper.
 * Fills the "Inner page sample" section on font-preview-*.html with the first
 * project in projects.js (title, client, date, output and the brief / delivered /
 * result summary), so the inner-page body text is the site's real current copy
 * and placeholders, not new copy. Plain script, works from file://.
 */
(function () {
  'use strict';

  function setText(root, selector, value) {
    var el = root.querySelector(selector);
    if (el) el.textContent = value || '';
  }

  function initInnerSample() {
    var root = document.querySelector('[data-preview-inner]');
    var projects = window.PROJECTS;
    if (!root || !Array.isArray(projects) || !projects.length) return;

    var project = projects[0];
    var summary = project.summary || {};

    setText(root, '[data-preview-output]', project.output);
    setText(root, '[data-preview-title]', project.title);
    setText(root, '[data-preview-client]', project.client);
    setText(root, '[data-preview-date]', project.date);
    setText(root, '[data-preview-output-meta]', project.output);
    setText(root, '[data-preview-brief]', summary.brief);
    setText(root, '[data-preview-delivered]', summary.delivered);
    setText(root, '[data-preview-result]', summary.result);

    var link = root.querySelector('[data-preview-link]');
    if (link && project.slug) {
      link.setAttribute('href', 'project.html?p=' + encodeURIComponent(project.slug));
    }

    var note = root.querySelector('[data-preview-placeholder-note]');
    if (note) {
      var text = [summary.brief, summary.delivered, summary.result].join(' ');
      note.hidden = text.indexOf('PLACEHOLDER') === -1;
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initInnerSample);
  } else {
    initInnerSample();
  }
})();
