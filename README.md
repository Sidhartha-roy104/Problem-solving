# Focus Text Field

A tiny Manifest V3 browser extension that lets you focus and cycle through visible text fields on any page using **`Alt+I`**, without reaching for your mouse.

## How It Works

Pressing `Alt+I` queries the page for visible, enabled text inputs (`text`, `search`, `email`, `url`, untyped `<input>`, `<textarea>`, and `[contenteditable="true"]`) and focuses them one by one, wrapping back to the first field after the last.

## Installation (Load Unpacked)

1. Open `chrome://extensions` (or `edge://extensions` in Edge).
2. Enable **Developer mode**.
3. Click **Load unpacked** and select this folder.

## Usage

- Press **`Alt+I`** on any webpage to focus the first visible text field.
- Press **`Alt+I`** again to cycle to the next visible text field.

## Files

- `manifest.json` — Manifest V3 configuration injecting `content.js` on `<all_urls>`.
- `content.js` — Keyboard listener and input-cycling logic.
