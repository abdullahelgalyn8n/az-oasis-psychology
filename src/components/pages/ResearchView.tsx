import React, { useState } from 'react';
import {
  FileBarChart,
  CheckSquare,
  Users,
  Compass,
  GraduationCap,
  Send,
  CheckCircle2,
  Sparkles,
  BookMarked
} from 'lucide-react';
import { Language, PageId } from '../../types';
import { PageHeader } from '../common/PageHeader';

interface ResearchViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const ResearchView: React.FC<ResearchViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  const isArabic = language === 'ar';
  const [inquirySubmitted, setInquirySubmitted] = useState(false);
  const [inquiryName, setInquiryName] = useState('');
  const [inquiryEmail, setInquiryEmail] = useState('');
  const [inquiryTopic, setInquiryTopic] = useState('');

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryName || !inquiryEmail || !inquiryTopic) return;
    setInquirySubmitted(true);
  };

  const researchPillars = [
    {
      title: 'Psychological Research Projects',
      arabicTitle: 'المشاريع البحثية السيكولوجية',
      description:
        'We initiate and support research exploring innovative, culturally informed, and practice-based psychological questions that reflect real-world mental health needs.',
      arabicDesc:
        'إطلاق ودعم أبحاث نفسية وتطبيقية تعكس الاحتياجات الميدانية الحقيقية في البيئة العربية وتراعي الخصوصية الثقافية للمتعالجين.'
    },
    {
      title: 'Psychological Assessments',
      arabicTitle: 'التقييمات والمقاييس النفسية المقننة',
      description:
        'Designing and standardizing culturally attuned diagnostic batteries, emotional wellness screenings, and neuropsychological inventories.',
      arabicDesc:
        'تقنين مقاييس الفحص الإكلينيكي والتشخيص النفسي وتكييفها لغوياً وثقافياً للاستخدام في العيادات والمراكز المتخصصة.'
    },
    {
      title: 'Graduation Projects Supervision',
      arabicTitle: 'إشراف على مشاريع التخرج وأطروحات الماجستير',
      description:
        'Providing academic guidance and methodological mentorship to undergraduate and postgraduate psychology students completing their capstones.',
      arabicDesc:
        'تقديم الإشراف المنهجي والأكاديمي المتخصص لطلاب البكالوريوس والدراسات العليا لإنجاز بحوث علمية رصينة قابلة للنشر.'
    },
    {
      title: 'Data Collection & Fieldwork',
      arabicTitle: 'جمع البيانات الميدانية والتحليل الإحصائي',
      description:
        'Conducting rigorous quantitative surveys and qualitative phenomenological interviews across diverse demographic cohorts.',
      arabicDesc:
        'إدارة استطلاعات ميدانية واسعة النطاق ومقابلات نوعية معمقة مع تحليل إحصائي متقدم للبيانات السلوكية.'
    },
    {
      title: 'Research Internships',
      arabicTitle: 'التدريب البحثي والنشر العلمي للمتدربين',
      description:
        'Hands-on fellowships for emerging researchers in literature reviews, ethical protocol design, and scientific publishing in peer-reviewed journals.',
      arabicDesc:
        'برامج زمالة بحثية مكثفة تؤهل الباحثين الناشئين في كتابة مراجعات الأدبيات وتصميم البروتوكولات الأخلاقية للنشر الدولي.'
    }
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Direct URL */}
      <PageHeader
        pageId="research"
        title={isArabic ? 'الأبحاث والمشاريع النفسية العلمية' : 'Psychological Research & Projects'}
        subtitle={
          isArabic
            ? 'مشاريع بحثية تطبيقية، تقييمات إكلينيكية، ومختبرات لتحليل البيانات السلوكية بإشراف باحثين معتمدين.'
            : 'Practice-based research, clinical diagnostics, and behavioural data science reflecting real-world mental health needs.'
        }
        categoryTag={isArabic ? 'البحث العلمي والأكاديمي' : 'Clinical & Applied Research'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-16">
        {/* Five Pillars Grid */}
        <section className="space-y-8">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-[#9c441a] dark:text-[#f0a57a]">
              {isArabic ? 'محاور العمل الأكاديمي' : 'Research Domains'}
            </span>
            <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
              {isArabic ? 'ركائز البحث العلمي في الواحة' : 'The 5 Research Pillars of OASIS'}
            </h3>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {researchPillars.map((pillar, idx) => (
              <div
                key={idx}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-7 border border-slate-300 dark:border-slate-800 shadow-xs hover:border-[#9c441a]/50 hover:shadow-xl transition-all space-y-4 flex flex-col justify-between"
              >
                <div className="space-y-3">
                  <div className="w-10 h-10 rounded-2xl bg-[#9c441a]/10 dark:bg-[#c87042]/20 text-[#9c441a] dark:text-[#f0a57a] flex items-center justify-center font-bold text-sm">
                    0{idx + 1}
                  </div>
                  <h4 className="font-bold text-base text-[#192734] dark:text-white leading-snug">
                    {isArabic ? pillar.arabicTitle : pillar.title}
                  </h4>
                  <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                    {isArabic ? pillar.arabicDesc : pillar.description}
                  </p>
                </div>
                <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-[11px] font-bold text-[#9c441a] dark:text-[#f0a57a] flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>{isArabic ? 'متاح للتعاون الأكاديمي' : 'Open for Collaboration'}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* Research Collaboration / Proposal Form */}
        <section className="bg-white dark:bg-slate-900 rounded-3xl p-8 sm:p-12 border border-slate-300 dark:border-slate-800 shadow-sm">
          <div className="max-w-2xl mx-auto space-y-6">
            <div className="text-center space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#9c441a] dark:text-[#f0a57a]">
                Academic Partnership
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
                {isArabic ? 'تقديم مقترح بحثي أو طلب إشراف' : 'Submit a Research Proposal / Inquiry'}
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-medium leading-relaxed">
                {isArabic
                  ? 'سواء كنت طالباً تبحث عن إشراف لمشروع تخرجك أو باحثاً ترغب في شراكة علمية، يسعدنا تواصلك.'
                  : 'Whether you are an undergraduate seeking project supervision or a researcher proposing an institutional collaboration, we welcome your inquiry.'}
              </p>
            </div>

            {inquirySubmitted ? (
              <div className="p-6 rounded-2xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-800 dark:text-emerald-200 text-center space-y-3 border border-emerald-300 dark:border-emerald-800">
                <CheckCircle2 className="w-10 h-10 text-emerald-600 dark:text-emerald-400 mx-auto" />
                <h4 className="font-bold text-base">
                  {isArabic ? 'تم استلام مقترحك بنجاح!' : 'Proposal Submitted Successfully!'}
                </h4>
                <p className="text-xs leading-relaxed max-w-md mx-auto">
                  {isArabic
                    ? 'شكراً لك. سيقوم فريق البحث العلمي في الواحة بمراجعة بياناتك والتواصل معك عبر البريد الإلكتروني خلال 3 أيام عمل.'
                    : 'Thank you. The OASIS Research Committee will review your submission and reply via email within 3 business days.'}
                </p>
                <button
                  onClick={() => setInquirySubmitted(false)}
                  className="mt-2 text-xs font-bold text-emerald-700 dark:text-emerald-300 underline cursor-pointer"
                >
                  {isArabic ? 'تقديم استفسار آخر' : 'Submit another proposal'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-4 text-xs">
                <div>
                  <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    {isArabic ? 'الاسم بالكامل *' : 'Full Name *'}
                  </label>
                  <input
                    type="text"
                    required
                    value={inquiryName}
                    onChange={(e) => setInquiryName(e.target.value)}
                    placeholder="e.g. Dr. Nouran Hassan"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    {isArabic ? 'البريد الإلكتروني الأكاديمي / المهني *' : 'Academic / Professional Email *'}
                  </label>
                  <input
                    type="email"
                    required
                    value={inquiryEmail}
                    onChange={(e) => setInquiryEmail(e.target.value)}
                    placeholder="name@university.edu"
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                  />
                </div>

                <div>
                  <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                    {isArabic ? 'موضوع البحث أو مجاله *' : 'Proposed Research Topic or Area *'}
                  </label>
                  <textarea
                    required
                    rows={4}
                    value={inquiryTopic}
                    onChange={(e) => setInquiryTopic(e.target.value)}
                    placeholder={
                      isArabic
                        ? 'نبذة مختصرة عن فكرة البحث، العينة المستهدفة، أو نوع الدعم المطلوب...'
                        : 'Brief abstract of your research idea, proposed methodology, or supervision needs...'
                    }
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full py-3.5 px-6 rounded-xl bg-[#c87042] hover:bg-[#b05d32] text-white font-bold text-xs uppercase tracking-wider transition-all shadow-md flex items-center justify-center gap-2 cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>{isArabic ? 'إرسال المقترح للجنة الأبحاث' : 'Submit to Research Committee'}</span>
                </button>
              </form>
            )}
          </div>
        </section>
      </div>
    </div>
  );
};
