/* global isProUnlocked, openUpgradePage */

function isProUnlocked() {
  return chrome.runtime
    .sendMessage({ type: 'slopGetPaid' })
    .then((r) => !!r?.paid)
    .catch(() => false);
}

function openUpgradePage() {
  return chrome.runtime.sendMessage({ type: 'slopOpenPayment' }).then((r) => {
    if (!r?.ok) throw new Error('payment page failed');
  });
}