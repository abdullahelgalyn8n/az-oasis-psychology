import React, { useState, useMemo, useEffect } from 'react';
import { PageId, Product, Language } from '../../types';
import { productsData } from '../../data/mockData';
import { formatCurrency, filterProducts } from '../../utils/shop';
import { PageHeader } from '../common/PageHeader';
import { ProductModal } from '../common/ProductModal';
import {
  Search,
  ShoppingCart,
  Check,
  Eye,
  Star,
  Sparkles,
  SlidersHorizontal,
  X,
  LayoutGrid,
  ListFilter
} from 'lucide-react';

interface ShopViewProps {
  navigateTo: (page: PageId) => void;
  addToCart: (product: Product) => void;
  openCart: () => void;
  language: Language;
}

export const ShopView: React.FC<ShopViewProps> = ({
  navigateTo,
  addToCart,
  openCart,
  language
}) => {
  const isArabic = language === 'ar';
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<string>('default');
  const [currentPageNum, setCurrentPageNum] = useState<number>(1);
  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const [activeModalProduct, setActiveModalProduct] = useState<Product | null>(null);
  const [priceMax, setPriceMax] = useState<number>(65);

  const itemsPerPage = 8;

  // Check URL hash for product parameter: #shop?product=prod-13
  useEffect(() => {
    const handleHashCheck = () => {
      const hash = window.location.hash;
      if (hash.includes('product=')) {
        const prodId = hash.split('product=')[1]?.split('&')[0];
        if (prodId) {
          const found = productsData.find((p) => p.id === prodId);
          if (found) {
            setActiveModalProduct(found);
          }
        }
      }
    };
    handleHashCheck();
    window.addEventListener('hashchange', handleHashCheck);
    return () => window.removeEventListener('hashchange', handleHashCheck);
  }, []);

  // Dynamic Categories with accurate counts
  const categories = useMemo(() => {
    const counts: Record<string, number> = {};
    productsData.forEach((p) => {
      counts[p.category] = (counts[p.category] || 0) + 1;
    });

    const categoryList = [
      { name: 'All', labelEn: 'All Products', labelAr: 'جميع المنتجات', count: productsData.length },
      { name: 'Clinical Psychology', labelEn: 'Clinical Psychology', labelAr: 'علم النفس الإكلينيكي', count: counts['Clinical Psychology'] || 0 },
      { name: 'Therapeutic Cards', labelEn: 'Therapeutic Cards & Kits', labelAr: 'البطاقات والأدوات العلاجية', count: counts['Therapeutic Cards'] || 0 },
      { name: 'Manuals & Journals', labelEn: 'Manuals & Journals', labelAr: 'المراجع والدفاتر التأملية', count: counts['Manuals & Journals'] || 0 },
      { name: 'Accessories', labelEn: 'Accessories & Digital', labelAr: 'الملحقات والأدوات الرقمية', count: counts['Accessories'] || 0 },
      { name: 'Cookware', labelEn: 'Cookware & Books', labelAr: 'الكتب التأسيسية', count: counts['Cookware'] || 0 },
      { name: 'Culinary', labelEn: 'Culinary & Wellness', labelAr: 'العافية وريادة الأعمال', count: counts['Culinary'] || 0 },
      { name: 'Postcard', labelEn: 'Postcards & Youth', labelAr: 'البطاقات واليافعين', count: counts['Postcard'] || 0 }
    ];

    return categoryList;
  }, []);

  // Filtered and Sorted products
  const filteredProducts = useMemo(() => {
    let prods = filterProducts(productsData, selectedCategory, searchQuery, sortBy);
    prods = prods.filter((p) => p.price <= priceMax);
    if (sortBy === 'rating') {
      prods.sort((a, b) => (b.rating || 0) - (a.rating || 0));
    }
    return prods;
  }, [selectedCategory, searchQuery, sortBy, priceMax]);

  const totalPages = Math.ceil(filteredProducts.length / itemsPerPage) || 1;
  const paginatedProducts = useMemo(() => {
    const start = (currentPageNum - 1) * itemsPerPage;
    return filteredProducts.slice(start, start + itemsPerPage);
  }, [filteredProducts, currentPageNum]);

  const handleAddToCart = (product: Product) => {
    addToCart(product);
    setRecentlyAddedId(product.id);
    setTimeout(() => setRecentlyAddedId(null), 1800);
  };

  return (
    <div className="min-h-screen bg-slate-50/50 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Shareable Route */}
      <PageHeader
        pageId="shop"
        title={isArabic ? 'المكتبة والمتجر الرسمي لواحة الإبداع' : 'Official Bookstore & Therapeutic Resources'}
        subtitle={
          isArabic
            ? 'اكتشف أكثر من 24 مصدراً إكلينيكياً، حقائب وبطاقات علاجية، مراجع توثيق، وكتب تثقيفية موثوقة بإشراف د. يسرى مرسي وفريق الواحة.'
            : 'Explore over 24 curated clinical manuals, therapeutic card decks, documentation guides, and educational books curated by Dr. Yosra Morsy.'
        }
        categoryTag={isArabic ? 'المتجر والمعرفة المعتمدة' : 'Official Knowledge Store'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Quick Category Navigation Pills */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none text-xs">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => {
                setSelectedCategory(cat.name);
                setCurrentPageNum(1);
              }}
              className={`px-4 py-2 rounded-xl font-medium shrink-0 transition-all cursor-pointer flex items-center gap-2 ${
                selectedCategory === cat.name
                  ? 'bg-[#c87042] text-white shadow-md shadow-[#c87042]/20 font-bold'
                  : 'bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-800 text-slate-800 dark:text-slate-200 hover:border-[#c87042]'
              }`}
            >
              <span>{isArabic ? cat.labelAr : cat.labelEn}</span>
              <span
                className={`text-[10px] px-1.5 py-0.5 rounded-full font-semibold ${
                  selectedCategory === cat.name
                    ? 'bg-white/20 text-white'
                    : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300'
                }`}
              >
                {cat.count}
              </span>
            </button>
          ))}
        </div>

        {/* Main Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mt-4">
          {/* Main Product Catalog Section */}
          <div className="lg:col-span-8 xl:col-span-9 space-y-6">
            {/* Top Toolbar / Filter Bar */}
            <div className="bg-white dark:bg-slate-900 p-4 rounded-2xl border border-slate-300/80 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 shadow-xs">
              <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">
                {isArabic ? (
                  <span>
                    عرض <strong className="text-slate-900 dark:text-slate-100 font-bold">{filteredProducts.length}</strong> من أصل {productsData.length} منتجاً
                  </span>
                ) : (
                  <span>
                    Showing <strong className="text-slate-900 dark:text-slate-100 font-bold">{filteredProducts.length}</strong> of {productsData.length} products
                  </span>
                )}
              </div>

              {/* Sort & Quick Controls */}
              <div className="flex items-center gap-3">
                <label className="text-xs text-slate-700 dark:text-slate-300 shrink-0 font-semibold">
                  {isArabic ? 'ترتيب حسب:' : 'Sort by:'}
                </label>
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-lg px-3 py-1.5 text-xs text-slate-800 dark:text-slate-200 font-medium focus:outline-none focus:ring-1 focus:ring-[#c87042]"
                >
                  <option value="default">{isArabic ? 'الترتيب الافتراضي' : 'Default Sorting'}</option>
                  <option value="rating">{isArabic ? 'الأعلى تقييماً' : 'Highest Rated'}</option>
                  <option value="price-low">{isArabic ? 'السعر: من الأقل للأعلى' : 'Price: Low to High'}</option>
                  <option value="price-high">{isArabic ? 'السعر: من الأعلى للأقل' : 'Price: High to Low'}</option>
                  <option value="name">{isArabic ? 'الاسم أبجدياً' : 'Alphabetical'}</option>
                </select>
              </div>
            </div>

            {/* Active Search / Filter Tag indicator */}
            {(searchQuery || selectedCategory !== 'All' || priceMax < 65) && (
              <div className="flex flex-wrap items-center gap-2 text-xs">
                <span className="text-slate-700 dark:text-slate-300 font-semibold">{isArabic ? 'عوامل التصفية النشطة:' : 'Active filters:'}</span>
                {selectedCategory !== 'All' && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#9c441a]/10 text-[#9c441a] dark:text-[#f0a57a] font-bold">
                    {selectedCategory}
                    <button onClick={() => setSelectedCategory('All')} className="hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {searchQuery && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-800 dark:text-slate-200 font-medium">
                    "{searchQuery}"
                    <button onClick={() => setSearchQuery('')} className="hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                {priceMax < 65 && (
                  <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                    Up to ${priceMax}
                    <button onClick={() => setPriceMax(65)} className="hover:text-red-500">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                )}
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                    setPriceMax(65);
                  }}
                  className="text-xs text-rose-600 hover:underline font-medium ml-2 cursor-pointer"
                >
                  {isArabic ? 'مسح الكل' : 'Clear all'}
                </button>
              </div>
            )}

            {/* Products Grid */}
            {paginatedProducts.length === 0 ? (
              <div className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200 dark:border-slate-800 p-12 text-center space-y-4">
                <Search className="w-12 h-12 text-slate-300 mx-auto" />
                <h3 className="text-lg font-bold text-slate-800 dark:text-slate-200">
                  {isArabic ? 'لم نتمكن من إيجاد نتائج مطابقة' : 'No products matched your search'}
                </h3>
                <p className="text-xs text-slate-500 max-w-md mx-auto">
                  {isArabic
                    ? 'جرب البحث بكلمات أخرى أو اختر فئة مختلفة من التصنيفات أعلاه.'
                    : 'Try adjusting your search criteria or resetting filters to see all available items.'}
                </p>
                <button
                  onClick={() => {
                    setSelectedCategory('All');
                    setSearchQuery('');
                    setPriceMax(65);
                  }}
                  className="px-4 py-2 bg-[#c87042] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  {isArabic ? 'عرض جميع المنتجات' : 'Reset All Filters'}
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {paginatedProducts.map((product) => (
                  <div
                    key={product.id}
                    className="group bg-white dark:bg-slate-900 rounded-2xl p-4 border border-slate-200/80 dark:border-slate-800 hover:border-[#c87042]/50 hover:shadow-xl transition-all duration-300 flex flex-col justify-between relative"
                  >
                    {/* Badges */}
                    <div className="absolute top-6 left-6 z-10 flex flex-col gap-1 items-start">
                      {product.badge && (
                        <span className="bg-[#c87042] text-white text-[10px] font-extrabold uppercase tracking-wider px-2.5 py-0.5 rounded-full shadow-md">
                          {product.badge}
                        </span>
                      )}
                      {product.format && (
                        <span className="bg-slate-900/80 backdrop-blur-xs text-white text-[9px] font-semibold px-2 py-0.5 rounded-md">
                          {product.format}
                        </span>
                      )}
                    </div>

                    {/* Image Area with Quick View Action */}
                    <div className="relative h-56 flex items-center justify-center p-3 bg-slate-50 dark:bg-slate-800/40 rounded-xl mb-3 overflow-hidden">
                      <img
                        src={product.image}
                        alt={isArabic && product.arabicTitle ? product.arabicTitle : product.title}
                        className="max-h-full max-w-full object-contain rounded shadow-xs group-hover:scale-105 transition-transform duration-300"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/images/book-school.png';
                        }}
                      />
                      {/* Overlay Quick View Button */}
                      <button
                        onClick={() => setActiveModalProduct(product)}
                        className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] transition-all flex items-center justify-center gap-1.5 text-white font-semibold text-xs cursor-pointer"
                      >
                        <Eye className="w-4 h-4" />
                        <span>{isArabic ? 'معاينة سريعة' : 'Quick View'}</span>
                      </button>
                    </div>

                    {/* Content Details */}
                    <div className="space-y-2 flex-1 flex flex-col justify-between">
                      <div>
                        {/* Category & Rating */}
                        <div className="flex items-center justify-between text-[11px] mb-1">
                          <span className="truncate text-[#9c441a] dark:text-[#f0a57a] font-bold">{product.category}</span>
                          {product.rating && (
                            <div className="flex items-center gap-0.5 text-amber-600 dark:text-amber-400 font-bold shrink-0">
                              <Star className="w-3 h-3 fill-amber-500 text-amber-500" />
                              <span>{product.rating.toFixed(1)}</span>
                            </div>
                          )}
                        </div>

                        <h3
                          onClick={() => setActiveModalProduct(product)}
                          className="font-bold text-sm text-[#192734] dark:text-white leading-snug line-clamp-2 hover:text-[#9c441a] dark:hover:text-[#f0a57a] transition-colors cursor-pointer"
                        >
                          {isArabic && product.arabicTitle ? product.arabicTitle : product.title}
                        </h3>

                        {product.author && (
                          <p className="text-[11px] text-slate-600 dark:text-slate-400 mt-0.5 truncate font-medium">
                            {isArabic ? 'بقلم: ' : 'By '}
                            {product.author}
                          </p>
                        )}

                        {/* Price */}
                        <div className="flex items-center gap-2 mt-2">
                          <span className="text-base font-extrabold text-[#9c441a] dark:text-[#f97316] font-mono">
                            {formatCurrency(product.price)}
                          </span>
                          {product.originalPrice && (
                            <span className="text-xs text-slate-500 dark:text-slate-400 line-through font-mono">
                              {formatCurrency(product.originalPrice)}
                            </span>
                          )}
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-2 mt-3 pt-2 border-t border-slate-200 dark:border-slate-800">
                        <button
                          onClick={() => setActiveModalProduct(product)}
                          className="py-2 px-2 text-[11px] font-semibold rounded-lg border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-1 cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          <span>{isArabic ? 'تفاصيل' : 'Details'}</span>
                        </button>

                        <button
                          onClick={() => handleAddToCart(product)}
                          className={`py-2 px-2 text-[11px] font-bold rounded-lg transition-all flex items-center justify-center gap-1 cursor-pointer ${
                            recentlyAddedId === product.id
                              ? 'bg-emerald-600 text-white'
                              : 'bg-[#c87042] text-white hover:bg-[#b05d32]'
                          }`}
                        >
                          {recentlyAddedId === product.id ? (
                            <>
                              <Check className="w-3.5 h-3.5" />
                              <span>{isArabic ? 'أضيف!' : 'Added'}</span>
                            </>
                          ) : (
                            <>
                              <ShoppingCart className="w-3.5 h-3.5" />
                              <span>{isArabic ? 'شراء' : 'Add'}</span>
                            </>
                          )}
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {/* Pagination Controls */}
            {totalPages > 1 && (
              <div className="flex items-center justify-center gap-2 pt-8">
                {Array.from({ length: totalPages }).map((_, idx) => {
                  const pNum = idx + 1;
                  return (
                    <button
                      key={pNum}
                      onClick={() => setCurrentPageNum(pNum)}
                      className={`w-9 h-9 rounded-xl text-xs font-bold flex items-center justify-center transition-all cursor-pointer ${
                        currentPageNum === pNum
                          ? 'bg-[#c87042] text-white shadow-md'
                          : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#c87042]'
                      }`}
                    >
                      {pNum}
                    </button>
                  );
                })}
              </div>
            )}
          </div>

          {/* Right Sidebar: Search, Categories, Price Filter, Signature Products */}
          <div className="lg:col-span-4 xl:col-span-3 space-y-8">
            {/* Search Input Box */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-3">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white flex items-center gap-2">
                <Search className="w-4 h-4 text-[#c87042]" />
                {isArabic ? 'البحث في المتجر' : 'Search Bookstore'}
              </h3>
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setCurrentPageNum(1);
                  }}
                  placeholder={isArabic ? 'ابحث عن كتاب، مؤلف، أو موضوع...' : 'Search by title, author, or keyword...'}
                  className="w-full px-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-300 dark:border-slate-700 rounded-xl text-slate-900 dark:text-slate-100 placeholder:text-slate-500 dark:placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-[#c87042]"
                />
                {searchQuery && (
                  <button
                    onClick={() => setSearchQuery('')}
                    className="absolute right-3 top-2.5 text-slate-500 hover:text-slate-800 dark:hover:text-slate-200"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}
              </div>
            </div>

            {/* Price Range Filter Slider */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-300/80 dark:border-slate-800 shadow-xs space-y-3">
              <div className="flex items-center justify-between text-xs font-bold text-slate-900 dark:text-white">
                <span className="flex items-center gap-2">
                  <SlidersHorizontal className="w-4 h-4 text-[#c87042]" />
                  {isArabic ? 'تصفية حسب السعر' : 'Filter by Price'}
                </span>
                <span className="text-[#9c441a] dark:text-[#f97316] font-mono font-bold">Max: ${priceMax}</span>
              </div>
              <input
                type="range"
                min="9"
                max="65"
                value={priceMax}
                onChange={(e) => {
                  setPriceMax(Number(e.target.value));
                  setCurrentPageNum(1);
                }}
                className="w-full accent-[#c87042] cursor-pointer"
              />
              <div className="flex items-center justify-between text-[11px] text-slate-700 dark:text-slate-300 font-semibold font-mono">
                <span>$9.00</span>
                <span>$65.00</span>
              </div>
            </div>

            {/* Categories List */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-300/80 dark:border-slate-800 shadow-xs space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b border-slate-200 dark:border-slate-800 pb-3">
                {isArabic ? 'تصنيفات المقتنيات' : 'PRODUCT CATEGORIES'}
              </h3>
              <div className="space-y-1 text-xs">
                {categories.map((cat) => (
                  <button
                    key={cat.name}
                    onClick={() => {
                      setSelectedCategory(cat.name);
                      setCurrentPageNum(1);
                    }}
                    className={`w-full flex items-center justify-between py-2 px-3 rounded-xl transition-colors cursor-pointer text-left ${
                      selectedCategory === cat.name
                        ? 'bg-[#9c441a]/10 text-[#9c441a] dark:text-[#f0a57a] font-bold'
                        : 'text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 font-medium'
                    }`}
                  >
                    <span>{isArabic ? cat.labelAr : cat.labelEn}</span>
                    <span className="text-[11px] font-mono font-bold text-slate-600 dark:text-slate-400">({cat.count})</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Featured Best-Sellers by Dr. Yosra Morsy */}
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl border border-slate-200/80 dark:border-slate-800 shadow-xs space-y-4">
              <h3 className="font-bold text-xs uppercase tracking-wider text-slate-900 dark:text-white border-b border-slate-100 dark:border-slate-800 pb-3 flex items-center gap-1.5">
                <Sparkles className="w-4 h-4 text-amber-500" />
                {isArabic ? 'إصدارات د. يسرى المميزة' : 'FEATURED CLINICAL EDITIONS'}
              </h3>
              <div className="space-y-3">
                {productsData
                  .filter((p) => p.featured)
                  .slice(0, 4)
                  .map((item) => (
                    <div
                      key={item.id}
                      onClick={() => setActiveModalProduct(item)}
                      className="flex items-center gap-3 group cursor-pointer p-2 rounded-xl hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-12 h-16 object-cover rounded-lg shadow-xs shrink-0 bg-slate-50 dark:bg-slate-800 border border-slate-200/50 dark:border-slate-700/50"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = '/assets/images/book-school.png';
                        }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-xs font-bold leading-snug text-slate-900 dark:text-slate-100 group-hover:text-[#9c441a] dark:group-hover:text-[#f0a57a] transition-colors line-clamp-2">
                          {isArabic && item.arabicTitle ? item.arabicTitle : item.title}
                        </h4>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs font-bold text-[#9c441a] dark:text-[#f97316] font-mono">
                            {formatCurrency(item.price)}
                          </span>
                          {item.badge && (
                            <span className="text-[9px] font-bold px-1.5 py-0.2 bg-[#9c441a]/10 text-[#9c441a] dark:text-[#f0a57a] rounded">
                              {item.badge}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Shopping Cart Shortcut Promo */}
            <div className="bg-linear-to-br from-[#192734] to-[#253849] text-white p-5 rounded-2xl shadow-lg space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-[#c87042]">
                {isArabic ? 'كود خصم حصري' : 'SPECIAL PROMO'}
              </span>
              <h4 className="text-sm font-bold leading-tight">
                {isArabic ? 'احصل على خصم 10% باستخدام الكود OASIS10' : 'Save 10% on your entire order with code OASIS10'}
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isArabic
                  ? 'طبق الكود في سلة المشتريات لتستفيد من التخفيض الفوري على جميع الأدوات والمراجع.'
                  : 'Enter code OASIS10 at checkout drawer to enjoy instant savings on all clinical editions.'}
              </p>
              <button
                onClick={openCart}
                className="w-full py-2 px-4 rounded-xl text-xs font-bold bg-[#c87042] hover:bg-[#b05d32] text-white transition-colors cursor-pointer"
              >
                {isArabic ? 'فتح سلة المشتريات' : 'View Shopping Cart'}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Product Quick View / Deep Link Modal */}
      <ProductModal
        product={activeModalProduct}
        onClose={() => setActiveModalProduct(null)}
        onAddToCart={addToCart}
        language={language}
      />
    </div>
  );
};
