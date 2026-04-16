# Dream Interiors – Luxury Portfolio

A modern, high-end interior design portfolio built with React, Vite, Tailwind CSS, and Framer Motion. Featuring an elegant dark mode aesthetic, deep scroll animations, masonry layouts, and an interactive image gallery.

## 📁 Full Website Structure

### Root Directory
```text
Sankeerany portfolio/
│
├── 📁 public/                 # MUST contain all static assets for Netlify build
│   ├── 📁 logo/               # Studio branding files
│   └── 📁 Portfolio/          # Categorized gallery imagery
│       ├── 📁 Residential/
│       │   ├── 📁 Exterior/
│       │   └── 📁 Interior/
│       └── 📁 Commercial/
│           ├── 📁 Exterior/
│           └── 📁 Interior/
│
├── 📁 src/                    # Main Source Code
│   ├── 📁 components/         # Reusable UI Sections
│   │   ├── Navbar.jsx         # Sticky glassmorphism header & mobile drawer
│   │   ├── Hero.jsx           # Landing screen with parallax & 3D text reveal
│   │   ├── Stats.jsx          # Metric cards with spring counter animations
│   │   ├── About.jsx          # Brand intro with image zoom reveal
│   │   ├── Portfolio.jsx      # Heavy masonry gallery with custom lightbox
│   │   ├── Services.jsx       # Grid layout of studio offerings
│   │   ├── Process.jsx        # Step-by-step methodology timeline
│   │   ├── Testimonials.jsx   # Swipe-able client feedback cards
│   │   └── Contact.jsx        # EmailJS form + WhatsApp redirect built-in
│   │
│   ├── App.jsx                # Main layout orchestrating components
│   ├── main.jsx               # React entry point
│   └── index.css              # Global tokens, tailwind config & keyframe animations
│
├── 📄 .gitignore
├── 📄 index.html              # HTML Root
├── 📄 package.json            # Dependencies mapping (framer-motion, lucide-react, etc)
├── 📄 postcss.config.js
├── 📄 tailwind.config.js      # Global theme colors (Gold/Black) & Google Fonts
└── 📄 vite.config.js          # Build configuration
```

## 🚀 Key Technologies
- **Vite + React.js**: Lightning fast development and optimized production build.
- **Tailwind CSS**: Utility-first styling configured with luxury gradients and exact custom spacing.
- **Framer Motion**: State-of-the-art scroll tied animations (`useScroll`, `useTransform`, `AnimatePresence`).
- **Lucide Icons**: Clean, scalable vector graph icons.
- **EmailJS**: Zero-server REST integration for handling live client inquiries directly to Gmail.

## 🛠️ Deployment Instructions (Netlify)

1. Make sure all your images are strictly inside the `public/` directory (e.g., `public/Portfolio/...`).
2. Open your terminal.
3. Stop the current development server (`Ctrl + C`).
4. Generate the optimized production build by running:
   ```bash
   npm run build
   ```
5. A new folder called `dist/` will appear in your root directory.
6. Open your browser and navigate to [Netlify Drop](https://app.netlify.com/drop).
7. Drag and drop the final `dist/` folder into the Netlify window.
8. Your site is live!
