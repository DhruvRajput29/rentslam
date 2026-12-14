
const sharp = require("sharp");
const path = require("path");

const images = [
  {
    folder: "",
    name: "rental-background.webp",
    quality: 80,
    width: 1800
  },
  {
    folder: "",
    name: "sophia.webp",
    quality: 80,
    width: 308
  },
  {
    folder: "CityComponents",
    name: "Image-5.webp",
    quality: 80,
    width: 544
  },
  {
    folder: "ArticleComponents",
    name: "Image (2).webp",
    quality: 82,
    width: 1245
  },
  {
    folder: "HowitworkdPage",
    name: "Image.webp",
    quality: 80,
    width: 578
  },
  {
    folder: "faqcomponents",
    name: "Frame 427319113.webp",
    quality: 80,
    width: 505
  },
  {
    folder: "CityComponents/firstcomponents",
    name: "Image (3).webp",
    quality: 80,
    width: 573
  },
  {
    folder: "CityComponents",
    name: "Image-4.webp",
    quality: 80,
    width: 565
  },
  {
    folder: "ContactComponents",
    name: "contactbgimg.webp",
    quality: 80,
    width: 505
  },
  {
    folder: "RealestateagentPage",
    name: "Image (1).webp",
    quality: 80,
    width: 573
  }
];

async function optimizeImages() {
  for (const img of images) {
    const input = path.join(
      __dirname, "src/images", img.folder, img.name
    );

    const output = path.join(
      __dirname,
      "src/images",
      img.folder,
      img.name.replace(".webp", ".optimized.webp")
    );

    await sharp(input)
      .resize({
        width: img.width,
        withoutEnlargement: true
      })
      .webp({ quality: img.quality })
      .toFile(output);

    console.log(`Optimized: ${img.name}`);
  }
}

optimizeImages().catch(console.error);
