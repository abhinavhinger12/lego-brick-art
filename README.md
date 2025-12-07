# LEGO Brick Art Generator

Convert your images into 32x32 pixelated LEGO brick art! This web application analyzes your image and tells you exactly how many LEGO pieces of each color you need to recreate it.

## Features

- 🖼️ Upload any image (PNG, JPG, GIF)
- 🎨 Converts to 32x32 pixel grid
- 🧱 Matches colors to real LEGO brick colors (36 colors supported)
- 📊 Shows exact piece count for each color
- 💾 Download the LEGO version of your image
- 📱 Responsive design works on mobile and desktop

## How to Use

1. Open `index.html` in your web browser
2. Click the upload area or drag and drop an image
3. View your original image and the LEGO version side by side
4. Check the "Required LEGO Pieces" section to see how many pieces of each color you need
5. Download the LEGO version if you want to save it

## LEGO Colors Supported

The application uses **80+ official LEGO brick colors** available in retail stores, including:
- **Basic colors**: White, Black, Red, Blue, Yellow, Green, Orange
- **Grays**: Light/Dark Gray, Light/Dark Bluish Gray
- **Reds & Pinks**: Dark Red, Coral, Dark/Light Pink, Magenta
- **Purples**: Dark/Medium/Light Purple, Bright Purple, Lavender, Lilac
- **Blues**: Dark/Medium/Light Blue, Sky Blue, Azure, Sand Blue
- **Greens**: Dark/Bright/Light Green, Lime, Olive, Sand Green, Yellowish Green
- **Yellows & Oranges**: Multiple shades from Light Yellow to Dark Orange
- **Browns & Tans**: Dark Brown to Light Nougat with various tan shades
- **Turquoise & Aqua**: Dark/Medium/Light Turquoise, Aqua variations
- **Special colors**: Curry, Fire Yellow, Reddish Gold, Earth tones, and more

## Technical Details

- Pure HTML, CSS, and JavaScript (no dependencies)
- Uses Canvas API for image processing
- Color matching using Euclidean distance in RGB color space
- Pixelated rendering for authentic LEGO look

## Running the Application

Simply open `index.html` in any modern web browser. No server or build process required!

Alternatively, you can run a local server:
```bash
python3 -m http.server 8000
```
Then visit `http://localhost:8000` in your browser.

## Browser Compatibility

Works in all modern browsers that support:
- HTML5 Canvas
- FileReader API
- ES6 JavaScript

Tested on Chrome, Firefox, Safari, and Edge.
