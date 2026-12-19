// Phone menu, contact form and form placeholders. No libraries.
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

  // FILMS: two independent columns on wider screens (see style.css).
  // Cards go left, right, left, right in page order; on phones they go back
  // to one column. Works for any number of films.
  var films = document.querySelector('.films');
  if (films) {
    var cards = Array.prototype.slice.call(films.querySelectorAll('.film-card'));
    var wide = window.matchMedia('(min-width: 992px)');
    var layoutFilms = function () {
      films.innerHTML = '';
      if (wide.matches) {
        var cols = [document.createElement('div'), document.createElement('div')];
        cols.forEach(function (c) { c.className = 'films-col'; films.appendChild(c); });
        cards.forEach(function (card, i) { cols[i % 2].appendChild(card); });
        films.classList.add('is-columns');
      } else {
        cards.forEach(function (card) { films.appendChild(card); });
        films.classList.remove('is-columns');
      }
    };
    layoutFilms();
    if (wide.addEventListener) wide.addEventListener('change', layoutFilms);
    else if (wide.addListener) wide.addListener(layoutFilms);
  }

  // FILMS: "Scroll for more films" hint. Shows after 3 seconds if the visitor
  // hasn't scrolled and some films are still below the screen; goes away for
  // good once they scroll. Pressing it scrolls down one screen.
  if (films) {
    var hint = null, scrolled = false;
    var removeHint = function () {
      scrolled = true;
      if (hint) { hint.classList.remove('is-shown'); setTimeout(function () { if (hint && hint.parentNode) hint.parentNode.removeChild(hint); }, 400); }
      window.removeEventListener('scroll', onScroll);
    };
    var onScroll = function () { if (window.scrollY > 10) removeHint(); };
    window.addEventListener('scroll', onScroll, { passive: true });
    setTimeout(function () {
      if (scrolled || window.scrollY > 10) return;
      var last = films.getBoundingClientRect().bottom;
      if (last <= window.innerHeight) return;
      hint = document.createElement('button');
      hint.type = 'button';
      hint.className = 'scroll-hint';
      hint.innerHTML = 'Scroll for more films <svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5v14"/><path d="M6 13l6 6 6-6"/></svg>';
      hint.addEventListener('click', function () {
        var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        window.scrollBy({ top: Math.round(window.innerHeight * 0.8), behavior: reduce ? 'auto' : 'smooth' });
      });
      document.body.appendChild(hint);
      requestAnimationFrame(function () { requestAnimationFrame(function () { if (hint) hint.classList.add('is-shown'); }); });
    }, 3000);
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
