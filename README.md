# Navigation Menu V2

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/navigation-menu-v2/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable reconstruction of the uploaded 21.33-second screen recording titled **Navigation Menu V2**.

## Video analysis

The video demonstrates a compact black pill-shaped navigation bar on a soft blue/pink gradient background. Four social icons are arranged horizontally. The active icon rises above the bar inside a dark circular bubble with a pale outer ring. A soft multicolor glow sits behind the navigation bar. The active bubble moves from icon to icon with a spring-like transition.

The recording then displays HTML, CSS and JavaScript source panels and finishes with a CodePen callout. The source text is very small and partly compressed; this project reconstructs the visible UI and behavior rather than claiming a verbatim extraction.

## Features

- Four interactive social navigation items: Instagram, Twitter, GitHub and LinkedIn.
- Animated circular active indicator.
- Active icon lifts above the navigation pill.
- Multicolor ambient glow beneath the bar.
- Smooth spring-like movement between icons.
- Keyboard navigation with left/right arrow keys.
- Accessible button labels and `aria-pressed` state.
- Responsive layout.
- No external libraries or build tools.

## Run locally

```bash
python -m http.server 8000
```

Open http://localhost:8000

## Project structure

```text
navigation-menu-v2/
├── index.html
├── style.css
├── script.js
└── README.md
```

## Accuracy note

The video’s initial demo shows a dark floating navigation pill with a moving circular active item. The code cards are too small to reliably read every original line, so this is a clean, self-contained implementation of the visible effect. Replace the demo buttons with your real social URLs or app routes when integrating.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
