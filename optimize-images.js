
const sharp = require("sharp");
const path = require("path");

const images = [
  {
    folder: "",
    name: "kevin.webp",
    width: 128,
    height: 128,
    quality: 80
  },
  {
    folder: "successslider",
    name: "2.webp",
    width: 288,
    height: 300,
    quality: 80
  },
  {
    folder: "successslider",
    name: "4.webp",
    width: 288,
    height: 300,
    quality: 80
  },
  {
    folder: "successslider",
    name: "5.webp",
    width: 288,
    height: 300,
    quality: 80
  },
  {
    folder: "",
    name: "hero-section.webp",
    width: 1200,
    height: null,
    quality: 82
  }
];

async function optimizeImages() {
  for (const image of images) {
    const input = path.join(
      __dirname,
      "src/images",
      image.folder,
      image.name
    );

    const output = path.join(
      __dirname,
      "src/images",
      image.folder,
      image.name.replace(".webp", ".optimized.webp")
    );

    let pipeline = sharp(input);

    if (image.height) {
      pipeline = pipeline.resize(
        image.width,
        image.height,
        {
          fit: "inside",
          withoutEnlargement: true
        }
      );
    } else {
      pipeline = pipeline.resize({
        width: image.width,
        withoutEnlargement: true
      });
    }

    await pipeline
      .webp({ quality: image.quality })
      .toFile(output);

    console.log(`Optimized: ${image.name}`);
  }
}

optimizeImages().catch(console.error);
