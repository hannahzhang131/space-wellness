/* global isProUnlocked, isProPaid, getProStatus, consumeProTrial, openUpgradePage, openRestorePurchase */

const PRO_TRIAL_LIMIT = 5;
const PRO_TRIAL_USES_KEY = 'proTrialUses';

function isProPaid() {
  return chrome.runtime
    .sendMessage({ type: 'slopGetPaid' })
    .then((r) => !!r?.paid)
    .catch(() => false);
}

function proTrialUsesFromStorage(data) {
  const n = data?.[PRO_TRIAL_USES_KEY];
  return typeof n === 'number' && n >= 0 ? Math.min(n, PRO_TRIAL_LIMIT) : 0;
}

async function getProStatus() {
  const paid = await isProPaid();
  const stored = await chrome.storage.local.get(PRO_TRIAL_USES_KEY);
  const trialUsed = proTrialUsesFromStorage(stored);
  const trialLeft = paid ? PRO_TRIAL_LIMIT : Math.max(0, PRO_TRIAL_LIMIT - trialUsed);
  return {
    paid,
    trialUsed,
    trialLeft,
    trialLimit: PRO_TRIAL_LIMIT,
    hasProAccess: paid || trialLeft > 0,
  };
}

/** Paid or at least one Pro try remaining (settings, button visibility). */
function isProUnlocked() {
  return getProStatus().then((s) => s.hasProAccess);
}

/**
 * Uses one lifetime Pro try (full report + highlight + copy for one analyze).
 * No-op when already paid.
 */
async function consumeProTrial() {
  const s = await getProStatus();
  if (s.paid) return { ok: true, charged: false, trialLeft: PRO_TRIAL_LIMIT };
  if (s.trialLeft <= 0) return { ok: false, charged: false, trialLeft: 0 };
  const nextUsed = s.trialUsed + 1;
  await chrome.storage.local.set({ [PRO_TRIAL_USES_KEY]: nextUsed });
  return {
    ok: true,
    charged: true,
    trialLeft: Math.max(0, PRO_TRIAL_LIMIT - nextUsed),
  };
}

function openUpgradePage() {
  return chrome.runtime.sendMessage({ type: 'slopOpenPayment' }).then((r) => {
    if (!r?.ok) throw new Error('payment page failed');
  });
}

function openRestorePurchase() {
  return chrome.runtime.sendMessage({ type: 'slopOpenRestore' });
}