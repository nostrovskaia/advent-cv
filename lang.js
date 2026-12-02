window.CURRENT_LANG = new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ru';
document.documentElement.lang = window.CURRENT_LANG;

(function loadLocalizedContent() {
  const script = document.createElement('script');
  script.src = window.CURRENT_LANG === 'en' ? 'content-en.js' : 'content.js';
  script.onload = function () {
    if (typeof window.initAdventApp === 'function') {
      window.initAdventApp();
    }
  };
  script.onerror = function () {
    if (typeof window.initAdventApp === 'function') {
      window.initAdventApp();
    }
  };
  document.head.appendChild(script);
})();
