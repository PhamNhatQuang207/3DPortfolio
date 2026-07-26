# 3D Personal Portfolio Website

A modern, interactive 3D personal portfolio website built with **React 19**, **TypeScript**, **Three.js / React Three Fiber**, **Framer Motion**, and **Tailwind CSS**.

---

## 🚀 Features

- 🎨 **Interactive 3D Graphics**: Features an interactive 3D avatar model rendered with `@react-three/fiber` and `@react-three/drei`.
- ⚡ **Lightning Fast**: Powered by **Vite** and **React 19** for instant HMR and optimized production builds.
- 📱 **Fully Responsive & Dynamic UI**: Includes magnetic cursor effects, smooth entrance animations, and stacked project cards.
- 🛠️ **Curated Projects Showcase**:
  - **Cat on a Desk** (`https://catonthedesk.vercel.app`): An endless arcade browser game with procedurally drawn Canvas 2D graphics and synthesized WebAudio sound effects.
  - **FitTrack App** (`https://fittrack.io.vn`): Full-stack workout planning, progress tracking, and exercise management application.
- 💼 **Services & Skills**: Overview of full-stack engineering capabilities, API design, database engineering, cloud deployment, and UI/UX development.

---

## 🛠️ Tech Stack

- **Frontend**: React 19, TypeScript
- **Build Tool**: Vite
- **3D Engine**: Three.js, `@react-three/fiber`, `@react-three/drei`
- **Animation**: Framer Motion
- **Styling**: Tailwind CSS, PostCSS
- **Icons**: Lucide React

---

## 📦 Getting Started

### Prerequisites

- Node.js (v18+ recommended)
- npm or yarn

### Installation

1. **Clone the repository:**
   ```bash
   git clone https://github.com/PhamNhatQuang207/3DPortfolio.git
   cd 3DPortfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the local development server:**
   ```bash
   npm run dev
   ```
   Open `http://localhost:5173` in your browser.

4. **Build for production:**
   ```bash
   npm run build
   ```

5. **Preview production build:**
   ```bash
   npm run preview
   ```

---

## 📁 Project Structure

```
├── public/              # Static assets (images, 3D OBJ models, favicons)
├── src/
│   ├── assets/          # Project assets
│   ├── components/      # React components
│   │   ├── AboutSection.tsx
│   │   ├── AnimatedText.tsx
│   │   ├── Avatar3D.tsx         # 3D Canvas & Model render component
│   │   ├── ContactButton.tsx
│   │   ├── ContactSection.tsx
│   │   ├── FadeIn.tsx
│   │   ├── HeroSection.tsx
│   │   ├── LiveProjectButton.tsx
│   │   ├── Magnet.tsx
│   │   ├── ProjectsSection.tsx  # Stacked interactive project cards
│   │   └── ServicesSection.tsx
│   ├── App.tsx          # Main application layout
│   ├── index.css        # Global CSS & Tailwind imports
│   └── main.tsx         # Application entry point
├── catGame.md           # Documentation for the Cat on a Desk project
├── package.json
└── vite.config.ts
```

---

## 📄 License

Distributed under the MIT License. See `LICENSE` for more information.
