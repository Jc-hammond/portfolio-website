# Connor Hammond - Mobile Engineering Portfolio

A modern, dark-themed portfolio website showcasing native iOS depth, mobile ownership, and AI-assisted engineering. Built with Next.js, TypeScript, and Tailwind CSS.

## 🎨 Design Philosophy

This portfolio embodies modern web design principles:
- **Dark Modern Aesthetic**: Inspired by leading tech companies like Vercel, Linear, and Raycast
- **Glassmorphism**: Subtle backdrop blur effects and depth
- **Smooth Animations**: Framer Motion for buttery-smooth interactions
- **AI-First Positioning**: Highlighting modern development workflows
- **Responsive Design**: Beautiful on all devices

## ✨ Features

- **Hero Section**: Animated gradient background with clear positioning
- **Featured Apps**: Rewire, ROSE (beta), Muunifi, and LBH Skincare with release status and case studies
- **Process Section**: Visual workflow showing AI integration points
- **Tech Stack**: Comprehensive overview of technologies and tools
- **About Section**: Personal story and community involvement
- **Articles**: Markdown index and detail pages, with drafts excluded until explicitly published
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

### Checks before review

```bash
npm run test:articles
npm run lint
npm run typecheck
npm run build
```

To preview the site without starting the Tina CMS editor:

```bash
npx next dev --hostname 127.0.0.1 --port 3100
```

This preview is local only. Publishing is a separate step.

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
Copy is stored in `content/*.json` and editable through Tina CMS:
- **Apps and release status**: `content/apps.json`
- **Experience**: `content/jobs.json` (keep the current role first)
- **Hero, about, contact, and navigation**: `content/page-content.json`
- **Contribution summaries**: `content/testimonials.json` (author-written, not client quotations)
- **Engineering facts**: `content/stats.json` (explicit values; app count does not imply releases)
- **Process and tools**: `content/process.json` and `content/tech-stack.json`
- **Public contact, links, and resume**: `content/settings.json`

The linked resume is labeled **Resume (2025)** until a newer public PDF is ready.
The existing public email is retained; changing it is a separate content decision.

### Write Articles:

Use `content/articles/*.md` for article content. Copy the draft template and follow
[the article authoring guide](content/articles/README.md). The filename becomes
the URL; only `draft: false` posts appear at `/articles`. The template stays hidden,
and the public index has an empty state until real writing is ready. This content
is edited in the repository rather than the existing Tina JSON collections.

### Update Meta Tags:
Edit `app/layout.tsx` to change SEO information.

## 🌟 Key Highlights

- **AI-Enhanced Development**: Prominently features modern AI tools (Cursor, Claude, GitHub Copilot)
- **Selected Projects**: Released apps and beta work with explicit status
- **Professional Positioning**: Native iOS, React Native-to-native migration, and mobile feature ownership
- **Community Involvement**: Highlights App Launch Club membership
- **Modern Tech Stack**: Built with cutting-edge technologies

## 📄 License

© 2025 Connor Hammond. All rights reserved.

---

**Built with modern web technologies and a focus on performance, design, and user experience.**
