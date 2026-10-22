import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Users,
  Heart,
  BookOpen,
  Globe2,
  Sparkles,
  Calendar,
  CheckCircle2,
  Film,
  Compass
} from 'lucide-react';
import { Language, PageId } from '../../types';
import { PageHeader } from '../common/PageHeader';

interface CommunityWellnessViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const CommunityWellnessView: React.FC<CommunityWellnessViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  const isArabic = language === 'ar';
  const [openCircle, setOpenCircle] = useState<string | null>('women');
  const [openClub, setOpenClub] = useState<string | null>('reading');
  const [filterType, setFilterType] = useState<'all' | 'circles' | 'clubs'>('all');

  const circles = [
    {
      id: 'women',
      title: "WOMEN'S SECRET CIRCLE",
      arabicTitle: 'دائرة النساء السرية للدعم والتعافي',
      description:
        'A sacred, confidential sanctuary for women to unpack identity, generational patterns, hormonal well-being, career transitions, and emotional boundaries in a safe, non-judgmental environment.',
      arabicDesc:
        'مساحة مقدسة وسرية تتيح للنساء استكشاف الهوية، الأنماط المتوارثة، والحدود النفسية في بيئة آمنة تخلو تماماً من الأحكام المسبقة.',
      schedule: 'Bi-weekly on Saturdays · Online & In-person Cairo',
      facilitator: 'Dr. Yosra Morsy & Senior Clinical Associates'
    },
    {
      id: 'addiction',
      title: 'HEALING CIRCLE FOR ADDICTION RECOVERY',
      arabicTitle: 'دائرة التعافي من الإدمان والاضطرابات السلوكية',
      description:
        'A compassionate, evidence-informed support space for individuals navigating substance, behavioral, and digital addictive tendencies. Focuses on relapse prevention, somatic regulation, and peer accountability.',
      arabicDesc:
        'دائرة داعمة ومبنية على الأدلة للمتعافين من الإدمان والميل السلوكي القهري مع التركيز على الوقاية من الانتكاسة والتنظيم الجسدي.',
      schedule: 'Weekly on Tuesday Evenings',
      facilitator: 'Addiction Specialist Team'
    },
    {
      id: 'bereavement',
      title: 'BEREAVEMENT & GRIEF COMPANIONSHIP CIRCLE',
      arabicTitle: 'دائرة مرافقة الفقد والحداد النفسي',
      description:
        'Honoring loss, navigating complicated grief, and discovering gentle communal companionship during life’s most disorienting chapters.',
      arabicDesc:
        'مرافقة إنسانية متخصصة لاحتواء مشاعر الفقد والحزن المركب، وإعادة نسج خيوط المعنى في الفترات الأكثر صعوبة.',
      schedule: 'Bi-weekly on Sunday Afternoons',
      facilitator: 'Palliative & Bereavement Counselor'
    }
  ];

  const clubs = [
    {
      id: 'reading',
      title: 'OASIS REFLECTIVE READING CLUB',
      arabicTitle: 'نادي الواحة للقراءة التأملية والعلاج بالقراءة',
      description:
        'Monthly deep dives into seminal psychology texts, existential literature, and memoirs of resilience. Each book is accompanied by reflective journaling prompts and guided clinical discussion.',
      arabicDesc:
        'لقاءات شهرية تغوص في أمهات كتب علم النفس والأدب الوجودي مع كراسات تأمل إكلينيكية موجّهة بإشراف د. يسرى.',
      currentBook: 'Man’s Search for Meaning by Viktor Frankl',
      schedule: 'Last Thursday of every month'
    },
    {
      id: 'cinema',
      title: 'CINEMA THERAPY & PSYCHOANALYSIS SALON',
      arabicTitle: 'صالون السينما التحليلية والعلاج بالفن السابع',
      description:
        'Screening and unpacking award-winning films through psychological archetypes, trauma lenses, and subconscious symbolisms.',
      arabicDesc:
        'مشاهدة وتحليل أفلام سينمائية منتقاة بعناية عبر منظور التحليل النفسي ودراسة الرموز اللاشعورية في الشخصيات.',
      currentBook: 'The Whale (Aronofsky) · Theme: Grief & Body Image',
      schedule: 'Third Friday of every month'
    },
    {
      id: 'cross-culture',
      title: 'CROSS-CULTURE EXCHANGE CLUB',
      arabicTitle: 'نادي التبادل الثقافي النفسي الدولي',
      description:
        'Connecting psychologists, researchers, and mental health enthusiasts from across the Arab world, Europe, and Asia to share cultural paradigms of suffering, healing rituals, and therapeutic adaptations.',
      arabicDesc:
        'جسر حواري يربط بين الباحثين والممارسين في العالم العربي وأوروبا لتبادل الرؤى حول أشكال المعاناة وطقوس الشفاء عبر الثقافات.',
      schedule: 'Quarterly Global Gathering',
      languages: 'English & Arabic bilingual discussion'
    }
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Direct URL */}
      <PageHeader
        pageId="community-wellness"
        title={isArabic ? 'خدمات عافية المجتمع ونوادي الدعم' : 'Community Wellness Services'}
        subtitle={
          isArabic
            ? 'دوائر تعافٍ آمنة، نوادٍ للقراءة التأملية والعلاج السينمائي، وملتقيات للتبادل الثقافي الداعم للصحة النفسية.'
            : 'Confidential healing circles, reflective reading clubs, and cinema therapy salons for shared resilience.'
        }
        categoryTag={isArabic ? 'العافية المجتمعية والمساحات الآمنة' : 'Community Spaces & Healing Circles'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
        {/* Filter Pills */}
        <div className="flex items-center justify-center gap-3 text-xs">
          <button
            onClick={() => setFilterType('all')}
            className={`px-4 py-2 rounded-xl font-bold cursor-pointer transition-all ${
              filterType === 'all'
                ? 'bg-[#c87042] text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {isArabic ? 'جميع البرامج' : 'All Offerings'}
          </button>
          <button
            onClick={() => setFilterType('circles')}
            className={`px-4 py-2 rounded-xl font-bold cursor-pointer transition-all ${
              filterType === 'circles'
                ? 'bg-[#c87042] text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {isArabic ? 'دوائر الواحة (Circles)' : 'OASIS Circles'}
          </button>
          <button
            onClick={() => setFilterType('clubs')}
            className={`px-4 py-2 rounded-xl font-bold cursor-pointer transition-all ${
              filterType === 'clubs'
                ? 'bg-[#c87042] text-white shadow-md'
                : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300'
            }`}
          >
            {isArabic ? 'نوادي الواحة (Clubs)' : 'OASIS Clubs'}
          </button>
        </div>

        {/* Section 1: OASIS Circles */}
        {(filterType === 'all' || filterType === 'circles') && (
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-[#9c441a]/10 text-[#9c441a] dark:text-[#f0a57a] mx-auto flex items-center justify-center">
                <Users className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#192734] dark:text-white font-serif">
                {isArabic ? 'دوائر الواحة للدعم والتضامن' : 'OASIS Healing Circles'}
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-normal">
                {isArabic
                  ? 'مساحات نفسية مقننة وسرية للغاية تتيح التعافي الجماعي واكتساب القوة المشتركة'
                  : 'Confidential, professionally held spaces for communal healing, boundary exploration, and shared emotional strength'}
              </p>
            </div>

            <div className="space-y-3">
              {circles.map((circle) => (
                <div
                  key={circle.id}
                  className="border border-slate-300/80 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50/50 dark:bg-slate-800/40"
                >
                  <button
                    onClick={() => setOpenCircle(openCircle === circle.id ? null : circle.id)}
                    className="w-full p-5 flex items-center justify-between text-left hover:bg-slate-100/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-[#9c441a] dark:text-[#f0a57a] uppercase tracking-wider block">
                        Confidential Circle
                      </span>
                      <h4 className="font-extrabold text-sm text-[#192734] dark:text-white">
                        {isArabic ? circle.arabicTitle : circle.title}
                      </h4>
                    </div>
                    {openCircle === circle.id ? (
                      <ChevronUp className="w-5 h-5 text-[#9c441a] dark:text-[#f0a57a]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500" />
                    )}
                  </button>

                  {openCircle === circle.id && (
                    <div className="p-5 pt-0 border-t border-slate-200 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300 space-y-3 font-normal">
                      <p className="leading-relaxed mt-3">
                        {isArabic ? circle.arabicDesc : circle.description}
                      </p>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 text-[11px] font-medium">
                        <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300/80 dark:border-slate-700/60">
                          <Calendar className="w-3.5 h-3.5 text-[#9c441a] dark:text-[#f0a57a]" />
                          <span>{circle.schedule}</span>
                        </div>
                        <div className="flex items-center gap-2 p-2 rounded-lg bg-white dark:bg-slate-900 border border-slate-300/80 dark:border-slate-700/60">
                          <Sparkles className="w-3.5 h-3.5 text-[#9c441a] dark:text-[#f0a57a]" />
                          <span>{circle.facilitator}</span>
                        </div>
                      </div>
                      <div className="pt-2">
                        <button
                          onClick={openAppointmentModal}
                          className="px-5 py-2.5 rounded-xl bg-[#c87042] text-white font-bold hover:bg-[#b05d32] transition-colors cursor-pointer"
                        >
                          {isArabic ? 'طلب الانضمام لهذه الدائرة' : 'Request to Join this Circle'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Section 2: OASIS Clubs */}
        {(filterType === 'all' || filterType === 'clubs') && (
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-6">
            <div className="text-center max-w-xl mx-auto space-y-2">
              <div className="w-12 h-12 rounded-2xl bg-amber-500/10 text-amber-700 mx-auto flex items-center justify-center">
                <BookOpen className="w-6 h-6" />
              </div>
              <h3 className="text-2xl font-bold text-[#192734] dark:text-white font-serif">
                {isArabic ? 'نوادي الواحة الثقافية والتأملية' : 'OASIS Reflective & Culture Clubs'}
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 font-normal">
                {isArabic
                  ? 'مساحات فكرية وأدبية وسينمائية لتعميق الوعي الذاتي وتحليل الأعمال الإنسانية'
                  : 'Bibliotherapy, cinema analysis, and global cross-cultural exchange bridging literature and therapy'}
              </p>
            </div>

            <div className="space-y-3">
              {clubs.map((club) => (
                <div
                  key={club.id}
                  className="border border-slate-200 dark:border-slate-800 rounded-2xl overflow-hidden bg-slate-50/50 dark:bg-slate-800/40"
                >
                  <button
                    onClick={() => setOpenClub(openClub === club.id ? null : club.id)}
                    className="w-full p-5 flex items-center justify-between text-left hover:bg-slate-100/60 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-[#c87042] uppercase tracking-wider block">
                        Culture & Reflection
                      </span>
                      <h4 className="font-extrabold text-sm text-[#192734] dark:text-white">
                        {isArabic ? club.arabicTitle : club.title}
                      </h4>
                    </div>
                    {openClub === club.id ? (
                      <ChevronUp className="w-5 h-5 text-[#c87042]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-400" />
                    )}
                  </button>

                  {openClub === club.id && (
                    <div className="p-5 pt-0 border-t border-slate-200 dark:border-slate-700/60 text-xs text-slate-600 dark:text-slate-300 space-y-3">
                      <p className="leading-relaxed mt-3">
                        {isArabic ? club.arabicDesc : club.description}
                      </p>
                      {club.currentBook && (
                        <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-xl border border-amber-200/60 dark:border-amber-800/40 text-amber-900 dark:text-amber-200 text-xs">
                          <strong>{isArabic ? 'العمل المختار حالياً: ' : 'Current Spotlight Work: '}</strong>
                          <span>{club.currentBook}</span>
                        </div>
                      )}
                      <div className="flex items-center gap-2 text-[11px] text-slate-500">
                        <Calendar className="w-3.5 h-3.5 text-[#c87042]" />
                        <span>{club.schedule}</span>
                      </div>
                      <div className="pt-2">
                        <button
                          onClick={openAppointmentModal}
                          className="px-5 py-2.5 rounded-xl bg-[#c87042] text-white font-bold hover:bg-[#b05d32] transition-colors cursor-pointer"
                        >
                          {isArabic ? 'التسجيل في النادي' : 'Register for Club'}
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
};
