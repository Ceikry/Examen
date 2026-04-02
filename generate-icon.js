#!/usr/bin/env node
// Generates app icons from an SVG template
// Requires: npm install sharp

const fs = require('fs');
const path = require('path');

// SVG icon: Cross on a warm parchment circle with a subtle radial glow
const SVG = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512">
  <defs>
    <radialGradient id="bg" cx="50%" cy="45%" r="50%">
      <stop offset="0%" stop-color="#5a2d1a"/>
      <stop offset="100%" stop-color="#3b1f12"/>
    </radialGradient>
    <radialGradient id="glow" cx="50%" cy="40%" r="40%">
      <stop offset="0%" stop-color="#daa520" stop-opacity="0.3"/>
      <stop offset="100%" stop-color="#daa520" stop-opacity="0"/>
    </radialGradient>
    <linearGradient id="cross" x1="0%" y1="0%" x2="100%" y2="100%">
      <stop offset="0%" stop-color="#f0d68a"/>
      <stop offset="50%" stop-color="#daa520"/>
      <stop offset="100%" stop-color="#b8860b"/>
    </linearGradient>
    <filter id="shadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="2" stdDeviation="4" flood-color="#1a0e08" flood-opacity="0.5"/>
    </filter>
    <filter id="inner-glow">
      <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur"/>
      <feFlood flood-color="#f5e6b8" flood-opacity="0.15"/>
      <feComposite in2="blur" operator="in"/>
      <feMerge>
        <feMergeNode/>
        <feMergeNode in="SourceGraphic"/>
      </feMerge>
    </filter>
  </defs>

  <!-- Background circle -->
  <rect width="512" height="512" rx="100" ry="100" fill="url(#bg)"/>

  <!-- Subtle radial glow behind cross -->
  <circle cx="256" cy="230" r="180" fill="url(#glow)"/>

  <!-- Ornamental border -->
  <rect x="16" y="16" width="480" height="480" rx="90" ry="90"
        fill="none" stroke="#b8860b" stroke-width="3" stroke-opacity="0.4"/>
  <rect x="24" y="24" width="464" height="464" rx="84" ry="84"
        fill="none" stroke="#daa520" stroke-width="1" stroke-opacity="0.2"/>

  <!-- Cross with shadow -->
  <g filter="url(#shadow)">
    <!-- Vertical beam -->
    <rect x="230" y="90" width="52" height="300" rx="4" fill="url(#cross)"/>
    <!-- Horizontal beam -->
    <rect x="156" y="170" width="200" height="48" rx="4" fill="url(#cross)"/>

    <!-- Cross details - flared ends (Celtic-inspired) -->
    <rect x="222" y="82" width="68" height="16" rx="3" fill="url(#cross)"/>
    <rect x="222" y="374" width="68" height="16" rx="3" fill="url(#cross)"/>
    <rect x="148" y="162" width="16" height="64" rx="3" fill="url(#cross)"/>
    <rect x="348" y="162" width="16" height="64" rx="3" fill="url(#cross)"/>
  </g>

  <!-- Small decorative dots at cross intersections -->
  <circle cx="232" cy="172" r="4" fill="#f5e6b8" opacity="0.5"/>
  <circle cx="280" cy="172" r="4" fill="#f5e6b8" opacity="0.5"/>
  <circle cx="232" cy="216" r="4" fill="#f5e6b8" opacity="0.5"/>
  <circle cx="280" cy="216" r="4" fill="#f5e6b8" opacity="0.5"/>

  <!-- Text below cross: small book/scripture symbol -->
  <g transform="translate(256, 440)" fill="#daa520" opacity="0.6">
    <!-- Open book shape -->
    <path d="M-24,0 C-24,-8 -12,-14 0,-14 C12,-14 24,-8 24,0 L24,16 C24,10 12,6 0,6 C-12,6 -24,10 -24,16 Z" stroke="#daa520" stroke-width="1.5" fill="none"/>
    <line x1="0" y1="-12" x2="0" y2="16" stroke="#daa520" stroke-width="1"/>
  </g>
</svg>`;

async function main() {
  let sharp;
  try {
    sharp = require('sharp');
  } catch (e) {
    console.log('Installing sharp...');
    require('child_process').execSync('npm install sharp', { stdio: 'inherit' });
    sharp = require('sharp');
  }

  const svgBuffer = Buffer.from(SVG);

  const sizes = [
    { name: '32x32.png', size: 32 },
    { name: '128x128.png', size: 128 },
    { name: '128x128@2x.png', size: 256 },
    { name: 'icon.png', size: 512 },
  ];

  const iconsDir = path.join(__dirname, 'src-tauri', 'icons');

  for (const { name, size } of sizes) {
    const outPath = path.join(iconsDir, name);
    await sharp(svgBuffer)
      .resize(size, size)
      .png()
      .toFile(outPath);
    console.log(`Generated ${name} (${size}x${size})`);
  }

  // Also generate ICO for Windows (use 256x256)
  const icoPath = path.join(iconsDir, 'icon.ico');
  const png256 = await sharp(svgBuffer).resize(256, 256).png().toBuffer();
  // ICO format: just use the PNG as-is in ICO container
  // For simplicity, copy the 256x256 PNG as the ico (modern ICO supports PNG)
  const icoHeader = Buffer.alloc(6);
  icoHeader.writeUInt16LE(0, 0);     // Reserved
  icoHeader.writeUInt16LE(1, 2);     // ICO type
  icoHeader.writeUInt16LE(1, 4);     // 1 image

  const dirEntry = Buffer.alloc(16);
  dirEntry.writeUInt8(0, 0);          // Width (0 = 256)
  dirEntry.writeUInt8(0, 1);          // Height (0 = 256)
  dirEntry.writeUInt8(0, 2);          // Color palette
  dirEntry.writeUInt8(0, 3);          // Reserved
  dirEntry.writeUInt16LE(1, 4);       // Color planes
  dirEntry.writeUInt16LE(32, 6);      // Bits per pixel
  dirEntry.writeUInt32LE(png256.length, 8);  // Size of image data
  dirEntry.writeUInt32LE(22, 12);     // Offset to image data (6 + 16 = 22)

  fs.writeFileSync(icoPath, Buffer.concat([icoHeader, dirEntry, png256]));
  console.log('Generated icon.ico');

  // Generate ICNS placeholder for macOS (just copy the PNG, real icns needs iconutil)
  const icnsPath = path.join(iconsDir, 'icon.icns');
  if (!fs.existsSync(icnsPath)) {
    fs.copyFileSync(path.join(iconsDir, 'icon.png'), icnsPath);
    console.log('Generated icon.icns (PNG placeholder)');
  }

  // Also save to Android resources
  const androidResDir = path.join(__dirname, 'src-tauri', 'gen', 'android', 'app', 'src', 'main', 'res');
  const androidSizes = [
    { dir: 'mipmap-mdpi', size: 48 },
    { dir: 'mipmap-hdpi', size: 72 },
    { dir: 'mipmap-xhdpi', size: 96 },
    { dir: 'mipmap-xxhdpi', size: 144 },
    { dir: 'mipmap-xxxhdpi', size: 192 },
  ];

  for (const { dir, size } of androidSizes) {
    const resDir = path.join(androidResDir, dir);
    if (fs.existsSync(resDir)) {
      const outPath = path.join(resDir, 'ic_launcher.png');
      await sharp(svgBuffer).resize(size, size).png().toFile(outPath);
      console.log(`Generated Android ${dir}/ic_launcher.png (${size}x${size})`);

      const roundPath = path.join(resDir, 'ic_launcher_round.png');
      // Round icon: clip to circle
      const roundSvg = `<svg width="${size}" height="${size}"><circle cx="${size/2}" cy="${size/2}" r="${size/2}" fill="white"/></svg>`;
      const roundMask = await sharp(Buffer.from(roundSvg)).resize(size, size).png().toBuffer();
      const base = await sharp(svgBuffer).resize(size, size).png().toBuffer();
      await sharp(base)
        .composite([{ input: roundMask, blend: 'dest-in' }])
        .png()
        .toFile(roundPath);
      console.log(`Generated Android ${dir}/ic_launcher_round.png`);
    }
  }

  console.log('\nDone! All icons generated.');
}

main().catch(console.error);
