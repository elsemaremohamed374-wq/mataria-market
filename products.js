/* =========================================
   MATARIA MARKET
   REAL MULTI-VENDOR MARKETPLACE
   PRODUCTS DATABASE - VERSION 3.0
========================================= */


/* =========================================
   1. أقسام سوق ماتاريا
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
   2. المنتجات الحقيقية
   يتم تحميلها من Supabase
========================================= */

const ED_PRODUCTS = [];


/* =========================================
   3. البحث عن منتج باستخدام رقمه
========================================= */

function ED_getProduct(productId) {
  return ED_PRODUCTS.find(
    product => String(product.id) === String(productId)
  ) || null;
}


/* =========================================
   4. منتجات قسم معين
========================================= */

function ED_getCategoryProducts(categoryId) {
  return ED_PRODUCTS.filter(
    product => product.category === categoryId
  );
}


/* =========================================
   5. منتجات تاجر معين
========================================= */

function ED_getSellerProducts(sellerId) {
  return ED_PRODUCTS.filter(
    product => product.sellerId === sellerId
  );
}


/* =========================================
   6. البحث عن المنتجات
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
   7. التحقق من توفر المنتج
========================================= */

function ED_isProductAvailable(productId) {

  const product = ED_getProduct(productId);

  return !!(
    product &&
    product.stock > 0 &&
    product.status === "published"
  );

}


/* =========================================
   8. حالة قاعدة البيانات
========================================= */

const ED_DATABASE_STATUS = {

  type: "SUPABASE_PENDING",

  version: "3.0",

  realDatabaseConnected: false,

  productsCount: ED_PRODUCTS.length,

  storesCount: 0,

  categoriesCount: ED_CATEGORIES.length,

  message: "تم حذف البيانات التجريبية. المنتجات الحقيقية سيتم تحميلها من Supabase."

};
