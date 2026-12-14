# Chrome Web Store — AI Writing Checker (formerly AI Pattern & Slop Checker)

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

**Title:** AI Writing Checker: Find AI Slop & Robotic Phrases (Private) (renamed in 0.3.14; formerly AI Pattern & Slop Checker)

**Short description (132 chars):**  
Spot AI slop clichés & robotic rhythm on any page—100% on-device. EN + 中文 patterns. Your drafts never upload.

**Detailed description:**

```
Before you publish — check slop patterns without opening another site.

• Analyze page article or selection (forums: highlight one comment first)
• Google Docs / Word online: select text → paste in the extension (most reliable; on-device)
• Slop pattern score + rhythm (σ) tips — English & Chinese template phrases
• Free: score, stats, top matched phrases, rhythm coaching
• Pro: full hit lists, highlight on page or in-popup preview, copy report, custom blocklist. 5 free Pro runs, then $4.99 once (no subscription)
• New computer? Settings → Restore purchase with the same checkout email

Prefer not to install? Try the free web version at https://fixaitone.com

100% on-device. No account. Text is not sent to Oceanink or third-party AI APIs.

For writers, SEO posts, cover letters, and 自媒体/文书 self-checks before submit.

Pattern hints only — not proof of AI or human authorship.

Permissions: activeTab, scripting, storage (paid status + custom list on this device only).

Publisher: Oceanink Ltd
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
2. ExtensionPay: register **`ai-pattern-slop-checker`**, connect Stripe, set one-time Pro plan. See `IAP_SETUP.md`.
3. Load unpacked **0.3.0** locally; test Upgrade with Stripe test mode.

**Upload**

1. Dev Console → **your listing** → upload `ai-pattern-slop-checker-0.3.0.zip`  
2. **Distribution → Contains in-app purchases**  
3. Update detailed description (Pro via in-browser Stripe, not email keys)  
4. Privacy / Data safety: align with `PRIVACY.md` and the web privacy URL  
5. Submit for review