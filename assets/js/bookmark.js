(function() {
  var el = document.querySelector('[data-controller="bookmark"]');
  if (!el) return;

  var storageLocation = el.getAttribute('data-bookmark-id');
  if (!storageLocation) return;

  var button = el.querySelector('[data-bookmark-target="button"]');

  if (button) {
    var saved = localStorage.getItem(storageLocation);
    if (saved) {
      var continueText = button.getAttribute('data-bookmark-continue-text');
      if (continueText) button.textContent = continueText;
      button.href = saved;
    }
  } else {
    localStorage.setItem(storageLocation, window.location.pathname);
    var observer = new IntersectionObserver(function(entries) {
      entries.forEach(function(entry) {
        if (entry.isIntersecting) {
          var currentLocation = window.location.pathname + '#' + entry.target.id;
          localStorage.setItem(storageLocation, currentLocation);
        }
      });
    });
    el.querySelectorAll('h2').forEach(function(heading) {
      observer.observe(heading);
    });
  }
})();
