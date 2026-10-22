import React from 'react';
import { Product, Language } from '../../types';
import { X, Star, ShoppingBag, BookOpen, Check, Share2, Tag, ShieldCheck, Download, Truck } from 'lucide-react';
import { formatCurrency } from '../../utils/shop';

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product) => void;
  language: Language;
}

export const ProductModal: React.FC<ProductModalProps> = ({
  product,
  onClose,
  onAddToCart,
  language
}) => {
  const [copied, setCopied] = React.useState(false);
  const [added, setAdded] = React.useState(false);

  if (!product) return null;

  const isArabic = language === 'ar';
  const title = isArabic && product.arabicTitle ? product.arabicTitle : product.title;
  const description = isArabic && product.arabicDescription ? product.arabicDescription : product.description;

  const handleCopyLink = () => {
    const url = `${window.location.origin}${window.location.pathname}#shop?product=${product.id}`;
    navigator.clipboard.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handleAdd = () => {
    onAddToCart(product);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs transition-opacity animate-in fade-in"
      onClick={onClose}
    >
      <div
        className="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 p-6 md:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          aria-label="Close modal"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
          {/* Left: Product Image & Badges */}
          <div className="space-y-4">
            <div className="relative aspect-3/4 rounded-xl overflow-hidden bg-slate-100 dark:bg-slate-800 shadow-md border border-slate-200/80 dark:border-slate-700/80 flex items-center justify-center">
              <img
                src={product.image}
                alt={title}
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = '/assets/images/book-school.png';
                }}
              />
              {product.badge && (
                <span className="absolute top-3 left-3 bg-[#c87042] text-white text-xs font-bold px-3 py-1 rounded-full shadow-md">
                  {product.badge}
                </span>
              )}
              {product.format && (
                <span className="absolute bottom-3 right-3 bg-slate-900/80 backdrop-blur-md text-white text-[11px] font-medium px-2.5 py-1 rounded-md">
                  {product.format}
                </span>
              )}
            </div>

            {/* Quick Guarantees */}
            <div className="bg-slate-50 dark:bg-slate-800/60 rounded-xl p-3.5 space-y-2 text-xs text-slate-600 dark:text-slate-300 border border-slate-200/60 dark:border-slate-700/60">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-[#c87042]" />
                <span>
                  {isArabic
                    ? 'مرخص ومعتمد من واحة الإبداع النفسي'
                    : 'Verified & Curated by Oasis Psychology Creations'}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {product.format === 'Digital PDF' ? (
                  <>
                    <Download className="w-4 h-4 text-[#c87042]" />
                    <span>
                      {isArabic ? 'تنزيل فوري بصيغة PDF فور إتمام الطلب' : 'Instant PDF download upon confirmation'}
                    </span>
                  </>
                ) : (
                  <>
                    <Truck className="w-4 h-4 text-[#c87042]" />
                    <span>
                      {isArabic ? 'شحن وتوصيل متاح دولياً ومحلياً' : 'International and local delivery available'}
                    </span>
                  </>
                )}
              </div>
            </div>
          </div>

          {/* Right: Details & Purchase */}
          <div className="space-y-5">
            {/* Category & Rating */}
            <div className="flex items-center justify-between flex-wrap gap-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold bg-[#9c441a]/10 text-[#9c441a] dark:text-[#f0a57a] dark:bg-[#c87042]/20">
                <Tag className="w-3.5 h-3.5" />
                {product.category}
              </span>

              {product.rating && (
                <div className="flex items-center gap-1 text-amber-600 dark:text-amber-400 text-xs font-bold">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  <span>{product.rating.toFixed(1)}</span>
                  <span className="text-slate-600 dark:text-slate-400 font-medium">({product.reviewsCount || 15} reviews)</span>
                </div>
              )}
            </div>

            {/* Title & Author */}
            <div>
              <h2 id="product-modal-title" className="text-2xl font-bold text-slate-900 dark:text-white leading-snug">
                {title}
              </h2>
              {product.author && (
                <p className="text-sm text-slate-700 dark:text-slate-300 mt-1 font-medium">
                  {isArabic ? 'المؤلف / الإشراف: ' : 'By '}
                  <span className="font-bold text-slate-900 dark:text-slate-100">{product.author}</span>
                </p>
              )}
            </div>

            {/* Price Strip */}
            <div className="flex items-baseline gap-3 p-3.5 bg-slate-100/80 dark:bg-slate-800/80 rounded-xl border border-slate-200/80 dark:border-slate-700/60">
              <span className="text-3xl font-extrabold text-[#9c441a] dark:text-[#f97316] font-mono">
                {formatCurrency(product.price)}
              </span>
              {product.originalPrice && (
                <span className="text-base text-slate-500 dark:text-slate-400 line-through font-mono">
                  {formatCurrency(product.originalPrice)}
                </span>
              )}
              {product.originalPrice && (
                <span className="text-xs font-bold text-emerald-700 dark:text-emerald-400 bg-emerald-100 dark:bg-emerald-950/50 px-2 py-0.5 rounded-full">
                  Save {Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                </span>
              )}
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-400">
                {isArabic ? 'نبذة عن الإصدار' : 'Overview'}
              </h4>
              <p className="text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                {description}
              </p>
            </div>

            {/* Table of Contents / Highlights if present */}
            {product.tableOfContents && product.tableOfContents.length > 0 && (
              <div className="space-y-2 pt-2 border-t border-slate-200 dark:border-slate-800">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-400 flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5 text-[#9c441a] dark:text-[#f0a57a]" />
                  {isArabic ? 'المحاور والفصول الرئيسية' : 'Key Modules & Contents'}
                </h4>
                <ul className="space-y-1 text-xs text-slate-700 dark:text-slate-300 font-medium">
                  {product.tableOfContents.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#c87042]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Metadata Tags (ISBN, Pages, Format) */}
            <div className="grid grid-cols-2 gap-2 text-xs text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800 font-medium">
              {product.format && (
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-200">{isArabic ? 'الصيغة: ' : 'Format: '}</span>
                  {product.format}
                </div>
              )}
              {product.pages && (
                <div>
                  <span className="font-bold text-slate-900 dark:text-slate-200">{isArabic ? 'عدد الصفحات: ' : 'Pages: '}</span>
                  {product.pages}
                </div>
              )}
              {product.isbn && (
                <div className="col-span-2">
                  <span className="font-bold text-slate-900 dark:text-slate-200">ISBN: </span>
                  {product.isbn}
                </div>
              )}
            </div>

            {/* Action Buttons */}
            <div className="space-y-2 pt-3">
              <button
                onClick={handleAdd}
                className="w-full py-3.5 px-6 rounded-xl font-bold text-white bg-[#c87042] hover:bg-[#b05d32] active:scale-[0.99] transition-all shadow-lg shadow-[#c87042]/20 flex items-center justify-center gap-2 cursor-pointer"
              >
                {added ? (
                  <>
                    <Check className="w-5 h-5 text-white" />
                    <span>{isArabic ? 'تمت الإضافة إلى السلة!' : 'Added to Cart!'}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-5 h-5" />
                    <span>{isArabic ? 'إضافة إلى السلة' : 'Add to Cart'}</span>
                  </>
                )}
              </button>

              <button
                onClick={handleCopyLink}
                className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-800 dark:text-slate-200 border border-slate-300 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors flex items-center justify-center gap-2 cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-600 dark:text-emerald-400" />
                    <span className="text-emerald-700 dark:text-emerald-400 font-bold">{isArabic ? 'تم نسخ رابط المنتج!' : 'Direct Link Copied!'}</span>
                  </>
                ) : (
                  <>
                    <Share2 className="w-4 h-4" />
                    <span>{isArabic ? 'نسخ رابط هذا المنتج للمشاركة' : 'Copy Direct Link to Share'}</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
