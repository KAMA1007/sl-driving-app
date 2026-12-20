// Runs before first paint (blocking, same-origin) to avoid a light/dark flash. No inline script needed (CSP).
(function () {
  try {
    var theme = null;
    var raw = localStorage.getItem('sl-driving-quiz');
    if (raw) {
      var s = JSON.parse(raw);
      if (s && s.state) {
        if (s.state.theme === 'dark' || s.state.theme === 'light') theme = s.state.theme;
        if (s.state.language === 'si' || s.state.language === 'en' || s.state.language === 'ta') {
          document.documentElement.lang = s.state.language;
        }
      }
    }
    if (!theme) theme = window.matchMedia && window.matchMedia('(prefers-color-scheme: light)').matches ? 'light' : 'dark';
    if (theme === 'dark') document.documentElement.classList.add('dark');
  } catch (e) {
    document.documentElement.classList.add('dark');
  }
})();
