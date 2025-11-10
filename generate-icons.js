const sharp = require('sharp');
const fs = require('fs');

// Create a simple icon SVG
const createIconSVG = (size) => `
<svg width="${size}" height="${size}" xmlns="http://www.w3.org/2000/svg">
  <rect width="${size}" height="${size}" fill="#E1477E"/>
  <text
    x="50%"
    y="50%"
    font-family="Arial, sans-serif"
    font-size="${size * 0.4}"
    fill="white"
    text-anchor="middle"
    dominant-baseline="middle"
    font-weight="bold">
    DB
  </text>
</svg>
`;

// Create a screenshot SVG
const createScreenshotSVG = () => `
<svg width="1617" height="1012" xmlns="http://www.w3.org/2000/svg">
  <rect width="1617" height="1012" fill="#f8f9fa"/>
  <rect width="1617" height="60" fill="#212529"/>
  <text x="20" y="40" font-family="Arial" font-size="20" fill="white" font-weight="bold">Dieppe Businesses</text>
  <rect x="50" y="100" width="300" height="800" fill="white" stroke="#dee2e6" stroke-width="1"/>
  <rect x="370" y="100" width="1200" height="800" fill="white" stroke="#dee2e6" stroke-width="1"/>
  <text x="450" y="150" font-family="Arial" font-size="32" fill="#212529" font-weight="bold">Dashboard</text>
  <rect x="450" y="200" width="1000" height="300" fill="#e9ecef"/>
  <text x="900" y="360" font-family="Arial" font-size="20" fill="#6c757d" text-anchor="middle">Business Analytics Chart</text>
</svg>
`;

async function generateIcons() {
  const sizes = [24, 48, 192, 512];

  // Generate icons
  for (const size of sizes) {
    const svg = Buffer.from(createIconSVG(size));
    await sharp(svg)
      .png()
      .toFile(`assets/icons/${size}x${size}.png`);
    console.log(`Generated ${size}x${size}.png`);
  }

  // Also create icon_24.png as referenced in index.html
  const svg24 = Buffer.from(createIconSVG(24));
  await sharp(svg24)
    .png()
    .toFile(`assets/icons/icon_24.png`);
  console.log('Generated icon_24.png');

  // Generate screenshot
  const screenshotSVG = Buffer.from(createScreenshotSVG());
  await sharp(screenshotSVG)
    .png()
    .toFile('assets/screenshots/screen.png');
  console.log('Generated screen.png');

  // Generate widget screenshot
  const widgetSVG = Buffer.from(`
    <svg width="500" height="500" xmlns="http://www.w3.org/2000/svg">
      <rect width="500" height="500" fill="#E1477E"/>
      <text x="250" y="250" font-family="Arial" font-size="60" fill="white" text-anchor="middle" dominant-baseline="middle" font-weight="bold">DB</text>
      <text x="250" y="320" font-family="Arial" font-size="20" fill="white" text-anchor="middle">Widget</text>
    </svg>
  `);
  await sharp(widgetSVG)
    .png()
    .toFile('assets/screenshots/widget-screen.png');
  console.log('Generated widget-screen.png');
}

generateIcons()
  .then(() => console.log('All assets generated successfully!'))
  .catch(err => console.error('Error generating assets:', err));
