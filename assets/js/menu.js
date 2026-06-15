document.addEventListener('DOMContentLoaded', function() {
  var menu = document.getElementById('sidebar-menu');
  var toggle = document.getElementById('menu-toggle');
  var close = document.getElementById('menu-close');

  function openMenu() {
    if (!menu) return;
    menu.classList.add('menu--show');
    document.body.classList.add('modal-open');
    menu.focus();
  }

  function closeMenu() {
    if (!menu) return;
    menu.classList.remove('menu--show');
    document.body.classList.remove('modal-open');
  }

  if (toggle) toggle.addEventListener('click', openMenu);
  if (close) close.addEventListener('click', closeMenu);

  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') closeMenu();
  });

  if (menu) {
    menu.addEventListener('click', function(e) {
      if (e.target === menu) closeMenu();
    });
  }
});
