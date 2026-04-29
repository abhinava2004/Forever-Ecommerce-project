import mongoose from 'mongoose';
import dotenv from 'dotenv';
import Product from '../models/Product.js';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

dotenv.config();

// Read products from assets file
const assetsPath = join(__dirname, '..', '..', 'frontend', 'src', 'assets', 'assets.js');
const assetsContent = readFileSync(assetsPath, 'utf-8');

// Extract products array using regex
const productsMatch = assetsContent.match(/export const products = \[([\s\S]*?)\n\]/);
if (!productsMatch) {
  console.error('❌ Could not find products array in assets.js');
  process.exit(1);
}

// Parse products - this is a simplified approach
// For a full solution, you'd need a proper parser, but we'll use a workaround
console.log('📦 Reading products from assets file...');

// Manual extraction of all 52 products with proper image paths
// Converting React imports to string paths
const allProducts = [
  { name: "Women Round Neck Cotton Top", price: 100, image: ["/src/assets/p_img1.png"], category: "Women", subCategory: "Topwear", sizes: ["S", "M", "L"], bestseller: true, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 200, image: ["/src/assets/p_img2_1.png", "/src/assets/p_img2_2.png", "/src/assets/p_img2_3.png", "/src/assets/p_img2_4.png"], category: "Men", subCategory: "Topwear", sizes: ["M", "L", "XL"], bestseller: true, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Girls Round Neck Cotton Top", price: 220, image: ["/src/assets/p_img3.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "L", "XL"], bestseller: true, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 110, image: ["/src/assets/p_img4.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "XXL"], bestseller: true, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Round Neck Cotton Top", price: 130, image: ["/src/assets/p_img5.png"], category: "Women", subCategory: "Topwear", sizes: ["M", "L", "XL"], bestseller: true, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Girls Round Neck Cotton Top", price: 140, image: ["/src/assets/p_img6.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "L", "XL"], bestseller: true, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Tapered Fit Flat-Front Trousers", price: 190, image: ["/src/assets/p_img7.png"], category: "Men", subCategory: "Bottomwear", sizes: ["S", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 140, image: ["/src/assets/p_img8.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Girls Round Neck Cotton Top", price: 100, image: ["/src/assets/p_img9.png"], category: "Kids", subCategory: "Topwear", sizes: ["M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Tapered Fit Flat-Front Trousers", price: 110, image: ["/src/assets/p_img10.png"], category: "Men", subCategory: "Bottomwear", sizes: ["S", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 120, image: ["/src/assets/p_img11.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "L"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 150, image: ["/src/assets/p_img12.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Round Neck Cotton Top", price: 130, image: ["/src/assets/p_img13.png"], category: "Women", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Boy Round Neck Pure Cotton T-shirt", price: 160, image: ["/src/assets/p_img14.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Tapered Fit Flat-Front Trousers", price: 140, image: ["/src/assets/p_img15.png"], category: "Men", subCategory: "Bottomwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Girls Round Neck Cotton Top", price: 170, image: ["/src/assets/p_img16.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Tapered Fit Flat-Front Trousers", price: 150, image: ["/src/assets/p_img17.png"], category: "Men", subCategory: "Bottomwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Boy Round Neck Pure Cotton T-shirt", price: 180, image: ["/src/assets/p_img18.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Boy Round Neck Pure Cotton T-shirt", price: 160, image: ["/src/assets/p_img19.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Palazzo Pants with Waist Belt", price: 190, image: ["/src/assets/p_img20.png"], category: "Women", subCategory: "Bottomwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Zip-Front Relaxed Fit Jacket", price: 170, image: ["/src/assets/p_img21.png"], category: "Women", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Palazzo Pants with Waist Belt", price: 200, image: ["/src/assets/p_img22.png"], category: "Women", subCategory: "Bottomwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Boy Round Neck Pure Cotton T-shirt", price: 180, image: ["/src/assets/p_img23.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Boy Round Neck Pure Cotton T-shirt", price: 210, image: ["/src/assets/p_img24.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Girls Round Neck Cotton Top", price: 190, image: ["/src/assets/p_img25.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Zip-Front Relaxed Fit Jacket", price: 220, image: ["/src/assets/p_img26.png"], category: "Women", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Girls Round Neck Cotton Top", price: 200, image: ["/src/assets/p_img27.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Slim Fit Relaxed Denim Jacket", price: 230, image: ["/src/assets/p_img28.png"], category: "Men", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Round Neck Cotton Top", price: 210, image: ["/src/assets/p_img29.png"], category: "Women", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Girls Round Neck Cotton Top", price: 240, image: ["/src/assets/p_img30.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 220, image: ["/src/assets/p_img31.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 250, image: ["/src/assets/p_img32.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Girls Round Neck Cotton Top", price: 230, image: ["/src/assets/p_img33.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Round Neck Cotton Top", price: 260, image: ["/src/assets/p_img34.png"], category: "Women", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Zip-Front Relaxed Fit Jacket", price: 240, image: ["/src/assets/p_img35.png"], category: "Women", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Zip-Front Relaxed Fit Jacket", price: 270, image: ["/src/assets/p_img36.png"], category: "Women", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Round Neck Cotton Top", price: 250, image: ["/src/assets/p_img37.png"], category: "Women", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 280, image: ["/src/assets/p_img38.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Printed Plain Cotton Shirt", price: 260, image: ["/src/assets/p_img39.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Slim Fit Relaxed Denim Jacket", price: 290, image: ["/src/assets/p_img40.png"], category: "Men", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Round Neck Pure Cotton T-shirt", price: 270, image: ["/src/assets/p_img41.png"], category: "Men", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Boy Round Neck Pure Cotton T-shirt", price: 300, image: ["/src/assets/p_img42.png"], category: "Kids", subCategory: "Topwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Kid Tapered Slim Fit Trouser", price: 280, image: ["/src/assets/p_img43.png"], category: "Kids", subCategory: "Bottomwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Zip-Front Relaxed Fit Jacket", price: 310, image: ["/src/assets/p_img44.png"], category: "Women", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Slim Fit Relaxed Denim Jacket", price: 290, image: ["/src/assets/p_img45.png"], category: "Men", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Slim Fit Relaxed Denim Jacket", price: 320, image: ["/src/assets/p_img46.png"], category: "Men", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Kid Tapered Slim Fit Trouser", price: 300, image: ["/src/assets/p_img47.png"], category: "Kids", subCategory: "Bottomwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Slim Fit Relaxed Denim Jacket", price: 330, image: ["/src/assets/p_img48.png"], category: "Men", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Kid Tapered Slim Fit Trouser", price: 310, image: ["/src/assets/p_img49.png"], category: "Kids", subCategory: "Bottomwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Kid Tapered Slim Fit Trouser", price: 340, image: ["/src/assets/p_img50.png"], category: "Kids", subCategory: "Bottomwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Women Zip-Front Relaxed Fit Jacket", price: 320, image: ["/src/assets/p_img51.png"], category: "Women", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." },
  { name: "Men Slim Fit Relaxed Denim Jacket", price: 350, image: ["/src/assets/p_img52.png"], category: "Men", subCategory: "Winterwear", sizes: ["S", "M", "L", "XL"], bestseller: false, description: "A lightweight, usually knitted, pullover shirt, close-fitting and with a round neckline and short sleeves, worn as an undershirt or outer garment." }
];

// Connect to MongoDB
const MONGODB_URI = process.env.MONGODB_URI;

if (!MONGODB_URI) {
  console.error('❌ MONGODB_URI is required in .env file');
  process.exit(1);
}

console.log('🔌 Connecting to MongoDB...');

mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 10000,
})
  .then(async () => {
    console.log('✅ Connected to MongoDB');
    
    try {
      // Clear existing products
      const deleted = await Product.deleteMany({});
      console.log(`🗑️  Cleared ${deleted.deletedCount} existing products`);
      
      // Insert all products
      const insertedProducts = await Product.insertMany(allProducts);
      console.log(`✅ Inserted ${insertedProducts.length} products`);
      
      // Show summary
      const totalProducts = await Product.countDocuments();
      const bestsellers = await Product.countDocuments({ bestseller: true });
      const categories = await Product.distinct('category');
      console.log(`\n📊 Database Summary:`);
      console.log(`   Total Products: ${totalProducts}`);
      console.log(`   Bestsellers: ${bestsellers}`);
      console.log(`   Categories: ${categories.join(', ')}`);
      
      console.log('\n✅ All products seeded successfully!');
      console.log('🎉 You can now view products in MongoDB!');
    } catch (error) {
      console.error('❌ Error seeding database:', error.message);
      console.error(error);
    }
    
    mongoose.connection.close();
    process.exit(0);
  })
  .catch((error) => {
    console.error('❌ MongoDB connection error:', error.message);
    process.exit(1);
  });



