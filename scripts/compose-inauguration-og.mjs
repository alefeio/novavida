/**
 * Gera public/images/social/inauguracao-2026-og.jpg (1200×630)
 * a partir do banner oficial + logomarca.
 */
import { mkdirSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const banner = join(root, "public/images/home/banner-inauguracao-source.jpg");
const logo = join(root, "public/brand/logo-oficial.png");
const out = join(root, "public/images/social/inauguracao-2026-og.jpg");

const W = 1200;
const H = 630;

mkdirSync(dirname(out), { recursive: true });

const bg = await sharp(banner)
  .resize(W, H, { fit: "cover", position: "centre" })
  .modulate({ brightness: 0.92 })
  .toBuffer();

const panel = await sharp({
  create: {
    width: 560,
    height: 560,
    channels: 4,
    background: { r: 63, g: 67, b: 56, alpha: 0.72 },
  },
})
  .png()
  .toBuffer();

const logoBuf = await sharp(logo)
  .resize({ width: 200, height: 200, fit: "inside", withoutEnlargement: true })
  .png()
  .toBuffer();

const textSvg = Buffer.from(`
<svg width="520" height="340" xmlns="http://www.w3.org/2000/svg">
  <text x="0" y="36" font-family="Georgia, serif" font-size="22" fill="#A8B58A" letter-spacing="2">INAUGURAÇÃO</text>
  <text x="0" y="90" font-family="Georgia, serif" font-size="34" font-weight="600" fill="#F6F2E8">1º Encontro das</text>
  <text x="0" y="132" font-family="Georgia, serif" font-size="34" font-weight="600" fill="#F6F2E8">Famílias com Deus</text>
  <text x="0" y="190" font-family="Arial, sans-serif" font-size="20" fill="#C9A55A">Domingo, 06/12/2026 · 18h</text>
  <text x="0" y="230" font-family="Arial, sans-serif" font-size="18" fill="#F6F2E8">Av. Bernardo Sayão, 4243 A</text>
  <text x="0" y="258" font-family="Arial, sans-serif" font-size="18" fill="#F6F2E8">Belém — PA</text>
  <text x="0" y="310" font-family="Georgia, serif" font-size="18" font-style="italic" fill="#DCCFB8">Você e sua família são bem-vindos!</text>
</svg>
`);

const result = await sharp(bg)
  .composite([
    { input: panel, left: 36, top: 35 },
    { input: logoBuf, left: 72, top: 58 },
    { input: textSvg, left: 72, top: 250 },
  ])
  .jpeg({ quality: 86, mozjpeg: true })
  .toFile(out);

console.log(
  JSON.stringify({
    out,
    width: result.width,
    height: result.height,
    sizeBytes: result.size,
  }),
);
