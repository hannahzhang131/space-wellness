const customArea = document.getElementById('custom');
const customStatus = document.getElementById('custom-status');
const paidStatus = document.getElementById('paid-status');

function setStatus(el, msg, ok) {
  el.textContent = msg;
  el.className = ok ? 'status ok' : 'status err';
}

async function refreshPaid() {
  const s = await getProStatus();
  if (s.paid) {
    setStatus(
      paidStatus,
      'Pro unlocked (one-time purchase). On a new computer, use Restore below with the same checkout email.',
      true,
    );
  } else if (s.trialLeft > 0) {
    setStatus(
      paidStatus,
      `${s.trialLeft} of ${s.trialLimit} full Pro tries left — each analyze on enough text uses one.`,
      true,
    );
  } else {
    setStatus(paidStatus, 'Free tier — upgrade once to unlock Pro.', false);
  }
}

chrome.storage.local.get(['customPhrases'], (data) => {
  if (Array.isArray(data.customPhrases)) {
    customArea.value = data.customPhrases.join('\n');
  }
});

document.getElementById('manage-pay').addEventListener('click', () => void openUpgradePage());
document.getElementById('restore-pay').addEventListener('click', () => {
  void openRestorePurchase();
  setTimeout(() => void refreshPaid(), 3000);
});
void refreshPaid();

document.getElementById('save-custom').addEventListener('click', async () => {
  const pro = await isProUnlocked();
  if (!pro) {
    setStatus(customStatus, 'Upgrade first (button above).', false);
    return;
  }
  const lines = customArea.value
    .split('\n')
    .map((s) => s.trim())
    .filter(Boolean)
    .slice(0, 80);
  chrome.storage.local.set({ customPhrases: lines }, () => {
    setStatus(customStatus, `Saved ${lines.length} custom phrase(s).`, true);
  });
});