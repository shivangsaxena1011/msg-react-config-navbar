# Config-Driven Recursive Dropdown Navbar

A responsive, config-driven React navigation bar built with **React Router** and **Tailwind CSS**. Every label, route, badge, and nested submenu comes from a single config array (`src/data/configNavbarData.js`) and renders recursively via `MenuItem`.

**Live Demo:** https://msg-react-config-navbar.vercel.app

## Features

- **Recursive config structure** — supports any nesting depth via `{ label, to, badge?, children? }`
- **Active parent highlighting** — highlights parent menu items whenever a child or descendant route is active
- **Desktop interactions** — opens dropdowns on hover, click, and keyboard (`Enter`, `Space`, `ArrowDown`, `ArrowRight`, `ArrowLeft`, `Escape`)
- **Viewport edge detection** — nested submenus flip to the left automatically near the right viewport edge
- **Responsive mobile drawer** — switches at `1024px` (`lg`) to a slide-in panel rendering the same config as a collapsible accordion
- **Auto-close on navigation** — closes all open dropdowns and the mobile panel when the route changes

## Tech Stack

- React 19 + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router (`react-router-dom`)
- Lucide Icons (`lucide-react`)

## How to Use

1. Copy `src/components/ConfigNavbar.jsx` and `src/data/configNavbarData.js` into your project's `src/` folder.
2. Add the brand theme variables in `src/index.css`:

```css
@import "tailwindcss";

@theme {
  --font-sans: "DM Sans", ui-sans-serif, system-ui, sans-serif;
  --color-brand: #4f46e5;
  --color-brand-hover: #4338ca;
  --color-brand-soft: #eef2ff;
}
```

3. Edit `src/data/configNavbarData.js` with your routes, then render `<ConfigNavbar />` inside your `<BrowserRouter>`:

```jsx
import { BrowserRouter } from 'react-router-dom'
import ConfigNavbar from './components/ConfigNavbar'

export default function App() {
  return (
    <BrowserRouter>
      <ConfigNavbar />
    </BrowserRouter>
  )
}
```

## Local Development

```bash
npm install
npm run dev
```
