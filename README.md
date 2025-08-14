# Crop MD Landing Page - React Version

A modern, responsive landing page for Crop MD built with React.js, featuring smooth animations, interactive elements, and a beautiful design.

## ✨ Features

- **React.js Components**: Modular, reusable components
- **Smooth Animations**: Scroll-triggered animations and hover effects
- **Interactive Elements**: 3D mockup card with mouse interactions
- **Responsive Design**: Mobile-first approach with CSS Grid and Flexbox
- **Modern UI/UX**: Clean, professional design with smooth transitions
- **Performance Optimized**: Efficient animations and smooth scrolling

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. **Clone or download the project files**
2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Start the development server:**
   ```bash
   npm start
   ```

4. **Open your browser and navigate to:**
   ```
   http://localhost:3000
   ```

### Build for Production

```bash
npm run build
```

## 🎨 Components

- **Header**: Navigation with mobile menu
- **Hero**: Main landing section with typing effect and 3D mockup
- **Features**: Feature cards with staggered animations
- **How It Works**: Step-by-step process
- **Screens**: App screen representations
- **Download**: Download options for different platforms
- **CTA**: Call-to-action section
- **Footer**: Site footer with navigation
- **ScrollProgress**: Top progress bar

## 🎭 Animations & Interactions

### Scroll Animations
- Elements animate in as they come into view
- Staggered animations for feature cards
- Smooth parallax effects

### Interactive Elements
- 3D mockup card with mouse tracking
- Hover effects on buttons and cards
- Ripple effects on button clicks
- Smooth scrolling navigation

### Typing Effect
- Hero title types out character by character
- Configurable timing and text

## 🎨 Styling

- **CSS Variables**: Consistent color scheme and spacing
- **Responsive Design**: Mobile-first approach
- **Modern CSS**: Grid, Flexbox, and CSS animations
- **Smooth Transitions**: Hover effects and state changes

## 📱 Responsive Design

- Mobile-first approach
- Breakpoints at 768px and 480px
- Flexible grid layouts
- Touch-friendly interactions

## 🔧 Customization

### Colors
Modify the CSS variables in `src/App.css`:
```css
:root {
  --primary: #d4af37;
  --accent: #f4d03f;
  --text: #ffffff;
  /* ... more variables */
}
```

### Animations
Adjust animation timing and effects in the CSS:
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(30px); }
  to { opacity: 1; transform: translateY(0); }
}
```

### Content
Update text content in the respective component files.

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js
│   ├── Hero.js
│   ├── Features.js
│   ├── HowItWorks.js
│   ├── Screens.js
│   ├── Download.js
│   ├── CTA.js
│   ├── Footer.js
│   └── ScrollProgress.js
├── App.js
├── App.css
└── index.js
public/
├── index.html
└── logo.png
```

## 🚀 Deployment

### Netlify
1. Connect your repository
2. Build command: `npm run build`
3. Publish directory: `build`

### Vercel
1. Import your repository
2. Framework preset: Create React App
3. Deploy automatically

### GitHub Pages
1. Add `"homepage": "https://username.github.io/repo-name"` to package.json
2. Install gh-pages: `npm install --save-dev gh-pages`
3. Add scripts:
   ```json
   "predeploy": "npm run build",
   "deploy": "gh-pages -d build"
   ```
4. Deploy: `npm run deploy`

## 🎯 Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)
- Mobile browsers

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please open an issue in the repository.

---

**Crop MD** - Smart Crop Monitoring Platform 
