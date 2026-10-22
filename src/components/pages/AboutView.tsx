import React from 'react';
import { Award, BookOpen, Heart, Globe, GraduationCap, CheckCircle2, Sparkles, Building2, FileText, ArrowRight } from 'lucide-react';
import { Language, PageId } from '../../types';
import { PageHeader } from '../common/PageHeader';

interface AboutViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const AboutView: React.FC<AboutViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  const isArabic = language === 'ar';

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Direct URL */}
      <PageHeader
        pageId="about"
        title={isArabic ? 'عن د. يسرى مرسي وواحة الإبداع النفسي' : 'About Dr. Yosra Morsy & Oasis Psychology Creations'}
        subtitle={
          isArabic
            ? 'رؤية إكلينيكية وبحثية تجمع بين الدقة العلمية، الملاءمة الثقافية، والابتكار الحسي والتكنولوجي لتطوير الصحة النفسية عالمياً.'
            : 'An integrative clinical and research vision uniting rigorous science, cultural attunement, and sensory innovation for global wellbeing.'
        }
        categoryTag={isArabic ? 'القيادة والرؤية التأسيسية' : 'Founding Leadership & Vision'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      {/* Main Dr. Yosra Morsy Feature */}
      <section className="py-14 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200/80 dark:border-slate-800 shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-[#9c441a]/10 text-[#9c441a] dark:text-[#f0a57a]">
                <Sparkles className="w-3.5 h-3.5" />
                {isArabic ? 'المؤسس والرئيس التنفيذي' : 'Founder & CEO'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#192734] dark:text-white font-serif mt-2 tracking-tight">
                Dr. Yosra Morsy
              </h2>
              <p className="text-sm font-bold text-[#9c441a] dark:text-[#f0a57a] mt-0.5">
                {isArabic ? 'استشاري العلاج النفسي الإكلينيكي وباحثة الدكتوراه' : 'Consultant Clinical Psychologist & Ph.D. Researcher'}
              </p>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 font-normal">
              {isArabic ? (
                <>
                  تعد <strong>الدكتورة يسرى مرسي</strong> أخصائية واستشارية علاج نفسي إكلينيكي تمتلك أكثر من عقد من الخبرة المتعمقة في العلاج النفسي، التدريب التخصصي، والابتكار السيكولوجي. تقود من خلال <strong>Oasis Psychology Creations</strong> مبادرات رائدة على المستوى العربي والدولي لدمج التكنولوجيا الحديثة، الغرف الحسية الافتراضية، والإشراف المهني وفق أعلى المعايير الأخلاقية.
                </>
              ) : (
                <>
                  Founder & CEO of Oasis Psychology Creations <strong>Yosra Morsy</strong> is a licensed clinical psychologist and psychotherapist with over a decade of extensive experience in psychotherapy, specialized training, and psychological innovation. She is currently a Ph.D. candidate in Clinical Psychology, integrating scientific rigor, cultural attunement, and sensory technology in mental health care.
                </>
              )}
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-800 dark:text-slate-200 font-normal">
              {isArabic ? (
                <>
                  أطلقت د. يسرى برامج تدريبية تخرج منها أكثر من 12 دفعة من الأخصائيين النفسيين في أكثر من 35 دولة، بالإضافة إلى إنتاجها لبودكاست <em>نبض الوعي (Pulse of Awareness)</em> ومجلة <em>يسرى مرسي الدولية لعلم النفس والعافية</em>.
                </>
              ) : (
                <>
                  Through Oasis Psychology Creations, Yosra spearheads visionary initiatives supporting professionals and communities across 35+ countries, including the <em>Pulse of Awareness Podcast</em>, Yosra’s International Psychology Magazine, and comprehensive clinical supervision cohorts.
                </>
              )}
            </p>

            {/* Academic Credential Badge */}
            <div className="p-4 rounded-2xl bg-amber-50/70 dark:bg-amber-950/20 border border-amber-200/80 dark:border-amber-800/40 flex items-center gap-3.5">
              <GraduationCap className="w-7 h-7 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
              <div className="text-xs sm:text-sm font-semibold text-slate-800 dark:text-slate-200">
                {isArabic
                  ? 'أستاذ زائر في كلية سانت غريغوريوس للعلوم الاجتماعية، بارومالا، الهند'
                  : 'Visiting Faculty at St. Gregorios College of Social Science, Parumala, India'}
              </div>
            </div>

            {/* Core Competencies Checklist */}
            <div className="space-y-3 pt-2">
              <h4 className="font-bold text-xs uppercase tracking-wider text-slate-700 dark:text-slate-300">
                {isArabic ? 'أبرز مجالات الخبرة والتخصص:' : 'Core Domains of Practice:'}
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs text-slate-700 dark:text-slate-300">
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Clinical Psychotherapy & CBT / Schema Therapy</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>International Supervision for Licensed Therapists</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Sensory Virtual Environment & VR Therapy Design</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded-lg bg-slate-50 dark:bg-slate-800">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Cross-Cultural Mental Health & Documentation in English</span>
                </div>
              </div>
            </div>

            {/* CTA Buttons */}
            <div className="flex flex-wrap gap-4 pt-4">
              <button
                onClick={openAppointmentModal}
                className="px-6 py-3 bg-[#c87042] hover:bg-[#b05d32] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
              >
                {isArabic ? 'طلب استشارة أو إشراف إكلينيكي' : 'Request Consultation / Supervision'}
              </button>
              <button
                onClick={() => navigateTo('content-knowledge')}
                className="px-6 py-3 bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
              >
                {isArabic ? 'استمع إلى البودكاست' : 'Listen to Podcast'}
              </button>
            </div>
          </div>

          {/* Right Image Feature */}
          <div className="lg:col-span-5 flex justify-center">
            <div className="relative group">
              <div className="absolute -inset-2 bg-linear-to-r from-[#c87042]/20 to-amber-500/20 rounded-3xl blur-lg opacity-70 group-hover:opacity-100 transition duration-500" />
              <div className="relative bg-white dark:bg-slate-800 p-3 rounded-3xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden max-w-sm">
                <img
                  src="/assets/images/dr-yosra-morsy.png"
                  alt="Dr. Yosra Morsy"
                  className="w-full h-auto rounded-2xl object-cover"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/book-school.png';
                  }}
                />
                <div className="pt-3 text-center">
                  <p className="text-xs font-bold text-slate-800 dark:text-slate-100">
                    Dr. Yosra Morsy
                  </p>
                  <p className="text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
                    Cairo · London · Parumala · Global
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4 Pillars of Oasis Psychology Creations */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9c441a] dark:text-[#f0a57a]">
            {isArabic ? 'ركائز واحة الإبداع' : 'Institutional Pillars'}
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
            {isArabic ? 'كيف نحدث الفرق في الصحة النفسية؟' : 'How We Transform Mental Healthcare'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-amber-50 dark:bg-amber-950/40 text-[#9c441a] dark:text-[#f0a57a] flex items-center justify-center font-bold">
              01
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              {isArabic ? 'التدريب العملي والإشراف' : 'Clinical Training & Supervision'}
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
              {isArabic
                ? 'تأهيل المعالجين النفسيين بمناهج إكلينيكية حية، ومتابعة دقيقة لكافة الحالات.'
                : 'Accredited training cohorts empowering therapists with structured supervision and practical diagnostics.'}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-blue-50 dark:bg-blue-950/40 text-blue-600 flex items-center justify-center font-bold">
              02
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              {isArabic ? 'الابتكار والغرفة الافتراضية' : 'Sensory & Virtual Lab'}
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
              {isArabic
                ? 'استخدام الواقع الافتراضي والأصوات الحيوية لتهدئة الجهاز العصبي وتنظيم المشاعر.'
                : 'Pioneering VR therapeutic environments and multi-sensory biofeedback stabilization.'}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 text-emerald-600 flex items-center justify-center font-bold">
              03
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              {isArabic ? 'العافية المجتمعية والنوادي' : 'Community Circles & Clubs'}
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
              {isArabic
                ? 'دوائر تعافٍ آمنة، نوادٍ سينمائية وقرائية لتعزيز الوعي الذاتي والتضامن الإنساني.'
                : 'Healing circles, expressive cinema clubs, and bibliotherapy spaces for empathetic support.'}
            </p>
          </div>

          <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl border border-slate-200/80 dark:border-slate-800 space-y-3">
            <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center font-bold">
              04
            </div>
            <h4 className="font-bold text-sm text-slate-900 dark:text-white">
              {isArabic ? 'المعرفة والنشر العلمي' : 'Scientific Publications & Podcast'}
            </h4>
            <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
              {isArabic
                ? 'مجلة يسرى الدولية وبودكاست نبض الوعي لتبسيط الدراسات المعمقة لكل مهتم.'
                : 'International peer-informed magazine and podcast episodes bridging academia with daily life.'}
            </p>
          </div>
        </div>
      </section>

      {/* International Magazine Section */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-5xl mx-auto text-center">
        <div className="bg-linear-to-br from-[#192734] to-[#253849] rounded-3xl p-8 sm:p-12 text-white shadow-xl space-y-5">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c87042]">
            International Publication
          </span>
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-serif italic max-w-2xl mx-auto">
            Yosra Morsy International Magazine For Psychology & Well-being
          </h2>
          <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-xl mx-auto">
            {isArabic
              ? 'إصدار علمي إكلينيكي دوري يجمع أحدث الأبحاث والدراسات الميدانية ومقالات الخبراء حول الصحة النفسية والعلاج النفسي التكاملي.'
              : 'A clinically grounded publication bringing together cutting-edge findings, practitioner case notes, and reflections on global mental wellness.'}
          </p>
          <div className="pt-2 flex flex-wrap justify-center gap-4">
            <button
              onClick={() => navigateTo('content-knowledge')}
              className="px-6 py-3 bg-[#c87042] hover:bg-[#b05d32] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer flex items-center gap-2"
            >
              <span>{isArabic ? 'تصفح أعداد المجلة والبودكاست' : 'Explore Magazine & Podcasts'}</span>
              <ArrowRight className={`w-4 h-4 ${isArabic ? 'rotate-180' : ''}`} />
            </button>
            <button
              onClick={() => navigateTo('shop')}
              className="px-6 py-3 bg-white/10 hover:bg-white/20 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
            >
              {isArabic ? 'تصفح المتجر والمراجع' : 'Visit Bookstore'}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
