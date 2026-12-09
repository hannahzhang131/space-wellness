(function () {
  if (window.__slopMainSel) return;
  window.__slopMainSel = 1;
  function emit() {
    var t = (window.getSelection && window.getSelection().toString() || '')
      .replace(/\s+/g, ' ')
      .trim();
    if (t.length) {
      window.postMessage({ source: 'slop-checker', text: t.slice(0, 8000) }, '*');
    }
  }
  document.addEventListener('mouseup', function () {
    emit();
    setTimeout(emit, 60);
    setTimeout(emit, 200);
  });
  document.addEventListener('pointerup', function () {
    setTimeout(emit, 40);
  });
  document.addEventListener('selectionchange', function () {
    setTimeout(emit, 60);
  });
  document.addEventListener('copy', emit);
})();