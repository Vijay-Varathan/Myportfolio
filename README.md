# Vijay Kumar — Portfolio

A modern, professional portfolio website built with **React 18**, **TypeScript**, and **Tailwind CSS**.

## 🚀 Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Start development server
npm run dev

# 3. Build for production
npm run build

# 4. Preview production build
npm run preview
```

---

## 📁 Project Structure

```
src/
├── components/
│   ├── Navbar/
│   │   └── Navbar.tsx          # Sticky nav with smooth scroll + active spy
│   ├── Hero/
│   │   └── Hero.tsx            # Landing section with CTA buttons
│   ├── About/
│   │   └── About.tsx           # Career objective + highlights
│   ├── Skills/
│   │   └── Skills.tsx          # Tech badge grid
│   ├── Projects/
│   │   └── Projects.tsx        # Project cards grid
│   ├── Resume/
│   │   └── Resume.tsx          # Education + certifications timeline
│   ├── Contact/
│   │   └── Contact.tsx         # Contact form with validation
│   ├── Footer/
│   │   └── Footer.tsx          # Links + copyright
│   └── UI/
│       └── ProjectCard.tsx     # Reusable project card component
│
├── data/
│   └── index.ts                # All portfolio data (edit here!)
│
├── hooks/
│   ├── useInView.ts            # IntersectionObserver for scroll animations
│   └── useScrollSpy.ts         # Active section detection for navbar
│
├── types/
│   └── index.ts                # TypeScript interfaces
│
├── App.tsx                     # Root component
├── main.tsx                    # Entry point
└── index.css                   # Global styles + Tailwind layers
```

---

## ✏️ How to Customize

### Adding a New Project
Open `src/data/index.ts` and add to the `PROJECTS` array:

```ts
{
  id: 4,
  title: 'My New Project',
  description: 'What this project does.',
  techStack: ['React JS', 'Node.js'],
  githubUrl: 'https://github.com/Vijay-Varathan/new-project',
  liveUrl: 'https://myproject.vercel.app', // optional
  featured: false,
}
```

### Updating Personal Info
- **Hero**: edit `src/components/Hero/Hero.tsx`
- **All data**: edit `src/data/index.ts`
- **Colors/fonts**: edit `tailwind.config.js`

---

## 🎨 Design System

| Token | Value |
|-------|-------|
| Primary font | Syne (display) |
| Body font | DM Sans |
| Accent color | `#E8621A` (orange) |
| Background | `#0F0F10` |
| Card bg | `#17171A` |

---

## 🛠 Tech Stack

- **React 18** — UI library
- **TypeScript** — Type safety
- **Tailwind CSS 3** — Utility-first styling
- **Vite** — Lightning-fast build tool
- **Lucide React** — Icon library

---

## 📄 License

MIT — Free to use and modify.
