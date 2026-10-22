import React, { useState } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, CheckCircle2, Tag } from 'lucide-react';
import { CartItem, Language } from '../../types';
import { calculateOrderSummary, formatCurrency } from '../../utils/shop';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  cart: CartItem[];
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;
  language: Language;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  cart,
  updateQuantity,
  removeFromCart,
  clearCart,
  language
}) => {
  const [couponCode, setCouponCode] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponFeedback, setCouponFeedback] = useState<string | null>(null);
  const [isCheckingOut, setIsCheckingOut] = useState(false);
  const [orderComplete, setOrderComplete] = useState(false);
  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');

  if (!isOpen) return null;

  const summary = calculateOrderSummary(cart, appliedCoupon);

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!couponCode.trim()) return;

    if (couponCode.trim().toUpperCase() === 'OASIS10') {
      setAppliedCoupon('OASIS10');
      setCouponFeedback(
        language === 'ar' ? 'تم تطبيق خصم 10% بنجاح!' : '10% discount applied successfully!'
      );
    } else if (couponCode.trim().toUpperCase() === 'WELLNESS20') {
      setAppliedCoupon('WELLNESS20');
      setCouponFeedback(
        language === 'ar' ? 'تم تطبيق خصم 20% بنجاح!' : '20% discount applied successfully!'
      );
    } else {
      setCouponFeedback(
        language === 'ar' ? 'كوبون الخصم غير صالح' : 'Invalid promo code. Try OASIS10'
      );
    }
  };

  const handleCompleteOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customerName || !customerEmail) return;
    setOrderComplete(true);
  };

  const handleFinish = () => {
    setOrderComplete(false);
    setIsCheckingOut(false);
    setAppliedCoupon('');
    clearCart();
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 overflow-hidden bg-slate-950/60 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
    >
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-white dark:bg-slate-900 border-l border-slate-200 dark:border-slate-800 shadow-2xl flex flex-col text-slate-800 dark:text-slate-100">
          {/* Header */}
          <div className="p-5 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-800/50">
            <div className="flex items-center gap-2">
              <ShoppingBag className="w-5 h-5 text-[#c87042]" />
              <h3 className="font-bold text-base">
                {language === 'ar' ? 'سلة المشتريات' : 'Shopping Cart'}
              </h3>
              <span className="text-xs px-2 py-0.5 rounded-full bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-300 font-mono">
                {summary.itemCount}
              </span>
            </div>
            <button
              onClick={onClose}
              className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-white cursor-pointer"
              aria-label="Close cart"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Body */}
          <div className="flex-1 overflow-y-auto p-5">
            {orderComplete ? (
              <div className="text-center py-12">
                <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
                <h4 className="text-xl font-bold">
                  {language === 'ar' ? 'تم تأكيد طلبك بنجاح!' : 'Order Placed Successfully!'}
                </h4>
                <p className="text-xs text-slate-500 dark:text-slate-400 mt-2 max-w-xs mx-auto">
                  {language === 'ar'
                    ? `شكرًا لك ${customerName}. أرسلنا تفاصيل الفاتورة وروابط الكتب الرقمية إلى ${customerEmail}.`
                    : `Thank you, ${customerName}. An invoice receipt and digital delivery details have been sent to ${customerEmail}.`}
                </p>
                <div className="my-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800 text-xs text-left">
                  <div className="flex justify-between font-semibold mb-1">
                    <span>Order Total:</span>
                    <span>{formatCurrency(summary.total)}</span>
                  </div>
                  <div className="text-slate-500">
                    Payment Method: Instant Online Authorization
                  </div>
                </div>
                <button
                  onClick={handleFinish}
                  className="w-full py-2.5 bg-[#c87042] text-white rounded-lg font-semibold text-sm hover:bg-[#b56034] transition-colors cursor-pointer"
                >
                  {language === 'ar' ? 'متابعة التسوق' : 'Continue Shopping'}
                </button>
              </div>
            ) : isCheckingOut ? (
              <form onSubmit={handleCompleteOrder} className="space-y-4">
                <button
                  type="button"
                  onClick={() => setIsCheckingOut(false)}
                  className="text-xs text-[#c87042] hover:underline mb-2 block cursor-pointer"
                >
                  ← {language === 'ar' ? 'العودة إلى السلة' : 'Back to Cart'}
                </button>
                <h4 className="font-bold text-sm text-slate-900 dark:text-white mb-3">
                  {language === 'ar' ? 'بيانات الشحن والدفع' : 'Billing & Delivery Details'}
                </h4>
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {language === 'ar' ? 'الاسم بالكامل *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Jane Doe"
                    className="w-full px-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[#9c441a] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {language === 'ar' ? 'البريد الإلكتروني للتحميل *' : 'Email Address *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="jane@example.com"
                    className="w-full px-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[#9c441a] focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-800 dark:text-slate-200 mb-1">
                    {language === 'ar' ? 'الدولة / المدينة' : 'Country / Region'}
                  </label>
                  <input
                    type="text"
                    defaultValue="Egypt / International"
                    className="w-full px-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:ring-2 focus:ring-[#9c441a] focus:outline-none"
                  />
                </div>
                <div className="p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-300 dark:border-slate-700 text-xs">
                  <div className="flex justify-between py-1 text-slate-700 dark:text-slate-300 font-medium">
                    <span>Subtotal:</span>
                    <span>{formatCurrency(summary.subtotal)}</span>
                  </div>
                  {summary.discountAmount > 0 && (
                    <div className="flex justify-between py-1 text-emerald-700 dark:text-emerald-400 font-semibold">
                      <span>Discount ({appliedCoupon}):</span>
                      <span>-{formatCurrency(summary.discountAmount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between py-2 border-t border-slate-300 dark:border-slate-700 font-bold text-sm mt-1">
                    <span className="text-slate-900 dark:text-white">Total:</span>
                    <span className="text-[#9c441a] dark:text-[#f97316] font-mono">{formatCurrency(summary.total)}</span>
                  </div>
                </div>
                <button
                  type="submit"
                  className="w-full py-3 bg-[#c87042] hover:bg-[#b56034] text-white rounded-lg font-bold text-sm shadow transition-all cursor-pointer flex items-center justify-center gap-2"
                >
                  <span>{language === 'ar' ? 'إتمام الدفع الآمن' : 'Authorize & Pay'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : cart.length === 0 ? (
              <div className="text-center py-16 text-slate-600 dark:text-slate-400">
                <ShoppingBag className="w-12 h-12 mx-auto mb-3 opacity-60 text-slate-400" />
                <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                  {language === 'ar' ? 'سلة المشتريات فارغة' : 'Your cart is empty'}
                </p>
                <p className="text-xs text-slate-600 dark:text-slate-400 mt-1 font-medium">
                  {language === 'ar'
                    ? 'تصفح المتجر وأضف الكتب أو الأدوات الإرشادية'
                    : 'Explore the shop and add psychology books and materials'}
                </p>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.product.id}
                    className="flex gap-3 p-3 rounded-xl border border-slate-300 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/30"
                  >
                    <img
                      src={item.product.image}
                      alt={item.product.title}
                      className="w-16 h-20 object-cover rounded shadow-sm shrink-0 bg-white"
                      onError={(e) => {
                        (e.target as HTMLElement).style.display = 'none';
                      }}
                    />
                    <div className="flex-1 flex flex-col justify-between">
                      <div>
                        <h5 className="font-bold text-xs leading-snug line-clamp-2 text-slate-900 dark:text-white">
                          {item.product.title}
                        </h5>
                        <span className="text-xs text-[#9c441a] dark:text-[#f97316] font-bold font-mono mt-0.5 block">
                          {formatCurrency(item.product.price)}
                        </span>
                      </div>
                      <div className="flex items-center justify-between mt-2">
                        <div className="flex items-center border border-slate-300 dark:border-slate-700 rounded bg-white dark:bg-slate-800">
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity - 1)}
                            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                            aria-label="Decrease quantity"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2 text-xs font-mono font-bold">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.product.id, item.quantity + 1)}
                            className="p-1 hover:bg-slate-100 dark:hover:bg-slate-700 cursor-pointer"
                            aria-label="Increase quantity"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <button
                          onClick={() => removeFromCart(item.product.id)}
                          className="text-slate-500 hover:text-red-600 p-1 cursor-pointer"
                          aria-label={`Remove ${item.product.title}`}
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}

                {/* Promo Code Input */}
                <form onSubmit={handleApplyCoupon} className="pt-2">
                  <div className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-slate-500 absolute left-2.5 top-2.5" />
                      <input
                        type="text"
                        value={couponCode}
                        onChange={(e) => setCouponCode(e.target.value)}
                        placeholder="Promo code (e.g. OASIS10)"
                        className="w-full pl-8 pr-3 py-1.5 text-xs uppercase border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-1 focus:ring-[#9c441a]"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-3 py-1.5 bg-slate-800 text-white dark:bg-slate-700 rounded-lg text-xs font-medium hover:bg-slate-700 cursor-pointer"
                    >
                      Apply
                    </button>
                  </div>
                  {couponFeedback && (
                    <p
                      className={`text-[11px] mt-1.5 font-bold ${
                        appliedCoupon ? 'text-emerald-700 dark:text-emerald-400' : 'text-red-600 dark:text-red-400'
                      }`}
                    >
                      {couponFeedback}
                    </p>
                  )}
                </form>
              </div>
            )}
          </div>

          {/* Footer Summary & Checkout */}
          {cart.length > 0 && !orderComplete && !isCheckingOut && (
            <div className="p-5 border-t border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/50">
              <div className="space-y-1.5 text-xs mb-4">
                <div className="flex justify-between text-slate-700 dark:text-slate-300 font-medium">
                  <span>Subtotal:</span>
                  <span className="font-mono">{formatCurrency(summary.subtotal)}</span>
                </div>
                {summary.discountAmount > 0 && (
                  <div className="flex justify-between text-emerald-700 dark:text-emerald-400 font-semibold">
                    <span>Discount ({appliedCoupon}):</span>
                    <span className="font-mono">-{formatCurrency(summary.discountAmount)}</span>
                  </div>
                )}
                <div className="flex justify-between text-sm font-bold text-slate-900 dark:text-white pt-2 border-t border-slate-300 dark:border-slate-700">
                  <span>Total:</span>
                  <span className="font-mono text-[#9c441a] dark:text-[#f97316]">{formatCurrency(summary.total)}</span>
                </div>
              </div>

              <button
                onClick={() => setIsCheckingOut(true)}
                className="w-full py-3 bg-[#c87042] hover:bg-[#b56034] text-white rounded-lg font-bold text-sm shadow hover:shadow-md transition-all cursor-pointer flex items-center justify-center gap-2"
              >
                <span>{language === 'ar' ? 'متابعة الشراء' : 'Proceed to Checkout'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
