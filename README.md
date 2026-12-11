# Naga Sandeep - Portfolio Website

A modern, responsive, and visually attractive personal portfolio website built with React, Vite, and Tailwind CSS.

## 🚀 Features

- **Modern Dark Theme** - Elegant dark mode with glassmorphism effects
- **Fully Responsive** - Works seamlessly on desktop, tablet, and mobile
- **Smooth Animations** - Framer Motion-like animations using pure CSS
- **Typing Animation** - Dynamic text rotation in hero section
- **Interactive Components** - Hover effects, smooth scrolling, progress bars
- **Accessible** - WCAG compliant with proper ARIA labels and keyboard navigation
- **SEO Optimized** - Meta tags, Open Graph, Twitter Cards
- **Contact Form** - Client-side validation with submission handling
- **Resume Download** - Direct PDF download functionality

## 🛠 Tech Stack

- **React 18** - Modern React with hooks
- **Vite** - Fast build tool and dev server
- **Tailwind CSS** - Utility-first CSS framework
- **Lucide React** - Beautiful, consistent icons
- **Vanilla CSS Animations** - No external animation libraries

## 📁 Project Structure

```
portfolio/
├── public/
│   ├── favicon.svg
│   └── resume.pdf           # Your resume file
├── src/
│   ├── components/
│   │   ├── Navbar.jsx       # Navigation with mobile menu
│   │   ├── Hero.jsx         # Hero section with typing animation
│   │   ├── About.jsx        # About me section
│   │   ├── Skills.jsx       # Technical skills with progress bars
│   │   ├── Projects.jsx     # Project showcase cards
│   │   ├── Education.jsx    # Education timeline
│   │   ├── Contact.jsx      # Contact form with validation
│   │   ├── Footer.jsx       # Footer with back-to-top
│   │   └── ScrollToTop.jsx  # Scroll to top button
│   ├── utils/
│   │   └── scroll.js        # Smooth scroll utilities
│   ├── App.jsx              # Main app component
│   ├── main.jsx             # Entry point
│   └── index.css            # Global styles + Tailwind
├── index.html
├── package.json
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🏃 Getting Started

### Prerequisites

- **Node.js** 18+ (recommended: latest LTS)
- **npm** 9+ (comes with Node.js)

### Installation

1. **Navigate to project directory:**
   ```bash
   cd portfolio
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start development server:**
   ```bash
   npm run dev
   ```

4. **Open in browser:**
   Visit `http://localhost:5173`

### Build for Production

```bash
npm run build
```

The production-ready files will be in the `dist/` folder.

### Preview Production Build

```bash
npm run preview
```

## 🎨 Customization

### Update Personal Information

Edit the following files to customize your portfolio:

| File | Content to Update |
|------|-------------------|
| `src/components/Hero.jsx` | Name, title, typing texts, social links |
| `src/components/About.jsx` | Bio, statistics, achievements |
| `src/components/Skills.jsx` | Skill categories, proficiency levels |
| `src/components/Projects.jsx` | Project data, descriptions, links |
| `src/components/Education.jsx` | Education details, highlights |
| `src/components/Contact.jsx` | Contact info, form endpoint |
| `src/components/Footer.jsx` | Footer links, copyright |
| `src/components/Navbar.jsx` | Navigation items, resume download |
| `index.html` | Meta tags, title, description |

### Replace Resume

1. Replace `public/resume.pdf` with your actual resume PDF
2. The download button in Navbar will automatically use this file

### Update Social Links

Update these URLs throughout the components:
- GitHub: `https://github.com/Nagasandeep-star`
- LinkedIn: `https://linkedin.com/in/thiruveedula-naga-sandeep`
- Email: `mailto:nagasandeep@example.com`

### Add Profile Photo

In `src/components/Hero.jsx`, replace the placeholder div with:

```jsx
<img
  src="/your-photo.jpg"
  alt="Naga Sandeep"
  className="w-full h-full object-cover rounded-2xl"
/>
```

Place your photo in `public/your-photo.jpg`.

## 🌐 Deployment

### Deploy to Vercel (Recommended)

#### Option 1: Vercel CLI

1. **Install Vercel CLI:**
   ```bash
   npm i -g vercel
   ```

2. **Login to Vercel:**
   ```bash
   vercel login
   ```

3. **Deploy from project directory:**
   ```bash
   vercel
   ```

4. **Follow prompts:**
   - Set up and deploy? `Y`
   - Which scope? Select your account
   - Link to existing project? `N` (for first deploy)
   - Project name: `naga-sandeep-portfolio` (or your choice)
   - Directory: `./` (current directory)
   - Override settings? `N`

5. **For production deployment:**
   ```bash
   vercel --prod
   ```

#### Option 2: Vercel Dashboard (Git Integration)

1. **Push to GitHub:**
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin https://github.com/YOUR_USERNAME/portfolio.git
   git push -u origin main
   ```

2. **Import on Vercel:**
   - Go to [vercel.com/new](https://vercel.com/new)
   - Import your GitHub repository
   - Framework Preset: **Vite**
   - Build Command: `npm run build`
   - Output Directory: `dist`
   - Click **Deploy**

3. **Configure Custom Domain (Optional):**
   - Go to Project Settings → Domains
   - Add your custom domain

### Deploy to Netlify

1. **Build the project:**
   ```bash
   npm run build
   ```

2. **Drag and drop the `dist/` folder** to [Netlify Drop](https://app.netlify.com/drop)

3. **Or connect to Git:**
   - Go to [Netlify](https://app.netlify.com/start)
   - Connect your GitHub repository
   - Build command: `npm run build`
   - Publish directory: `dist`

### Deploy to GitHub Pages

1. **Install gh-pages:**
   ```bash
   npm install -D gh-pages
   ```

2. **Add to package.json scripts:**
   ```json
   "scripts": {
     "deploy": "gh-pages -d dist",
     "predeploy": "npm run build"
   }
   ```

3. **Update vite.config.js:**
   ```js
   export default defineConfig({
     plugins: [react()],
     base: '/portfolio/',  // Your repo name
   })
   ```

4. **Deploy:**
   ```bash
   npm run deploy
   ```

## 🔧 VS Code Setup

### Recommended Extensions

Install these extensions for the best development experience:

1. **ES7+ React/Redux/React-Native snippets** - `dsznajder.es7-react-js-snippets`
2. **Tailwind CSS IntelliSense** - `bradlc.vscode-tailwindcss`
3. **Prettier - Code formatter** - `esbenp.prettier-vscode`
4. **ESLint** - `dbaeumer.vscode-eslint`
5. **Auto Rename Tag** - `formulahendry.auto-rename-tag`
6. **Path Intellisense** - `christian-kohler.path-intellisense`

### Settings (settings.json)

```json
{
  "editor.formatOnSave": true,
  "editor.defaultFormatter": "esbenp.prettier-vscode",
  "editor.codeActionsOnSave": {
    "source.fixAll.eslint": "explicit"
  },
  "tailwindCSS.includeLanguages": {
    "javascript": "javascript",
    "javascriptreact": "javascript"
  }
}
```

### Debug Configuration (.vscode/launch.json)

```json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Launch Vite Dev Server",
      "url": "http://localhost:5173",
      "webRoot": "${workspaceFolder}/src"
    }
  ]
}
```

## 📝 Scripts Reference

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run preview` | Preview production build locally |
| `npm run lint` | Run ESLint (if configured) |

## 🎯 Performance Optimization

The portfolio is optimized for performance:

- **Code Splitting** - Vite automatically splits code
- **Tree Shaking** - Unused code eliminated
- **Minification** - Production builds are minified
- **Asset Optimization** - Images and fonts optimized
- **CSS Purging** - Tailwind removes unused styles
- **Lazy Loading** - Components can be lazy loaded

## 🔒 Environment Variables

Create a `.env` file for environment-specific config:

```env
VITE_APP_TITLE=Thiruveedula Naga Sandeep | Portfolio
VITE_CONTACT_EMAIL=nagasandeep@example.com
VITE_GA_ID=G-XXXXXXXXXX  # Google Analytics (optional)
```

Access in code: `import.meta.env.VITE_APP_TITLE`

## 🤝 Contributing

This is a personal portfolio project. Feel free to fork and customize for your own use!

## 📄 License

MIT License - feel free to use this template for your own portfolio.

## 🙏 Acknowledgments

- **Lucide React** for beautiful icons
- **Tailwind CSS** for the utility-first framework
- **Vite** for the blazing fast build tool
- **Inter Font** for clean typography
- **JetBrains Mono** for code snippets

---

**Built with ❤️ by Thiruveedula Naga Sandeep**

*Last updated: December 2024*