# Devfolio React - Modern Portfolio Website

A modern, responsive portfolio website built with React and Framer Motion, featuring smooth animations, dark/light theme toggle, and a clean aesthetic design.

## ✨ Features

- **Modern Design**: Clean, professional layout with gradient accents
- **Smooth Animations**: Powered by Framer Motion for engaging user experience
- **Dark/Light Theme**: Toggle between themes with smooth transitions
- **Responsive**: Fully responsive design that works on all devices
- **Interactive Elements**: Hover effects, smooth scrolling, and animated components
- **Tab Navigation**: Organized content with smooth tab transitions
- **Contact Form**: Functional contact form with validation
- **Performance Optimized**: Lazy loading and optimized animations

## 🚀 Getting Started

### Prerequisites

- Node.js (version 14 or higher)
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd devfolio-react
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm start
```

4. Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

## 🛠️ Built With

- **React** - Frontend framework
- **Framer Motion** - Animation library
- **CSS3** - Styling with custom properties
- **React Intersection Observer** - Scroll-triggered animations

## 📁 Project Structure

```
src/
├── components/
│   ├── Header.js          # Navigation header with theme toggle
│   ├── Hero.js            # Hero section with profile info
│   ├── About.js           # About section
│   ├── Projects.js        # Projects showcase
│   ├── Resume.js          # Experience, education, and skills
│   ├── Contact.js         # Contact form and info
│   └── Footer.js          # Footer with social links
├── App.js                 # Main app component
├── App.css               # Global app styles
├── index.js              # App entry point
└── index.css             # Global CSS variables and base styles
```

## 🎨 Customization

### Colors
Edit the CSS custom properties in `src/index.css` to change the color scheme:

```css
:root {
  --primary: #6366f1;
  --secondary: #f59e0b;
  --accent: #10b981;
  /* ... more colors */
}
```

### Content
Update the content in each component file:
- Personal info in `Hero.js`
- Projects data in `Projects.js`
- Experience and education in `Resume.js`
- Contact information in `Contact.js`

### Images
Replace placeholder images with your actual images:
- Profile image in `Hero.js`
- Project images in `Projects.js`

## 📱 Responsive Design

The portfolio is fully responsive with breakpoints at:
- Mobile: 480px and below
- Tablet: 768px and below
- Desktop: 1024px and above

## 🌟 Key Features Explained

### Theme Toggle
The app supports both dark and light themes with smooth transitions. The theme state is managed in `App.js` and applied via CSS custom properties.

### Smooth Animations
Framer Motion provides:
- Page load animations
- Scroll-triggered animations
- Hover and tap interactions
- Smooth tab transitions

### Performance
- Intersection Observer for scroll animations
- Optimized re-renders with React best practices
- Efficient CSS with custom properties

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy to Vercel
1. Install Vercel CLI: `npm i -g vercel`
2. Run: `vercel`
3. Follow the prompts

### Deploy to Netlify
1. Build the project: `npm run build`
2. Drag and drop the `build` folder to Netlify

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions, issues, and feature requests are welcome! Feel free to check the issues page.

## 📞 Contact

Prangshu Mondal - [m.prangshu05@gmail.com](mailto:m.prangshu05@gmail.com)

Project Link: [https://github.com/prangggshu/devfolio-react](https://github.com/prangggshu/devfolio-react)