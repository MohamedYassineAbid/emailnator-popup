<div align="center">

# Emailnator Popup

**A temporary Gmail inbox from [emailnator.com](https://www.emailnator.com), one click (or `Alt+Shift+E`) away.**

A small Chromium extension that opens Emailnator in a toolbar popup, so you can
grab a throwaway address and read the confirmation email without leaving the
page you're on.

![Manifest V3](https://img.shields.io/badge/Manifest-V3-4285F4?logo=googlechrome&logoColor=white)
![Version](https://img.shields.io/badge/version-1.2.0-0d6efd)
![No build step](https://img.shields.io/badge/build-none-success)

</div>

---

## Contents

- [Features](#features)
- [Installation](#installation)
- [Usage](#usage)
- [How it works](#how-it-works)
- [Permissions](#permissions)
- [Project layout](#project-layout)
- [Troubleshooting](#troubleshooting)
- [Disclaimer](#disclaimer)

## Features

- **Inbox in a popup:** Emailnator loads in a 400 × 580 popup from the
  toolbar. There's no need to open a new tab.
- **Keyboard shortcut:** press `Alt+Shift+E` to open it from anywhere.
- **Remembers your address:** the popup opens on the page you were last on,
  so the same generated email and inbox are there when you come back.
- **Quick controls:** buttons for **Home** (generate a new address),
  **Inbox**, **Reload**, and **↗** (open the current page in a full tab).
- **Faster loading:** ad and tracker requests are blocked inside the popup
  only.
- **Light and dark themes:** the header follows your system color scheme.
- **Leaves normal browsing alone:** Emailnator opened in a regular tab keeps
  its usual behavior.

## Installation

The extension isn't on the Chrome Web Store. Load it unpacked:

1. Clone the repository:
   ```bash
   git clone https://github.com/MohamedYassineAbid/emailnator-popup.git
   ```
2. Open `chrome://extensions` (or `edge://extensions`, `brave://extensions`).
3. Turn on **Developer mode** (top-right).
4. Click **Load unpacked** and select the `emailnator-popup` folder.
5. Optional: pin the extension from the puzzle-piece menu so its icon stays
   in the toolbar.

**Updating:** `git pull`, then click the reload icon on the extension's card
in `chrome://extensions`.

Works in Chrome, Chromium, Edge, Brave, and other Chromium-based browsers
that support Manifest V3. Firefox is not supported.

## Usage

| Action | How |
|---|---|
| Open the popup | Click the toolbar icon or press `Alt+Shift+E` |
| Generate a new address | **Home**, then use Emailnator's generator |
| Check messages | **Inbox** |
| Reload the current page | **↻** |
| Open the current page in a full tab | **↗** |

To change the shortcut, go to `chrome://extensions/shortcuts`.

## How it works

The popup (`panel.html`) is a thin header above an `<iframe>` showing
emailnator.com. Three pieces make that work:

```
┌────────────── popup (panel.html / panel.js) ──────────────┐
│ header: Home · Inbox · ↻ · ↗                               │
│ ┌──────────── iframe: www.emailnator.com ────────────────┐ │
│ │  remember.js (content script) ── lastUrl ──► storage    │ │
│ └─────────────────────────────────────────────────────────┘ │
└────────────────────────────────────────────────────────────┘
        ▲
        │ declarativeNetRequest session rules (background.js)
        │  1. strip X-Frame-Options on emailnator frames started by this extension
        │  2. block ad/tracker domains for tab-less (popup) requests
```

1. **Framing (`background.js`):** emailnator.com sends
   `X-Frame-Options: SAMEORIGIN`, which normally prevents it from loading in
   an iframe. A `declarativeNetRequest` session rule removes that header,
   but only for sub-frames whose initiator is this extension, so other sites
   can't frame Emailnator because of it.
2. **Ad blocking (`background.js`):** a second rule blocks Google ad and
   analytics domains (`doubleclick.net`, `googlesyndication.com`, etc.) for
   requests with no tab (`tabId -1`), which means requests from the popup.
3. **Remembering the page (`remember.js`):** a content script runs in
   emailnator frames. When it's inside a frame (not a top-level tab), it
   saves `location.href` to `chrome.storage.local` once a second, which
   catches Emailnator's client-side (Next.js) navigation. `panel.js` reads
   `lastUrl` on open and goes back to it; with no saved page it opens
   `/inbox`.

The rules are installed on install, on browser startup, and whenever the
service worker loads.

## Permissions

| Permission | Why |
|---|---|
| `declarativeNetRequest` | Remove the frame-blocking header and block ads inside the popup |
| `storage` | Remember the last Emailnator page (`lastUrl`) |
| `https://*.emailnator.com/*` | Run the content script and change headers on Emailnator only |

No data is sent anywhere. The only stored value is the last Emailnator URL,
kept locally in your browser.

## Project layout

```
.
├── manifest.json   # MV3 manifest: popup, shortcut, permissions, content script
├── background.js   # service worker: declarativeNetRequest session rules
├── panel.html      # popup markup: header + iframe
├── panel.js        # button actions, restore last page, loading bar
├── panel.css       # popup styles (light/dark)
├── remember.js     # content script: saves the current Emailnator URL
└── icons/          # 16, 32, 48, 128 px icons
```

## Troubleshooting

**The popup is blank or says the site refused to connect.**
Reload the extension in `chrome://extensions`. The header rule lives in the
service worker, and reloading reinstalls it.

**It opens an old or expired address.**
Click **Home** to generate a new one. The popup will remember the new page.

**The shortcut doesn't work.**
Another extension or the OS may already use `Alt+Shift+E`. Choose another key
in `chrome://extensions/shortcuts`.

## Disclaimer

This is an unofficial, personal project and is not affiliated with or endorsed
by Emailnator. It only displays the public emailnator.com website inside a
popup; all email features are provided by that site.
