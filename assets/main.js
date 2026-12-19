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

  // Free check form: validate, then open the visitor's email app with the details filled in.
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

    var v = function (id) { return form.querySelector('#' + id).value.trim(); };
    var body = [
      'Clinic name: ' + v('clinic'),
      'Town or city: ' + v('city'),
      'Main treatment: ' + v('treatment'),
      'Website: ' + (v('website') || '-'),
      'Email: ' + v('email')
    ].join('\n');
    window.location.href = 'mailto:arun@forgewell.uk' +
      '?subject=' + encodeURIComponent('Free AI visibility check: ' + v('clinic')) +
      '&body=' + encodeURIComponent(body);
    form.hidden = true;
    success.hidden = false;
    success.setAttribute('tabindex', '-1');
    success.focus();
  });
})();
