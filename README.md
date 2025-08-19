# Responsive Blog Website

A modern, fully responsive blog website built with HTML, CSS, and JavaScript featuring dark mode, skeleton loading, real-time search, and excellent accessibility.

## ✨ Features

### 🎨 Design & UX

- **Responsive Design**: Seamlessly adapts from mobile (320px) to desktop (1200px+)
- **Dark Mode**: System preference detection with smooth transitions
- **Modern UI**: Clean, professional design with intuitive navigation
- **Skeleton Loading**: Smooth loading animations for better user experience
- **Real Images**: High-quality images from Unsplash with lazy loading

### 🔍 Functionality

- **Real-time Search**: Instant search across post titles and descriptions
- **Category Filtering**: Dynamic category system with automatic post counting
- **Expandable Posts**: Read more/less functionality for post content
- **Responsive Navigation**: Mobile-friendly hamburger menu

### ♿ Accessibility & SEO

- **WCAG Compliant**: Proper contrast ratios, keyboard navigation, screen reader support
- **SEO Optimized**: Meta tags, Open Graph, Twitter Cards, structured data
- **Semantic HTML**: Proper heading hierarchy and ARIA attributes
- **Alt Text**: Descriptive alt text for all images

### 🚀 Performance

- **Image Optimization**: Lazy loading and preloading strategies
- **Smooth Animations**: CSS transitions and transforms
- **Error Handling**: Graceful fallbacks for failed image loads
- **Cross-browser Compatible**: Works on all modern browsers

## 🛠️ Technologies Used

- **HTML5**: Semantic markup and accessibility features
- **CSS3**: Flexbox, Grid, Custom Properties, Animations
- **JavaScript**: ES6+ features, DOM manipulation, Event handling
- **Responsive Design**: Mobile-first approach with breakpoints

## 📁 Project Structure

\`\`\`
├── index.html # Main HTML file
├── styles.css # CSS styles and responsive design
├── script.js # JavaScript functionality
└── README.md # Project documentation
\`\`\`

## 🚀 Getting Started

### Prerequisites

- A modern web browser
- A local web server (optional, for development)

### Installation

1. **Clone the repository**
   \`\`\`bash
   git clone https://github.com/yourusername/responsive-blog.git
   cd responsive-blog
   \`\`\`

2. **Open in browser**

   - Simply open `index.html` in your web browser
   - Or use a local server for development:
     \`\`\`bash

   # Using Python

   python -m http.server 8000

   # Using Node.js

   npx serve .

   # Using PHP

   php -S localhost:8000
   \`\`\`

3. **For Next.js version**
   \`\`\`bash
   npm install
   npm run dev
   \`\`\`

## 📱 Responsive Breakpoints

- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px+

## 🎯 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 📝 Customization

### Adding New Blog Posts

Edit the `blogPosts` array in `script.js`:

\`\`\`javascript
const blogPosts = [
{
id: 6,
title: "Your New Post Title",
category: "your-category",
date: "2024-01-15",
author: "Author Name",
excerpt: "Brief description...",
content: "Full post content...",
image: "path/to/image.jpg",
readTime: "5 min read"
}
];
\`\`\`

### Customizing Colors

Update CSS custom properties in `styles.css`:


### Adding New Categories

Categories are automatically generated from blog posts. Simply add posts with new category values.

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Images provided by [Unsplash](https://unsplash.com)
- Icons and design inspiration from modern web practices
- Built with accessibility and performance in mind

## 📞 Contact

Your Name - [Zain Ahmed](https://twitter.com) - zainahmed2203@gmail.com

---

⭐ Star this repository if you found it helpful!
