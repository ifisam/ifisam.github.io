/* Day/Night switch, Trier weather colours, the Updates tile and the Writing filter.
   Everything still works without JavaScript; this only adds the extras. */
(function () {
  var root = document.documentElement;
  var lang = root.lang === 'de' ? 'de' : 'en';
  var T = {
    en: {
      day: 'It is day', night: 'It is night', in: ' in ', next: '. Next ', turns: ' — the site turns ', dark: 'dark', light: 'light',
      auto: 'Auto is on: the theme switches at sunrise and sunset.',
      picked: function (m, w) { return 'You picked ' + m + '. Auto takes over again at ' + w + '.'; },
      wx: function (label, temp, no, a, b) { return 'Trier now: ' + label + (temp != null ? ', ' + temp + ' °C' : '') + ', so the colours are Wada No. ' + no + ', ' + a + ' and ' + b + '.'; },
      wxDefault: function (no, a, b) { return 'Colours: Wada No. ' + no + ', ' + a + ' and ' + b + '. Checking the weather in Trier…'; },
      sunrise: 'sunrise', sunset: 'sunset', dayW: 'day', nightW: 'night',
      nextRise: 'Next sunrise', nextSet: 'Next sunset',
      inTime: function (h, m) { return 'In ' + (h ? h + ' h ' : '') + m + ' min'; },
      then: ' — then the site turns ',
      forCity: function (c) { return 'Calculated for ' + c + ', the main city of your time zone.'; },
      forYou: 'Calculated for your location.', useTz: 'Use my time zone instead', useLoc: 'Use my exact location',
      locating: 'Finding your location…', locFail: 'Location not available, so the time zone is used.'
    },
    de: {
      day: 'Es ist Tag', night: 'Es ist Nacht', in: ' in ', next: '. Nächster ', turns: ' — die Seite wird ', dark: 'dunkel', light: 'hell',
      auto: 'Auto ist an: Das Design wechselt bei Sonnenauf- und -untergang.',
      picked: function (m, w) { return 'Du hast ' + m + ' gewählt. Ab dem nächsten ' + w + ' gilt wieder Auto.'; },
      wx: function (label, temp, no, a, b) { return 'Trier gerade: ' + label + (temp != null ? ', ' + temp + ' °C' : '') + ', daher die Farben Wada Nr. ' + no + ', ' + a + ' und ' + b + '.'; },
      wxDefault: function (no, a, b) { return 'Farben: Wada Nr. ' + no + ', ' + a + ' und ' + b + '. Das Wetter in Trier wird abgefragt …'; },
      sunrise: 'Sonnenaufgang', sunset: 'Sonnenuntergang', dayW: 'Tag', nightW: 'Nacht',
      nextRise: 'Nächster Sonnenaufgang', nextSet: 'Nächster Sonnenuntergang',
      inTime: function (h, m) { return 'In ' + (h ? h + ' Std. ' : '') + m + ' Min.'; },
      then: ' – dann wird die Seite ',
      forCity: function (c) { return 'Berechnet für ' + c + ', die Hauptstadt deiner Zeitzone.'; },
      forYou: 'Berechnet für deinen Standort.', useTz: 'Stattdessen Zeitzone verwenden', useLoc: 'Meinen genauen Standort verwenden',
      locating: 'Standort wird ermittelt …', locFail: 'Standort nicht verfügbar, daher wird die Zeitzone verwendet.'
    }
  }[lang];

  // Weather kind -> Wada combination (colours themselves live in site.css).
  var PALETTES = {
    clear:  { no: 99, a: 'Cerulian Blue', b: 'Pale Lemon Yellow', en: 'clear sky', de: 'klarer Himmel', enDay: 'Sunny', deDay: 'Sonnig', enNight: 'Clear', deNight: 'Klar' },
    partly: { no: 25, a: 'Etruscan Red', b: 'Nile Blue', en: 'partly cloudy', de: 'teils bewölkt' },
    cloudy: { no: 34, a: 'Eosine Pink', b: 'Neutral Gray', en: 'cloudy', de: 'bewölkt' },
    fog:    { no: 11, a: 'Mineral Gray', b: 'Ivory Buff', en: 'fog', de: 'Nebel' },
    rain:   { no: 29, a: 'Krongbergs Green', b: 'Salvia Blue', en: 'rain', de: 'Regen' },
    snow:   { no: 54, a: 'Benzol Green', b: 'Light Glaucous Blue', en: 'snow', de: 'Schnee' },
    storm:  { no: 23, a: 'Light Mauve', b: 'Cinnamon Buff', en: 'thunderstorm', de: 'Gewitter' }
  };
  // WMO weather codes, as returned by Open-Meteo.
  function kindFor(code) {
    if (code <= 1) return 'clear';
    if (code === 2) return 'partly';
    if (code === 3) return 'cloudy';
    if (code === 45 || code === 48) return 'fog';
    if ((code >= 71 && code <= 77) || code === 85 || code === 86) return 'snow';
    if (code >= 95) return 'storm';
    if (code >= 51) return 'rain';
    return 'partly';
  }

  function $(sel, el) { return (el || document).querySelector(sel); }
  function $$(sel, el) { return Array.prototype.slice.call((el || document).querySelectorAll(sel)); }
  function hm(d) {
    try { return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }); } catch (e) { return d.toTimeString().slice(0, 5); }
  }
  function set(sel, text) { var el = $(sel); if (el) el.textContent = text; }

  // ---- Day / Night ----
  function render() {
    var st = window.SiteTheme.apply();
    var mode = st.choice ? st.choice.mode : 'auto';
    $$('[data-theme-switch] button').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.mode === mode)); });
    var s = st.sun, what = s.what === 'sunrise' ? T.sunrise : s.what === 'sunset' ? T.sunset : s.what;
    set('[data-sun-what]', s.what === 'sunrise' ? T.nextRise : s.what === 'sunset' ? T.nextSet : what);
    set('[data-sun-time]', s.at ? hm(s.at) : '—');
    if (s.at) {
      var mins = Math.max(0, Math.round((s.at.getTime() - Date.now()) / 60000));
      set('[data-sun-line]', T.inTime(Math.floor(mins / 60), mins % 60) + T.then + (s.isDay ? T.dark : T.light) + '.');
    } else {
      set('[data-sun-line]', s.isDay ? T.day : T.night);
    }
    if (!locating) set('[data-sun-place]', s.exact ? T.forYou : (s.city ? T.forCity(s.city) : ''));
    var lb = $('[data-locate]');
    if (lb && navigator.geolocation) { lb.hidden = locating; lb.textContent = s.exact ? T.useTz : T.useLoc; }
    set('[data-mode-line]', st.choice ? T.picked(st.theme === 'day' ? T.dayW : T.nightW, what) : T.auto);
  }
  // Optional: the visitor's own position, rounded to ~10 km, kept only in this browser.
  var locating = false;
  var locBtn = $('[data-locate]');
  if (locBtn && navigator.geolocation) {
    locBtn.addEventListener('click', function () {
      if (window.SiteTheme.sun(Date.now()).exact) {
        try { localStorage.removeItem('sun-place'); } catch (e) {}
        render();
        return;
      }
      locating = true; set('[data-sun-place]', T.locating); render();
      navigator.geolocation.getCurrentPosition(function (pos) {
        try {
          localStorage.setItem('sun-place', JSON.stringify({
            lat: Math.round(pos.coords.latitude * 10) / 10,
            lon: Math.round(pos.coords.longitude * 10) / 10
          }));
        } catch (e) {}
        locating = false; render();
      }, function () {
        locating = false; render(); set('[data-sun-place]', T.locFail);
      }, { maximumAge: 3600000, timeout: 15000 });
    });
  }
  $$('[data-theme-switch] button').forEach(function (b) {
    b.addEventListener('click', function () {
      try {
        if (b.dataset.mode === 'auto') localStorage.removeItem('theme-choice');
        else localStorage.setItem('theme-choice', JSON.stringify({ mode: b.dataset.mode, until: window.SiteTheme.sun(Date.now()).next }));
      } catch (e) {}
      render();
    });
  });
  render();
  setInterval(render, 60000);

  // ---- Weather in Trier ----
  function showWx(kind, temp, live) {
    var p = PALETTES[kind] || PALETTES.partly;
    root.setAttribute('data-wx', kind);
    $$('[data-wada-no]').forEach(function (el) { el.textContent = p.no; });
    set('[data-wx-line]', live ? T.wx(p[lang], temp, p.no, p.a, p.b) : T.wxDefault(p.no, p.a, p.b));
    if (!live) return;
    var isDay = window.SiteTheme.sun(Date.now()).isDay;
    var label = p[lang + (isDay ? 'Day' : 'Night')] || p[lang];
    set('[data-wx-label]', label.charAt(0).toUpperCase() + label.slice(1));
    set('[data-wx-temp]', temp != null ? temp + '°' : '');
    var now = $('[data-wx-now]'); if (now) now.hidden = false;
    $$('[data-wx-now] svg[data-icon]').forEach(function (svg) {
      if (svg.getAttribute('data-icon') === kind) svg.removeAttribute('hidden'); else svg.setAttribute('hidden', '');
    });
  }
  var cached = null;
  try { cached = JSON.parse(sessionStorage.getItem('trier-wx') || 'null'); } catch (e) {}
  if (cached && Date.now() - cached.at < 3600000) {
    showWx(cached.kind, cached.temp, true);
  } else {
    showWx(root.getAttribute('data-wx') || 'partly', null, false);
    if (window.fetch) {
      fetch('https://api.open-meteo.com/v1/forecast?latitude=49.7557&longitude=6.6394&current=weather_code,temperature_2m&timezone=Europe%2FBerlin')
        .then(function (r) { return r.ok ? r.json() : null; })
        .then(function (j) {
          if (!j || !j.current) return;
          var kind = kindFor(j.current.weather_code);
          var temp = Math.round(j.current.temperature_2m);
          try { sessionStorage.setItem('trier-wx', JSON.stringify({ kind: kind, temp: temp, at: Date.now() })); } catch (e) {}
          showWx(kind, temp, true);
        })
        .catch(function () {});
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
