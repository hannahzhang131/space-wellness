# Privacy — AI Pattern & Slop Checker (Local & Private)

**Publisher:** Oceanink Ltd  
**Contact:** recipeconnects@oceanink.co

## Summary

AI Pattern & Slop Checker does not collect, store, or sell personal data. There is no account and no analytics SDK.

## What happens when you click Analyze

- The extension reads **text from the page you already have open** (article body or your text selection) **in your browser only**.
- Pattern scoring runs **locally** in the popup. **No text is sent to Oceanink or any third-party AI API.**

## Permissions

- **activeTab** + **scripting:** Used only when you open the popup and click Analyze, to read text from the active tab. We do not request access to all sites in the background.

## Data storage

- **Paid status** (via ExtensionPay/Stripe), **Pro try counter** (free allowance used), and **custom phrase list** stay on this device in extension storage.
- On **Google Docs / Microsoft Office online** only, we may keep your last selected text per tab in `chrome.storage.session` for a few minutes. Session data ends with the browser session. Not sent to us. **Paste-to-analyze** stays in the popup only.

## Optional Pro purchase

- Pro is a **one-time in-browser purchase** (Stripe checkout opened by ExtensionPay).
- We do **not** receive payment card numbers. Checkout is handled by Stripe.
- Text analysis remains **on-device** when you upgrade.

## Children

Not directed at children under 13.

## Changes

We will update this file and the web policy URL when behavior changes.

Last updated: 1 December 2026.