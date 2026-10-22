import React, { useState } from 'react';
import {
  ChevronDown,
  ChevronUp,
  Globe,
  Award,
  Users,
  CheckCircle2,
  BookOpen,
  ArrowRight,
  Heart,
  Briefcase,
  GraduationCap,
  Sparkles,
  Calendar,
  FileCheck
} from 'lucide-react';
import { Language, PageId, Internship } from '../../types';
import { internshipsData } from '../../data/mockData';
import { PageHeader } from '../common/PageHeader';

interface ContinuingEducationViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const ContinuingEducationView: React.FC<ContinuingEducationViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  const isArabic = language === 'ar';
  const [activeTab, setActiveTab] = useState<'all' | 'modules' | 'prep' | 'supervision' | 'internships' | 'volunteering'>('all');
  const [openTrainingIndex, setOpenTrainingIndex] = useState<number | null>(0);
  const [openGlobalPrep, setOpenGlobalPrep] = useState(false);
  const [openInternshipId, setOpenInternshipId] = useState<string | null>(internshipsData[0]?.id || null);
  const [volunteerModalOpen, setVolunteerModalOpen] = useState(false);
  const [selectedInternshipForModal, setSelectedInternshipForModal] = useState<Internship | null>(null);

  const trainingModules = [
    {
      title: 'SELF-STUDY COURSES',
      arabicTitle: 'دورات التعلم الذاتي المعتمدة',
      icon: '📚',
      desc: 'Self-paced professional mental health modules with digital workbooks, recorded clinical masterclasses, and certified hours upon assessment completion.',
      arabicDesc: 'برامج دراسية ذاتية مرنة للأخصائيين تشمل كراسات عمل إكلينيكية، محاضرات مسجلة، وشهادات معتمدة بعد اجتياز التقييم.',
      items: [
        'Cognitive Behavioral Therapy for Anxiety & Mood Disorders',
        'Clinical Writing Skills in English for International Practice',
        'Trauma-Informed Psychoeducation & Somatic Basics',
        'Neuropsychological Foundations for Counselors'
      ]
    },
    {
      title: 'PSYCHOTHERAPY TRAINING',
      arabicTitle: 'تدريب العلاج النفسي المتقدم',
      icon: '🩺',
      desc: 'Cohort-based advanced clinical psychotherapeutic training focusing on case formulation, therapeutic alliance, boundary management, and evidence-based interventions.',
      arabicDesc: 'تدريب تفاعلي نخبوي يركز على صياغة الحالة، بناء العلاقة العلاجية، وإدارة الحدود المهنية مع استعراض تطبيقات عملية.',
      items: [
        'Live simulated patient sessions with senior faculty',
        'In-depth review of DSM-5-TR and ICD-11 criteria',
        'Cross-cultural psychodynamic and relational dynamics',
        'Ethical dilemma navigation and legal responsibilities'
      ]
    },
    {
      title: 'PSYCHOLOGY TRAINING',
      arabicTitle: 'التدريب التأسيسي في علم النفس',
      icon: '🎓',
      desc: 'Foundational and intermediate training for psychology students, graduates, and allied healthcare professionals preparing for licensure or career advancement.',
      arabicDesc: 'تدريب تأسيسي لطلاب وخريجي علم النفس يركز على المقابلات الإكلينيكية وتطبيق المقاييس والاختبارات النفسية.',
      items: [
        'Psychometric testing and assessment scoring',
        'Active listening and counseling interview techniques',
        'Crisis intervention and suicide risk assessment',
        'Community mental health program design'
      ]
    }
  ];

  const supervisionDomains = [
    {
      title: 'Cognitive Behavioral Therapy (CBT)',
      arabicTitle: 'العلاج المعرفي السلوكي (CBT)',
      hours: '50-100 Hours',
      focus: 'Thought records, behavioral experiments, core schema restructuring, and exposure protocols.'
    },
    {
      title: 'Integrative Psychodynamic & Relational',
      arabicTitle: 'العلاج التكاملي والدينامي العلائقي',
      hours: '50-100 Hours',
      focus: 'Defense mechanisms, transference/countertransference, early attachment adaptations, and corrective emotional experience.'
    },
    {
      title: 'Trauma & Somatic Grounding',
      arabicTitle: 'علاج الصدمات والتجذير الجسدي',
      hours: '60-120 Hours',
      focus: 'Polyvagal-informed somatic interventions, window of tolerance mapping, and phased trauma processing.'
    },
    {
      title: 'Clinical Case Formulation & Documentation',
      arabicTitle: 'الصياغة الإكلينيكية والتوثيق المعتمد',
      hours: '30-60 Hours',
      focus: 'SOAP & DAP notes in English, DSM-5 multi-axial conceptualization, and international licensing audit standards.'
    },
    {
      title: 'Ethics & Cross-Cultural Competence',
      arabicTitle: 'الأخلاقيات المهنية والملاءمة الثقافية',
      hours: '20-40 Hours',
      focus: 'Therapist self-care, dual relationships, multicultural ethics, and decolonizing therapeutic modalities.'
    }
  ];

  return (
    <div className="w-full min-h-screen bg-slate-50/50 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Shareable Route */}
      <PageHeader
        pageId="continuing-education"
        title={isArabic ? 'التعليم المستمر والتدريب الإكلينيكي' : 'Continuing Education & Training'}
        subtitle={
          isArabic
            ? 'برامج تدريبية معتمدة، إشراف إكلينيكي متقدم، وبرامج تدريب عملي تلبي أعلى المعايير العالمية بإشراف د. يسرى مرسي.'
            : 'Accredited training programs, clinical supervision, and international internship tracks designed to meet global professional standards.'
        }
        categoryTag={isArabic ? 'الاعتماد والتدريب الإكلينيكي' : 'Accredited Professional Programs'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Navigation Sub-Tabs Bar */}
        <div className="flex items-center gap-2 overflow-x-auto pb-4 scrollbar-none text-xs">
          {[
            { id: 'all', labelEn: 'All Sections', labelAr: 'جميع الأقسام' },
            { id: 'modules', labelEn: 'Training Modules', labelAr: 'الوحدات التدريبية' },
            { id: 'prep', labelEn: "Yosra's Global Psych Prep", labelAr: 'برنامج الإعداد العالمي' },
            { id: 'supervision', labelEn: 'Clinical Supervision', labelAr: 'الإشراف الإكلينيكي' },
            { id: 'internships', labelEn: 'Internship Programs', labelAr: 'التدريب العملي والزمالة' },
            { id: 'volunteering', labelEn: 'Volunteering', labelAr: 'العمل التطوعي' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as typeof activeTab)}
              className={`px-4 py-2 rounded-xl font-medium shrink-0 transition-all cursor-pointer ${
                activeTab === tab.id
                  ? 'bg-[#c87042] text-white font-bold shadow-md shadow-[#c87042]/20'
                  : 'bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 hover:border-[#c87042]'
              }`}
            >
              {isArabic ? tab.labelAr : tab.labelEn}
            </button>
          ))}
        </div>

        {/* 1. Navy Training Hero Section */}
        {(activeTab === 'all' || activeTab === 'modules') && (
          <section className="mt-4 bg-[#192734] text-white rounded-3xl p-6 sm:p-10 lg:p-12 shadow-xl border border-slate-800">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-6 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#c87042]">
                  {isArabic ? 'وحدات التعليم المتخصص' : 'Specialized Education'}
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight font-serif">
                  {isArabic ? 'التدريب والتعليم الإكلينيكي' : 'Clinical Training & Masterclasses'}
                </h2>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed font-light">
                  {isArabic
                    ? 'في واحة الإبداع، نؤمن بالتطور المستمر والتمكن المعرفي في مجال الصحة النفسية. برامجنا التدريبية مصممة لتواكب المعايير الدولية وتمنحك ساعات تدريبية معتمدة لدعم مسيرتك المهنية.'
                    : 'At Oasis, we believe in continuous growth and mastery in the field of mental health. Our training programs are designed to meet global standards and offer accredited hours to support your professional development.'}
                </p>
                <div className="pt-2">
                  <button
                    onClick={openAppointmentModal}
                    className="px-6 py-2.5 bg-[#c87042] hover:bg-[#b05d32] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {isArabic ? 'سجل في دفعة التدريب القادمة' : 'Enroll in Next Cohort'}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-6 space-y-3">
                {trainingModules.map((module, idx) => (
                  <div
                    key={idx}
                    className="border border-slate-700 rounded-2xl overflow-hidden bg-slate-900/60 backdrop-blur-xs"
                  >
                    <button
                      onClick={() => setOpenTrainingIndex(openTrainingIndex === idx ? null : idx)}
                      className="w-full p-4 sm:p-5 flex items-center justify-between text-left hover:bg-slate-800/80 transition-colors cursor-pointer"
                    >
                      <div className="flex items-center gap-3">
                        <span className="text-2xl">{module.icon}</span>
                        <div>
                          <span className="font-bold text-xs sm:text-sm tracking-wider uppercase block text-white">
                            {isArabic ? module.arabicTitle : module.title}
                          </span>
                        </div>
                      </div>
                      {openTrainingIndex === idx ? (
                        <ChevronUp className="w-4 h-4 text-[#c87042]" />
                      ) : (
                        <ChevronDown className="w-4 h-4 text-slate-400" />
                      )}
                    </button>

                    {openTrainingIndex === idx && (
                      <div className="p-5 pt-0 border-t border-slate-800 text-xs text-slate-300 space-y-3">
                        <p className="text-slate-300 leading-relaxed">
                          {isArabic ? module.arabicDesc : module.desc}
                        </p>
                        <ul className="space-y-1.5 pl-2">
                          {module.items.map((item, i) => (
                            <li key={i} className="flex items-start gap-2">
                              <CheckCircle2 className="w-3.5 h-3.5 text-[#c87042] shrink-0 mt-0.5" />
                              <span>{item}</span>
                            </li>
                          ))}
                        </ul>
                        <div className="pt-2">
                          <button
                            onClick={openAppointmentModal}
                            className="text-xs font-bold text-[#c87042] hover:underline cursor-pointer"
                          >
                            {isArabic ? 'طلب تفاصيل المنهج والجدول ←' : 'Request Full Syllabus & Schedule →'}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}

        {/* 2. Yosra's Global Psych Prep Feature */}
        {(activeTab === 'all' || activeTab === 'prep') && (
          <section className="mt-12 bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 lg:p-12 border border-slate-200/80 dark:border-slate-800 shadow-sm">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#c87042]">
                  Global Licensure & Fellowship Prep
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
                  Yosra's Global Psych Prep
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                  {isArabic
                    ? 'برنامج تمكيني حصري صممته د. يسرى مرسي لمساعدة الأخصائيين النفسيين العرب على استيفاء متطلبات المعادلة والاعتماد الدولي في المملكة المتحدة (BPS / HCPC)، الولايات المتحدة (APA)، وأستراليا.'
                    : 'A bespoke preparation initiative designed by Dr. Yosra Morsy for Arab and international psychology professionals seeking foreign licensing, international academic recognition, and cross-border clinical credentials.'}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-800 dark:text-slate-200 font-medium">
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700/50">
                    <Globe className="w-4 h-4 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
                    <span>Cross-Border Credential Audits</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700/50">
                    <FileCheck className="w-4 h-4 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
                    <span>SOAP / DAP Reports in English</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700/50">
                    <GraduationCap className="w-4 h-4 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
                    <span>Ph.D. & Master's Admissions Coaching</span>
                  </div>
                  <div className="flex items-center gap-2 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-300/80 dark:border-slate-700/50">
                    <Award className="w-4 h-4 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
                    <span>Ethics & Clinical Exam Simulations</span>
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    onClick={openAppointmentModal}
                    className="px-6 py-3 bg-[#c87042] hover:bg-[#b05d32] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {isArabic ? 'التقديم لبرنامج الإعداد العالمي' : 'Apply for Global Psych Prep'}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <img
                  src="/assets/images/globe-prep.png"
                  alt="Global Psych Prep"
                  className="w-full max-w-sm rounded-2xl shadow-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 p-2"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = '/assets/images/globe-clean.png';
                  }}
                />
              </div>
            </div>
          </section>
        )}

        {/* 3. Clinical Supervision Tracks */}
        {(activeTab === 'all' || activeTab === 'supervision') && (
          <section className="mt-12 space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#9c441a] dark:text-[#f0a57a]">
                {isArabic ? 'الإشراف المهني المعتمد' : 'Clinical Supervision'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
                {isArabic ? 'مسارات الإشراف الإكلينيكي للأخصائيين' : 'Supervision Domains for Practitioners'}
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 max-w-xl mx-auto font-normal">
                {isArabic
                  ? 'إشراف فردي وجماعي يركز على صقل مهاراتك الإكلينيكية، مراجعة التسجيلات الحية، والالتزام بأعلى المعايير الأخلاقية.'
                  : 'Individual and group clinical supervision providing reflective containment, live case review, and ethical mastery.'}
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {supervisionDomains.map((domain, idx) => (
                <div
                  key={idx}
                  className="bg-white dark:bg-slate-900 rounded-2xl p-6 border border-slate-200/80 dark:border-slate-800 hover:border-[#c87042]/50 hover:shadow-lg transition-all space-y-3 flex flex-col justify-between"
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-[#9c441a] dark:text-[#f0a57a] font-semibold">
                      <span className="bg-[#9c441a]/10 dark:bg-[#c87042]/20 px-2.5 py-0.5 rounded-full font-mono font-bold">
                        {domain.hours}
                      </span>
                      <Award className="w-4 h-4 text-[#9c441a] dark:text-[#f0a57a]" />
                    </div>
                    <h4 className="font-bold text-sm text-[#192734] dark:text-white">
                      {isArabic ? domain.arabicTitle : domain.title}
                    </h4>
                    <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-normal">
                      {domain.focus}
                    </p>
                  </div>
                  <button
                    onClick={openAppointmentModal}
                    className="w-full mt-3 py-2 px-3 rounded-xl text-xs font-bold border border-slate-300 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-[#c87042] hover:text-white hover:border-[#c87042] transition-colors cursor-pointer text-center"
                  >
                    {isArabic ? 'حجز جلسة إشراف' : 'Book Supervision Session'}
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 4. Internship Programs */}
        {(activeTab === 'all' || activeTab === 'internships') && (
          <section className="mt-16 space-y-6">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#c87042]">
                {isArabic ? 'البرامج التدريبية الميدانية' : 'Practical Fellowships'}
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
                {isArabic ? 'برامج التدريب والزمالة الإكلينيكية' : 'Oasis Internship & Fellowship Tracks'}
              </h3>
            </div>

            <div className="space-y-4">
              {internshipsData.map((internship) => (
                <div
                  key={internship.id}
                  className="bg-white dark:bg-slate-900 rounded-2xl border border-slate-200/80 dark:border-slate-800 overflow-hidden shadow-xs"
                >
                  <button
                    onClick={() =>
                      setOpenInternshipId(openInternshipId === internship.id ? null : internship.id)
                    }
                    className="w-full p-5 sm:p-6 flex items-center justify-between text-left hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer"
                  >
                    <div className="space-y-1">
                      <div className="flex items-center gap-3">
                        <span className="text-xs font-bold px-2.5 py-0.5 rounded-full bg-[#9c441a]/10 text-[#9c441a] dark:text-[#f0a57a]">
                          {internship.duration}
                        </span>
                        {internship.mode && (
                          <span className="text-[11px] text-slate-700 dark:text-slate-300 font-semibold">
                            {internship.mode}
                          </span>
                        )}
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-[#192734] dark:text-white mt-1">
                        {isArabic && internship.arabicTitle ? internship.arabicTitle : internship.title}
                      </h4>
                    </div>
                    {openInternshipId === internship.id ? (
                      <ChevronUp className="w-5 h-5 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-slate-500 shrink-0" />
                    )}
                  </button>

                  {openInternshipId === internship.id && (
                    <div className="p-6 pt-0 border-t border-slate-200 dark:border-slate-800 space-y-4 text-xs text-slate-700 dark:text-slate-300">
                      <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
                        {isArabic && internship.arabicDescription
                          ? internship.arabicDescription
                          : internship.description}
                      </p>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2">
                        <div className="space-y-2 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                          <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                            <BookOpen className="w-3.5 h-3.5 text-[#c87042]" />
                            {isArabic ? 'المحاور والمنهج التدريبي' : 'Curriculum Modules'}
                          </h5>
                          <ul className="space-y-1.5">
                            {internship.curriculum.map((item, i) => (
                              <li key={i} className="flex items-start gap-2">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0 mt-0.5" />
                                <span>{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-3 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-xl border border-slate-200/60 dark:border-slate-700/60">
                          <div>
                            <h5 className="font-bold text-slate-800 dark:text-slate-200 uppercase tracking-wider text-[11px] flex items-center gap-1.5">
                              <GraduationCap className="w-3.5 h-3.5 text-[#c87042]" />
                              {isArabic ? 'شروط ومعايير القبول' : 'Prerequisites'}
                            </h5>
                            <p className="text-xs text-slate-600 dark:text-slate-300 mt-1">
                              {internship.prerequisites}
                            </p>
                          </div>

                          {internship.certification && (
                            <div className="pt-2 border-t border-slate-200 dark:border-slate-700">
                              <span className="font-bold text-slate-800 dark:text-slate-200">
                                {isArabic ? 'الشهادة والاعتماد: ' : 'Certification: '}
                              </span>
                              <span>{internship.certification}</span>
                            </div>
                          )}

                          <button
                            onClick={openAppointmentModal}
                            className="w-full mt-2 py-2.5 bg-[#c87042] hover:bg-[#b05d32] text-white rounded-lg text-xs font-bold transition-colors cursor-pointer"
                          >
                            {isArabic ? 'التقديم لهذا البرنامج الآن' : 'Apply for this Internship'}
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 5. Volunteering Section */}
        {(activeTab === 'all' || activeTab === 'volunteering') && (
          <section className="mt-16 bg-linear-to-br from-[#192734] to-[#253849] rounded-3xl p-8 sm:p-12 text-white shadow-xl">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8 space-y-4">
                <span className="text-xs font-bold uppercase tracking-widest text-[#c87042] flex items-center gap-2">
                  <Heart className="w-4 h-4 fill-[#c87042]" />
                  {isArabic ? 'برنامج العمل التطوعي' : 'OASIS Volunteering Community'}
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold font-serif">
                  {isArabic ? 'انضم إلى شبكة متطوعي واحة الإبداع النفسي' : 'Give Back Through Compassionate Psychological Service'}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-2xl">
                  {isArabic
                    ? 'ساهم في مبادرات التوعية النفسية المجتمعية، ترجمة الأبحاث العلمية، تنظيم الندوات التثقيفية، ودعم حملات الوقاية من الإجهاد النفسي والتوعية بالصحة العقلية.'
                    : 'Contribute to grassroots psychological wellness, scientific research translation, community healing circles moderation, and mental health destigmatization worldwide.'}
                </p>
                <div className="pt-2">
                  <button
                    onClick={() => setVolunteerModalOpen(true)}
                    className="px-6 py-3 bg-[#c87042] hover:bg-[#b05d32] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    {isArabic ? 'سجل كمتطوع في الواحة' : 'Join as OASIS Volunteer'}
                  </button>
                </div>
              </div>

              <div className="lg:col-span-4 flex justify-center">
                <img
                  src="/assets/images/volunteer-hands.png"
                  alt="Volunteering hands"
                  className="w-full max-w-xs rounded-2xl shadow-lg border border-slate-700 bg-slate-800/80 p-2"
                />
              </div>
            </div>
          </section>
        )}
      </div>

      {/* Volunteer Registration Modal */}
      {volunteerModalOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs"
          onClick={() => setVolunteerModalOpen(false)}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-2xl p-6 sm:p-8 max-w-lg w-full border border-slate-200 dark:border-slate-800 shadow-2xl space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">
              {isArabic ? 'استمارة التطوع في واحة الإبداع' : 'Oasis Volunteer Application'}
            </h3>
            <p className="text-xs text-slate-500">
              {isArabic
                ? 'شكراً لرغبتك في مشاركة خبراتك وشغفك معنا لدعم الصحة النفسية مجتمعياً.'
                : 'Thank you for your dedication to mental health advocacy and community wellness.'}
            </p>
            <div className="space-y-3">
              <input
                type="text"
                placeholder={isArabic ? 'الاسم بالكامل' : 'Full Name'}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
              />
              <input
                type="email"
                placeholder={isArabic ? 'البريد الإلكتروني' : 'Email Address'}
                className="w-full px-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200"
              />
              <select className="w-full px-3.5 py-2.5 text-xs bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl text-slate-800 dark:text-slate-200">
                <option>{isArabic ? 'الترجمة وصناعة المحتوى العلمي' : 'Scientific Translation & Content Writing'}</option>
                <option>{isArabic ? 'المساعدة في تنظيم الندوات والفعاليات' : 'Event Coordination & Webinar Moderation'}</option>
                <option>{isArabic ? 'التصميم الجرافيكي والتوعية الرقمية' : 'Graphic Design & Digital Awareness'}</option>
                <option>{isArabic ? 'تيسير دوائر الدعم والمجموعات' : 'Community Circle Facilitation Support'}</option>
              </select>
            </div>
            <div className="flex justify-end gap-3 pt-3">
              <button
                onClick={() => setVolunteerModalOpen(false)}
                className="px-4 py-2 text-xs font-semibold rounded-lg text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {isArabic ? 'إلغاء' : 'Cancel'}
              </button>
              <button
                onClick={() => {
                  alert(isArabic ? 'تم استلام طلب التطوع بنجاح!' : 'Application submitted successfully!');
                  setVolunteerModalOpen(false);
                }}
                className="px-5 py-2 text-xs font-bold rounded-lg bg-[#c87042] text-white hover:bg-[#b05d32]"
              >
                {isArabic ? 'إرسال الطلب' : 'Submit Application'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
