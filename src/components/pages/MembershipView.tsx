import React, { useState } from 'react';
import { Check, ShieldCheck, CheckCircle2, ArrowRight, Sparkles, X, Star } from 'lucide-react';
import { Language, PageId } from '../../types';
import { PageHeader } from '../common/PageHeader';

interface MembershipViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const MembershipView: React.FC<MembershipViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  const isArabic = language === 'ar';
  const [selectedPlan, setSelectedPlan] = useState<{ name: string; price: string; period: string } | null>(null);
  const [subscriberEmail, setSubscriberEmail] = useState('');
  const [subscriberName, setSubscriberName] = useState('');
  const [subscribedSuccess, setSubscribedSuccess] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscriberEmail || !subscriberName) return;
    setSubscribedSuccess(true);
  };

  const closeCheckout = () => {
    setSelectedPlan(null);
    setSubscribedSuccess(false);
    setSubscriberEmail('');
    setSubscriberName('');
  };

  const benefits = [
    '20% exclusive discount on all Bookstore manuals & therapeutic card decks',
    'Free access to monthly live OASIS Talks with guest neuroscientists & clinicians',
    'Quarterly print edition of Yosra’s Psychology Magazine delivered digitally or by post',
    'Exclusive priority booking & 15% discount on Clinical Supervision hours with Dr. Yosra Morsy',
    'Unlimited access to the Sensory Virtual Room interactive pacer & audio library',
    'Invitations to private WhatsApp clinical peer exchange community'
  ];

  const arabicBenefits = [
    'خصم حصري 20% على جميع كتب ومراجع المتجر والبطاقات العلاجية',
    'دخول مجاني شهري لمحاضرات أحاديث الواحة OASIS Talks مع كبار الخبراء',
    'نسخة رقمية ومطبوعة دورية من مجلة يسرى الدولية لعلم النفس والعافية',
    'أولوية حجز وخصم 15% على جلسات وساعات الإشراف الإكلينيكي مع د. يسرى',
    'وصول كامل وغير محدود للغرفة الحسية الافتراضية ومكتبة الترددات الصوتية',
    'دعوة حصرية لمجتمع الواحة الإكلينيكي على واتساب لتبادل الخبرات وتدارس الحالات'
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Direct URL */}
      <PageHeader
        pageId="membership"
        title={isArabic ? 'العضوية والاشتراكات السنوية والشهرية' : 'Membership & Subscriptions'}
        subtitle={
          isArabic
            ? 'انضم إلى مجتمع الواحة الحصري واستفد من الخصومات على الدورات، الجلسات الإشرافية، والوصول المبكر للمجلة والفعاليات.'
            : 'Join the exclusive OASIS practitioner circle with discounts on courses, clinical supervision credits, and priority access.'
        }
        categoryTag={isArabic ? 'العضوية والمزايا الحصرية' : 'Practitioner Tier & Benefits'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-14">
        {/* Comparison Pricing Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
          {/* Monthly Plan */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 border border-slate-300 dark:border-slate-800 shadow-sm hover:shadow-xl transition-all flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300 block">
                {isArabic ? 'الخطة الشهرية المرنة' : 'Flexible Monthly'}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black text-[#192734] dark:text-white font-mono">$6</span>
                <span className="text-xs text-slate-700 dark:text-slate-300 font-bold">{isArabic ? '/ شهرياً' : '/ month'}</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                {isArabic
                  ? 'مثالية للدارسين والمهتمين بالصحة النفسية الراغبين في تجربة مزايا الواحة بمرونة شهرية قابلة للإلغاء بأي وقت.'
                  : 'Ideal for students and mental health advocates wanting flexible access to our monthly talks and magazine.'}
              </p>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5 text-xs text-slate-800 dark:text-slate-200 font-medium">
                {(isArabic ? arabicBenefits.slice(0, 4) : benefits.slice(0, 4)).map((b, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedPlan({ name: 'Monthly Membership', price: '$6.00', period: 'month' })}
              className="w-full py-3.5 px-6 rounded-xl border-2 border-[#192734] dark:border-slate-700 text-[#192734] dark:text-white hover:bg-[#192734] hover:text-white transition-all text-xs font-bold uppercase tracking-wider cursor-pointer text-center"
            >
              {isArabic ? 'اختر الخطة الشهرية ($6)' : 'Choose Monthly ($6)'}
            </button>
          </div>

          {/* Annual Plan (Featured) */}
          <div className="bg-linear-to-b from-white via-white to-amber-50/40 dark:from-slate-900 dark:to-slate-900 rounded-3xl p-8 border-2 border-[#c87042] shadow-xl relative flex flex-col justify-between space-y-6">
            <span className="absolute -top-3.5 right-8 bg-[#c87042] text-white text-[11px] font-extrabold uppercase tracking-wider px-3.5 py-1 rounded-full shadow-md flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              {isArabic ? 'الخيار الأكثر توفيراً (وفر 70%)' : 'Best Value · Save 70%'}
            </span>

            <div className="space-y-4">
              <span className="text-xs font-bold uppercase tracking-wider text-[#9c441a] dark:text-[#f0a57a] block">
                {isArabic ? 'العضوية السنوية الكاملة' : 'Annual VIP Membership'}
              </span>
              <div className="flex items-baseline gap-2">
                <span className="text-5xl font-black text-[#9c441a] dark:text-[#f97316] font-mono">$20</span>
                <span className="text-xs text-slate-700 dark:text-slate-300 font-bold">{isArabic ? '/ سنوياً فقط' : '/ year (billed annually)'}</span>
              </div>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                {isArabic
                  ? 'باقة متكاملة للممارسين والأخصائيين تشمل كافة الامتيازات والأولوية في إشراف الحالات والوصول لمكتبة المراجع.'
                  : 'Complete practitioner access including all clinical supervision benefits, sensory rooms, and global magazine delivery.'}
              </p>

              <div className="pt-4 border-t border-slate-200 dark:border-slate-800 space-y-2.5 text-xs text-slate-800 dark:text-slate-200 font-medium">
                {(isArabic ? arabicBenefits : benefits).map((b, i) => (
                  <div key={i} className="flex items-start gap-2.5">
                    <Check className="w-4 h-4 text-[#9c441a] dark:text-[#f0a57a] shrink-0 mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedPlan({ name: 'Annual VIP Membership', price: '$20.00', period: 'year' })}
              className="w-full py-3.5 px-6 rounded-xl bg-[#c87042] hover:bg-[#b05d32] text-white shadow-lg shadow-[#c87042]/20 text-xs font-bold uppercase tracking-wider transition-all cursor-pointer text-center"
            >
              {isArabic ? 'انضم للعضوية السنوية ($20)' : 'Join Annual Membership ($20)'}
            </button>
          </div>
        </div>

        {/* Guarantee Banner */}
        <div className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-300 dark:border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs">
          <div className="flex items-center gap-3">
            <ShieldCheck className="w-6 h-6 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
            <div>
              <span className="font-bold text-slate-900 dark:text-slate-100 block">
                {isArabic ? 'ضمان الرضا الكامل وإلغاء فوري بضغطة زر' : '100% Satisfaction & Cancel Anytime'}
              </span>
              <span className="text-slate-700 dark:text-slate-300 font-medium">
                {isArabic ? 'لا توجد أي رسوم خفية أو التزامات طويلة الأجل' : 'No lock-in contracts or hidden commitment fees'}
              </span>
            </div>
          </div>
          <button
            onClick={() => navigateTo('shop')}
            className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] hover:underline cursor-pointer"
          >
            {isArabic ? 'تصفح المتجر أولاً ←' : 'Explore Bookstore First →'}
          </button>
        </div>
      </div>

      {/* Checkout Modal */}
      {selectedPlan && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
          onClick={closeCheckout}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-md w-full border border-slate-300 dark:border-slate-800 shadow-2xl space-y-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeCheckout}
              className="absolute top-4 right-4 p-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {subscribedSuccess ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {isArabic ? 'أهلاً بك في مجتمع الواحة!' : 'Welcome to OASIS Membership!'}
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  {isArabic
                    ? `شكراً ${subscriberName}، تم تفعيل اشتراكك (${selectedPlan.name}). تفاصيل الدخول وكود الخصم أرسلت إلى ${subscriberEmail}.`
                    : `Thank you, ${subscriberName}. Your ${selectedPlan.name} is now active. Access credentials and member discount code sent to ${subscriberEmail}.`}
                </p>
                <button
                  onClick={closeCheckout}
                  className="mt-4 px-6 py-2.5 bg-[#c87042] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  {isArabic ? 'إتمام' : 'Done'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} className="space-y-4 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9c441a] dark:text-[#f0a57a]">
                    Membership Enrollment
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug mt-1">
                    {selectedPlan.name} ({selectedPlan.price}/{selectedPlan.period})
                  </h4>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      {isArabic ? 'الاسم بالكامل *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={subscriberName}
                      onChange={(e) => setSubscriberName(e.target.value)}
                      placeholder="e.g. Dr. Adam Sterling"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      {isArabic ? 'البريد الإلكتروني *' : 'Email Address *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={subscriberEmail}
                      onChange={(e) => setSubscriberEmail(e.target.value)}
                      placeholder="adam@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#c87042] hover:bg-[#b05d32] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    {isArabic ? `تأكيد الاشتراك (${selectedPlan.price})` : `Confirm Subscription (${selectedPlan.price})`}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
