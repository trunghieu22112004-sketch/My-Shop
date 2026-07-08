export const CATEGORIES = [
  { id: "all", name: "Tất cả" },
  { id: "phone", name: "Điện thoại" },
  { id: "laptop", name: "Laptop" },
  { id: "accessory", name: "Phụ kiện" },
  { id: "watch", name: "Đồng hồ" },
  { id: "audio", name: "Âm thanh" },
];

export const BRANDS = ["Apple", "Samsung", "Xiaomi", "ASUS", "Dell", "Sony", "Logitech"];

export const STORAGE_OPTIONS = ["128GB", "256GB", "512GB"];
export const COLOR_OPTIONS = ["#1a1a1e", "#c9c9cf", "#e8e8ec", "#3a5aa0"];

export const PRODUCTS = [
  // Phones
  { id: 1, name: "iPhone 15 128GB", price: 19990000, oldPrice: 22990000, discount: 13, rating: 4.8, reviews: 128, category: "phone", brand: "Apple", color: "#e8e8ec", sold: 980 },
  { id: 5, name: "Samsung Galaxy S24", price: 17990000, oldPrice: null, discount: 0, rating: 4.5, reviews: 96, category: "phone", brand: "Samsung", color: "#4a4e57", sold: 610 },
  { id: 6, name: "Xiaomi Redmi Note 13", price: 4290000, oldPrice: null, discount: 0, rating: 4.4, reviews: 112, category: "phone", brand: "Xiaomi", color: "#1e6fd9", sold: 890 },
  { id: 10, name: "ASUS ROG Phone 8", price: 22990000, oldPrice: null, discount: 0, rating: 4.7, reviews: 58, category: "phone", brand: "ASUS", color: "#101114", sold: 88 },
  { id: 13, name: "iPhone 15 Pro Max 256GB", price: 33990000, oldPrice: 36990000, discount: 8, rating: 4.9, reviews: 210, category: "phone", brand: "Apple", color: "#3b3b40", sold: 742 },
  { id: 14, name: "iPhone 14 128GB", price: 15990000, oldPrice: 18990000, discount: 16, rating: 4.7, reviews: 340, category: "phone", brand: "Apple", color: "#c94f4f", sold: 1320 },
  { id: 15, name: "Samsung Galaxy S24 Ultra", price: 29990000, oldPrice: null, discount: 0, rating: 4.8, reviews: 154, category: "phone", brand: "Samsung", color: "#26282c", sold: 405 },
  { id: 16, name: "Samsung Galaxy A55", price: 8990000, oldPrice: 9990000, discount: 10, rating: 4.3, reviews: 187, category: "phone", brand: "Samsung", color: "#5b7fb5", sold: 720 },
  { id: 17, name: "Xiaomi 14", price: 15990000, oldPrice: null, discount: 0, rating: 4.6, reviews: 76, category: "phone", brand: "Xiaomi", color: "#2f2f33", sold: 260 },
  { id: 18, name: "Xiaomi Poco X6 Pro", price: 6990000, oldPrice: 7990000, discount: 13, rating: 4.4, reviews: 143, category: "phone", brand: "Xiaomi", color: "#e8b23a", sold: 480 },

  // Laptops
  { id: 2, name: "MacBook Air M2 256GB", price: 24990000, oldPrice: null, discount: 0, rating: 4.9, reviews: 95, category: "laptop", brand: "Apple", color: "#c9c9cf", sold: 540 },
  { id: 9, name: "Dell XPS 13", price: 28990000, oldPrice: 31990000, discount: 9, rating: 4.5, reviews: 44, category: "laptop", brand: "Dell", color: "#8b8f96", sold: 120 },
  { id: 19, name: "MacBook Pro 14 M3", price: 42990000, oldPrice: null, discount: 0, rating: 4.9, reviews: 88, category: "laptop", brand: "Apple", color: "#33363c", sold: 210 },
  { id: 20, name: "ASUS Zenbook 14 OLED", price: 21990000, oldPrice: 24990000, discount: 12, rating: 4.6, reviews: 67, category: "laptop", brand: "ASUS", color: "#1c1c1f", sold: 155 },
  { id: 21, name: "ASUS ROG Zephyrus G14", price: 39990000, oldPrice: null, discount: 0, rating: 4.7, reviews: 52, category: "laptop", brand: "ASUS", color: "#e5e5e8", sold: 96 },
  { id: 22, name: "Dell Inspiron 15", price: 14990000, oldPrice: 16990000, discount: 12, rating: 4.2, reviews: 130, category: "laptop", brand: "Dell", color: "#9a9ea4", sold: 340 },

  // Accessories
  { id: 7, name: "Logitech MX Master 3S", price: 3290000, oldPrice: null, discount: 0, rating: 4.6, reviews: 91, category: "accessory", brand: "Logitech", color: "#26282c", sold: 205 },
  { id: 23, name: "Logitech MX Keys", price: 2490000, oldPrice: null, discount: 0, rating: 4.7, reviews: 74, category: "accessory", brand: "Logitech", color: "#2e2f33", sold: 168 },
  { id: 24, name: "Logitech G Pro X Superlight", price: 2890000, oldPrice: 3290000, discount: 12, rating: 4.8, reviews: 203, category: "accessory", brand: "Logitech", color: "#101114", sold: 512 },
  { id: 25, name: "Apple Magic Keyboard", price: 3190000, oldPrice: null, discount: 0, rating: 4.5, reviews: 41, category: "accessory", brand: "Apple", color: "#e8e8ec", sold: 88 },
  { id: 26, name: "Samsung 25W Fast Charger", price: 490000, oldPrice: 590000, discount: 17, rating: 4.3, reviews: 320, category: "accessory", brand: "Samsung", color: "#3a3a40", sold: 1450 },
  { id: 27, name: "Xiaomi Power Bank 20000mAh", price: 690000, oldPrice: null, discount: 0, rating: 4.4, reviews: 267, category: "accessory", brand: "Xiaomi", color: "#e8e8ec", sold: 980 },

  // Watches
  { id: 4, name: "Apple Watch Series 9", price: 10490000, oldPrice: null, discount: 0, rating: 4.6, reviews: 74, category: "watch", brand: "Apple", color: "#3a3a40", sold: 322 },
  { id: 11, name: "Samsung Galaxy Watch 6", price: 7490000, oldPrice: null, discount: 0, rating: 4.4, reviews: 63, category: "watch", brand: "Samsung", color: "#33363c", sold: 176 },
  { id: 28, name: "Apple Watch SE", price: 6990000, oldPrice: 7990000, discount: 13, rating: 4.5, reviews: 118, category: "watch", brand: "Apple", color: "#c9c9cf", sold: 402 },
  { id: 29, name: "Apple Watch Ultra 2", price: 21990000, oldPrice: null, discount: 0, rating: 4.8, reviews: 56, category: "watch", brand: "Apple", color: "#101114", sold: 94 },
  { id: 30, name: "Xiaomi Watch S3", price: 2990000, oldPrice: 3490000, discount: 14, rating: 4.2, reviews: 89, category: "watch", brand: "Xiaomi", color: "#4a4e57", sold: 210 },

  // Audio
  { id: 3, name: "Sony WH-1000XM5", price: 6990000, oldPrice: null, discount: 0, rating: 4.7, reviews: 68, category: "audio", brand: "Sony", color: "#2b2b31", sold: 410 },
  { id: 8, name: "AirPods Pro 2", price: 3490000, oldPrice: null, discount: 0, rating: 4.8, reviews: 98, category: "audio", brand: "Apple", color: "#f0f0f2", sold: 1240 },
  { id: 12, name: "Sony WF-1000XM5", price: 5490000, oldPrice: 6290000, discount: 12, rating: 4.6, reviews: 82, category: "audio", brand: "Sony", color: "#e9e9ec", sold: 301 },
  { id: 31, name: "AirPods 4", price: 2790000, oldPrice: null, discount: 0, rating: 4.6, reviews: 175, category: "audio", brand: "Apple", color: "#e8e8ec", sold: 890 },
  { id: 32, name: "Sony SRS-XB13 Loa Bluetooth", price: 1290000, oldPrice: 1590000, discount: 19, rating: 4.3, reviews: 234, category: "audio", brand: "Sony", color: "#26282c", sold: 630 },
  { id: 33, name: "Logitech Z407 Loa vi tính", price: 1890000, oldPrice: null, discount: 0, rating: 4.4, reviews: 61, category: "audio", brand: "Logitech", color: "#3a3a40", sold: 145 },
  { id: 34, name: "Xiaomi Buds 4 Pro", price: 1990000, oldPrice: 2390000, discount: 17, rating: 4.3, reviews: 156, category: "audio", brand: "Xiaomi", color: "#e8e8ec", sold: 520 },
];