# CRT Terminal Portfolio

A retro-styled portfolio website with a CRT terminal aesthetic, featuring phosphor-green text, scan-lines, typewriter effects, and keyboard navigation.

## Features

- Simulated BIOS boot sequence on load
- Authentic CRT terminal styling with scan-lines and phosphor glow
- Typewriter text animations
- Keyboard navigation (↑/↓ or j/k to navigate sections)
- Dark/Light theme toggle
- CRT effect toggle
- Smooth scroll-spy navigation
- Fully responsive design
- SEO optimized

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Run development server:
```bash
npm run dev
```

3. Build for production:
```bash
npm run build
```

## Customization Guide

### Step 1: Update Your Information

Edit `src/data/portfolioData.js` to customize all content:

#### Site Metadata
```javascript
const siteMeta = {
  title: "YOUR NAME | Software Engineer",  // TODO: Update with your name
  description: "Portfolio and project showcase of YOUR NAME"  // TODO: Update with your name
};
```

#### Fun Facts
```javascript
const funFacts = [
  "TODO: Add your first fun fact",
  "TODO: Add your second fun fact"
];
```

#### Skills
```javascript
const skills = [
  "TODO: Add your skills here",
  "Ruby", "Rails", "JavaScript", "React", "PostgreSQL"
];
```

#### Projects
Update the capstone, miniCapstone, and projects arrays with your own project details:
- `title`: Project name
- `description`: Brief description of what you built
- `techStack`: Array of technologies used
- `image`: Image filename (will be added in Step 2)
- `imageAlt`: Alt text for accessibility
- `liveUrl`: Deployed URL (leave empty string if not deployed)
- `repoUrl`: GitHub repository URL

#### Resume URL
```javascript
const resumeURL = "TODO: Add your Google Drive or Dropbox resume link";
```

### Step 2: Update Contact Information

Edit `src/components/Contact.tsx`:
```javascript
const email = "TODO: your.email@example.com";  // Line 5
const linkedinUrl = "TODO: https://linkedin.com/in/yourprofile";  // Line 6
```

### Step 3: Update About Section

Edit `src/components/About.tsx`:
- Line 45: Update name and role in the command
- Lines 51-58: Update the bio paragraphs with your information

### Step 4: Update Hero Section

Edit `src/components/Hero.tsx`:
- Line 7: Update the tagline text to your own

### Step 5: Update the ASCII Banner (Optional)

If you want to customize the ASCII art banner in `src/components/Hero.tsx`:
- Use an ASCII art generator like [patorjk.com/software/taag](https://patorjk.com/software/taag/)
- Replace the pre-formatted text starting at line 9
- Choose a font style that works well (recommended: ANSI Shadow, Big, or Blocks)

### Step 6: Update SEO Meta Tags

Edit `index.html`:
- Line 7: Update page title
- Line 8-9: Update meta description and keywords
- Lines 12-19: Update Open Graph and Twitter card metadata

### Step 7: Update Footer

Edit `src/App.tsx`:
- Line 94: Update copyright year and name

### Step 8: Update Boot Screen (Optional)

Edit `src/components/BootScreen.tsx`:
- Lines 8-19: Customize the boot messages to your preference

## Color Customization

To change the terminal color from phosphor-green to another color:

Edit `src/index.css`:
```css
:root {
  --terminal-green: #00FF9F;  /* Change to your preferred color */
  --terminal-green-dim: #00AA66;  /* Dimmer version */
  --terminal-green-bright: #00FFB3;  /* Brighter version */
}
```

Popular retro terminal colors:
- Amber: `#FFB000`
- Classic Green: `#33FF33`
- White: `#FFFFFF`
- Cyan: `#00FFFF`

## Keyboard Controls

- `↑` or `k` - Navigate to previous section
- `↓` or `j` - Navigate to next section
- Click navigation dots on the right to jump to specific sections

## Browser Compatibility

Works in all modern browsers:
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+

## Deployment

This portfolio can be deployed to:
- Vercel
- Netlify
- GitHub Pages
- Any static hosting service

Simply build the project and deploy the `dist` folder.

## License

MIT License - feel free to use this template for your own portfolio!

## Credits

Built with:
- React 18
- Vite
- Tailwind CSS
- Lucide React (icons)
