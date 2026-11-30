/* Day/Night switch, the Updates tile and the Writing filter.
   Everything still works without JavaScript; this only adds the extras. */
(function () {
  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function set(sel, text) { var el = $(sel); if (el) el.textContent = text; }

  // ---- Day / Night ----
  function render() {
    var st = window.SiteTheme.apply();
    var mode = st.choice ? st.choice.mode : 'auto';
    $$('[data-theme-switch] button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === mode)); });
  }
  $$('[data-theme-switch] button').forEach(function (b) {
    b.addEventListener('click', function () {
      try {
        if (b.dataset.mode === 'auto') localStorage.removeItem('theme-choice');
        else localStorage.setItem('theme-choice', JSON.stringify({ mode: b.dataset.mode }));
      } catch (e) {}
      render();
    });
  });
  var media = window.SiteTheme.media;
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

  // ---- Updates tile ----
  var box = $('[data-updates]');
  if (box) {
    var items = $$('[data-update]', box), dots = $$('.dot', box), i = 0;
    var nav = $('[data-updates-nav]', box);
    if (items.length > 1 && nav) {
      nav.hidden = false;
      var show = function (k) {
        i = (k + items.length) % items.length;
        items.forEach(function (el, n) { el.hidden = n !== i; });
        dots.forEach(function (d, n) { d.classList.toggle('on', n === i); });
        set('[data-updates-pos]', (i + 1) + ' / ' + items.length);
      };
      $('[data-updates-next]', box).addEventListener('click', function () { show(i + 1); });
      $('[data-updates-prev]', box).addEventListener('click', function () { show(i - 1); });
    }
  }

  // ---- Writing filter ----
  var filter = $('[data-filter]');
  if (filter) {
    filter.hidden = false;
    $$('button', filter).forEach(function (b) {
      b.addEventListener('click', function () {
        $$('button', filter).forEach(function (x) { x.setAttribute('aria-pressed', String(x === b)); });
        $$('[data-posts] [data-cat]').forEach(function (card) {
          card.hidden = b.dataset.cat !== 'all' && card.dataset.cat !== b.dataset.cat;
        });
      });
    });
  }
})();
