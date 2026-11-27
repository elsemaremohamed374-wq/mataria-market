/* =========================================
   MATARIA MARKET
   MULTI-VENDOR MARKETPLACE
   PRODUCTS DATABASE - VERSION 2.0
========================================= */


/* =========================================
   1. أقسام سوق ماتاريا الموحدة
========================================= */

const ED_CATEGORIES = [
  { id: "fashion", name: "ملابس وأحذية", icon: "👕" },
  { id: "home", name: "أثاث المنزل", icon: "🛋️" },
  { id: "electronics", name: "هواتف وأجهزة", icon: "📱" },
  { id: "appliances", name: "أجهزة كهربائية", icon: "📺" },
  { id: "kitchen", name: "أدوات منزلية ومطبخ", icon: "🍳" },
  { id: "baby", name: "مستلزمات الأطفال", icon: "🧸" },
  { id: "beauty", name: "جمال وعناية", icon: "💄" },
  { id: "cars", name: "سيارات وقطع غيار", icon: "🚗" },
  { id: "tools", name: "عدد ومعدات", icon: "🛠️" },
  { id: "fruits", name: "فواكه وخضروات", icon: "🍎" },
  { id: "fish", name: "أسماك ومجمدات", icon: "🐟" }
];


/* =========================================
   2. قاعدة بيانات المنتجات التجريبية
========================================= */

const ED_PRODUCTS = [

  {
    id: "product-001",
    name: "سماعة بلوتوث لاسلكية",
    price: 350,
    oldPrice: 450,
    category: "electronics",
    description: "سماعة بلوتوث لاسلكية للاستخدام اليومي.",
    images: [],
    sellerId: "seller-001",
    storeName: "متجر التكنولوجيا",
    sellerArea: "المطرية",
    rating: 0,
    reviewsCount: 0,
    stock: 10,
    status: "demo"
  },

  {
    id: "product-002",
    name: "ساعة يد رجالي",
    price: 500,
    oldPrice: 650,
    category: "fashion",
    description: "ساعة يد بتصميم أنيق.",
    images: [],
    sellerId: "seller-002",
    storeName: "أناقة ستور",
    sellerArea: "المنزلة",
    rating: 0,
    reviewsCount: 0,
    stock: 5,
    status: "demo"
  },

  {
    id: "product-003",
    name: "مصباح إضاءة منزلي",
    price: 180,
    oldPrice: 220,
    category: "home",
    description: "مصباح مناسب للاستخدام المنزلي.",
    images: [],
    sellerId: "seller-003",
    storeName: "بيت العيلة",
    sellerArea: "المنصورة",
    rating: 0,
    reviewsCount: 0,
    stock: 15,
    status: "demo"
  }

];


/* =========================================
   3. بيانات المتاجر التجريبية
========================================= */

const ED_STORES = [

  {
    id: "seller-001",
    name: "متجر التكنولوجيا",
    area: "المطرية",
    description: "متجر متخصص في الإلكترونيات.",
    logo: "",
    rating: 0,
    status: "demo"
  },

  {
    id: "seller-002",
    name: "أناقة ستور",
    area: "المنزلة",
    description: "متجر للملابس والإكسسوارات.",
    logo: "",
    rating: 0,
    status: "demo"
  },

  {
    id: "seller-003",
    name: "بيت العيلة",
    area: "المنصورة",
    description: "منتجات وأدوات منزلية.",
    logo: "",
    rating: 0,
    status: "demo"
  }

];


/* =========================================
   4. البحث عن منتج باستخدام رقمه
========================================= */

function ED_getProduct(productId) {
  return ED_PRODUCTS.find(
    product => product.id === productId
  ) || null;
}


/* =========================================
   5. عرض منتجات قسم معين
========================================= */

function ED_getCategoryProducts(categoryId) {
  return ED_PRODUCTS.filter(
    product => product.category === categoryId
  );
}


/* =========================================
   6. عرض منتجات بائع معين
========================================= */

function ED_getSellerProducts(sellerId) {
  return ED_PRODUCTS.filter(
    product => product.sellerId === sellerId
  );
}


/* =========================================
   7. البحث عن متجر
========================================= */

function ED_getStore(sellerId) {
  return ED_STORES.find(
    store => store.id === sellerId
  ) || null;
}


/* =========================================
   8. البحث عن المنتجات بالاسم
========================================= */

function ED_searchProducts(searchText) {

  const text = String(searchText || "")
    .trim()
    .toLowerCase();

  if (!text) return [];

  return ED_PRODUCTS.filter(product => {

    const name = String(product.name || "").toLowerCase();
    const description = String(product.description || "").toLowerCase();
    const store = String(product.storeName || "").toLowerCase();
    const area = String(product.sellerArea || "").toLowerCase();

    return (
      name.includes(text) ||
      description.includes(text) ||
      store.includes(text) ||
      area.includes(text)
    );

  });

}


/* =========================================
   9. التحقق من توفر المنتج
========================================= */

function ED_isProductAvailable(productId) {

  const product = ED_getProduct(productId);

  return !!(
    product &&
    product.stock > 0 &&
    product.status === "active"
  );

}


/* =========================================
   10. حالة قاعدة البيانات
========================================= */

const ED_DATABASE_STATUS = {

  type: "DEMO",

  version: "2.0",

  realDatabaseConnected: false,

  productsCount: ED_PRODUCTS.length,

  storesCount: ED_STORES.length,

  categoriesCount: ED_CATEGORIES.length,

  message: "بيانات تجريبية. لم يتم ربط قاعدة بيانات حقيقية بعد."

};
