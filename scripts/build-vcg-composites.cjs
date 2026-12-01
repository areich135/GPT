// Run with sharp installed to build the technical images from the original photos.
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const products = vm.runInNewContext(fs.readFileSync(path.join(root, 'data.js'), 'utf8') + ';PRODUCT_DATA');
const sources = new Set(products.flatMap(product => product.variants.map(variant => variant.image)));
const output = path.join(root, 'assets/technical-composites');

async function embed(file) {
  const png = await sharp(path.join(root, file)).png().toBuffer();
  return 'data:image/png;base64,' + png.toString('base64');
}

async function build() {
  const floor = await embed('assets/vcg-slide2.png');
  fs.mkdirSync(output, { recursive: true });

  for (const source of sources) {
    const front = await embed(source);
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink" width="510" height="489" viewBox="0 0 510 489">
      <defs><clipPath id="floor"><circle cx="376" cy="324" r="112"/></clipPath></defs>
      <rect width="510" height="489" fill="white"/>
      <image xlink:href="${front}" x="-58" y="-18" width="445" height="445"/>
      <circle cx="376" cy="324" r="112" fill="white"/>
      <g clip-path="url(#floor)"><image xlink:href="${floor}" x="212" y="185" width="328" height="328"/></g>
      <circle cx="376" cy="324" r="112" fill="none" stroke="#084686" stroke-width="5"/>
      <circle cx="475" cy="227" r="14" fill="#0e2858" stroke="#df359b" stroke-width="3"/>
      <text x="475" y="233" fill="white" font-family="Arial,sans-serif" font-size="17" font-weight="bold" text-anchor="middle">1</text>
    </svg>`;
    await sharp(Buffer.from(svg)).webp({ quality: 92 }).toFile(path.join(output, path.parse(source).name + '.webp'));
  }
  console.log(`${sources.size} VCG technical images built from original photos`);
}

build().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
