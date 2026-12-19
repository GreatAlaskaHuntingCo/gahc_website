// Phone menu + form placeholders. No libraries.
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
})();
