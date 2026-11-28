// Vanilla JS, no build step. Works when contact.html is opened directly from disk (file://) or over HTTP.
(function () {
  'use strict';

  var form = document.getElementById('contact-form');
  if (!form) return;

  // Enable custom accessible validation when JS is running; if JS is disabled, native HTML5 validation applies.
  form.setAttribute('novalidate', '');

  var recipient = form.getAttribute('data-recipient') || 'michaelmorrissey.media@gmail.com';
  var errorSummary = document.getElementById('form-error-summary');
  var errorSummaryTitle = errorSummary ? errorSummary.querySelector('[data-error-summary-title]') : null;
  var errorSummaryList = errorSummary ? errorSummary.querySelector('[data-error-summary-list]') : null;

  var successPanel = document.getElementById('form-success');
  var successTag = successPanel ? successPanel.querySelector('[data-success-tag]') : null;
  var successTitle = successPanel ? successPanel.querySelector('[data-success-title]') : null;
  var successMessage = successPanel ? successPanel.querySelector('[data-success-message]') : null;
  var successSummary = successPanel ? successPanel.querySelector('[data-success-summary]') : null;
  var successMailto = successPanel ? successPanel.querySelector('[data-success-mailto]') : null;
  var resetButton = successPanel ? successPanel.querySelector('[data-reset-form]') : null;
  var submitButton = form.querySelector('[data-submit-button]');
  var placeholderNotice = document.querySelector('[data-formspree-placeholder-notice]');

  var fields = [
    {
      id: 'contact-name',
      label: 'Name',
      validate: function (value) {
        if (!value.trim()) return 'Enter your name.';
        return '';
      }
    },
    {
      id: 'contact-email',
      label: 'Email',
      validate: function (value) {
        var trimmed = value.trim();
        if (!trimmed) return 'Enter your email address.';
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed)) {
          return 'Enter a valid email address, for example name@organisation.org.';
        }
        return '';
      }
    },
    {
      id: 'contact-project-type',
      label: 'Type of project',
      validate: function (value) {
        if (!value.trim()) return 'Select a type of project.';
        return '';
      }
    },
    {
      id: 'contact-message',
      label: 'Message',
      validate: function (value) {
        if (!value.trim()) return 'Enter a short message about your event or project.';
        return '';
      }
    }
  ];

  // Store original aria-describedby values so hint IDs are preserved alongside error IDs.
  var baseDescribedBy = {};
  for (var i = 0; i < fields.length; i++) {
    var initEl = document.getElementById(fields[i].id);
    if (initEl) {
      baseDescribedBy[fields[i].id] = (initEl.getAttribute('aria-describedby') || '').trim();
    }
  }

  function isPlaceholderAction() {
    var action = (form.getAttribute('action') || '').trim();
    return !action || action.indexOf('PLACEHOLDER') !== -1;
  }

  // Hide the placeholder banner automatically once a real Formspree ID is configured.
  if (placeholderNotice && !isPlaceholderAction()) {
    placeholderNotice.hidden = true;
  }

  // Optional progressive enhancement: pre-select project type via ?type=...
  function applyInitialProjectType() {
    var select = document.getElementById('contact-project-type');
    if (!select || !window.URLSearchParams) return;
    var params = new window.URLSearchParams(window.location.search);
    var requested = (params.get('type') || '').trim().toLowerCase();
    if (!requested) return;
    for (var j = 0; j < select.options.length; j++) {
      if (select.options[j].value.toLowerCase() === requested) {
        select.value = select.options[j].value;
        break;
      }
    }
  }

  function setFieldError(fieldDef, message) {
    var input = document.getElementById(fieldDef.id);
    var errorEl = document.getElementById(fieldDef.id + '-error');
    if (!input || !errorEl) return;

    var wrapper = input.closest('[data-field]');
    var baseIds = baseDescribedBy[fieldDef.id] ? baseDescribedBy[fieldDef.id].split(/\s+/) : [];

    if (message) {
      errorEl.textContent = message;
      errorEl.hidden = false;
      input.setAttribute('aria-invalid', 'true');
      if (baseIds.indexOf(errorEl.id) === -1) baseIds.push(errorEl.id);
      input.setAttribute('aria-describedby', baseIds.join(' ').trim());
      if (wrapper) wrapper.classList.add('field--invalid');
    } else {
      errorEl.textContent = '';
      errorEl.hidden = true;
      input.removeAttribute('aria-invalid');
      if (baseIds.length) {
        input.setAttribute('aria-describedby', baseIds.join(' '));
      } else {
        input.removeAttribute('aria-describedby');
      }
      if (wrapper) wrapper.classList.remove('field--invalid');
    }
  }

  function clearErrorSummary() {
    if (!errorSummary) return;
    errorSummary.hidden = true;
    if (errorSummaryList) errorSummaryList.innerHTML = '';
  }

  function showErrorSummary(titleText, items) {
    if (!errorSummary || !errorSummaryList) return;
    if (errorSummaryTitle) errorSummaryTitle.textContent = titleText;
    errorSummaryList.innerHTML = '';

    for (var k = 0; k < items.length; k++) {
      var item = items[k];
      var li = document.createElement('li');
      if (item.id) {
        var link = document.createElement('a');
        link.href = '#' + item.id;
        link.textContent = item.label + ': ' + item.message;
        (function (targetId) {
          link.addEventListener('click', function (ev) {
            var target = document.getElementById(targetId);
            if (target) {
              ev.preventDefault();
              target.focus();
            }
          });
        })(item.id);
        li.appendChild(link);
      } else {
        li.textContent = item.message;
      }
      errorSummaryList.appendChild(li);
    }

    errorSummary.hidden = false;
  }

  function validateAllFields() {
    var errors = [];
    for (var idx = 0; idx < fields.length; idx++) {
      var def = fields[idx];
      var input = document.getElementById(def.id);
      if (!input) continue;
      var msg = def.validate(input.value);
      setFieldError(def, msg);
      if (msg) {
        errors.push({ id: def.id, label: def.label, message: msg });
      }
    }
    return errors;
  }

  function getFormValues() {
    var nameEl = document.getElementById('contact-name');
    var emailEl = document.getElementById('contact-email');
    var orgEl = document.getElementById('contact-organisation');
    var typeEl = document.getElementById('contact-project-type');
    var dateEl = document.getElementById('contact-date');
    var msgEl = document.getElementById('contact-message');

    return {
      name: nameEl ? nameEl.value.trim() : '',
      email: emailEl ? emailEl.value.trim() : '',
      organisation: orgEl ? orgEl.value.trim() : '',
      projectType: typeEl ? typeEl.value.trim() : '',
      projectDate: dateEl ? dateEl.value.trim() : '',
      message: msgEl ? msgEl.value.trim() : ''
    };
  }

  function buildMailtoHref(values) {
    var subjectParts = ['Enquiry'];
    if (values.projectType) subjectParts.push(values.projectType);
    if (values.organisation) {
      subjectParts.push(values.organisation);
    } else if (values.name) {
      subjectParts.push(values.name);
    }

    var lines = [
      'Name: ' + values.name,
      'Email: ' + values.email
    ];
    if (values.organisation) lines.push('Organisation: ' + values.organisation);
    if (values.projectType) lines.push('Type of project: ' + values.projectType);
    if (values.projectDate) lines.push('Event / project date: ' + values.projectDate);
    lines.push('');
    lines.push(values.message);

    return (
      'mailto:' +
      recipient +
      '?subject=' +
      encodeURIComponent(subjectParts.join(' - ')) +
      '&body=' +
      encodeURIComponent(lines.join('\n'))
    );
  }

  function renderSummaryDetails(values) {
    if (!successSummary) return;
    successSummary.innerHTML = '';

    var rows = [
      { label: 'Name', value: values.name },
      { label: 'Email', value: values.email },
      { label: 'Type of project', value: values.projectType }
    ];
    if (values.organisation) {
      rows.push({ label: 'Organisation', value: values.organisation });
    }
    if (values.projectDate) {
      rows.push({ label: 'Event or project date', value: values.projectDate });
    }

    for (var r = 0; r < rows.length; r++) {
      var wrap = document.createElement('div');
      wrap.className = 'form-success__summary-item';

      var dt = document.createElement('dt');
      dt.textContent = rows[r].label;
      var dd = document.createElement('dd');
      dd.textContent = rows[r].value;

      wrap.appendChild(dt);
      wrap.appendChild(dd);
      successSummary.appendChild(wrap);
    }

    successSummary.hidden = false;
  }

  function showSuccessState(values, isPlaceholderPreview) {
    if (!successPanel) return;

    clearErrorSummary();
    form.hidden = true;
    if (placeholderNotice) placeholderNotice.hidden = true;

    if (isPlaceholderPreview) {
      if (successTag) {
        successTag.textContent = 'PLACEHOLDER PREVIEW: Formspree ID not yet configured';
        successTag.hidden = false;
      }
      if (successTitle) {
        successTitle.textContent = 'Enquiry ready to send';
      }
      if (successMessage) {
        successMessage.textContent =
          'Thank you, ' +
          values.name +
          '. Your details validated cleanly. Because the Formspree ID is still a placeholder, this message has not been sent automatically yet. Use the button below to send your drafted enquiry directly to ' +
          recipient +
          '.';
      }
      if (successMailto) {
        successMailto.href = buildMailtoHref(values);
        successMailto.hidden = false;
      }
    } else {
      if (successTag) {
        successTag.textContent = '';
        successTag.hidden = true;
      }
      if (successTitle) {
        successTitle.textContent = 'Enquiry sent';
      }
      if (successMessage) {
        successMessage.textContent =
          'Thank you, ' +
          values.name +
          '. Your enquiry has been sent to Michael Morrissey at ' +
          recipient +
          '.';
      }
      if (successMailto) {
        successMailto.hidden = true;
      }
    }

    renderSummaryDetails(values);
    successPanel.hidden = false;
    successPanel.focus();
  }

  function setSubmitting(submitting) {
    if (!submitButton) return;
    submitButton.disabled = submitting;
    submitButton.textContent = submitting ? 'Sending enquiry...' : 'Send enquiry';
    form.setAttribute('aria-busy', submitting ? 'true' : 'false');
  }

  // Live error clearing once a field has been marked invalid
  for (var m = 0; m < fields.length; m++) {
    (function (def) {
      var input = document.getElementById(def.id);
      if (!input) return;

      var eventName = input.tagName === 'SELECT' ? 'change' : 'input';
      input.addEventListener(eventName, function () {
        if (input.getAttribute('aria-invalid') === 'true') {
          setFieldError(def, def.validate(input.value));
        }
      });

      input.addEventListener('blur', function () {
        if (input.getAttribute('aria-invalid') === 'true') {
          setFieldError(def, def.validate(input.value));
        }
      });
    })(fields[m]);
  }

  form.addEventListener('submit', function (event) {
    event.preventDefault();

    var errors = validateAllFields();
    if (errors.length > 0) {
      showErrorSummary('Please fix the following before sending:', errors);
      var firstInvalid = document.getElementById(errors[0].id);
      if (firstInvalid) {
        firstInvalid.focus();
      } else if (errorSummary) {
        errorSummary.focus();
      }
      return;
    }

    clearErrorSummary();
    var values = getFormValues();

    // If Formspree ID is still a placeholder, do not fire a failing network call;
    // show a clearly marked placeholder confirmation state with a pre-filled mailto: fallback.
    if (isPlaceholderAction()) {
      form.reset();
      showSuccessState(values, true);
      return;
    }

    // Live Formspree submission (JSON API)
    if (typeof window.fetch !== 'function') {
      form.submit();
      return;
    }

    setSubmitting(true);
    var formData = new window.FormData(form);

    window
      .fetch(form.action, {
        method: 'POST',
        body: formData,
        headers: {
          Accept: 'application/json'
        }
      })
      .then(function (response) {
        if (response.ok) {
          form.reset();
          showSuccessState(values, false);
          return null;
        }
        return response
          .json()
          .catch(function () {
            return null;
          })
          .then(function (data) {
            var serverErrors = [];
            if (data && Array.isArray(data.errors) && data.errors.length > 0) {
              for (var s = 0; s < data.errors.length; s++) {
                serverErrors.push({
                  id: '',
                  label: '',
                  message: data.errors[s].message || 'Unable to submit form.'
                });
              }
            } else {
              serverErrors.push({
                id: '',
                label: '',
                message:
                  'Your message could not be sent via the form right now. Please email ' +
                  recipient +
                  ' directly.'
              });
            }
            showErrorSummary('There was a problem sending your enquiry:', serverErrors);
            if (errorSummary) errorSummary.focus();
            return null;
          });
      })
      .catch(function () {
        showErrorSummary('There was a problem connecting to the form service:', [
          {
            id: '',
            label: '',
            message:
              'Please email ' +
              recipient +
              ' directly so your enquiry is not lost.'
          }
        ]);
        if (errorSummary) errorSummary.focus();
      })
      .finally(function () {
        setSubmitting(false);
      });
  });

  if (resetButton) {
    resetButton.addEventListener('click', function () {
      if (successPanel) successPanel.hidden = true;
      form.hidden = false;
      if (placeholderNotice && isPlaceholderAction()) {
        placeholderNotice.hidden = false;
      }
      clearErrorSummary();
      for (var n = 0; n < fields.length; n++) {
        setFieldError(fields[n], '');
      }
      var nameInput = document.getElementById('contact-name');
      if (nameInput) nameInput.focus();
    });
  }

  // Fallback Escape handler only if main.js did not initialize navigation
  if (!document.documentElement.classList.contains('js-enabled')) {
    document.addEventListener('keydown', function (event) {
      if (event.key !== 'Escape') return;
      var navLinks = document.getElementById('site-nav-links');
      var navToggle = document.querySelector('.site-nav__toggle');
      if (navLinks && navLinks.classList.contains('is-open')) {
        navLinks.classList.remove('is-open');
        if (navToggle) {
          navToggle.setAttribute('aria-expanded', 'false');
          var label = navToggle.querySelector('.site-nav__toggle-label');
          if (label) label.textContent = 'Menu';
          navToggle.focus();
        }
      }
    });
  }

  applyInitialProjectType();
})();
