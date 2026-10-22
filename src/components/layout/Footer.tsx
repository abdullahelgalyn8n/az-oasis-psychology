import React from 'react';
import { PageId, Language } from '../../types';

interface FooterProps {
  setCurrentPage: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const Footer: React.FC<FooterProps> = ({
  setCurrentPage,
  openAppointmentModal,
  language
}) => {
  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="w-full">
      {/* Pre-footer Callout Banner */}
      <section className="bg-slate-50 dark:bg-slate-900/60 py-20 px-6 sm:px-12 border-t border-slate-200 dark:border-slate-800 text-left">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-medium text-[#192734] dark:text-slate-100 tracking-tight max-w-4xl leading-tight font-serif-title mb-8">
            {language === 'ar'
              ? 'إعادة صياغة الصحة النفسية من خلال الإبداع، الثقافة، والتواصل العالمي'
              : 'Redefining Mental Health Through Creativity, Culture, and Global Connection'}
          </h2>

          <button
            onClick={openAppointmentModal}
            className="inline-block bg-[#c87042] hover:bg-[#b05424] text-white text-xs font-bold uppercase tracking-widest px-7 py-4 rounded-xl shadow-md hover:shadow-lg transition-all cursor-pointer"
          >
            {language === 'ar' ? 'طلب موعد / استشارة' : 'REQUEST AN APPOINTMENT'}
          </button>
        </div>
      </section>

      {/* Main Footer Block (Sand/Beige tone) */}
      <div className="bg-[#e7d7c1] text-[#1c2a38] pt-12 pb-10 px-6 sm:px-12 border-t border-[#d8c5ad]">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          {/* Brand/Founder Tag */}
          <div>
            <span className="text-2xl font-black tracking-tight text-[#142332]">
              Dr . Yosra Morsy
            </span>
            <p className="text-xs text-slate-800 mt-1 max-w-sm font-medium">
              {language === 'ar'
                ? 'واحة الإبداع النفسي - دمج الابتكار والعلاج النفسي والأبحاث التطبيقية.'
                : 'Oasis Psychology Creations — Pioneering integrative psychotherapy, research, and sensory innovation.'}
            </p>
          </div>

          {/* Quick Footer Links */}
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-xs font-bold text-slate-900">
            <button
              onClick={() => navigateTo('home')}
              className="hover:text-[#c87042] transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'الرئيسية' : 'Home'}
            </button>
            <button
              onClick={() => navigateTo('about')}
              className="hover:text-[#c87042] transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'من نحن' : 'About Us'}
            </button>
            <button
              onClick={() => navigateTo('continuing-education')}
              className="hover:text-[#c87042] transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'التدريب' : 'Courses'}
            </button>
            <button
              onClick={() => navigateTo('creativity-innovation')}
              className="hover:text-[#c87042] transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'وحدة الابتكار' : 'Innovation'}
            </button>
            <button
              onClick={() => navigateTo('research')}
              className="hover:text-[#c87042] transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'الأبحاث' : 'Research'}
            </button>
            <button
              onClick={() => navigateTo('shop')}
              className="hover:text-[#c87042] transition-colors cursor-pointer"
            >
              {language === 'ar' ? 'المتجر' : 'Shop'}
            </button>
          </div>
        </div>

        {/* Contact info strip */}
        <div className="max-w-7xl mx-auto mt-8 pt-6 border-t border-[#d8c5ad]/80 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-800 font-medium">
          <div>
            <span className="font-bold text-slate-900">Phone: </span>
            <a href="tel:+201115347770" className="hover:underline font-mono font-bold">
              +201115347770
            </a>
            <span className="mx-2">|</span>
            <span className="font-bold text-slate-900">Email: </span>
            <a href="mailto:info@oasispsychologycreations.com" className="hover:underline font-semibold">
              info@oasispsychologycreations.com
            </a>
          </div>

          <div className="text-right">
            <span className="block text-slate-800 font-semibold">
              Terms and Conditions
            </span>
            <span className="text-[11px] text-slate-800 block mt-0.5">جميع الحقوق محفوظة. <a href="https://azagency.online/" target="_blank" rel="noopener noreferrer" className="hover:underline font-semibold">A.Z Agency</a> 2026 ©</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
