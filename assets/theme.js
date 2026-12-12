// Light by default; remembers the visitor's choice.
(function () {
  var root = document.documentElement;
  function stored() { try { return localStorage.getItem('theme'); } catch (e) { return null; } }
  if (stored() === 'dark') root.dataset.theme = 'dark';
  document.addEventListener('DOMContentLoaded', function () {
    var button = document.getElementById('themeSwitch');
    button.setAttribute('aria-pressed', root.dataset.theme === 'dark');
    button.addEventListener('click', function () {
      var next = root.dataset.theme === 'dark' ? 'light' : 'dark';
      root.dataset.theme = next;
      button.setAttribute('aria-pressed', next === 'dark');
      try { localStorage.setItem('theme', next); } catch (e) {}
    });
  });
})();
