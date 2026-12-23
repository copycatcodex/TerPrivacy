<div align="center">

<img src=".github/logo-badge.svg" width="120" alt="TerPrivacy logo">

# TerPrivacy

<sub><b>English</b> · <a href="README_ID.md">Bahasa Indonesia</a></sub>

**Blur your WhatsApp Web and Instagram DMs. Hover to peek.**

Read your chats in a café, on a train, or while sharing your screen, without anyone else reading them too.

![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?style=for-the-badge&logo=googlechrome&logoColor=white)
![WhatsApp Web](https://img.shields.io/badge/WhatsApp_Web-supported-0a7d5a?style=for-the-badge&logo=whatsapp&logoColor=white)
![Instagram](https://img.shields.io/badge/Instagram_DM-supported-c13584?style=for-the-badge&logo=instagram&logoColor=white)
![License: MIT](https://img.shields.io/badge/License-MIT-1d1b26?style=for-the-badge)
![Contributions welcome](https://img.shields.io/badge/Contributions-welcome-bb0000?style=for-the-badge)

<img src=".github/popup-whatsapp.png" width="300" alt="TerPrivacy popup, WhatsApp tab">&nbsp;&nbsp;
<img src=".github/popup-instagram.png" width="300" alt="TerPrivacy popup, Instagram tab">

</div>

---

## Intro

TerPrivacy is a lightweight browser extension that blurs chats on **WhatsApp Web** and **Instagram**. Everything stays blurred until you move your mouse over it. Then it shows only the row or message bubble under your cursor.

### Features

| | WhatsApp Web | Instagram |
|---|:---:|:---:|
| Blur on/off | ✅ | ✅ |
| Blur strength slider (0–20 px) | ✅ | ✅ |
| Blur **everything** or **pick elements** | ✅ | ✅ |
| Unblur on hover, by whole chat row or message bubble | ✅ | ✅ |
| Inbox (`/direct`) and popup chat, toggled separately | — | ✅ |
| `Alt` + `Shift` + `B` quick toggle | ✅ | ✅ |

**Pickable elements**

- **WhatsApp:** contact/group names, profile photos, last message preview, message text, media (photos/videos/stickers), message input box
- **Instagram:** names, profile photos, last message preview, message text, media (photos/videos), message input box

Settings save automatically, sync across your browsers, and apply right away without a page reload.

## Install

TerPrivacy is not on the Chrome Web Store yet. Load it manually, which takes about a minute:

1. **Download [TerPrivacy.zip](https://github.com/copycatcodex/TerPrivacy/releases/latest/download/TerPrivacy.zip)** from the latest release and extract it. You get a `TerPrivacy` folder.
2. Open the extensions page:
   - Chrome: `chrome://extensions`
   - Edge: `edge://extensions`
   - Brave / Opera / other Chromium browsers: same idea
3. Turn on **Developer mode**.
4. Click **Load unpacked** and select the `TerPrivacy` folder (the one that contains `manifest.json`).
5. Pin the extension, then open or reload [web.whatsapp.com](https://web.whatsapp.com) or [instagram.com](https://www.instagram.com).

**Update:** download the new zip, replace the old folder with the new one, then click ↻ on the TerPrivacy card in the extensions page. Your settings are kept.

<details>
<summary>Developers: run from source</summary>

```bash
git clone https://github.com/copycatcodex/TerPrivacy.git
```

Then load the cloned folder with **Load unpacked**.

</details>

## How it works

- One generated `<style>` tag per page applies CSS `filter: blur()`. New messages are covered as they appear.
- WhatsApp is matched with CSS selectors. Instagram's class names are random, so TerPrivacy tags its elements by layout (small picture = profile photo, first line of a chat row = name, and so on). Anything not tagged yet stays blurred.
- All selectors and the tagging rules live in [`core.js`](core.js). When WhatsApp or Instagram change their page layout, that is the only file to fix.
- The only permission is `storage`. No network requests, no analytics. Your chats never leave your browser.

Run the tests:

```bash
node test.js
```

## Support TerPrivacy

TerPrivacy is free and built in my spare time. If it saved you from an awkward screen-share moment, you can buy me a token:

<p align="center">
  <a href="https://ko-fi.com/tellurfriend"><img src="https://img.shields.io/badge/Buy%20Me%20a%20Token-Ko--fi-FF5E5B?style=for-the-badge&logo=ko-fi&logoColor=white" alt="Buy me a token on Ko-fi"></a>
  <a href="assets/qris.png"><img src="https://img.shields.io/badge/QRIS-Scan%20to%20pay-1D4ED8?style=for-the-badge" alt="Pay with QRIS"></a>
</p>

<details>
<summary>Prefer QRIS? (Indonesia)</summary>
<br>
<p align="center">
  <img src="assets/qris.png" alt="QRIS payment code" width="260">
</p>
</details>

## Disclaimer

- TerPrivacy is an independent project. It is **not affiliated with, endorsed by, or connected to** WhatsApp, Instagram, or Meta Platforms, Inc. All trademarks belong to their owners.
- WhatsApp and Instagram change their web pages often. A blur can stop working at any time until the selectors are updated. **Do not rely on it as your only protection for sensitive information.**
- Blur is a visual privacy layer only. It does not encrypt, hide, or delete any data.
- Provided "as is", without warranty of any kind. Use at your own risk.

## License

[MIT](LICENSE) © copycatcodex

Developed personally by **copycatcodex**.

## Contributing

Contributions are welcome! 🎉

- **Something not blurred, or blurred when it should not be?** Open an issue with the browser, the site, and the element's HTML. To get the HTML, right-click the element, choose **Inspect**, then right-click it in the Elements panel and choose **Copy → Copy outerHTML**.
- **Pull requests:** fork, branch, change, run `node test.js`, open a PR. Selector fixes in `core.js` are the most valuable kind.
- **Releases (maintainer):** bump `version` in `manifest.json`, commit, then push a matching tag, e.g. `git tag v1.3.0 && git push origin v1.3.0`. GitHub Actions builds `TerPrivacy.zip` and publishes the release.
- Ideas for new sites or features are welcome in issues.

<div align="center">

If TerPrivacy saved you from an awkward screen-share moment, consider giving it a ⭐

</div>
