# 🗡️ Pooja's Demon Slayer Browser

A Demon Slayer anime-themed browser launcher web application that provides a unique browsing experience with themed navigation and search functionality.

## ✨ Features

- **Demon Slayer Themed UI**: Beautiful anime-inspired design with breathing techniques
- **Quick Site Navigation**: Pre-configured buttons for popular websites
- **Search Functionality**: Integrated Google search with custom theming
- **Demon Counter**: Track your browsing sessions as "demons slain"
- **Browser-like Interface**: Address bar, navigation buttons, and tab functionality
- **Responsive Design**: Works on desktop and mobile devices
- **Keyboard Shortcuts**: Chrome-like keyboard navigation
- **Local Storage**: Saves your browsing history and demon count
- **Easter Eggs**: Hidden Konami code for bonus features

## 🚀 Quick Start

### Option 1: Direct File Opening
1. Download all files to a folder
2. Open `index.html` in any modern web browser
3. Start your demon hunting journey!

### Option 2: Local Development Server
```bash
# Navigate to project directory
cd poojas-demon-slayer-browser

# Install dependencies (optional)
npm install

# Start local server
npm start
# or
npm run dev
```

## 📁 Project Structure

```
poojas-demon-slayer-browser/
│
├── index.html              # Main HTML file
├── styles.css              # Main stylesheet
├── script.js               # Main JavaScript functionality
├── package.json            # Node.js dependencies
├── README.md               # This file
├── netlify.toml            # Netlify deployment config
├── vercel.json             # Vercel deployment config
└── .gitignore              # Git ignore file
```

## 🌐 Deployment Options

### Netlify (Recommended)
1. Create account at [netlify.com](https://netlify.com)
2. Drag and drop your project folder to Netlify dashboard
3. Or connect your GitHub repository
4. Your site will be live instantly!

### Vercel
1. Create account at [vercel.com](https://vercel.com)
2. Connect your GitHub repository
3. Deploy with zero configuration

### GitHub Pages
1. Push code to GitHub repository
2. Go to Settings → Pages
3. Select source branch (usually `main`)
4. Your site will be available at `username.github.io/repository-name`

### Surge.sh
```bash
npm install -g surge
surge
# Follow prompts to deploy
```

## 🎮 How to Use

### Navigation
- **Address Bar**: Type URLs or search queries
- **Breathing Technique Cards**: Click to visit pre-configured sites
- **Search Box**: Main search functionality using Google
- **Navigation Buttons**: Back, forward, refresh, home

### Keyboard Shortcuts
- `Ctrl/Cmd + L`: Focus address bar
- `Ctrl/Cmd + T`: Open new tab
- `Ctrl/Cmd + W`: Go home
- `Ctrl/Cmd + B`: Bookmark current site
- `Ctrl/Cmd + H`: View history

### Easter Eggs
- Try the Konami code: ↑↑↓↓←→←→BA

## 🛠️ Technical Details

### Technologies Used
- **HTML5**: Semantic markup and modern web standards
- **CSS3**: Advanced styling with gradients, animations, and responsive design
- **Vanilla JavaScript**: No frameworks - pure JavaScript for maximum compatibility
- **Local Storage**: Browser storage for persistent data
- **Google Fonts**: Custom typography (Cinzel, Noto Sans JP)

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 12+
- Edge 79+

### Performance Features
- Optimized CSS with hardware acceleration
- Efficient JavaScript with minimal DOM manipulation
- Lazy loading and smooth animations
- Mobile-first responsive design

## 🎨 Customization

### Changing Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --primary-color: #1a1a2e;
    --accent-red: #dc143c;
    --accent-gold: #ffd700;
    /* Add your colors */
}
```

### Adding New Breathing Techniques
Modify the `breathingTechniques` object in `script.js`:
```javascript
const breathingTechniques = {
    Water: ['Surface Slash', 'Water Wheel', /* add more */],
    // Add new breathing styles
};
```

### Customizing Sites
Update the technique cards in `index.html`:
```html
<div class="technique-card" data-url="https://your-site.com" data-technique="YourStyle">
    <!-- Card content -->
</div>
```

## 🔧 Development

### Setup
```bash
git clone your-repo-url
cd poojas-demon-slayer-browser
npm install
npm run dev
```

### File Descriptions
- `index.html`: Main application structure
- `styles.css`: All visual styling and animations
- `script.js`: Application logic and interactivity
- `package.json`: Project metadata and dependencies

## 📱 Mobile Support

The application is fully responsive and works on:
- Smartphones (iOS/Android)
- Tablets
- Desktop computers
- Touch and mouse interfaces

## 🐛 Troubleshooting

### Common Issues
1. **Sites not opening**: Check if popup blocker is enabled
2. **Styles not loading**: Ensure CSS file path is correct
3. **JavaScript errors**: Check browser console for errors
4. **Mobile layout issues**: Clear browser cache

### Debug Mode
Open browser console (F12) to see debug information and error messages.

## 📄 License

MIT License - Feel free to modify and distribute.

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 💖 Credits

- **Theme**: Inspired by Demon Slayer (Kimetsu no Yaiba) anime
- **Fonts**: Google Fonts (Cinzel, Noto Sans JP)
- **Icons**: Unicode emojis for cross-platform compatibility
- **Design**: Modern glassmorphism and anime aesthetics

---

**Total Concentration Web Breathing - First Form: Deployment Complete!** 🗡️

Made with ❤️ for Hashira Pooja