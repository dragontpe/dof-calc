# DoF Calc

> **[Download for macOS](https://github.com/dragontpe/dof-calc/releases/latest/download/DoF.Calc_0.1.0_universal.dmg)** — Works on both Apple Silicon and Intel Macs. Open the DMG and drag to Applications.

![DoF Calc screenshot](screenshot.png)

A fast depth of field calculator for cine and stills film formats. 16 formats from Regular 8mm to 8x10 large format, with real-time focus range visualization.

Fully offline. No internet required.

## Features

- **16 film formats** — Regular 8mm, Super 8, 16mm, Super 16, 35mm Academy, 35mm Anamorphic, Super 35, 65mm/IMAX, 35mm stills, 645, 6x6, 6x7, 6x9, 4x5, 5x7, 8x10
- **Aperture stepping** — Full stops or 1/3 stops
- **Common lens presets** — Per-format lens quick select
- **Focus range visualization** — Logarithmic scale showing near limit, subject, and far limit
- **Hyperfocal distance** — Calculated and loadable as subject distance
- **Metric and imperial** — Toggle between meters and feet
- **Circle of confusion** — Correct values per format
- **Light and dark mode**
- **State persistence** — Remembers your last settings

## Tech Stack

- [Tauri v2](https://tauri.app) — Rust backend, WebView frontend
- [React](https://react.dev) + TypeScript
- [Vite](https://vite.dev)
- [Tailwind CSS v4](https://tailwindcss.com)

## Development

### Prerequisites

- [Rust](https://rustup.rs) (stable)
- [Node.js](https://nodejs.org) (v18+)

### Setup

```bash
git clone https://github.com/dragontpe/dof-calc.git
cd dof-calc
npm install
```

### Run

```bash
npm run tauri dev
```

### Test

```bash
npm test
```

### Build

```bash
npm run tauri build
```

Output: `src-tauri/target/release/bundle/macos/DoF Calc.app`

## License

MIT
