const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

function generateIcon(size) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Black background
  ctx.fillStyle = '#000000';
  ctx.fillRect(0, 0, size, size);

  // Blue "T"
  ctx.fillStyle = '#1D6FE8';
  const fontSize = Math.round(size * 0.62);
  ctx.font = `900 ${fontSize}px Arial, sans-serif`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('T', size / 2, size / 2 + size * 0.03);

  return canvas.toBuffer('image/png');
}

const publicDir = path.join(__dirname, '..', 'public');

fs.writeFileSync(path.join(publicDir, 'icon-192.png'), generateIcon(192));
console.log('Generated icon-192.png');

fs.writeFileSync(path.join(publicDir, 'icon-512.png'), generateIcon(512));
console.log('Generated icon-512.png');
