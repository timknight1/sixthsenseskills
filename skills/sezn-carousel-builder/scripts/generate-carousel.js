#!/usr/bin/env node

/**
 * SEZN Carousel Generator
 * Creates Instagram carousel posts with AI-generated backgrounds + text overlays
 */

const fs = require('fs');
const path = require('path');
const { createCanvas, loadImage, registerFont } = require('canvas');

// Carousel config
const WIDTH = 1080;
const HEIGHT = 1350; // 4:5 Instagram carousel ratio
const GOLD = '#c9a96e';
const WHITE = '#ffffff';
const OVERLAY_DARK = 'rgba(10, 10, 5, 0.7)';

/**
 * Generate carousel slide with text overlay
 * @param {string} backgroundPath - Path to AI-generated background image
 * @param {object} textConfig - Text content and styling
 * @param {string} outputPath - Where to save the final slide
 */
async function createSlide(backgroundPath, textConfig, outputPath) {
  const canvas = createCanvas(WIDTH, HEIGHT);
  const ctx = canvas.getContext('2d');

  // Load and draw background
  const background = await loadImage(backgroundPath);
  ctx.drawImage(background, 0, 0, WIDTH, HEIGHT);

  // Add dark overlay
  ctx.fillStyle = OVERLAY_DARK;
  ctx.fillRect(0, 0, WIDTH, HEIGHT);

  // Draw top label (e.g., "THE CONTENT TRAP")
  if (textConfig.label) {
    ctx.fillStyle = GOLD;
    ctx.font = 'bold 24px Montserrat';
    ctx.letterSpacing = '0.2em';
    ctx.textAlign = 'center';
    ctx.fillText(textConfig.label.toUpperCase(), WIDTH / 2, 200);
  }

  // Draw main headline
  if (textConfig.headline) {
    ctx.fillStyle = WHITE;
    ctx.font = 'bold 64px "Cinzel"';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '0.02em';
    
    // Word wrap for long headlines
    const words = textConfig.headline.split(' ');
    let line = '';
    let y = HEIGHT / 2 - 50;
    const lineHeight = 80;
    
    for (const word of words) {
      const testLine = line + word + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > WIDTH - 200 && line !== '') {
        ctx.fillText(line.trim(), WIDTH / 2, y);
        line = word + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), WIDTH / 2, y);
  }

  // Draw subtitle/body
  if (textConfig.subtitle) {
    ctx.fillStyle = GOLD;
    ctx.font = '400 20px Montserrat';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '0.05em';
    
    // Word wrap subtitle
    const words = textConfig.subtitle.split(' ');
    let line = '';
    let y = HEIGHT / 2 + 120;
    const lineHeight = 32;
    
    for (const word of words) {
      const testLine = line + word + ' ';
      const metrics = ctx.measureText(testLine);
      if (metrics.width > WIDTH - 250 && line !== '') {
        ctx.fillText(line.trim(), WIDTH / 2, y);
        line = word + ' ';
        y += lineHeight;
      } else {
        line = testLine;
      }
    }
    ctx.fillText(line.trim(), WIDTH / 2, y);
  }

  // Bottom branding (for CTA slide)
  if (textConfig.branding) {
    ctx.fillStyle = WHITE;
    ctx.font = '600 32px Montserrat';
    ctx.textAlign = 'center';
    ctx.letterSpacing = '0.3em';
    ctx.fillText('SEZN.AE', WIDTH / 2, HEIGHT - 150);
  }

  // Save slide
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(outputPath, buffer);
  console.log(`✓ Generated: ${path.basename(outputPath)}`);
}

/**
 * Generate complete carousel set
 */
async function generateCarousel(config) {
  const { topic, slides, outputDir } = config;

  // Create output directory
  if (!fs.existsSync(outputDir)) {
    fs.mkdirSync(outputDir, { recursive: true });
  }

  console.log(`\n🎨 Generating SEZN carousel: "${topic}"\n`);

  // Generate each slide
  for (let i = 0; i < slides.length; i++) {
    const slide = slides[i];
    const slideNum = String(i + 1).padStart(2, '0');
    const outputPath = path.join(outputDir, `slide-${slideNum}.png`);

    await createSlide(slide.background, slide.text, outputPath);
  }

  console.log(`\n✅ Complete! ${slides.length} slides generated in: ${outputDir}\n`);
}

// Example usage
if (require.main === module) {
  // This would be called by the agent with generated images
  const exampleConfig = {
    topic: 'Why Ibiza is the Ultimate Summer Destination',
    outputDir: path.join(__dirname, '../../../sezn/carousel-posts/ibiza-summer'),
    slides: [
      {
        background: '/path/to/generated-image-01.png',
        text: {
          label: 'THE TRAVEL MYTH',
          headline: 'EVERYONE GOES TO IBIZA',
          subtitle: 'But nobody sees the real island.'
        }
      },
      // ... more slides
    ]
  };

  console.log('Example config structure:');
  console.log(JSON.stringify(exampleConfig, null, 2));
  console.log('\nRun this script from the agent with actual generated images.');
}

module.exports = { createSlide, generateCarousel };
