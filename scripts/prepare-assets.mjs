/**
 * One-off asset pipeline: normalises source photography into /public/images
 * and derives the transparent + inverted logo marks from the supplied artwork.
 *
 *   node scripts/prepare-assets.mjs <raw-assets-dir>
 */
import sharp from "sharp";
import fs from "node:fs/promises";
import path from "node:path";

const RAW = process.argv[2];
const OUT = path.join(process.cwd(), "public", "images");

const STOCK = {
  st04: "hero-stable-aisle",
  st05: "horse-field",
  st02: "horse-trot",
  st06: "stall-grey",
  st07: "aisle-warm",
  st08: "stalls-brick",
  st09: "two-horses",
  st10: "barn-doorway",
  st11: "chestnut-detail",
  st12: "groom-horse",
  st13: "chestnut-portrait",
  st14: "stable-life",
  st15: "golden-forest",
  st16: "trainer",
  st17: "white-portrait",
  st18: "horse-fence",
  st19: "nameplate",
  st20: "teal-horse",
  st21: "mane",
  st22: "grandstand",
  st23: "arena-grey",
  st24: "arena-rider",
  st03: "barn-exterior",
  st01: "stalls-white",
};

const FARM = {
  fb01: "farm-arena",
  fb11: "farm-house",
  fb02: "farm-orchard",
  fb03: "farm-lapa",
  fb04: "farm-pool",
  fb05: "farm-bath-1",
  fb06: "farm-bed-1",
  fb07: "farm-bath-2",
  fb08: "farm-closet",
  fb09: "farm-lounge-1",
  fb10: "farm-bed-2",
  fb12: "farm-garage",
  fb13: "farm-office-1",
  fb14: "farm-office-2",
  fb15: "farm-lounge-2",
};

async function convert(src, name, maxWidth) {
  const buf = await sharp(src)
    .rotate()
    .resize({ width: maxWidth, withoutEnlargement: true })
    .jpeg({ quality: 82, mozjpeg: true })
    .toBuffer();
  await fs.writeFile(path.join(OUT, `${name}.jpg`), buf);
  return name;
}

/** Knock the paper-white background out of the logo and recolour the ink. */
async function logoMark(src, out, ink) {
  const { data, info } = await sharp(src)
    .resize({ width: 1200 })
    .ensureAlpha()
    .raw()
    .toBuffer({ resolveWithObject: true });

  for (let i = 0; i < data.length; i += info.channels) {
    const lum = 0.299 * data[i] + 0.587 * data[i + 1] + 0.114 * data[i + 2];
    // Fully opaque ink below 120, fully transparent paper above 225.
    const alpha = Math.round(255 * Math.min(1, Math.max(0, (225 - lum) / 105)));
    data[i] = ink[0];
    data[i + 1] = ink[1];
    data[i + 2] = ink[2];
    data[i + 3] = alpha;
  }

  await sharp(data, { raw: { width: info.width, height: info.height, channels: info.channels } })
    .png()
    .toFile(path.join(OUT, out));
}

await fs.mkdir(OUT, { recursive: true });

for (const [key, name] of Object.entries(STOCK)) {
  await convert(path.join(RAW, "stock", `${key}.jpg`), name, 2400);
}
for (const [key, name] of Object.entries(FARM)) {
  await convert(path.join(RAW, `${key}.jpg`), name, 2000);
}

const logoSrc = path.join(RAW, "logo.jpeg");
await sharp(logoSrc).resize({ width: 1200 }).png().toFile(path.join(OUT, "logo-full.png"));
await logoMark(logoSrc, "logo-plum.png", [68, 28, 52]);
await logoMark(logoSrc, "logo-cream.png", [245, 240, 232]);

// Favicon / social card source
await sharp(logoSrc).resize(512, 512, { fit: "cover" }).png().toFile(path.join(OUT, "logo-square.png"));

console.log("assets ready:", (await fs.readdir(OUT)).length, "files");
