# Cyber Miracles - Cybersecurity Education Website

A modern, responsive portfolio website for Cyber Miracles, an organization dedicated to cybersecurity education through online courses, quizzes, and hands-on activities.

## 🚀 Features

- **Modern Design**: Dark cyber theme with blue and green accents
- **Fully Responsive**: Optimized for all device sizes
- **Interactive Components**: Hover effects, animations, and smooth transitions
- **Dark/Light Mode Toggle**: Switch between themes
- **Sticky Navigation**: Professional navigation with mobile hamburger menu
- **Contact Form**: Functional contact form with validation
- **Professional Sections**: Hero, About, Services, Courses, Testimonials, Contact, Footer

## 🛠️ Tech Stack

- **React 18**: Modern React with functional components and hooks
- **TailwindCSS**: Utility-first CSS framework for styling
- **Heroicons**: Beautiful SVG icons from the Heroicons library
- **Google Fonts**: Orbitron (cyber font) and Inter (body font)

## 📁 Project Structure

```
cyber-miracles-website/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── Navbar.js
│   │   ├── Hero.js
│   │   ├── About.js
│   │   ├── Services.js
│   │   ├── Courses.js
│   │   ├── Testimonials.js
│   │   ├── Contact.js
│   │   └── Footer.js
│   ├── App.js
│   ├── index.js
│   └── index.css
├── package.json
├── tailwind.config.js
├── postcss.config.js
└── README.md
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Cyber Blue (#00d4ff)
- **Secondary**: Cyber Green (#00ff88)
- **Accent**: Cyber Purple (#8b5cf6)
- **Background**: Dark theme with multiple gray shades

### Typography
- **Headings**: Orbitron (cyber font)
- **Body**: Inter (clean, readable font)

### Animations
- Smooth hover effects on cards and buttons
- Gradient text animations
- Floating background elements
- Glow effects on interactive elements

## 🚀 Getting Started

### Prerequisites
- Node.js (version 14 or higher)
- npm or yarn package manager

### Installation

1. **Clone or download the project files**

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Start the development server**
   ```bash
   npm start
   ```

4. **Open your browser**
   Navigate to `http://localhost:3000` to view the website

### Build for Production

```bash
npm run build
```

This creates an optimized production build in the `build` folder.

## 📱 Responsive Design

The website is fully responsive and optimized for:
- **Mobile**: 320px - 768px
- **Tablet**: 768px - 1024px
- **Desktop**: 1024px and above

## 🎯 Website Sections

### 1. Navigation Bar
- Sticky navigation with logo
- Mobile-friendly hamburger menu
- Dark/light mode toggle
- Smooth scroll navigation

### 2. Hero Section
- Eye-catching headline and tagline
- Call-to-action buttons
- Animated background elements
- Statistics showcase

### 3. About Section
- Organization description
- Mission and vision statements
- Founder profiles with placeholder avatars
- Responsive grid layout

### 4. Services Section
- 4 service cards with icons
- Hover effects and animations
- Why choose us section

### 5. Courses Section
- Featured course cards
- Course details (level, duration, students, rating)
- Learning objectives
- Call-to-action buttons

### 6. Testimonials Section
- Student success stories
- Achievement statistics
- Star ratings
- Call-to-action section

### 7. Contact Section
- Contact form with validation
- Contact information
- Social media links
- Business hours

### 8. Footer
- Company information
- Navigation links
- Newsletter signup
- Copyright and legal links

## 🔧 Customization

### Colors
Edit the color scheme in `tailwind.config.js`:
```javascript
colors: {
  'cyber-blue': '#00d4ff',
  'cyber-green': '#00ff88',
  'cyber-purple': '#8b5cf6',
  // ... more colors
}
```

### Content
- Update text content in each component file
- Replace placeholder images with real images
- Update contact information and social links
- Modify course data in `Courses.js`

### Styling
- Custom CSS animations in `src/index.css`
- Component-specific styles using TailwindCSS classes
- Responsive breakpoints in component files

## 📝 Notes

- **Placeholder Content**: All content is placeholder/dummy data
- **Images**: Using placeholder text and icons instead of real images
- **Links**: Social media and external links point to `#` (placeholder)
- **Form**: Contact form logs to console (no backend integration)
- **Icons**: Using Heroicons and emoji placeholders

## 🚀 Deployment

The website can be deployed to any static hosting service:

- **Netlify**: Drag and drop the `build` folder
- **Vercel**: Connect your GitHub repository
- **GitHub Pages**: Use the `gh-pages` package
- **AWS S3**: Upload the `build` folder to an S3 bucket

## 📄 License

This project is created for educational purposes. Feel free to use and modify as needed.

## 🤝 Contributing

1. Fork the project
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

For questions or support, please contact:
- Email: cybermiracles@example.com
- Website: [Your Website URL]

---

**Cyber Miracles** - Empowering the Next Generation of Cyber Warriors 🔐 