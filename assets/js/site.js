/* Light/dark toggle, the typed greeting and the Writing filter.
   Everything still works without JavaScript; this only adds the extras. */
(function () {
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }

  // ---- Light / dark ----
  // Follows the device until the visitor flips it. Flipping back to what the
  // device wants forgets the choice, so the site follows the device again.
  var toggle = $('[data-theme-toggle]');
  var media = window.SiteTheme.media;
  function render() {
    var theme = window.SiteTheme.apply().theme;
    if (toggle) toggle.setAttribute('aria-label', theme === 'night' ? toggle.dataset.labelLight : toggle.dataset.labelDark);
  }
  if (toggle) {
    toggle.hidden = false;
    toggle.addEventListener('click', function () {
      var next = document.documentElement.getAttribute('data-theme') === 'night' ? 'day' : 'night';
      var device = media && media.matches ? 'night' : 'day';
      try {
        if (next === device) localStorage.removeItem('theme-choice');
        else localStorage.setItem('theme-choice', JSON.stringify({ mode: next }));
      } catch (e) {}
      render();
    });
  }
  if (media) {
    if (media.addEventListener) media.addEventListener('change', render);
    else if (media.addListener) media.addListener(render);
  }
  render();

  // ---- Typed greeting ----
  // An invisible copy of the full text holds the heading's size, so nothing
  // below it moves while the visible copy is typed on top of it.
  var title = $('[data-typing]');
  if (title) {
    var full = title.textContent.trim();
    var still = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var make = function (cls, text) {
      var el = document.createElement('span');
      if (cls) el.className = cls;
      if (text) el.textContent = text;
      return el;
    };
    var ghost = make('type-ghost', full), live = make('type-live'), typed = make(), caret = make('type-caret');
    ghost.appendChild(make('type-caret'));
    live.appendChild(typed);
    live.appendChild(caret);
    ghost.setAttribute('aria-hidden', 'true');
    live.setAttribute('aria-hidden', 'true');
    title.setAttribute('aria-label', full);
    title.textContent = '';
    title.appendChild(ghost);
    title.appendChild(live);
    title.classList.add('typing');
    if (still) {
      typed.textContent = full;
      title.classList.add('typed');
    } else {
      var n = 0;
      var step = function () {
        typed.textContent = full.slice(0, n);
        if (n++ < full.length) setTimeout(step, n === 1 ? 350 : 70 + Math.random() * 50);
        else title.classList.add('typed');
      };
      step();
    }
  }

  // ---- Writing filter ----
  var filter = $('[data-filter]');
  if (filter) {
    filter.hidden = false;
    $$('button', filter).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', filter).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        $$('[data-posts] [data-cat]').forEach(function (row) {
          row.hidden = b.dataset.cat !== 'all' && row.dataset.cat !== b.dataset.cat;
        });
      });
    });
  }
})();
