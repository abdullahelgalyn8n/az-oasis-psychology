import React, { useState } from 'react';
import {
  FileText,
  Download,
  Play,
  Pause,
  Headphones,
  Video,
  Smartphone,
  ExternalLink,
  Sparkles,
  CheckCircle2,
  Calendar,
  Volume2,
  Share2,
  BookOpen
} from 'lucide-react';
import { Language, PageId, PodcastEpisode } from '../../types';
import { podcastEpisodes } from '../../data/mockData';
import { PageHeader } from '../common/PageHeader';

interface ContentKnowledgeViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const ContentKnowledgeView: React.FC<ContentKnowledgeViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  const isArabic = language === 'ar';
  const [activePodcast, setActivePodcast] = useState<string | null>(podcastEpisodes[0]?.id || null);
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [audioProgress, setAudioProgress] = useState<number>(35);
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [activeTab, setActiveTab] = useState<'all' | 'podcast' | 'magazine' | 'talks' | 'apps'>('all');

  const currentPlayingEpisode = podcastEpisodes.find((ep) => ep.id === activePodcast) || podcastEpisodes[0];

  const handleDownloadPDF = () => {
    setDownloadSuccess(true);
    setTimeout(() => setDownloadSuccess(false), 5000);
  };

  const togglePlayEpisode = (id: string) => {
    if (activePodcast === id) {
      setIsPlaying(!isPlaying);
    } else {
      setActivePodcast(id);
      setIsPlaying(true);
      setAudioProgress(0);
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Direct URL */}
      <PageHeader
        pageId="content-knowledge"
        title={isArabic ? 'وحدة المحتوى والمعرفة والإعلام النفسي' : 'Content & Knowledge Unit'}
        subtitle={
          isArabic
            ? 'بودكاست نبض الوعي، مجلة يسرى مرسي الدولية، سلسلة أحاديث الواحة، وتطبيقات الدعم النفسي الرقمي.'
            : 'Pulse of Awareness podcast, Yosra’s International Psychology Magazine, OASIS Talks, and digital wellness tools.'
        }
        categoryTag={isArabic ? 'المعرفة والنشر والإعلام' : 'Knowledge Translation & Media'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-12">
        {/* Navigation Sub-Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none text-xs">
          {[
            { id: 'all', labelEn: 'All Media', labelAr: 'جميع الوسائط' },
            { id: 'podcast', labelEn: 'Pulse of Awareness Podcast', labelAr: 'بودكاست نبض الوعي' },
            { id: 'magazine', labelEn: "Yosra's Magazine", labelAr: 'مجلة يسرى الدولية' },
            { id: 'talks', labelEn: 'OASIS Talks', labelAr: 'أحاديث الواحة' },
            { id: 'apps', labelEn: 'Wellness Apps', labelAr: 'التطبيقات الرقمية' }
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

        {/* 1. Pulse of Awareness Podcast Section */}
        {(activeTab === 'all' || activeTab === 'podcast') && (
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-8">
            <div className="text-center max-w-2xl mx-auto space-y-2">
              <span className="text-xs font-bold uppercase tracking-widest text-[#c87042]">
                Audio Psychoeducation
              </span>
              <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
                Pulse of Awareness Podcast
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 max-w-xl mx-auto">
                {isArabic
                  ? 'حوارات عميقة ومثمرة بقيادة د. يسرى مرسي تستكشف اليقظة النفسية، الذكاء العاطفي، وتفكيك التوتر اليومي.'
                  : 'Weekly insightful episodes hosted by Dr. Yosra Morsy exploring self-awareness, emotional intelligence, and relational healing.'}
              </p>
            </div>

            {/* Featured Active Player Bar */}
            <div className="bg-linear-to-r from-[#192734] to-[#253849] rounded-2xl p-6 text-white shadow-xl space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div className="flex items-center gap-4">
                  <button
                    onClick={() => setIsPlaying(!isPlaying)}
                    className="w-14 h-14 rounded-2xl bg-[#c87042] hover:bg-[#b05d32] text-white flex items-center justify-center shadow-lg transition-transform active:scale-95 cursor-pointer shrink-0"
                    aria-label={isPlaying ? 'Pause episode' : 'Play episode'}
                  >
                    {isPlaying ? <Pause className="w-6 h-6" /> : <Play className="w-6 h-6 fill-white ml-0.5" />}
                  </button>
                  <div>
                    <span className="text-[10px] font-bold uppercase tracking-wider text-[#c87042] block">
                      Now Playing · Episode #{currentPlayingEpisode.episodeNumber}
                    </span>
                    <h4 className="font-bold text-sm sm:text-base leading-snug">
                      {isArabic && currentPlayingEpisode.arabicTitle
                        ? currentPlayingEpisode.arabicTitle
                        : currentPlayingEpisode.title}
                    </h4>
                    <span className="text-[11px] text-slate-300">
                      {currentPlayingEpisode.duration} · {currentPlayingEpisode.date}
                    </span>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs px-3 py-1 rounded-full bg-white/10 text-slate-200">
                    Host: Dr. Yosra Morsy
                  </span>
                </div>
              </div>

              {/* Progress Slider */}
              <div className="space-y-1">
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={audioProgress}
                  onChange={(e) => setAudioProgress(Number(e.target.value))}
                  className="w-full accent-[#c87042] cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>12:15</span>
                  <span>{currentPlayingEpisode.duration}</span>
                </div>
              </div>
            </div>

            {/* Episodes List Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {podcastEpisodes.map((ep) => (
                <div
                  key={ep.id}
                  onClick={() => togglePlayEpisode(ep.id)}
                  className={`p-5 rounded-2xl border transition-all cursor-pointer flex flex-col justify-between ${
                    activePodcast === ep.id
                      ? 'border-[#c87042] bg-[#c87042]/5 dark:bg-[#c87042]/10 shadow-md'
                      : 'border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700 bg-white dark:bg-slate-900'
                  }`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between text-xs text-slate-600 dark:text-slate-400 font-semibold">
                      <span className="font-bold text-[#9c441a] dark:text-[#f0a57a]">Episode #{ep.episodeNumber}</span>
                      <span className="font-mono">{ep.duration}</span>
                    </div>
                    <h5 className="font-bold text-sm text-[#192734] dark:text-white leading-snug">
                      {isArabic && ep.arabicTitle ? ep.arabicTitle : ep.title}
                    </h5>
                    <p className="text-xs text-slate-700 dark:text-slate-300 line-clamp-2 leading-relaxed font-normal">
                      {isArabic && ep.arabicDescription ? ep.arabicDescription : ep.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between pt-3 mt-2 border-t border-slate-200 dark:border-slate-800 text-xs font-medium">
                    <div className="flex items-center gap-1.5 text-slate-700 dark:text-slate-300">
                      <Calendar className="w-3.5 h-3.5 text-slate-500" />
                      <span>{ep.date}</span>
                    </div>
                    <button className="font-bold text-[#9c441a] dark:text-[#f0a57a] flex items-center gap-1">
                      {activePodcast === ep.id && isPlaying ? (
                        <>
                          <Pause className="w-3.5 h-3.5" />
                          <span>Pause</span>
                        </>
                      ) : (
                        <>
                          <Play className="w-3.5 h-3.5 fill-[#9c441a] dark:fill-[#f0a57a]" />
                          <span>Play</span>
                        </>
                      )}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* 2. Yosra’s Psychology Magazine Section */}
        {(activeTab === 'all' || activeTab === 'magazine') && (
          <section className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-10 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
              <div className="lg:col-span-7 space-y-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#9c441a] dark:text-[#f0a57a]">
                  Print & Digital Magazine
                </span>
                <h3 className="text-2xl sm:text-3xl font-extrabold text-[#192734] dark:text-white font-serif">
                  Yosra’s Magazine For Psychology & Well-being
                </h3>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                  {isArabic
                    ? 'مجلة دورية شاملة تجمع بين التحقيقات الإكلينيكية، مراجعات أحدث دراسات الأعصاب، وتجارب التعافي الواقعية من مختلف أرجاء الوطن العربي والعالم.'
                    : 'A comprehensive periodical synthesizing empirical neuroscience breakthroughs, practitioner interviews, and cross-cultural wellness reflections into an engaging, visually polished digest.'}
                </p>

                <div className="space-y-2 bg-slate-50 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-200/60 dark:border-slate-700/60 text-xs text-slate-700 dark:text-slate-300">
                  <div className="font-bold text-slate-900 dark:text-white uppercase tracking-wider text-[11px]">
                    {isArabic ? 'أبرز ملفات العدد الأخير (Issue #03):' : 'Key Features in Latest Issue (Issue #03):'}
                  </div>
                  <ul className="space-y-1.5">
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c87042]" />
                      <span>Decolonizing Psychotherapy: What Western Manuals Miss</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c87042]" />
                      <span>The Architecture of Multi-Sensory Relaxation Rooms</span>
                    </li>
                    <li className="flex items-center gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#c87042]" />
                      <span>Therapist Burnout: Practical Restorative Rhythms</span>
                    </li>
                  </ul>
                </div>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    onClick={handleDownloadPDF}
                    className="px-6 py-3 rounded-xl bg-[#c87042] hover:bg-[#b05d32] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md flex items-center gap-2 cursor-pointer"
                  >
                    <Download className="w-4 h-4" />
                    <span>{isArabic ? 'تحميل العدد بصيغة PDF مجاناً' : 'Download Free PDF Copy'}</span>
                  </button>
                  <button
                    onClick={() => navigateTo('shop')}
                    className="px-6 py-3 rounded-xl bg-slate-100 hover:bg-slate-200 dark:bg-slate-800 dark:hover:bg-slate-700 text-slate-800 dark:text-slate-200 text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer"
                  >
                    {isArabic ? 'طلب النسخة المطبوعة' : 'Order Print Editions'}
                  </button>
                </div>

                {downloadSuccess && (
                  <div className="p-3 bg-emerald-50 dark:bg-emerald-950/40 text-emerald-700 dark:text-emerald-300 rounded-xl text-xs flex items-center gap-2 animate-in fade-in">
                    <CheckCircle2 className="w-4 h-4 shrink-0" />
                    <span>
                      {isArabic
                        ? 'تم بدء تحميل النسخة الإلكترونية لمجلة يسرى بنجاح!'
                        : 'Your PDF issue has been generated and downloaded successfully!'}
                    </span>
                  </div>
                )}
              </div>

              <div className="lg:col-span-5 flex justify-center">
                <div className="relative group">
                  <img
                    src="/assets/images/book-memoir.png"
                    alt="Yosra Magazine Cover"
                    className="w-56 sm:w-64 rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-700 group-hover:scale-105 transition-transform duration-300"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = '/assets/images/book-school.png';
                    }}
                  />
                  <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 bg-[#192734] text-white text-[11px] font-bold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
                    Issue #03 · Winter 2025
                  </span>
                </div>
              </div>
            </div>
          </section>
        )}

        {/* 3. OASIS Talks & Digital Apps */}
        {(activeTab === 'all' || activeTab === 'talks' || activeTab === 'apps') && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-purple-50 dark:bg-purple-950/40 text-purple-600 flex items-center justify-center">
                  <Video className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold text-[#192734] dark:text-white font-serif">
                  OASIS Talks Series
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isArabic
                    ? 'محاضرات قصيرة وملهمة يلقيها نخبة من المتحدثين في علم النفس والأعصاب والتربية لمناقشة قضايا التغيير الإنساني.'
                    : 'Curated 15-minute thought-provoking talks by psychologists, neuroscientists, and authors dissecting modern mental challenges.'}
                </p>
              </div>
              <button
                onClick={() => navigateTo('events')}
                className="w-full py-2.5 rounded-xl border border-slate-200 dark:border-slate-700 text-xs font-bold text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              >
                {isArabic ? 'تصفح مواعيد Talks القادمة' : 'View Talks Schedule'}
              </button>
            </div>

            <div className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-200/80 dark:border-slate-800 shadow-sm space-y-4 flex flex-col justify-between">
              <div className="space-y-3">
                <div className="w-10 h-10 rounded-xl bg-cyan-50 dark:bg-cyan-950/40 text-cyan-600 flex items-center justify-center">
                  <Smartphone className="w-5 h-5" />
                </div>
                <h4 className="text-xl font-bold text-[#192734] dark:text-white font-serif">
                  OASIS Digital Wellness Apps
                </h4>
                <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed">
                  {isArabic
                    ? 'أدوات رقمية محمية بالكامل لمتابعة المزاج، ضبط وتيرة التنفس الحسي، وتدوين الملاحظات العلاجية بالهاتف.'
                    : 'Upcoming companion mobile applications for vagal breathing, mood trajectory tracking, and secure therapeutic homework.'}
                </p>
              </div>
              <button
                onClick={openAppointmentModal}
                className="w-full py-2.5 rounded-xl bg-[#c87042] text-white text-xs font-bold hover:bg-[#b05d32] transition-colors cursor-pointer"
              >
                {isArabic ? 'الانضمام للقائمة التجريبية المبكرة' : 'Join Early Beta Access'}
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
