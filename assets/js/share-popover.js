(function() {
  var content = document.querySelector('[data-share-url]');
  if (!content) return;

  var shareUrl = content.getAttribute('data-share-url');
  if (!shareUrl) return;

  var ICON = '<svg class="icon icon--x" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/></svg>';

  var pop = document.createElement('a');
  pop.className = 'pop';
  pop.target = '_blank';
  pop.rel = 'noopener noreferrer';
  pop.setAttribute('aria-label', 'Share selection');
  pop.innerHTML = ICON + '<div class="pop__arrow"></div>';
  document.body.appendChild(pop);

  function selectionInContent(selection) {
    if (!selection.rangeCount) return false;
    var node = selection.getRangeAt(0).commonAncestorContainer;
    if (node.nodeType !== 1) node = node.parentNode;
    return content.contains(node);
  }

  function hide() {
    pop.classList.remove('pop--visible');
  }

  function update() {
    var selection = document.getSelection();
    var text = selection ? selection.toString().trim() : '';

    if (!text || !selectionInContent(selection)) {
      hide();
      return;
    }

    var rect = selection.getRangeAt(0).getBoundingClientRect();
    if (rect.width < 0.1) {
      hide();
      return;
    }

    pop.href = shareUrl + encodeURIComponent(text + ' ' + window.location.href);

    // Show first so we can measure the pop's own size, then center it above the selection.
    pop.classList.add('pop--visible');
    var top = rect.top + window.scrollY - pop.offsetHeight - 8;
    var left = rect.left + window.scrollX + (rect.width / 2) - (pop.offsetWidth / 2);
    pop.style.top = top + 'px';
    pop.style.left = left + 'px';
  }

  document.addEventListener('mouseup', update);
  document.addEventListener('keyup', update);
  document.addEventListener('scroll', update, { passive: true });
  window.addEventListener('resize', update);
  // Keep the selection alive when clicking the share button.
  pop.addEventListener('mousedown', function(e) { e.preventDefault(); });
})();
