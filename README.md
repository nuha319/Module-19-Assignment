# BlogVista — Next.js + Tailwind CSS

A responsive blog landing page based on the supplied BlogVista reference design.

## Requirements
- Node.js 18.18 or later (Node.js 20 LTS recommended)
- npm

## Run locally

```bash
npm install
npm run dev
```

Open http://localhost:3000.

## Production build

```bash
npm run build
npm start
```

## Project structure

```text
blogvista-nextjs/
├── app/
│   ├── globals.css
│   ├── layout.jsx
│   └── page.jsx
├── components/
│   ├── BlogCard.jsx
│   ├── Footer.jsx
│   ├── Header.jsx
│   └── Newsletter.jsx
├── data/
│   └── posts.js
├── next.config.mjs
├── package.json
├── postcss.config.mjs
└── tailwind.config.js
```

## Notes
- Header and Footer are separate components.
- Search filters blog titles, descriptions and categories.
- Category chips filter the four sample posts.
- Newsletter form validates the email and displays a demo confirmation. It is not connected to an email marketing service.
- Blog images are loaded from Unsplash, so an internet connection is needed to display them.
