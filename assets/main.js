(function () {
  // Mobile menu
  var toggle = document.querySelector('.nav-toggle');
  var links = document.getElementById('nav-links');
  if (toggle && links) {
    toggle.addEventListener('click', function () {
      var open = links.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
    });
    links.addEventListener('click', function (e) {
      if (e.target.tagName === 'A') {
        links.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    });
  }

  var year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  // Free check form: validate, then submit to Netlify Forms without leaving the page.
  var form = document.getElementById('check-form');
  if (!form) return;
  var errorBox = form.querySelector('.form-error');
  var success = document.querySelector('.form-success');
  var button = form.querySelector('button[type="submit"]');

  function showError(msg) {
    errorBox.textContent = msg;
    errorBox.hidden = false;
  }

  form.addEventListener('submit', function (e) {
    e.preventDefault();
    errorBox.hidden = true;

    var firstBad = null;
    form.querySelectorAll('[required]').forEach(function (el) {
      var ok = el.checkValidity() && el.value.trim() !== '';
      el.setAttribute('aria-invalid', ok ? 'false' : 'true');
      if (!ok && !firstBad) firstBad = el;
    });
    if (firstBad) {
      showError('Please fill in your clinic name, town or city, main treatment and a valid email.');
      firstBad.focus();
      return;
    }

    button.disabled = true;
    button.textContent = 'Sending…';

    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(form)).toString()
    })
      .then(function (res) {
        if (!res.ok) throw new Error('Status ' + res.status);
        form.hidden = true;
        success.hidden = false;
        success.setAttribute('tabindex', '-1');
        success.focus();
      })
      .catch(function () {
        button.disabled = false;
        button.textContent = 'Send me my free check';
        showError('Sorry, that didn’t send. Please email hello@clinicited.com with your clinic name and city.');
      });
  });
})();
