import sharp from "sharp";
const [,,file,outPrefix,tileH=1700] = process.argv;
const img = sharp(file);
const { width, height } = await img.metadata();
const n = Math.ceil(height / tileH);
for (let i = 0; i < n; i++) {
  const top = i * tileH;
  const h = Math.min(tileH, height - top);
  await sharp(file).extract({ left: 0, top, width, height: h }).resize({ width: 860 }).png().toFile(`${outPrefix}-${i}.png`);
}
console.log(file, width + "x" + height, "->", n, "tiles");
