/**
 * Generuje favicony w public/ z assets/get3d_favicon.svg (npm run build:favicons).
 */
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";
import sharp from "sharp";
import toIco from "to-ico";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const srcSvg = path.join(root, "assets", "get3d_favicon.svg");
const outDir = path.join(root, "public");

const sizes = [
  { name: "favicon-16x16.png", size: 16 },
  { name: "favicon-32x32.png", size: 32 },
  { name: "apple-touch-icon.png", size: 180 },
  { name: "icon-192.png", size: 192 },
  { name: "icon-512.png", size: 512 },
];

async function pngBuffer(size) {
  return sharp(fs.readFileSync(srcSvg))
    .resize(size, size, { fit: "contain", background: { r: 255, g: 255, b: 255, alpha: 0 } })
    .png()
    .toBuffer();
}

async function main() {
  if (!fs.existsSync(srcSvg)) {
    throw new Error(`Brak pliku: ${srcSvg}`);
  }

  fs.mkdirSync(outDir, { recursive: true });

  const faviconSvg = fs.readFileSync(srcSvg, "utf8");
  const svgOut =
    faviconSvg.includes('role="img"')
      ? faviconSvg
      : faviconSvg.replace(/<svg/, '<svg role="img" aria-label="get3D"');
  fs.writeFileSync(path.join(outDir, "favicon.svg"), svgOut);

  const icoBuffers = [];
  for (const { name, size } of sizes) {
    const buf = await pngBuffer(size);
    fs.writeFileSync(path.join(outDir, name), buf);
    if (size === 16 || size === 32) icoBuffers.push(buf);
  }

  fs.writeFileSync(path.join(outDir, "favicon.ico"), await toIco(icoBuffers));

  console.log("Favicony zapisane w public/");
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});