import React, { useState, useEffect } from 'react';
import {
  Sparkles,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Moon,
  Sun,
  Palette,
  Eye,
  Activity,
  Heart,
  Cpu,
  Leaf,
  Layers,
  ArrowRight
} from 'lucide-react';
import { Language, PageId } from '../../types';
import { PageHeader } from '../common/PageHeader';

interface CreativityInnovationViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const CreativityInnovationView: React.FC<CreativityInnovationViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  const isArabic = language === 'ar';

  // Sensory Virtual Room interactive state
  const [ambientTheme, setAmbientTheme] = useState<'cyan' | 'amber' | 'indigo' | 'emerald'>('cyan');
  const [isPlayingAudio, setIsPlayingAudio] = useState(false);
  const [breathPhase, setBreathPhase] = useState<'Inhale' | 'Hold' | 'Exhale' | 'Rest'>('Inhale');
  const [breathTimer, setBreathTimer] = useState(4);

  // Breathing pacer loop
  useEffect(() => {
    const timer = setInterval(() => {
      setBreathTimer((prev) => {
        if (prev <= 1) {
          setBreathPhase((current) => {
            if (current === 'Inhale') return 'Hold';
            if (current === 'Hold') return 'Exhale';
            if (current === 'Exhale') return 'Rest';
            return 'Inhale';
          });
          return 4;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const themeColors = {
    cyan: 'from-cyan-950/80 via-blue-900/60 to-slate-900 border-cyan-500/30 text-cyan-400',
    amber: 'from-amber-950/80 via-orange-900/60 to-slate-900 border-amber-500/30 text-amber-400',
    indigo: 'from-indigo-950/80 via-purple-900/60 to-slate-900 border-indigo-500/30 text-indigo-400',
    emerald: 'from-emerald-950/80 via-teal-900/60 to-slate-900 border-emerald-500/30 text-emerald-400'
  };

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Direct URL */}
      <PageHeader
        pageId="creativity-innovation"
        title={isArabic ? 'وحدة الإبداع والابتكار والغرفة الافتراضية' : 'Creativity & Innovation Unit'}
        subtitle={
          isArabic
            ? 'فضاءات علاجية تفاعلية، أبحاث رائدة في الذكاء الاصطناعي الأخلاقي، والغرفة الافتراضية الحسية لتنظيم الانفعالات.'
            : 'Interactive therapeutic environments, cutting-edge AI in mental health, and sensory virtual laboratories.'
        }
        categoryTag={isArabic ? 'مختبر الابتكار والتقنيات العلاجية' : 'Psychological Innovation Lab'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      {/* 1. Lush Dew Hero Banner */}
      <section className="relative w-full h-72 sm:h-80 overflow-hidden flex items-center justify-center text-center">
        <img
          src="/assets/images/creativity-banner.png"
          alt="Creativity & Innovation Unit"
          className="absolute inset-0 w-full h-full object-cover brightness-75"
          onError={(e) => {
            (e.target as HTMLElement).style.display = 'none';
          }}
        />
        <div className="absolute inset-0 bg-slate-950/60 backdrop-blur-[1px]" />
        <div className="relative z-10 max-w-4xl mx-auto px-6 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-amber-300">
            {isArabic ? 'حيث يلتقي التعاطف الإنساني بالاكتشاف العلمي' : 'Human Empathy & Scientific Discovery'}
          </span>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-white tracking-tight drop-shadow-lg font-serif">
            {isArabic ? 'تصميم تجارب تعافٍ غامرة ومستدامة' : 'Immersive Therapeutic Experience Design'}
          </h2>
          <p className="text-xs sm:text-sm text-slate-200 max-w-xl mx-auto drop-shadow">
            {isArabic
              ? 'تطوير أدوات علاجية حديثة تشمل الغرف الحسية، التحفيز الثنائي، ونماذج الدعم النفسي الرقمي الموثوقة.'
              : 'Pioneering sensory regulation technologies and modern digital wellness tools.'}
          </p>
        </div>
      </section>

      {/* 2. Visual Unit Grid (5 Cards) */}
      <section className="py-16 px-4 sm:px-6 lg:px-8 max-w-7xl mx-auto">
        <div className="text-center max-w-2xl mx-auto mb-12 space-y-2">
          <span className="text-xs font-bold uppercase tracking-widest text-[#c87042]">
            {isArabic ? 'أقسام الوحدة الخمسة' : 'Unit Initiatives'}
          </span>
          <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
            {isArabic ? 'مشاريع ومختبرات الإبداع السيكولوجي' : 'Core Creative & Technological Domains'}
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {/* Card 1 */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-[#c87042]/50 transition-all group flex flex-col justify-between">
            <div className="h-56 overflow-hidden relative">
              <img
                src="/assets/images/lab-card.png"
                alt="OASIS Psychology Lab"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#192734]/90 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Laboratory
              </div>
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-extrabold text-base text-[#192734] dark:text-white">
                  OASIS Psychology Lab
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed mt-2 font-normal">
                  {isArabic
                    ? 'فضاء علمي متقدم تلتقي فيه الأبحاث النفسية المعاصرة بالابتكار العملي لابتكار تقنيات تدعم ممارسات الصحة النفسية.'
                    : 'A cutting-edge space where groundbreaking psychological research meets innovation, sparking new ideas to improve mental health practices.'}
                </p>
              </div>
              <button
                onClick={() => navigateTo('research')}
                className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] flex items-center gap-1.5 hover:underline pt-2 cursor-pointer"
              >
                <span>{isArabic ? 'استكشف مشاريع المختبر' : 'Explore Lab Projects'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isArabic ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Card 2 */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-[#c87042]/50 transition-all group flex flex-col justify-between">
            <div className="h-56 overflow-hidden relative">
              <img
                src="/assets/images/creative-card.png"
                alt="Creative Solutions in Psychology"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#c87042] text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Interventions
              </div>
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-extrabold text-base text-[#192734] dark:text-white">
                  Creative Solutions in Psychology
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed mt-2 font-normal">
                  {isArabic
                    ? 'التفكير خارج الأطر التقليدية لتطوير مقاربات علاجية فريدة وفعالة في التعامل مع التحديات النفسية المركبة.'
                    : 'Thinking outside the box to develop unique, effective approaches to tackle today’s complex mental health challenges.'}
                </p>
              </div>
              <button
                onClick={() => navigateTo('community-wellness')}
                className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] flex items-center gap-1.5 hover:underline pt-2 cursor-pointer"
              >
                <span>{isArabic ? 'عرض البرامج الإبداعية' : 'View Creative Modalities'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isArabic ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Card 3 */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-[#c87042]/50 transition-all group flex flex-col justify-between">
            <div className="h-56 overflow-hidden relative">
              <img
                src="/assets/images/ai-tech-card.png"
                alt="AI and Technology in Mental Health"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-purple-700 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Digital AI
              </div>
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-extrabold text-base text-[#192734] dark:text-white">
                  AI and Technology in Mental Health
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed mt-2 font-normal">
                  {isArabic
                    ? 'تسخير تقنيات الذكاء الاصطناعي الأخلاقي لتعزيز مسارات الدعم الإكلينيكي وتقديم أدوات عافية مخصصة ومحمية الخصوصية.'
                    : 'Leveraging ethical artificial intelligence to enhance therapeutic support, delivering personalized wellness experiences.'}
                </p>
              </div>
              <button
                onClick={openAppointmentModal}
                className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] flex items-center gap-1.5 hover:underline pt-2 cursor-pointer"
              >
                <span>{isArabic ? 'طلب استشارة تقنية' : 'Inquire on Tech Fellowships'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isArabic ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Card 4 */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border border-slate-200/80 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-[#c87042]/50 transition-all group flex flex-col justify-between">
            <div className="h-56 overflow-hidden relative">
              <img
                src="/assets/images/climate-card.png"
                alt="Future of Climate Education"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-emerald-700 text-white text-[10px] font-bold px-3 py-1 rounded-full uppercase tracking-wider">
                Eco-Psychology
              </div>
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-extrabold text-base text-[#192734] dark:text-white">
                  Future of Climate Education
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed mt-2 font-normal">
                  {isArabic
                    ? 'ريادة مستقبل التثقيف البيئي من خلال دمج الوعي المناخي مع الرؤى العصبية والنفسية لعلاج قلق المناخ.'
                    : 'Pioneering the future of climate education, blending environmental awareness with neuro-psychological insights on eco-anxiety.'}
                </p>
              </div>
              <button
                onClick={() => navigateTo('research')}
                className="text-xs font-bold text-[#9c441a] dark:text-[#f0a57a] flex items-center gap-1.5 hover:underline pt-2 cursor-pointer"
              >
                <span>{isArabic ? 'أبحاث البيئة والنفس' : 'Eco-Psychology Research'}</span>
                <ArrowRight className={`w-3.5 h-3.5 ${isArabic ? 'rotate-180' : ''}`} />
              </button>
            </div>
          </div>

          {/* Card 5 - Signature Experience */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl overflow-hidden border-2 border-[#c87042]/40 shadow-md hover:shadow-xl transition-all group flex flex-col justify-between sm:col-span-2 lg:col-span-2">
            <div className="h-56 overflow-hidden relative">
              <img
                src="/assets/images/sensory-card.png"
                alt="Sensory Virtual Room"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute top-4 left-4 bg-[#c87042] text-white text-[10px] font-extrabold px-3 py-1 rounded-full uppercase tracking-wider shadow-md">
                Signature Experience
              </div>
            </div>
            <div className="p-6 space-y-3 flex-1 flex flex-col justify-between">
              <div>
                <h4 className="font-extrabold text-lg text-[#192734] dark:text-white">
                  Sensory Virtual Room
                </h4>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed mt-2 font-normal">
                  {isArabic
                    ? 'بيئة علاجية مبتكرة تستخدم تقنيات المحاكاة الافتراضية التفاعلية لتعزيز الاسترخاء واليقظة الذهنية والتنظيم الحسي للجهاز العصبي.'
                    : 'An innovative therapeutic environment that uses immersive virtual technologies to foster relaxation, mindfulness, and sensory regulation.'}
                </p>
              </div>
              <div className="pt-2">
                <a
                  href="#sensory-demo"
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#c87042] text-white text-xs font-bold hover:bg-[#b05d32] transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>{isArabic ? 'جرب جهاز التنظيم الحسي بالأسفل' : 'Try Interactive Demo Below'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Interactive Sensory Virtual Room Experience Component */}
      <section id="sensory-demo" className="py-12 px-4 sm:px-6 lg:px-8 max-w-6xl mx-auto">
        <div
          className={`rounded-3xl p-8 sm:p-12 border bg-linear-to-br shadow-2xl transition-all duration-700 relative overflow-hidden ${
            themeColors[ambientTheme]
          }`}
        >
          {/* Subtle Ambient Rings */}
          <div className="absolute -top-24 -right-24 w-96 h-96 rounded-full bg-white/5 blur-3xl pointer-events-none" />
          <div className="absolute -bottom-24 -left-24 w-96 h-96 rounded-full bg-black/20 blur-3xl pointer-events-none" />

          <div className="relative z-10 max-w-4xl mx-auto space-y-8 text-center">
            <div className="space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-extrabold tracking-wider uppercase bg-white/10 backdrop-blur-md">
                <Sparkles className="w-3.5 h-3.5" />
                Live Sensory Pacer
              </span>
              <h3 className="text-3xl sm:text-4xl font-extrabold text-white font-serif">
                {isArabic ? 'محاكي الاسترخاء والتنظيم الحسي' : 'Interactive Sensory Stabilization'}
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 max-w-lg mx-auto">
                {isArabic
                  ? 'اتبع وتيرة التنفس الرباعي لتهدئة استجابة العصب الحائر وتصفية الذهن.'
                  : 'Follow the 4-4-4-4 rhythmic pacing circle to stimulate vagal nerve balance and quieten the sympathetic overdrive.'}
              </p>
            </div>

            {/* Breathing Visualizer Pacer */}
            <div className="flex flex-col items-center justify-center py-6">
              <div
                className={`w-44 h-44 sm:w-52 sm:h-52 rounded-full border-4 flex flex-col items-center justify-center transition-all duration-1000 shadow-2xl ${
                  breathPhase === 'Inhale'
                    ? 'scale-110 border-white bg-white/20'
                    : breathPhase === 'Hold'
                    ? 'scale-110 border-amber-300 bg-amber-300/20'
                    : breathPhase === 'Exhale'
                    ? 'scale-90 border-cyan-300 bg-cyan-300/10'
                    : 'scale-95 border-slate-400 bg-slate-400/10'
                }`}
              >
                <span className="text-xs uppercase font-extrabold tracking-widest text-white/80">
                  {breathPhase}
                </span>
                <span className="text-4xl sm:text-5xl font-black text-white font-mono my-1">
                  {breathTimer}s
                </span>
                <span className="text-[10px] text-white/70">
                  {isArabic ? 'تنفس هادئ' : 'Box Breathing'}
                </span>
              </div>
            </div>

            {/* Atmosphere & Sound Controls */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <div className="flex items-center gap-2 bg-black/40 backdrop-blur-md p-1.5 rounded-2xl border border-white/10 text-xs text-white">
                <Palette className="w-4 h-4 ml-2 text-white/70" />
                <button
                  onClick={() => setAmbientTheme('cyan')}
                  className={`px-3 py-1.5 rounded-xl cursor-pointer transition-colors ${
                    ambientTheme === 'cyan' ? 'bg-cyan-600 font-bold' : 'hover:bg-white/10'
                  }`}
                >
                  {isArabic ? 'نسيم أزرق' : 'Cyan Sea'}
                </button>
                <button
                  onClick={() => setAmbientTheme('amber')}
                  className={`px-3 py-1.5 rounded-xl cursor-pointer transition-colors ${
                    ambientTheme === 'amber' ? 'bg-amber-600 font-bold' : 'hover:bg-white/10'
                  }`}
                >
                  {isArabic ? 'دفء ذهبي' : 'Sunset Amber'}
                </button>
                <button
                  onClick={() => setAmbientTheme('emerald')}
                  className={`px-3 py-1.5 rounded-xl cursor-pointer transition-colors ${
                    ambientTheme === 'emerald' ? 'bg-emerald-600 font-bold' : 'hover:bg-white/10'
                  }`}
                >
                  {isArabic ? 'سكينة خضراء' : 'Forest Green'}
                </button>
                <button
                  onClick={() => setAmbientTheme('indigo')}
                  className={`px-3 py-1.5 rounded-xl cursor-pointer transition-colors ${
                    ambientTheme === 'indigo' ? 'bg-indigo-600 font-bold' : 'hover:bg-white/10'
                  }`}
                >
                  {isArabic ? 'هدوء ليلي' : 'Night Indigo'}
                </button>
              </div>

              <button
                onClick={() => setIsPlayingAudio(!isPlayingAudio)}
                className="flex items-center gap-2 px-4 py-2 bg-black/40 hover:bg-black/60 backdrop-blur-md text-white rounded-2xl border border-white/10 text-xs font-bold transition-all cursor-pointer"
              >
                {isPlayingAudio ? (
                  <>
                    <Volume2 className="w-4 h-4 text-emerald-400" />
                    <span>{isArabic ? 'صوت المطر والترددات نشط' : 'Binaural Audio Active'}</span>
                  </>
                ) : (
                  <>
                    <VolumeX className="w-4 h-4 text-white/70" />
                    <span>{isArabic ? 'تشغيل الترددات الحسية' : 'Play Binaural Tone'}</span>
                  </>
                )}
              </button>
            </div>

            <div className="pt-4">
              <button
                onClick={openAppointmentModal}
                className="px-8 py-3.5 bg-white text-slate-900 hover:bg-slate-100 rounded-xl font-bold text-xs uppercase tracking-wider transition-all shadow-xl cursor-pointer"
              >
                {isArabic ? 'حجز جلسة في الغرفة الحسية الافتراضية' : 'Book Full Sensory Room Immersion'}
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
