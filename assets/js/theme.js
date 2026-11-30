/* Runs in <head> before the page paints, so there is no flash.
   Sets <html data-theme="day|night"> from the visitor's own choice, or on Auto
   from their device's light/dark setting. */
(function () {
  var dark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function choice() {
    try {
      var c = JSON.parse(localStorage.getItem('theme-choice') || 'null');
      if (c && (c.mode === 'day' || c.mode === 'night')) return c;
    } catch (e) {}
    return null;
  }

  function apply() {
    var c = choice();
    var theme = c ? c.mode : (dark && dark.matches ? 'night' : 'day');
    document.documentElement.setAttribute('data-theme', theme);
    return { choice: c, theme: theme };
  }

  window.SiteTheme = { apply: apply, choice: choice, media: dark };
  apply();
  // Lets the stylesheet hide the greeting until site.js starts typing it.
  document.documentElement.classList.add('js');
})();
