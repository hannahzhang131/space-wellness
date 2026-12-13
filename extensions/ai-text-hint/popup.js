let lastReport = null;
let lastAnalyzedText = '';
/** Full Pro for the current analysis (paid, or one trial used this analyze). */
let proSession = false;
let proPaid = false;
let proTrialLeft = 0;

const resultsEl = document.getElementById('results');
const scoreEl = document.getElementById('score');
const rhythmEl = document.getElementById('rhythm');
const runHintEl = document.getElementById('run-hint');
const statsEl = document.getElementById('stats');
const matchesEl = document.getElementById('matches');
const upgradeBtn = document.getElementById('upgrade');
const upgradeBlock = document.getElementById('upgrade-block');
const statusEl = document.getElementById('status');
const proBadge = document.getElementById('pro-badge');
const highlightBtn = document.getElementById('highlight');
const copyBtn = document.getElementById('copy');
const upgradeBlurb = document.getElementById('upgrade-blurb');

function proFeaturesActive() {
  return proPaid || proSession;
}

function updateProBadge(status) {
  if (status.paid) {
    proBadge.textContent = 'Pro';
    proBadge.classList.remove('free', 'hidden');
    return;
  }
  if (status.trialLeft > 0) {
    proBadge.textContent = `Pro tries: ${status.trialLeft} left`;
    proBadge.classList.remove('free', 'hidden');
    return;
  }
  proBadge.textContent = 'Free · 0 Pro tries left';
  proBadge.classList.add('free');
  proBadge.classList.remove('hidden');
}

function syncProChrome(status) {
  proPaid = status.paid;
  proTrialLeft = status.trialLeft;
  updateProBadge(status);
  const showProButtons = status.paid || status.trialLeft > 0 || proSession;
  document.querySelectorAll('.pro-only').forEach((el) => {
    el.classList.toggle('hidden', !showProButtons);
  });
}

async function refreshProStatus() {
  const status = await getProStatus();
  syncProChrome(status);
  return status;
}

async function loadContext() {
  await refreshProStatus();
  return new Promise((resolve) => {
    chrome.storage.local.get(['customPhrases'], (data) => {
      resolve(Array.isArray(data.customPhrases) ? data.customPhrases : []);
    });
  });
}

function hidePopupHighlight() {
  const preview = document.getElementById('hl-preview');
  const body = document.getElementById('hl-preview-body');
  if (preview) preview.classList.add('hidden');
  if (body) body.innerHTML = '';
}

function isGoogleDocsDocument(url = '') {
  return url.includes('docs.google.com') && url.includes('/document');
}

function isOfficeLikeUrl(url = '') {
  return (
    url.includes('docs.google.com') ||
    url.includes('officeapps.live.com') ||
    url.includes('office.com') ||
    url.includes('sharepoint.com') ||
    url.includes('word.cloud.microsoft') ||
    url.includes('excel.cloud.microsoft') ||
    url.includes('powerpoint.cloud.microsoft') ||
    url.includes('cloud.microsoft')
  );
}

function isChromeWebStoreUrl(url = '') {
  return (
    url.includes('chromewebstore.google.com') ||
    url.includes('chrome.google.com/webstore')
  );
}

function highlightHtmlInPopup(escapedText, terms) {
  const escaped = terms.map((p) =>
    p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
  );
  if (!escaped.length) return escapedText;
  const regex = new RegExp(escaped.join('|'), 'gi');
  return escapedText.replace(regex, (m) => `<mark class="slop-hl">${m}</mark>`);
}

function showPopupHighlight(terms, note) {
  const pasteBox = document.getElementById('paste-box');
  if (pasteBox) pasteBox.open = true;
  const preview = document.getElementById('hl-preview');
  const body = document.getElementById('hl-preview-body');
  const noteEl = document.getElementById('hl-preview-note');
  const text = lastAnalyzedText.slice(0, 12000);
  if (!preview || !body || !text) {
    statusEl.textContent =
      'No text to highlight — analyze the page or paste below first. / 请先分析或粘贴文字。';
    return;
  }
  if (noteEl) noteEl.textContent = note;
  body.innerHTML = highlightHtmlInPopup(escapeHtml(text), terms);
  preview.classList.remove('hidden');
  const paste = document.getElementById('paste');
  if (paste && !paste.value.trim()) paste.value = text.slice(0, 8000);
}

function renderReport(report) {
  hidePopupHighlight();
  if (report.short || report.score === null) {
    resultsEl.classList.remove('hidden');
    scoreEl.textContent = report.lines?.[0] ?? 'Too little text.';
    rhythmEl.textContent = '';
    runHintEl.classList.add('hidden');
    statsEl.textContent = '';
    matchesEl.innerHTML = '';
    setUpgradeVisible(false);
    return;
  }

  resultsEl.classList.remove('hidden');
  scoreEl.textContent = `Slop pattern score: ${report.score}/100 — ${report.band}`;
  rhythmEl.textContent = report.rhythmTip;
  if (report.runHint) {
    runHintEl.textContent = report.runHint;
    runHintEl.classList.remove('hidden');
  } else {
    runHintEl.classList.add('hidden');
  }
  const b = report.breakdown;
  statsEl.textContent = `Words≈${report.words} · ${report.sentenceCount} sentences · avg ${report.avgLen.toFixed(1)} words · σ ${report.burstiness.toFixed(1)} · breakdown: phrases ${b.phraseScore} + evenness ${b.uniformity} + lists ${b.listy} + transitions ${b.transitionScore}`;

  const fullPro = proFeaturesActive();
  const freeLimit = 2;
  const phrases = report.hitPhrases;
  const showPhrases = fullPro ? phrases : phrases.slice(0, freeLimit);
  let html = '';
  if (showPhrases.length) {
    html += '<h3>Matched slop phrases</h3><ul>';
    for (const p of showPhrases) html += `<li>${escapeHtml(p)}</li>`;
    html += '</ul>';
  } else {
    html += '<p>No built-in slop phrases matched.</p>';
  }
  if (!fullPro && phrases.length > freeLimit) {
    html += `<p class="fine">Showing ${freeLimit} of ${phrases.length} matched phrases in Free.</p>`;
  }

  if (fullPro && report.transitionHits.length) {
    html += '<h3>Transitions</h3><ul>';
    for (const t of report.transitionHits) html += `<li>${escapeHtml(t)}</li>`;
    html += '</ul>';
  }

  if (fullPro && report.customHits.length) {
    html += '<h3>Your custom list</h3><ul>';
    for (const c of report.customHits) html += `<li>${escapeHtml(c)}</li>`;
    html += '</ul>';
  }

  matchesEl.innerHTML = html;

  if (proPaid) {
    setUpgradeVisible(false);
  } else if (fullPro) {
    setUpgradeVisible(false);
  } else if (proTrialLeft > 0) {
    setUpgradeVisible(true, 'tries');
  } else {
    setUpgradeVisible(true, 'upgrade');
  }

  highlightBtn.disabled = !fullPro || buildHighlightTerms(report).length === 0;
  copyBtn.disabled = !fullPro;
}

function setUpgradeVisible(show, mode = 'upgrade') {
  if (!upgradeBlock) return;
  upgradeBlock.classList.toggle('hidden', !show);
  if (!show || !upgradeBlurb || !upgradeBtn) return;
  if (mode === 'tries') {
    upgradeBlurb.innerHTML =
      `${proTrialLeft} full Pro ${proTrialLeft === 1 ? 'run' : 'runs'} left (full lists, highlight, copy). Each <strong>Analyze</strong> on a long enough text uses one. / 剩余 ${proTrialLeft} 次完整 Pro（分析即用一次）。`;
    upgradeBtn.classList.add('hidden');
    return;
  }
  upgradeBlurb.innerHTML =
    'Pro ($4.99 once, no subscription): full lists, highlight, copy report, custom blocklist. / 一次付费 · 无订阅。';
  upgradeBtn.classList.remove('hidden');
}

function escapeHtml(s) {
  return s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
}

function reportPlainText(report) {
  if (!report || report.score === null) return '';
  const lines = [
    `Slop pattern score: ${report.score}/100 — ${report.band}`,
    report.rhythmTip,
    report.runHint || '',
    `Words≈${report.words}, sentences ${report.sentenceCount}, avg ${report.avgLen.toFixed(1)}, σ ${report.burstiness.toFixed(1)}`,
    'Phrases: ' + (report.hitPhrases.join('; ') || 'none'),
    'Transitions: ' + (report.transitionHits.join('; ') || 'none'),
    '',
    'On-device pattern hints — not proof of AI authorship.',
  ];
  return lines.filter(Boolean).join('\n');
}

async function sessionSelectionForTab(tabId) {
  const { slopCapture } = await chrome.storage.session.get('slopCapture');
  if (!slopCapture || slopCapture.tabId !== tabId) return '';
  const age = Date.now() - (slopCapture.at || 0);
  if (age > 300_000) return '';
  return slopCapture.text || '';
}

function normalizeFrameRows(results) {
  return (results || [])
    .map((row) => row?.result)
    .filter((r) => r != null)
    .map((r) => {
      if (typeof r === 'string') {
        const text = r.trim();
        return text ? { text, office: 0 } : null;
      }
      const text = String(r.text ?? '').trim();
      if (!text) return null;
      return {
        text,
        office: Number(r.office) || 0,
        docs: Number(r.docs) || 0,
      };
    })
    .filter(Boolean);
}

function pickBestFrameText(results, mode, tabUrl = '') {
  const rows = normalizeFrameRows(results);
  if (!rows.length) return '';

  if (isGoogleDocsDocument(tabUrl) && mode === 'page') {
    const editorFrames = rows.filter((r) => r.docs);
    if (editorFrames.length) {
      editorFrames.sort((a, b) => b.text.length - a.text.length);
      return editorFrames[0].text;
    }
    const texts = rows.map((r) => r.text).filter((t) => t.length >= 80);
    if (!texts.length) return '';
    texts.sort((a, b) => a.length - b.length);
    return texts[0];
  }

  const isOffice = isOfficeLikeUrl(tabUrl) && !isGoogleDocsDocument(tabUrl);

  if (isOffice) {
    rows.sort((a, b) => b.office - a.office || b.text.length - a.text.length);
    return rows[0].text;
  }

  const texts = rows.map((r) => r.text);
  if (texts.length === 1) return texts[0];
  texts.sort((a, b) => b.length - a.length);
  if (mode === 'page' && texts.length >= 2 && texts[0].length > texts[1].length * 4 && texts[1].length >= 80) {
    return texts[1];
  }
  return texts[0];
}

async function extractFromTab(tabId, mode, tabUrl = '') {
  let results;
  try {
    results = await chrome.scripting.executeScript({
      target: { tabId, allFrames: true },
      world: 'MAIN',
      func: (pickMode) => {
        const clean = (s) => String(s || '').replace(/\s+/g, ' ').trim();
        const href = location.href;
        const host = location.hostname;

        const walkRoots = (root, visit) => {
          if (!root) return;
          visit(root);
          root.querySelectorAll('*').forEach((el) => {
            if (el.shadowRoot) walkRoots(el.shadowRoot, visit);
          });
        };

        const pickSelectionText = () => {
          let best = clean(window.getSelection?.()?.toString?.() ?? '');
          const fromField = (el) => {
            if (!el) return '';
            if (el.selectionStart != null && el.selectionEnd != null) {
              const a = el.selectionStart;
              const b = el.selectionEnd;
              if (b > a) return clean(String(el.value || '').slice(a, b));
            }
            if (el.isContentEditable || el.getAttribute?.('contenteditable') === 'true') {
              return clean(window.getSelection?.()?.toString?.() ?? '');
            }
            return '';
          };
          walkRoots(document, (root) => {
            const ae = root.activeElement;
            const activePick = fromField(ae);
            if (activePick.length > best.length) best = activePick;
            root
              .querySelectorAll(
                'textarea, input[type="text"], input:not([type]), [contenteditable="true"], [contenteditable=""]',
              )
              .forEach((el) => {
                const t = fromField(el);
                if (t.length > best.length) best = t;
              });
          });
          return best.slice(0, 8000);
        };

        const pickGoogleDocsArticle = () => {
          const editor = document.querySelector('.kix-appview-editor');
          if (!editor) return '';
          const lines = [];
          editor.querySelectorAll('.kix-lineview, .kix-paragraphrenderer').forEach((el) => {
            const line = clean(el.innerText ?? '');
            if (line) lines.push(line);
          });
          if (lines.length) return lines.join(' ').slice(0, 12000);
          const pages = editor.querySelectorAll('.kix-page-content-wrapper');
          if (pages.length) {
            return clean(Array.from(pages, (p) => p.innerText).join(' ')).slice(0, 12000);
          }
          return clean(editor.innerText ?? '').slice(0, 12000);
        };

        const pickOfficeArticle = () => {
          let best = '';
          const consider = (el) => {
            const t = clean(el.innerText || el.textContent || '');
            if (t.length > best.length) best = t;
          };
          walkRoots(document, (root) => {
            const sels = [
              '#WACViewPanel_EditingElement',
              '.WACViewPanel_EditingElement',
              '.PageContent',
              '[data-automation-id="contentEditableRegion"]',
              '.WordSection1',
              '[role="document"]',
              '.OutlineElement',
              '.RTEContent',
              '[class*="Paragraph"]',
            ];
            for (const sel of sels) {
              root.querySelectorAll(sel).forEach(consider);
            }
            root.querySelectorAll('[contenteditable="true"], [role="textbox"]').forEach(consider);
            const paras = [];
            root.querySelectorAll('[data-ccp-parastyle]').forEach((el) => {
              const t = clean(el.textContent ?? '');
              if (t.length > 8) paras.push(t);
            });
            if (paras.length) {
              const joined = clean(paras.join(' '));
              if (joined.length > best.length) best = joined;
            }
            if (!paras.length) {
              const runs = [];
              root.querySelectorAll('[data-ccp-charstyle]').forEach((el) => {
                const p = el.textContent;
                if (p) runs.push(p);
              });
              if (runs.length) {
                const joined = clean(runs.join(''));
                if (joined.length > best.length) best = joined;
              }
            }
          });
          return best.slice(0, 12000);
        };

        const pickGenericArticle = () => {
          const sels = [
            'article',
            'main',
            '[role="main"]',
            '.entry-content',
            '.post-content',
            '#content',
          ];
          for (const sel of sels) {
            const el = document.querySelector(sel);
            const t = clean(el?.innerText ?? '');
            if (t.length > 80) return t.slice(0, 12000);
          }
          return clean(document.body?.innerText ?? '').slice(0, 12000);
        };

        const pickArticleText = () => {
          if (host === 'docs.google.com' && href.includes('/document')) {
            const d = pickGoogleDocsArticle();
            if (d.length) return d;
            return '';
          }
          if (
            host.includes('officeapps.live.com') ||
            host.includes('office.com') ||
            host.includes('sharepoint.com') ||
            host.includes('cloud.microsoft')
          ) {
            const o = pickOfficeArticle();
            if (o.length) return o;
          }
          return pickGenericArticle();
        };

        const scoreOfficeFrame = () => {
          const markers = [
            '.WACViewPanel_EditingElement',
            '[data-ccp-charstyle]',
            '[data-ccp-parastyle]',
            '.WordSection1',
            '[data-automation-id="contentEditableRegion"]',
            'div[role="textbox"]',
          ];
          let score = 0;
          for (const sel of markers) {
            const n = document.querySelectorAll(sel).length;
            if (n) score += 8 + Math.min(n, 40);
          }
          return score;
        };

        const text = pickMode === 'selection' ? pickSelectionText() : pickArticleText();
        const docsEditor =
          pickMode === 'page' &&
          host === 'docs.google.com' &&
          href.includes('/document') &&
          text.length > 0 &&
          !!document.querySelector('.kix-appview-editor')
            ? 1
            : 0;
        return { text, office: scoreOfficeFrame(), docs: docsEditor };
      },
      args: [mode],
    });
  } catch {
    return '';
  }
  return pickBestFrameText(results || [], mode, tabUrl);
}

async function analyzeAndShow(text, statusNote) {
  lastAnalyzedText = text;
  const customPhrases = await loadContext();
  lastReport = analyzeText(text, { customPhrases });
  proSession = false;
  const status = await getProStatus();
  if (
    status.paid ||
    (!lastReport.short &&
      lastReport.score !== null &&
      status.trialLeft > 0)
  ) {
    if (status.paid) {
      proSession = true;
    } else {
      const used = await consumeProTrial();
      if (used.ok) proSession = true;
    }
  }
  await refreshProStatus();
  renderReport(lastReport);
  statusEl.textContent = statusNote || '';
}

async function runInPage(mode) {
  statusEl.textContent = 'Reading…';
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) {
    statusEl.textContent = 'No active tab.';
    return;
  }
  const isDocs = tab.url?.includes('docs.google.com');
  let note = '';

  if (mode === 'selection') {
    const cached = await sessionSelectionForTab(tab.id);
    if (contentEnough(cached)) {
      await analyzeAndShow(
        cached,
        'Used selection saved before popup opened. / 已用打开弹窗前缓存的选中文字。',
      );
      return;
    }
  }

  const url = tab.url || '';
  let text = await extractFromTab(tab.id, mode, url);
  const office = isOfficeLikeUrl(url);
  const storePage =
    url.includes('chromewebstore.google.com') ||
    url.includes('chrome.google.com/webstore');

  if (mode === 'selection') {
    const cached = await sessionSelectionForTab(tab.id);
    if (cached.length > text.length) {
      text = cached;
      note =
        'Used saved selection for this tab. / 已用本标签页缓存选中文字。';
    } else if (!contentEnough(text) && (isDocs || office || storePage)) {
      note =
        'Select on the page first, then open popup → Analyze selection. Or Cmd+C → paste below. / 先选中再开弹窗，或复制粘贴。';
    }
  }

  if (!contentEnough(text)) {
    const cached = await sessionSelectionForTab(tab.id);
    if (contentEnough(cached)) {
      text = cached;
      if (!note) note = 'Used saved selection for this tab. / 已用本标签页缓存选中文字。';
    } else if (mode === 'page' && cached.length > text.length) {
      text = cached;
    }
  }

  if (!contentEnough(text) && (storePage || office)) {
    const pasteBox = document.getElementById('paste-box');
    if (pasteBox) pasteBox.open = true;
    if (!note && storePage) {
      note =
        'Chrome Dashboard often blocks reading — Cmd+C → paste below. / 开发者后台常无法直接读取，请复制粘贴。';
    } else if (!note && office) {
      note =
        'Could not read Word/Office — select before opening popup, or Cmd+C → paste below. / 未能读取，请先选中或粘贴。';
    }
  }

  await analyzeAndShow(text, note);
}

async function runPasted() {
  const text = document.getElementById('paste').value.replace(/\s+/g, ' ').trim();
  statusEl.textContent = '';
  await analyzeAndShow(
    text,
    contentEnough(text)
      ? 'Analyzed from paste (nothing sent online). / 已分析粘贴内容。'
      : 'Paste at least ~80 characters. / 至少需要约 80 字。',
  );
}

async function highlightOnPage() {
  if (!proFeaturesActive() || !lastReport) return;
  const terms = buildHighlightTerms(lastReport);
  if (!terms.length) return;
  statusEl.textContent = 'Highlighting…';
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  if (!tab?.id) return;
  const u = tab.url || '';
  if (isOfficeLikeUrl(u)) {
    const note =
      'Can’t highlight inside Docs/Office — matches shown below in this box. You can still copy/paste here. / 无法在文档页内高亮，已在下方框内标出。';
    statusEl.textContent = 'Highlighted in popup (not on the page). / 已在弹窗内高亮。';
    showPopupHighlight(
      terms,
      note,
    );
    return;
  }
  try {
  await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    world: 'MAIN',
    func: (patterns) => {
      const STYLE_ID = 'slop-checker-hl-style';
      if (!document.getElementById(STYLE_ID)) {
        const st = document.createElement('style');
        st.id = STYLE_ID;
        st.textContent = 'mark.slop-hl{background:#ffe566;padding:0 1px;border-radius:2px;}';
        document.head.appendChild(st);
      }
      document.querySelectorAll('mark.slop-hl').forEach((mark) => {
        const t = document.createTextNode(mark.textContent);
        mark.replaceWith(t);
      });
      const escaped = patterns.map((p) =>
        p.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
      );
      if (!escaped.length) return;
      const regex = new RegExp(escaped.join('|'), 'gi');
      const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT, {
        acceptNode(node) {
          const p = node.parentElement;
          if (!p) return NodeFilter.FILTER_REJECT;
          if (p.closest('script,style,noscript,textarea,code,mark.slop-hl')) {
            return NodeFilter.FILTER_REJECT;
          }
          return NodeFilter.FILTER_ACCEPT;
        },
      });
      const nodes = [];
      let n;
      while ((n = walker.nextNode())) nodes.push(n);
      let count = 0;
      for (const textNode of nodes) {
        if (count > 120) break;
        const text = textNode.textContent;
        regex.lastIndex = 0;
        if (!regex.test(text)) continue;
        regex.lastIndex = 0;
        const frag = document.createDocumentFragment();
        let last = 0;
        let m;
        const re = new RegExp(regex.source, regex.flags);
        while ((m = re.exec(text)) !== null) {
          if (count > 120) break;
          frag.appendChild(document.createTextNode(text.slice(last, m.index)));
          const mark = document.createElement('mark');
          mark.className = 'slop-hl';
          mark.textContent = m[0];
          frag.appendChild(mark);
          last = m.index + m[0].length;
          count++;
        }
        frag.appendChild(document.createTextNode(text.slice(last)));
        if (count > 0) textNode.parentNode.replaceChild(frag, textNode);
      }
    },
    args: [terms],
  });
  statusEl.textContent = 'Highlighted (reload page to clear).';
  } catch {
    showPopupHighlight(
      terms,
      'This page can’t be highlighted in-place — matches shown below. / 此页无法在页内高亮，见下方框。',
    );
    statusEl.textContent = 'Highlighted in popup (page blocked). / 已在弹窗内高亮。';
  }
}

document.getElementById('page').addEventListener('click', () => void runInPage('page'));
document.getElementById('selection').addEventListener('click', () => void runInPage('selection'));
document
  .getElementById('paste-analyze')
  .addEventListener('click', () => void runPasted());
highlightBtn.addEventListener('click', () => void highlightOnPage());
copyBtn.addEventListener('click', async () => {
  if (!proFeaturesActive() || !lastReport) return;
  const text = reportPlainText(lastReport);
  try {
    await navigator.clipboard.writeText(text);
    statusEl.textContent = 'Report copied.';
  } catch {
    statusEl.textContent = 'Copy failed — select from results manually.';
  }
});
document.getElementById('open-options').addEventListener('click', (e) => {
  e.preventDefault();
  chrome.runtime.openOptionsPage();
});

const SHARE_URL =
  'https://chromewebstore.google.com/detail/ai-writing-checker/eghflkillfmaonlnkbagejdfgcnbfame?utm_source=share';

function copyWithFallback(text) {
  const area = document.createElement('textarea');
  area.value = text;
  area.style.position = 'fixed';
  area.style.opacity = '0';
  document.body.appendChild(area);
  area.select();
  const ok = document.execCommand('copy');
  area.remove();
  return ok;
}

document.getElementById('share').addEventListener('click', async (e) => {
  e.preventDefault();
  let ok = false;
  try {
    await navigator.clipboard.writeText(SHARE_URL);
    ok = true;
  } catch {
    ok = copyWithFallback(SHARE_URL);
  }
  statusEl.textContent = ok
    ? 'Link copied. Thanks for sharing! / 链接已复制，谢谢分享！'
    : SHARE_URL;
});
if (upgradeBtn) {
  upgradeBtn.addEventListener('click', async () => {
    statusEl.textContent = 'Opening checkout…';
    try {
      await openUpgradePage();
      statusEl.textContent = 'Complete payment in the tab, then reopen this popup.';
      await refreshProStatus();
    } catch {
      statusEl.textContent = 'Could not open checkout — try again or Settings → Upgrade.';
    }
  });
}

void loadContext();