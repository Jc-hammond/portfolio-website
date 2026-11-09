# Connor Hammond - iOS Developer Portfolio

A modern, dark-themed portfolio website showcasing iOS development work with an emphasis on AI-enhanced workflows. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎨 Design Philosophy

This portfolio embodies modern web design principles:
- **Dark Modern Aesthetic**: Inspired by leading tech companies like Vercel, Linear, and Raycast
- **Glassmorphism**: Subtle backdrop blur effects and depth
- **Smooth Animations**: Framer Motion for buttery-smooth interactions
- **AI-First Positioning**: Highlighting modern development workflows
- **Responsive Design**: Beautiful on all devices

## ✨ Features

- **Hero Section**: Animated gradient background with clear positioning
- **Featured Apps**: 4 production apps (Rewire, ROSE, Muunifi, LBH Skincare) with detailed descriptions
- **Process Section**: Visual workflow showing AI integration points
- **Tech Stack**: Comprehensive overview of technologies and tools
- **About Section**: Personal story and community involvement
- **Contact Section**: Multiple connection points (Email, LinkedIn, Community)
- **Dark Mode**: Optimized for dark theme with custom color system

## 🚀 Tech Stack

- **Framework**: Next.js 14 (React)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **Theme**: next-themes for dark mode support
- **Deployment**: Netlify

## 🛠️ Local Development

1. **Install dependencies**:
```bash
npm install
```

2. **Run development server**:
```bash
npm run dev
```

3. **Open browser**:
Navigate to [http://localhost:3000](http://localhost:3000)

## 📦 Build & Deployment

### Build for production:
```bash
npm run build
```

### Deploy to Netlify:

This project is configured for Netlify deployment with the `@netlify/plugin-nextjs` plugin.

**Option 1: Netlify UI**
1. Push your code to GitHub
2. Connect repository to Netlify
3. Netlify will auto-detect Next.js and deploy

**Option 2: Netlify CLI**
```bash
npm install -g netlify-cli
netlify login
netlify deploy --prod
```

## 📁 Project Structure

```
portfolio-website/
├── app/
│   ├── layout.tsx          # Root layout with theme provider
│   ├── page.tsx            # Main page component
│   └── globals.css         # Global styles and utilities
├── components/
│   ├── Navigation.tsx      # Sticky navigation bar
│   ├── Hero.tsx            # Hero section with animations
│   ├── FeaturedApps.tsx    # App showcase grid
│   ├── Process.tsx         # Development workflow
│   ├── TechStack.tsx       # Technologies & tools
│   ├── About.tsx           # About section
│   ├── Contact.tsx         # Contact section
│   ├── Footer.tsx          # Footer component
│   └── ThemeProvider.tsx   # Dark mode provider
├── public/                 # Static assets
├── netlify.toml           # Netlify configuration
├── tailwind.config.ts     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── package.json           # Dependencies
```

## 🎨 Customization

### Update Colors:
Edit `tailwind.config.ts` to change the color scheme:
```typescript
colors: {
  'accent-purple': '#7c3aed',  // Primary accent
  'accent-blue': '#3b82f6',    // Secondary accent
  // ... more colors
}
```

### Update Content:
- **Apps**: Edit `components/FeaturedApps.tsx`
- **About**: Edit `components/About.tsx`
- **Process**: Edit `components/Process.tsx`
- **Tech Stack**: Edit `components/TechStack.tsx`
- **Contact**: Edit `components/Contact.tsx`

### Update Meta Tags:
Edit `app/layout.tsx` to change SEO information.

## 🌟 Key Highlights

- **AI-Enhanced Development**: Prominently features modern AI tools (Cursor, Claude, GitHub Copilot)
- **Production Apps**: Showcases 4 real apps with detailed descriptions
- **Professional Positioning**: Positioned for employment, freelance, and collaboration
- **Community Involvement**: Highlights App Launch Club membership
- **Modern Tech Stack**: Built with cutting-edge technologies

## 📄 License

© 2025 Connor Hammond. All rights reserved.

---

**Built with modern web technologies and a focus on performance, design, and user experience.**
