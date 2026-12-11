/**
 * Docs / Office: selection often invisible to isolated-world getSelection.
 * MAIN-world bridge + postMessage; session cache via background.js.
 */
function pushSelection(text) {
  const t = String(text || '')
    .replace(/\s+/g, ' ')
    .trim()
    .slice(0, 8000);
  if (t.length < 1) return;
  try {
    if (!chrome.runtime?.id) return;
    chrome.runtime.sendMessage({ type: 'captureSelection', text: t });
  } catch {
    /* Extension reloaded/updated; this tab still has a stale content script. */
  }
}

function captureFromIsolated() {
  pushSelection(window.getSelection?.()?.toString?.() ?? '');
}

function needsMainWorldBridge() {
  const host = location.hostname;
  const path = location.pathname;
  if (host === 'docs.google.com' && path.includes('/document')) return true;
  if (host.includes('cloud.microsoft')) return true;
  if (
    host === 'office.com' ||
    host.includes('officeapps.live.com') ||
    host.includes('sharepoint.com') ||
    host.endsWith('.office.com') ||
    host.includes('.office.com')
  ) {
    return true;
  }
  return false;
}

function injectMainWorldBridge() {
  if (!needsMainWorldBridge()) return;
  if (document.documentElement.dataset.slopMainBridge) return;
  document.documentElement.dataset.slopMainBridge = '1';

  const el = document.createElement('script');
  el.src = chrome.runtime.getURL('main-selection-bridge-page.js');
  el.onload = () => el.remove();
  (document.head || document.documentElement).appendChild(el);
}

window.addEventListener('message', (e) => {
  if (e.source !== window || e.data?.source !== 'slop-checker') return;
  pushSelection(e.data.text);
});

injectMainWorldBridge();

document.addEventListener('selectionchange', captureFromIsolated);
document.addEventListener('mouseup', () => {
  captureFromIsolated();
  setTimeout(captureFromIsolated, 80);
});
document.addEventListener('pointerup', () => setTimeout(captureFromIsolated, 60));
document.addEventListener('keyup', captureFromIsolated);
document.addEventListener('copy', captureFromIsolated);