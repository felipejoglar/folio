(function() {
  var button = document.getElementById('theme-toggle');
  if (!button) return;

  function effectiveTheme() {
    var current = document.documentElement.getAttribute('data-theme');
    if (current) return current;
    return window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  button.addEventListener('click', function() {
    var next = effectiveTheme() === 'dark' ? 'light' : 'dark';
    document.documentElement.setAttribute('data-theme', next);
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
})();
