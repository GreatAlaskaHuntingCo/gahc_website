// Phone menu, email signup, contact form and form placeholders. No libraries.
(function () {
  var body = document.body;
  var toggle = document.querySelector('.nav-toggle');

  function setMenu(open) {
    body.classList.toggle('nav-open', open);
    if (toggle) {
      toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
      toggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    }
  }

  if (toggle) {
    toggle.addEventListener('click', function () {
      setMenu(!body.classList.contains('nav-open'));
    });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') setMenu(false);
    });
    document.querySelectorAll('.main-nav a').forEach(function (a) {
      a.addEventListener('click', function () { setMenu(false); });
    });
    window.addEventListener('resize', function () {
      if (window.innerWidth > 1000) setMenu(false);
    });
  }

  // FORM SERVICE PLACEHOLDER
  // Forms marked data-service="pending" are not connected to any email or
  // mailing-list service yet. Until one is picked, stop the submit and say so,
  // so nobody's message disappears. When a service is connected, set the
  // form's action to the service address and remove data-service="pending".
  document.querySelectorAll('form[data-service="pending"]').forEach(function (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var note = form.querySelector('.form-note');
      if (note) {
        note.textContent = 'This form isn\u2019t connected yet. Please email info@greatalaskahuntingcompany.com for now.';
      }
    });
  });
  // EMAIL SIGNUP (Kit)
  // Sends the address to the Kit form in the form's action and shows the
  // answer under the button, without leaving the page. If the hidden
  // "website" box is filled in, it's a spam bot: pretend it worked.
  document.querySelectorAll('form[data-service="kit"]').forEach(function (form) {
    var note = form.querySelector('.form-note');
    var button = form.querySelector('button[type="submit"]');
    var trap = form.querySelector('input[name="website"]');
    var email = form.querySelector('input[name="email_address"]');
    var thanks = 'Thanks! Check your inbox. If there\u2019s an email asking you to confirm, press its button to finish signing up.';
    var failed = 'Sorry, that didn\u2019t go through. Please check the address and try again.';

    if (!window.fetch || !window.URLSearchParams) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (trap && trap.value) { if (note) note.textContent = thanks; form.reset(); return; }
      if (button) button.disabled = true;
      if (note) note.textContent = 'Signing you up\u2026';
      var data = new URLSearchParams();
      data.append('email_address', email ? email.value : '');
      fetch(form.action, {
        method: 'POST',
        body: data,
        headers: { 'Accept': 'application/json' }
      })
        .then(function (r) { return r.json(); })
        .then(function (res) {
          if (res && res.status === 'success') {
            if (note) note.textContent = thanks;
            form.reset();
          } else if (note) {
            note.textContent = failed;
          }
        })
        .catch(function () { if (note) note.textContent = failed; })
        .then(function () { if (button) button.disabled = false; });
    });
  });

  // CONTACT FORM
  // Sends to contact/send.php on our own hosting, which emails info@.
  // The page stamps when it loaded (a spam check), then sends without leaving
  // the page and shows the answer under the button.
  document.querySelectorAll('form[data-service="mail"]').forEach(function (form) {
    var note = form.querySelector('.form-note');
    var button = form.querySelector('button[type="submit"]');
    var stamp = form.querySelector('input[name="t"]');
    if (stamp) stamp.value = String(Date.now());

    var params = new URLSearchParams(window.location.search);
    if (note && params.has('sent')) note.textContent = 'Thanks! Your message is on its way. We\u2019ll get back to you soon.';
    if (note && params.has('error')) note.textContent = 'Sorry, that didn\u2019t send. Please email info@greatalaskahuntingcompany.com instead.';

    if (!window.fetch || !window.FormData) return;
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      if (button) button.disabled = true;
      if (note) note.textContent = 'Sending\u2026';
      fetch(form.action, {
        method: 'POST',
        body: new FormData(form),
        headers: { 'Accept': 'application/json' }
      })
        .then(function (r) { return r.json(); })
        .then(function (data) {
          if (note) note.textContent = data.message;
          if (data.ok) form.reset();
        })
        .catch(function () {
          if (note) note.textContent = 'Sorry, that didn\u2019t send. Please email info@greatalaskahuntingcompany.com instead.';
        })
        .then(function () {
          if (button) button.disabled = false;
          if (stamp) stamp.value = String(Date.now());
        });
    });
  });
})();
