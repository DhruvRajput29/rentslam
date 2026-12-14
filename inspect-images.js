
const sharp = require("sharp");
const fs = require("fs");
const path = require("path");

const root = path.join(__dirname, "src/images");

async function inspect(folder) {
  const entries = fs.readdirSync(folder, {
    withFileTypes: true
  });

  for (const entry of entries) {
    const fullPath = path.join(folder, entry.name);

    if (entry.isDirectory()) {
      await inspect(fullPath);
      continue;
    }

    if (
      !entry.name.endsWith(".webp") ||
      entry.name.includes(".optimized.")
    ) {
      continue;
    }

    const metadata = await sharp(fullPath).metadata();

    console.log({
      image: path.relative(root, fullPath),
      width: metadata.width,
      height: metadata.height,
      sizeKB: (fs.statSync(fullPath).size / 1024).toFixed(2)
    });
  }
}

inspect(root).catch(console.error);
