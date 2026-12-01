# Chrome Web Store — AI Pattern & Slop Checker (Local & Private)

Account: **hannahzhang131@gmail.com** ($5 developer registration — same as Recipe toolkit).

Privacy policy (after `docs/ai-text-hint/` is on **main** and GitHub Pages is enabled):

`https://hannahzhang131.github.io/space-wellness/ai-text-hint/privacy.html`

Support URL:

`https://hannahzhang131.github.io/space-wellness/ai-text-hint/support.html`

---

## 1. Merge & privacy URL

1. Merge [PR #4](https://github.com/hannahzhang131/space-wellness/pull/4) (or ensure `docs/ai-text-hint/` is on **main**).
2. GitHub Pages already uses **/docs** on **main** (see repo `docs/README.md`).
3. Open the privacy URL in a browser — must load before you paste it into the dashboard.

**Single-purpose narrative:** “On-demand text pattern hints for the active page; no remote analysis.”

---

## 2. Build upload ZIP

```bash
cd /path/to/space-wellness/extensions/ai-text-hint
zip -r ../ai-pattern-slop-checker-0.3.0.zip . \
  -x "*.DS_Store" -x "CHROME_STORE.md" -x "MONETIZATION.md" -x "IAP_SETUP.md" -x "scripts/*" -x "store-assets/*"
```

Zip root must contain `manifest.json` (not a parent folder only).

---

## 3. Screenshots (required ≥1)

| Asset | Size |
|-------|------|
| Store icon | **128×128** → `icons/icon-128.png` |
| Screenshot | **1280×800** or **640×400**, opaque JPEG/PNG |

**How:**

1. Open a news/blog article (or Reddit post with selection).
2. Click extension → show **Template-pattern score** + Breakdown.
3. macOS **Cmd+Shift+5** → window capture; crop to 1280×800 (page + popup visible).

Optional: put files in `extensions/ai-text-hint/store-assets/` (not in zip).

---

## 4. Dashboard copy (paste)

**Title:** AI Pattern & Slop Checker (Local & Private)

**Short description (132 chars):**  
Spot AI slop clichés & robotic rhythm on any page—100% on-device. EN + 中文 patterns. Your drafts never upload.

**Detailed description:**

```
Before you publish — spot AI clichés and robotic sentence rhythm right in your browser.

What it does:
• Analyze any page or text selection — works on articles, drafts, emails, and forum threads
• Bilingual pattern & rhythm (σ) analysis — detects overused AI template phrases, transitions, and flat sentence pacing in both English and Chinese
• 100% on-device & private — no account required; your text never leaves your browser or gets sent to third-party AI APIs

Free vs. Pro:
• Free: Overall pattern score, sentence length & rhythm (σ) stats, first matched phrases, and rhythm tips
• Pro ($4.99 Early-Bird Lifetime — one-time payment): Full hit lists of matched phrases & transitions, on-page highlighting, one-click report copy, and custom blocklist rules

Ideal for writers, bloggers, SEO posts, cover letters, and academic or social media self-checks before submitting.

Disclaimer: Provides pattern-based hints only — not proof of AI or human authorship.

Support: recipeconnects@oceanink.co
```

**Category:** Productivity (or Utilities)

**Language:** English (primary listing); mention 中文 pattern support in description

---

## 5. Privacy practices (questionnaire)

| Question | Answer |
|----------|--------|
| Single purpose | Yes — text pattern hints on user-initiated analyze |
| Collects data? | **No** (no personal text uploaded) |
| Remote server for user text? | **No** |
| In-app purchases | **Yes** — Stripe via ExtensionPay; card data not sent to publisher |
| Permissions justification | “Read visible page text or selection only when user opens popup and taps Analyze.” |

Do **not** claim “AI detection” or “% AI” in the listing.

---

## 6. Submit (first publish — done)

Use the same Dev Console item for updates.

---

## 7. Ship 0.3.0 + in-app purchase

**Before upload**

1. Merge `docs/ai-text-hint/privacy.html` to **main**; confirm privacy URL loads (payment section visible).
2. ExtensionPay: register **`text-hint-ai-slop`**, connect Stripe, set one-time Pro plan. See `IAP_SETUP.md`.
3. Load unpacked **0.3.0** locally; test Upgrade with Stripe test mode.

**Upload**

1. Dev Console → **your listing** → upload `ai-pattern-slop-checker-0.3.0.zip`  
2. **Distribution → Contains in-app purchases**  
3. Update detailed description (Pro via in-browser Stripe, not email keys)  
4. Privacy / Data safety: align with `PRIVACY.md` and the web privacy URL  
5. Submit for review