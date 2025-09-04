# 🔗 Linkify Frontend

A modern, responsive React frontend for the Linkify URL shortener service, built with **Tailwind CSS**.

## ✨ Features

- 🎨 **Modern Design**: Beautiful gradient backgrounds and clean card layouts
- 📱 **Responsive**: Mobile-first design that works on all screen sizes
- 🚀 **Fast**: Built with Vite for lightning-fast development and builds
- 🎯 **User-Friendly**: Intuitive interface with smooth animations
- 📋 **Copy to Clipboard**: One-click copying of shortened URLs
- 📊 **Statistics**: Real-time stats display
- 🔄 **Real-time Updates**: Instant feedback and state management

## 🛠️ Tech Stack

- **React 18** - Modern React with hooks
- **Tailwind CSS 3** - Utility-first CSS framework
- **Vite** - Fast build tool and dev server
- **Axios** - HTTP client for API calls
- **PostCSS** - CSS processing

## 🚀 Getting Started

### Prerequisites

- Node.js 16+ 
- npm or yarn
- Backend server running on port 5000

### Installation

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Start development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
   ```bash
   npm run build
   ```

4. **Preview production build:**
   ```bash
   npm run preview
   ```

## 📁 Project Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── App.jsx            # Main application component
│   ├── index.jsx          # React entry point
│   └── index.css          # Tailwind CSS imports
├── tailwind.config.js     # Tailwind configuration
├── postcss.config.js      # PostCSS configuration
├── vite.config.js         # Vite configuration
└── package.json           # Dependencies and scripts
```

## 🎨 Design Features

### Color Scheme
- **Primary**: Indigo to Purple gradient
- **Success**: Green accents
- **Background**: Soft blue to purple gradient
- **Cards**: Clean white with subtle shadows

### Components
- **Header**: Branded navigation with logo
- **Form**: URL input with validation
- **Stats Cards**: Real-time statistics display
- **URL List**: Recent shortened URLs
- **Footer**: Project information

### Responsive Design
- **Mobile**: Stacked layout with touch-friendly buttons
- **Tablet**: Optimized spacing and grid layouts
- **Desktop**: Full-width layouts with enhanced spacing

## 🔌 Backend Integration

The frontend connects to your Express.js backend:

- **API Endpoint**: `POST /api/url/shorten`
- **Proxy**: Configured to `http://localhost:5000`
- **Data Format**: JSON with `originalUrl` field

### API Response Format
```json
{
  "shortUrl": "http://localhost:5000/abc123xyz"
}
```

## 🎯 Key Components

### URL Shortening Form
- Input validation for URLs
- Loading states with spinners
- Success/error message handling
- Responsive button layout

### Statistics Dashboard
- Total URLs counter
- Today's URL count
- Success rate display
- Real-time updates

### URL Management
- List of recent URLs
- Copy to clipboard functionality
- Creation date display
- Responsive grid layout

## 🚀 Deployment

### Build for Production
```bash
npm run build
```

### Deploy Options
- **Vercel**: Zero-config deployment
- **Netlify**: Drag and drop deployment
- **GitHub Pages**: Static site hosting
- **Custom Server**: Serve built files

## 🔧 Customization

### Colors
Edit `tailwind.config.js` to customize the color scheme:
```js
colors: {
  primary: {
    600: '#your-color',
    700: '#your-darker-color'
  }
}
```

### Styling
Modify `src/index.css` for custom component styles:
```css
@layer components {
  .custom-button {
    @apply bg-blue-500 hover:bg-blue-600;
  }
}
```

## 📱 Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License.

## 🆘 Support

For support and questions:
- Check the documentation
- Review the code comments
- Open an issue on GitHub

---

Built with ❤️ using React and Tailwind CSS
