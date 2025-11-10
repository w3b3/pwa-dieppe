# Dieppe Businesses

A Progressive Web App (PWA) for discovering and exploring local businesses in Dieppe.

## Features

- 📱 **Progressive Web App** - Install on any device, works offline
- 📊 **Business Analytics Dashboard** - View trends and insights
- 🎨 **Modern UI** - Built with Bootstrap 5 for a responsive design
- 🌙 **Dark Mode** - Automatic theme switching based on user preference
- 📈 **Interactive Charts** - Powered by Chart.js
- 🔔 **Widget Support** - Pin business information to your home screen

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm (comes with Node.js)

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd pwa-dieppe
```

2. Install dependencies:
```bash
npm install
```

3. Generate icons and assets:
```bash
npm run generate-icons
```

### Running the App

Start the development server:
```bash
npm run dev
```

This will open the app in your browser at `http://localhost:8080`

Or run without auto-opening:
```bash
npm start
```

### Installing as PWA

1. Open the app in a modern browser (Chrome, Edge, Safari)
2. Look for the "Install" button in the address bar
3. Click to install the app to your device
4. Launch from your app drawer or home screen

## Project Structure

```
pwa-dieppe/
├── assets/
│   ├── icons/          # PWA icons (24x24 to 512x512)
│   └── screenshots/    # App screenshots for store listings
├── index.html          # Main application page
├── manifest.json       # PWA manifest configuration
├── sw.js              # Service Worker for offline functionality
├── dashboard.js       # Dashboard charts and interactions
├── generate-icons.js  # Icon generation script
└── package.json       # Project dependencies and scripts
```

## Development

### Available Scripts

- `npm start` - Start local HTTP server on port 8080
- `npm run dev` - Start server and open in browser
- `npm run generate-icons` - Regenerate app icons and screenshots
- `npm run format` - Format code with Prettier

### Technologies Used

- **Bootstrap 5** - UI framework
- **Chart.js** - Data visualization
- **Workbox** - Service Worker library for PWA features
- **Sharp** - Image processing for icon generation

## PWA Features

This app implements modern PWA standards:

- ✅ Service Worker for offline functionality
- ✅ Web App Manifest for installability
- ✅ Responsive design for all screen sizes
- ✅ Icon assets for all platforms
- ✅ Theme color customization
- ✅ Widget support for Windows 11

## Browser Support

- Chrome/Edge 90+
- Safari 15+
- Firefox 88+

## License

ISC

## Author

Daniel Santos <ds@w-b.dev>
