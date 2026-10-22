import React from 'react';
import {
  ArrowRight,
  BookOpen,
  Brain,
  Globe2,
  Users,
  Award,
  Sparkles,
  HeartHandshake,
  Lightbulb,
  Headphones,
  Check,
  ChevronRight
} from 'lucide-react';
import { PageId, Language } from '../../types';
import { testimonialsData } from '../../data/mockData';

interface HomeViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const HomeView: React.FC<HomeViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  return (
    <div className="w-full">
      {/* 1. Hero Section */}
      <section className="relative w-full overflow-hidden bg-gradient-to-br from-[#121f2d] via-[#1a2d3f] to-[#0f172a] text-white py-20 lg:py-28 px-6 sm:px-12 border-b border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Text */}
          <div className="lg:col-span-7 space-y-6 text-left">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/10 text-amber-300 text-xs font-semibold backdrop-blur-sm">
              <Sparkles className="w-3.5 h-3.5" />
              <span>{language === 'ar' ? 'منصة متكاملة للصحة النفسية' : 'Integrated Mental Health Platform'}</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-light text-white tracking-tight leading-[1.15] font-serif-title">
              {language === 'ar' ? (
                <>حيث يلتقي علم النفس بالابتكار — <br /><span className="italic font-normal text-amber-200">لكل عقل، في كل مكان</span></>
              ) : (
                <>Where Psychology Meets Innovation — <br /><span className="italic font-normal text-amber-200">For Every Mind, Everywhere</span></>
              )}
            </h1>

            <p className="text-sm sm:text-base text-slate-300 max-w-xl font-light leading-relaxed">
              {language === 'ar'
                ? 'برامج تدريبية معتمدة دوليًا، استشارات إكلينيكية، غرف حسية افتراضية، وأبحاث نفسية تطبيقية يقودها نخبة من المتخصصين.'
                : 'Globally accredited clinical training, professional supervision, sensory virtual rooms, and applied psychological research.'}
            </p>

            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={() => navigateTo('continuing-education')}
                className="bg-[#c87042] hover:bg-[#b56034] text-white font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-lg shadow-lg hover:shadow-xl transition-all cursor-pointer flex items-center gap-2 active:scale-95"
              >
                <span>{language === 'ar' ? 'ابدأ الآن' : 'GET STARTED'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
              <button
                onClick={openAppointmentModal}
                className="bg-white/15 hover:bg-white/25 backdrop-blur-md text-white border border-white/30 font-bold text-xs uppercase tracking-widest px-8 py-3.5 rounded-lg shadow transition-all cursor-pointer active:scale-95"
              >
                {language === 'ar' ? 'طلب موعد' : 'REQUEST AN APPOINTMENT'}
              </button>
            </div>
          </div>

          {/* Right Spherical World Art */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative group flex items-center justify-center">
              <div className="absolute -inset-4 rounded-full bg-cyan-500/20 blur-xl group-hover:bg-cyan-500/30 transition-all duration-700" />
              <img
                src="/assets/images/globe-clean.png"
                alt="Global Connection in Psychology"
                className="relative w-72 sm:w-88 h-auto object-contain p-2 drop-shadow-2xl group-hover:scale-105 transition-transform duration-500"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Four Main Unit Circles */}
      <section className="bg-white dark:bg-slate-900 py-16 px-6 sm:px-12 border-b border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {/* Unit 1: Community Wellness */}
            <button
              onClick={() => navigateTo('community-wellness')}
              className="group flex flex-col items-center text-center p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-cyan-50 dark:bg-cyan-950/40 border-2 border-cyan-100 dark:border-cyan-800 flex items-center justify-center text-cyan-600 dark:text-cyan-400 group-hover:scale-110 group-hover:shadow-md transition-all">
                <HeartHandshake className="w-10 h-10" />
              </div>
              <h3 className="mt-4 font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-[#c87042] transition-colors leading-snug">
                {language === 'ar' ? 'خدمات العافية المجتمعية' : 'Community Wellness Services Unit'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                {language === 'ar' ? 'دوائر الدعم والتعافي والأندية' : 'Support circles & healing'}
              </p>
            </button>

            {/* Unit 2: Continuing Education */}
            <button
              onClick={() => navigateTo('continuing-education')}
              className="group flex flex-col items-center text-center p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-sky-50 dark:bg-sky-950/40 border-2 border-sky-100 dark:border-sky-800 flex items-center justify-center text-sky-600 dark:text-sky-400 group-hover:scale-110 group-hover:shadow-md transition-all">
                <BookOpen className="w-10 h-10" />
              </div>
              <h3 className="mt-4 font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-[#c87042] transition-colors leading-snug">
                {language === 'ar' ? 'وحدة التعليم المستمر' : 'Continuing Education Unit'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                {language === 'ar' ? 'التدريب الإكلينيكي والإشراف' : 'Clinical training & supervision'}
              </p>
            </button>

            {/* Unit 3: Content & Knowledge */}
            <button
              onClick={() => navigateTo('content-knowledge')}
              className="group flex flex-col items-center text-center p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-amber-50 dark:bg-amber-950/40 border-2 border-amber-100 dark:border-amber-800 flex items-center justify-center text-amber-600 dark:text-amber-400 group-hover:scale-110 group-hover:shadow-md transition-all">
                <Lightbulb className="w-10 h-10" />
              </div>
              <h3 className="mt-4 font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-[#c87042] transition-colors leading-snug">
                {language === 'ar' ? 'وحدة المحتوى والمعرفة' : 'Content & Knowledge Unit'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                {language === 'ar' ? 'البودكاست، المجلة والمحادثات' : 'Podcast, Magazine & Talks'}
              </p>
            </button>

            {/* Unit 4: Creativity & Innovation */}
            <button
              onClick={() => navigateTo('creativity-innovation')}
              className="group flex flex-col items-center text-center p-4 rounded-2xl hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-all cursor-pointer"
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 rounded-full bg-teal-50 dark:bg-teal-950/40 border-2 border-teal-100 dark:border-teal-800 flex items-center justify-center text-teal-600 dark:text-teal-400 group-hover:scale-110 group-hover:shadow-md transition-all">
                <Brain className="w-10 h-10" />
              </div>
              <h3 className="mt-4 font-bold text-sm sm:text-base text-slate-900 dark:text-slate-100 group-hover:text-[#c87042] transition-colors leading-snug">
                {language === 'ar' ? 'وحدة الإبداع والابتكار' : 'Creativity & Innovation Unit'}
              </h3>
              <p className="text-xs text-slate-600 dark:text-slate-400 font-medium mt-1">
                {language === 'ar' ? 'المختبر النفسي والغرف الحسية' : 'Sensory labs & AI innovation'}
              </p>
            </button>
          </div>
        </div>
      </section>

      {/* 3. Founder Spotlight: Dr. Yosra Morsy */}
      <section className="py-20 px-6 sm:px-12 bg-slate-50/60 dark:bg-slate-900/40 relative overflow-hidden">
        {/* Subtle decorative background circles */}
        <div className="absolute right-0 top-1/2 -translate-y-1/2 w-96 h-96 rounded-full border border-teal-200/50 dark:border-teal-900/30 pointer-events-none -mr-20" />
        <div className="absolute right-20 top-1/2 -translate-y-1/2 w-64 h-64 rounded-full border border-teal-300/40 dark:border-teal-800/20 pointer-events-none" />

        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <span className="text-xs font-bold tracking-widest uppercase text-[#c87042]">
                {language === 'ar' ? 'القيادة والرؤية' : 'Leadership & Vision'}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-[#1c2a38] dark:text-white mt-1">
                YOSRA MORSY
              </h2>
            </div>

            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300 font-normal">
              Founder & CEO of Oasis Psychology Creations <strong>Yosra Morsy</strong> is a licensed
              clinical psychologist and psychotherapist with over a decade of experience in
              psychotherapy, mental health training, and psychological innovation. She is
              currently a Ph.D. candidate in Clinical Psychology, and her work integrates science,
              creativity, and accessibility in mental health care.
            </p>

            <p className="text-sm sm:text-base leading-relaxed text-slate-700 dark:text-slate-300">
              Through Oasis Psychology Creations, Yosra leads pioneering initiatives that support
              both professionals and communities, including: <em>Pulse of Awareness Podcast</em> —
              Exploring self-awareness, emotional intelligence, and personal growth.
            </p>

            <div className="pt-2 border-t border-slate-200 dark:border-slate-800 text-xs font-semibold text-slate-600 dark:text-slate-400 flex items-center gap-2">
              <Award className="w-4 h-4 text-[#c87042]" />
              <span>Visiting Faculty at St. Gregorios College of Social Science, Parumala, India</span>
            </div>

            <div className="flex gap-4 pt-2">
              <button
                onClick={() => navigateTo('about')}
                className="px-6 py-2.5 bg-[#1c2a38] text-white hover:bg-slate-800 rounded-lg text-xs font-bold tracking-wide uppercase transition-colors cursor-pointer"
              >
                {language === 'ar' ? 'اقرأ السيرة الذاتية كاملة' : 'Read Full Biography'}
              </button>
              <button
                onClick={openAppointmentModal}
                className="px-6 py-2.5 border border-[#c87042] text-[#c87042] hover:bg-[#c87042] hover:text-white rounded-lg text-xs font-bold tracking-wide uppercase transition-all cursor-pointer"
              >
                {language === 'ar' ? 'حجز استشارة' : 'Book Session'}
              </button>
            </div>
          </div>

          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="relative">
              <img
                src="/assets/images/dr-yosra-morsy.png"
                alt="Dr. Yosra Morsy - Founder & CEO"
                className="w-80 sm:w-96 rounded-2xl shadow-xl object-contain bg-white/60 dark:bg-slate-800/60 p-2 border border-slate-200/80 dark:border-slate-700"
                onError={(e) => {
                  (e.target as HTMLElement).style.display = 'none';
                }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* 4. Innovation Cards Grid (Lab, Creative Solutions, AI, Climate, Sensory Room) */}
      <section className="py-20 px-6 sm:px-12 bg-white dark:bg-slate-900 border-t border-slate-100 dark:border-slate-800">
        <div className="max-w-7xl mx-auto">
          <div className="text-center max-w-2xl mx-auto mb-14">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#1c2a38] dark:text-white">
              {language === 'ar' ? 'وحدات الابتكار والتميز' : 'Pioneering Psychological Innovation'}
            </h2>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 font-medium mt-2">
              {language === 'ar'
                ? 'استكشف بيئات العلاج التفاعلية ومشاريع الذكاء الاصطناعي في الصحة النفسية'
                : 'Explore interactive therapeutic environments, sensory laboratories, and digital wellness tools'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {/* Card 1 */}
            <div
              onClick={() => navigateTo('creativity-innovation')}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 dark:border-slate-800 cursor-pointer transition-all duration-300"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src="/assets/images/lab-card.png"
                  alt="OASIS Psychology Lab"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/creativity-banner.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
                  <h3 className="text-white font-bold text-lg leading-tight">
                    OASIS Psychology Lab
                  </h3>
                </div>
              </div>
              <div className="p-5 bg-white dark:bg-slate-800">
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                  A cutting-edge space where groundbreaking psychological research meets innovation,
                  sparking new ideas to improve mental health practices.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div
              onClick={() => navigateTo('creativity-innovation')}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 dark:border-slate-800 cursor-pointer transition-all duration-300"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src="/assets/images/creative-card.png"
                  alt="Creative Solutions in Psychology"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/creativity-banner.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
                  <h3 className="text-white font-bold text-lg leading-tight">
                    Creative Solutions in Psychology
                  </h3>
                </div>
              </div>
              <div className="p-5 bg-white dark:bg-slate-800">
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                  Thinking outside the box to develop unique, effective approaches to tackle today’s
                  complex mental health challenges.
                </p>
              </div>
            </div>

            {/* Card 3 */}
            <div
              onClick={() => navigateTo('creativity-innovation')}
              className="group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 dark:border-slate-800 cursor-pointer transition-all duration-300"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src="/assets/images/ai-tech-card.png"
                  alt="AI and Technology in Mental Health"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/creativity-banner.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
                  <h3 className="text-white font-bold text-lg leading-tight">
                    AI and Technology in Mental Health
                  </h3>
                </div>
              </div>
              <div className="p-5 bg-white dark:bg-slate-800">
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                  Leveraging ethical artificial intelligence to enhance therapeutic support,
                  delivering personalized wellness experiences.
                </p>
              </div>
            </div>

            {/* Card 4 (Double span or wide) */}
            <div
              onClick={() => navigateTo('creativity-innovation')}
              className="sm:col-span-2 lg:col-span-1 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 dark:border-slate-800 cursor-pointer transition-all duration-300"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src="/assets/images/climate-card.png"
                  alt="Future of Climate Education"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/creativity-banner.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
                  <h3 className="text-white font-bold text-lg leading-tight">
                    Future of Climate Education
                  </h3>
                </div>
              </div>
              <div className="p-5 bg-white dark:bg-slate-800">
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                  Pioneering the future of climate education, blending environmental awareness with
                  neuro-psychological insights.
                </p>
              </div>
            </div>

            {/* Card 5 (Sensory Room) */}
            <div
              onClick={() => navigateTo('creativity-innovation')}
              className="sm:col-span-2 lg:col-span-2 group relative rounded-2xl overflow-hidden shadow-sm hover:shadow-xl border border-slate-200 dark:border-slate-800 cursor-pointer transition-all duration-300"
            >
              <div className="h-56 overflow-hidden relative">
                <img
                  src="/assets/images/sensory-room.png"
                  alt="Sensory Virtual Room"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/sensory-card.png';
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent flex items-end p-5">
                  <div>
                    <span className="text-[10px] tracking-wider uppercase font-bold text-amber-300 block mb-0.5">
                      Signature Experience
                    </span>
                    <h3 className="text-white font-bold text-xl leading-tight">
                      Sensory Virtual Room
                    </h3>
                  </div>
                </div>
              </div>
              <div className="p-5 bg-white dark:bg-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed max-w-xl font-normal">
                  An innovative therapeutic environment that uses immersive virtual technologies to
                  foster relaxation, mindfulness, and sensory regulation.
                </p>
                <span className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] flex items-center gap-1 shrink-0">
                  Try Interactive Demo <ChevronRight className="w-4 h-4" />
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Key Metrics Counter Strip */}
      <section className="bg-slate-50 dark:bg-slate-800/50 py-16 px-6 sm:px-12 border-y border-slate-200/80 dark:border-slate-800">
        <div className="max-w-7xl mx-auto grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-8 text-center">
          <div className="space-y-1">
            <span className="text-4xl sm:text-5xl font-black text-[#1c2a38] dark:text-white font-mono tabular-nums">
              60+
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {language === 'ar' ? 'متدرب نشط' : 'Learners'}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-4xl sm:text-5xl font-black text-[#1c2a38] dark:text-white font-mono tabular-nums">
              7
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {language === 'ar' ? 'مستويات تعليمية' : 'Inter-level Education'}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-4xl sm:text-5xl font-black text-[#1c2a38] dark:text-white font-mono tabular-nums">
              12
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {language === 'ar' ? 'دفعة متخرجة' : 'Graduates Cohorts'}
            </p>
          </div>

          <div className="space-y-1">
            <span className="text-4xl sm:text-5xl font-black text-[#1c2a38] dark:text-white font-mono tabular-nums">
              35+
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {language === 'ar' ? 'دولة مشاركة' : 'Countries Reached'}
            </p>
          </div>

          <div className="col-span-2 sm:col-span-1 space-y-1">
            <span className="text-4xl sm:text-5xl font-black text-[#9c441a] dark:text-[#f97316] font-mono tabular-nums">
              1,594
            </span>
            <p className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {language === 'ar' ? 'ساعة تدريب منشورة' : 'Courses Published'}
            </p>
          </div>
        </div>
      </section>

      {/* 6. OASIS Core Values */}
      <section className="py-20 px-6 sm:px-12 bg-white dark:bg-slate-900">
        <div className="max-w-7xl mx-auto text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-[#9c441a] dark:text-[#f0a57a]">
            WHAT MAKES US DIFFERENT
          </span>
          <h2 className="text-3xl sm:text-4xl font-black text-[#1c2a38] dark:text-white mt-1">
            OASIS Core Values
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mt-14 text-left">
            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] uppercase tracking-wider block mb-2">01</span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                Psychological Innovation
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                Breaking traditional boundaries by merging clinical rigor with sensory immersion, AI tools, and creative expression.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] uppercase tracking-wider block mb-2">02</span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                Cultural Attunement
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                Grounding every psychological framework in diverse cultural realities, ensuring care that is deeply sensitive and respectful.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] uppercase tracking-wider block mb-2">03</span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                Evidence-Based Integrity
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                Upholding strict ethical and professional standards across all clinical supervision, research, and self-study curricula.
              </p>
            </div>

            <div className="p-6 rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/50 dark:bg-slate-800/40">
              <span className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] uppercase tracking-wider block mb-2">04</span>
              <h3 className="font-bold text-base text-slate-900 dark:text-white mb-2">
                Accessible Connection
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                Empowering individuals and clinicians globally through community circles, reflective reading clubs, and open knowledge.
              </p>
            </div>
          </div>

          {/* Join Us CTA */}
          <div className="mt-14 p-8 rounded-2xl bg-slate-100 dark:bg-slate-800 max-w-2xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-6">
            <span className="font-bold text-base sm:text-lg text-slate-900 dark:text-white uppercase tracking-wider">
              {language === 'ar' ? 'انضم إلى مجتمعنا اليوم' : 'JOIN US'}
            </span>
            <button
              onClick={() => navigateTo('continuing-education')}
              className="bg-[#c87042] hover:bg-[#b56034] text-white font-bold text-xs uppercase tracking-widest px-8 py-3 rounded shadow transition-all cursor-pointer whitespace-nowrap"
            >
              {language === 'ar' ? 'سجل الآن' : 'GET STARTED'}
            </button>
          </div>
        </div>
      </section>

      {/* 7. Testimonials: Real Stories. Real Impact */}
      <section className="py-24 px-6 sm:px-12 bg-gradient-to-b from-[#d97c47] via-[#c87042] to-[#b35e32] text-white relative">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
              Real Stories. Real Impact
            </h2>
            <p className="text-xs sm:text-sm text-amber-100 mt-2 font-medium">
              Feedback from mental health professionals, students, and practitioners worldwide
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonialsData.map((t) => (
              <div
                key={t.id}
                className="bg-white text-slate-800 rounded-2xl p-6 shadow-xl relative flex flex-col justify-between"
              >
                <div className="relative mb-6">
                  <span className="text-4xl font-serif text-[#c87042] opacity-30 select-none">“</span>
                  <p className="text-xs sm:text-sm leading-relaxed text-slate-800 italic font-medium">
                    {t.quote}
                  </p>
                </div>

                <div className="flex items-center gap-3 pt-4 border-t border-slate-200">
                  <div className="w-10 h-10 rounded-full bg-[#c87042] text-white flex items-center justify-center font-bold text-sm">
                    {t.author.charAt(0)}
                  </div>
                  <div>
                    <h3 className="font-bold text-xs text-slate-900">{t.author}</h3>
                    <p className="text-[11px] text-slate-600 font-semibold">
                      {t.role} · {t.location}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};
