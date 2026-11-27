
/* =====================================
   MATARIA MARKET
   Multi-Vendor Marketplace
   Products Database - Demo Version
===================================== */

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

/* أقسام السوق */

const ED_CATEGORIES = [
  { id: "electronics", name: "إلكترونيات", icon: "📱" },
  { id: "fashion", name: "ملابس وأزياء", icon: "👕" },
  { id: "home", name: "المنزل والأثاث", icon: "🏠" },
  { id: "beauty", name: "جمال وعناية", icon: "💄" },
  { id: "tools", name: "أدوات ومعدات", icon: "🔧" },
  { id: "cars", name: "سيارات وقطع غيار", icon: "🚗" },
  { id: "other", name: "متنوعات", icon: "🛍️" }
];

/* بيانات المتاجر التجريبية */

const ED_STORES = [
  {
    id: "seller-001",
    name: "متجر التكنولوجيا",
    area: "المطرية",
    description: "متجر متخصص في الإلكترونيات",
    logo: "",
    rating: 0,
    status: "demo"
  },
  {
    id: "seller-002",
    name: "أناقة ستور",
    area: "المنزلة",
    description: "متجر للملابس والإكسسوارات",
    logo: "",
    rating: 0,
    status: "demo"
  },
  {
    id: "seller-003",
    name: "بيت العيلة",
    area: "المنصورة",
    description: "منتجات وأدوات منزلية",
    logo: "",
    rating: 0,
    status: "demo"
  }
];

/* البحث عن منتج */

function ED_getProduct(productId) {
  return ED_PRODUCTS.find(product => product.id === productId);
}

/* عرض منتجات بائع معين */

function ED_getSellerProducts(sellerId) {
  return ED_PRODUCTS.filter(
    product => product.sellerId === sellerId
  );
}

/* عرض منتجات قسم معين */

function ED_getCategoryProducts(categoryId) {
  return ED_PRODUCTS.filter(
    product => product.category === categoryId
  );
}

/* البحث بالاسم */

function ED_searchProducts(searchText) {
  const text = searchText.trim().toLowerCase();

  return ED_PRODUCTS.filter(product =>
    product.name.toLowerCase().includes(text)
  );
}

/* توضيح حالة البيانات */

const ED_DATABASE_STATUS = {
  type: "DEMO",
  realDatabaseConnected: false,
  message: "بيانات تجريبية وليست منتجات معروضة للبيع فعلياً."
};
