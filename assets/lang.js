(function () {
  var root = document.documentElement;
  var button = document.getElementById('langSwitch');
  var stored = null;
  try { stored = localStorage.getItem('lang'); } catch (e) {}

  function apply(lang) {
    root.setAttribute('data-lang', lang);
    root.setAttribute('lang', lang);
  }

  apply(stored || 'en');

  button.addEventListener('click', function () {
    var next = root.getAttribute('data-lang') === 'es' ? 'en' : 'es';
    apply(next);
    try { localStorage.setItem('lang', next); } catch (e) {}
  });
})();
