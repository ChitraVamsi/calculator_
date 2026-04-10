# Calculator

A clean, minimal calculator built with **HTML**, **CSS**, and **JavaScript** — no libraries, no build tools.

## Features

| Feature | Detail |
|---|---|
| Operations | Add `+`, Subtract `−`, Multiply `×`, Divide `÷` |
| Clear | `AC` resets everything |
| Delete | `⌫` removes the last character |
| Decimals | `.` button for decimal numbers |
| Keyboard | Full keyboard support |
| Precedence | `*` and `/` evaluated before `+` and `−` |
| Error handling | Division by zero caught gracefully |

## Project Structure

```
calculator/
├── index.html   ← Layout & button markup
├── style.css    ← All styling
├── script.js    ← Calculator logic (add, subtract, multiply, divide)
└── README.md
```

## Run Locally

No setup needed — just open the file:

```bash
# Clone
git clone https://github.com/YOUR_USERNAME/calculator.git
cd calculator

# Open in browser
open index.html        # macOS
start index.html       # Windows
xdg-open index.html    # Linux
```

## Keyboard Shortcuts

| Key | Action |
|---|---|
| `0` – `9` | Enter digit |
| `+` `-` `*` `/` | Operator |
| `.` | Decimal point |
| `Enter` or `=` | Calculate |
| `Backspace` | Delete last |
| `Escape` | Clear all |

