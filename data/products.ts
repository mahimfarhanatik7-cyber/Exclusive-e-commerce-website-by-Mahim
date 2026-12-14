export type Product = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  discount?: number;
  isNew?: boolean;
  rating: number;
  reviews: number;
  /** সাইডবার ও Browse By Category দুটোর slug */
  categories: string[];
  image: string;
  /** Figma-তে ২৭০px প্রস্থের কার্ডে ছবিটা যত বড় বসানো: [প্রস্থ, উচ্চতা] */
  imageSize: [number, number];
  /** কার্ডের মাঝ থেকে ছবির মাঝ কত px ওপরে (-) বা নিচে (+) */
  imageOffsetY?: number;
  colors?: string[];
  flashSale?: boolean;
};

export const products: Product[] = [
  {
    id: "havit-hv-g92-gamepad",
    name: "HAVIT HV-G92 Gamepad",
    price: 120,
    oldPrice: 160,
    discount: 40,
    rating: 5,
    reviews: 88,
    categories: ["electronics", "gaming"],
    image: "/images/products/havit-gamepad.png",
    imageSize: [179, 179],
    imageOffsetY: -14,
    flashSale: true,
  },
  {
    id: "ak-900-wired-keyboard",
    name: "AK-900 Wired Keyboard",
    price: 960,
    oldPrice: 1160,
    discount: 35,
    rating: 4,
    reviews: 75,
    categories: ["electronics", "computers"],
    image: "/images/products/ak900-keyboard.png",
    imageSize: [211, 212],
    imageOffsetY: -27,
    flashSale: true,
  },
  {
    id: "ips-lcd-gaming-monitor",
    name: "IPS LCD Gaming Monitor",
    price: 370,
    oldPrice: 400,
    discount: 30,
    rating: 5,
    reviews: 99,
    categories: ["electronics", "computers"],
    image: "/images/products/ips-lcd-monitor.png",
    imageSize: [211, 210],
    flashSale: true,
  },
  {
    id: "s-series-comfort-chair",
    name: "S-Series Comfort Chair",
    price: 375,
    oldPrice: 400,
    discount: 25,
    rating: 4.5,
    reviews: 99,
    categories: ["home-lifestyle"],
    image: "/images/products/s-series-chair.png",
    imageSize: [172, 215],
    imageOffsetY: -3,
    flashSale: true,
  },
  {
    id: "the-north-coat",
    name: "The north coat",
    price: 260,
    oldPrice: 360,
    discount: 28,
    rating: 5,
    reviews: 65,
    categories: ["womens-fashion"],
    image: "/images/products/the-north-coat.png",
    imageSize: [170, 170],
    imageOffsetY: 4,
    flashSale: true,
  },
  {
    id: "gucci-duffle-bag",
    name: "Gucci duffle bag",
    price: 960,
    oldPrice: 1160,
    discount: 17,
    rating: 4.5,
    reviews: 65,
    categories: ["womens-fashion"],
    image: "/images/products/gucci-duffle-bag.png",
    imageSize: [190, 190],
    imageOffsetY: 1,
    flashSale: true,
  },
  {
    id: "rgb-liquid-cpu-cooler",
    name: "RGB liquid CPU Cooler",
    price: 160,
    oldPrice: 170,
    discount: 6,
    rating: 4.5,
    reviews: 65,
    categories: ["electronics", "computers"],
    image: "/images/products/rgb-liquid-cooler.png",
    imageSize: [220, 221],
    imageOffsetY: -1,
    flashSale: true,
  },
  {
    id: "small-bookself",
    name: "Small BookSelf",
    price: 360,
    rating: 5,
    reviews: 65,
    categories: ["home-lifestyle"],
    image: "/images/products/small-bookshelf.png",
    imageSize: [312, 207],
  },
  {
    id: "breed-dry-dog-food",
    name: "Breed Dry Dog Food",
    price: 100,
    rating: 3,
    reviews: 35,
    categories: ["groceries-pets"],
    image: "/images/products/breed-dry-dog-food.png",
    imageSize: [120, 184],
    imageOffsetY: 1,
  },
  {
    id: "canon-eos-dslr-camera",
    name: "CANON EOS DSLR Camera",
    price: 360,
    rating: 4,
    reviews: 95,
    categories: ["electronics", "camera"],
    image: "/images/products/canon-camera.png",
    imageSize: [191, 190],
    imageOffsetY: -20,
  },
  {
    id: "asus-fhd-gaming-laptop",
    name: "ASUS FHD Gaming Laptop",
    price: 700,
    rating: 5,
    reviews: 325,
    categories: ["electronics", "computers"],
    image: "/images/products/asus-gaming-laptop.png",
    imageSize: [249, 249],
    imageOffsetY: 2,
  },
  {
    id: "curology-product-set",
    name: "Curology Product Set",
    price: 500,
    rating: 4,
    reviews: 145,
    categories: ["health-beauty"],
    image: "/images/products/curology-product-set.png",
    imageSize: [220, 318],
    imageOffsetY: -59,
  },
  {
    id: "kids-electric-car",
    name: "Kids Electric Car",
    price: 960,
    isNew: true,
    rating: 5,
    reviews: 65,
    categories: ["babys-toys"],
    image: "/images/products/kids-electric-car.png",
    imageSize: [184, 182],
    imageOffsetY: 3,
    colors: ["#fb1314", "#db4444"],
  },
  {
    id: "jr-zoom-soccer-cleats",
    name: "Jr. Zoom Soccer Cleats",
    price: 1160,
    rating: 5,
    reviews: 35,
    categories: ["sports-outdoor"],
    image: "/images/products/jr-zoom-soccer-cleats.png",
    imageSize: [240, 240],
    imageOffsetY: -8,
    colors: ["#eeff61", "#db4444"],
  },
  {
    id: "gp11-shooter-usb-gamepad",
    name: "GP11 Shooter USB Gamepad",
    price: 660,
    isNew: true,
    rating: 4.5,
    reviews: 55,
    categories: ["electronics", "gaming"],
    image: "/images/products/gp11-shooter-gamepad.png",
    imageSize: [386, 217],
    imageOffsetY: -9,
    colors: ["#000000", "#db4444"],
  },
  {
    id: "quilted-satin-jacket",
    name: "Quilted Satin Jacket",
    price: 660,
    rating: 4.5,
    reviews: 55,
    categories: ["mens-fashion"],
    image: "/images/products/quilted-satin-jacket.png",
    imageSize: [243, 243],
    colors: ["#184a48", "#db4444"],
  },
    {
    id: "havic-hv-g-92-gamepad",
    name: "Havic HV G-92 Gamepad",
    price: 192,
    rating: 4,
    reviews: 150,
    categories: ["electronics", "gaming"],
    image: "/images/product-details/gamepad-1.png",
    imageSize: [211, 158],
    colors: ["#a0bce0", "#e07575"],
  },
];

export const getProduct = (id: string) => products.find((p) => p.id === id);

export const flashSaleProducts = products.filter((p) => p.flashSale);

const bestSellingIds = [
  "the-north-coat",
  "gucci-duffle-bag",
  "rgb-liquid-cpu-cooler",
  "small-bookself",
];

export const bestSellingProducts = products.filter((p) =>
  bestSellingIds.includes(p.id),
);

/** Explore Our Products: Figma-র ৮টা প্রথমে (সারি ধরে), বাকিগুলো পরের পেজে */
const exploreFirstIds = [
  "breed-dry-dog-food",
  "canon-eos-dslr-camera",
  "asus-fhd-gaming-laptop",
  "curology-product-set",
  "kids-electric-car",
  "jr-zoom-soccer-cleats",
  "gp11-shooter-usb-gamepad",
  "quilted-satin-jacket",
];

export const exploreProducts = [
  ...products.filter((p) => exploreFirstIds.includes(p.id)),
  ...products.filter((p) => !exploreFirstIds.includes(p.id)),
];

/** "Shop by Color" ফিল্টারের জন্য রঙের ট্যাগ */
export const colorTags: Record<string, string[]> = {
  "havit-hv-g92-gamepad": ["red", "black"],
  "ak-900-wired-keyboard": ["black"],
  "ips-lcd-gaming-monitor": ["black", "red"],
  "the-north-coat": ["red"],
  "rgb-liquid-cpu-cooler": ["black"],
  "canon-eos-dslr-camera": ["black"],
  "asus-fhd-gaming-laptop": ["black"],
  "kids-electric-car": ["red"],
  "jr-zoom-soccer-cleats": ["green"],
  "gp11-shooter-usb-gamepad": ["black"],
  "quilted-satin-jacket": ["green"],
};


/** Product Details: ছবির গ্যালারি (প্রথমটা বড় ছবি হিসেবে খোলে) */
export const gallery: Record<string, string[]> = {
  "havic-hv-g-92-gamepad": [
    "/images/product-details/gamepad-1.png",
    "/images/product-details/gamepad-2.png",
    "/images/product-details/gamepad-3.png",
    "/images/product-details/gamepad-4.png",
    "/images/product-details/gamepad-5.png",
  ],
};

/** Product Details: সাইজ বাছাই (শুধু যেসব প্রোডাক্টে লাগে) */
export const sizeOptions: Record<string, string[]> = {
  "havic-hv-g-92-gamepad": ["XS", "S", "M", "L", "XL"],
  "the-north-coat": ["XS", "S", "M", "L", "XL"],
  "quilted-satin-jacket": ["XS", "S", "M", "L", "XL"],
  "jr-zoom-soccer-cleats": ["S", "M", "L", "XL"],
};

/** Product Details: বর্ণনা (না থাকলে একটা সাধারণ লেখা দেখাবে) */
export const descriptions: Record<string, string> = {
  "havic-hv-g-92-gamepad":
    "PlayStation 5 Controller Skin High quality vinyl with air channel adhesive for easy bubble free install & mess free removal Pressure sensitive.",
};



















