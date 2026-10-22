import React, { useState, useEffect } from 'react';
import {
  Phone,
  Mail,
  ShoppingBag,
  Moon,
  Sun,
  Menu,
  X,
  ChevronDown,
  Globe,
  Sparkles
} from 'lucide-react';
import { PageId, Language } from '../../types';
import { Logo } from '../common/Logo';

interface NavbarProps {
  currentPage: PageId;
  setCurrentPage: (page: PageId) => void;
  cartCount: number;
  openCart: () => void;
  openAppointmentModal: () => void;
  language: Language;
  setLanguage: (lang: Language) => void;
  darkMode: boolean;
  setDarkMode: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  setCurrentPage,
  cartCount,
  openCart,
  openAppointmentModal,
  language,
  setLanguage,
  darkMode,
  setDarkMode
}) => {
  const [pagesDropdownOpen, setPagesDropdownOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateTo = (page: PageId) => {
    setCurrentPage(page);
    setPagesDropdownOpen(false);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const pagesMenuItems: { id: PageId; label: string; desc: string }[] = [
    {
      id: 'creativity-innovation',
      label: language === 'ar' ? 'وحدة الإبداع والابتكار' : 'Creativity & Innovation Unit',
      desc: 'Sensory virtual room, AI in mental health & psychology lab'
    },
    {
      id: 'community-wellness',
      label: language === 'ar' ? 'خدمات العافية المجتمعية' : 'Community Wellness Services',
      desc: 'Oasis healing circles & reading/cross-culture clubs'
    },
    {
      id: 'content-knowledge',
      label: language === 'ar' ? 'المحتوى والمعرفة' : 'Content & Knowledge Unit',
      desc: 'Pulse of Awareness podcast, Yosra’s Magazine & Oasis Talks'
    },
    {
      id: 'research',
      label: language === 'ar' ? 'الأبحاث والمشاريع' : 'Research & Projects',
      desc: 'Psychological research, assessments & data internships'
    },
    {
      id: 'events',
      label: language === 'ar' ? 'الفعاليات' : 'Events',
      desc: 'Happening, upcoming workshops & conferences'
    },
    {
      id: 'membership',
      label: language === 'ar' ? 'العضوية والاشتراكات' : 'Membership',
      desc: 'Monthly subscriptions & annual practitioner benefits'
    }
  ];

  return (
    <header className="w-full sticky top-0 z-40 transition-shadow duration-200">
      {/* Top Banner (Navy Dark) */}
      <div className="bg-[#192734] text-slate-300 text-xs py-2 px-4 sm:px-8 border-b border-slate-700/50">
        <div className="max-w-7xl mx-auto flex flex-wrap items-center justify-between gap-3">
          {/* Contact Details */}
          <div className="flex items-center gap-6">
            <a
              href="tel:+201115347770"
              className="flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="Call +201115347770"
            >
              <Phone className="w-3.5 h-3.5 text-[#c87042]" />
              <span className="font-mono tracking-wide">+201115347770</span>
            </a>
            <a
              href="mailto:info@oasispsychologycreations.com"
              className="hidden sm:flex items-center gap-1.5 hover:text-white transition-colors"
              aria-label="Send email to Oasis Psychology"
            >
              <Mail className="w-3.5 h-3.5 text-[#c87042]" />
              <span>info@oasispsychologycreations.com</span>
            </a>
          </div>

          {/* Social Links & Welcome banner */}
          <div className="flex items-center gap-4">
            <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300 text-xs">
              <span className="text-emerald-400">🌱</span>
              {language === 'ar' ? 'مرحبًا بك في واحة الإبداع النفسي' : 'Welcome to Oasis Psychology Creations'}
            </span>
            <div className="flex items-center gap-2.5 text-slate-400">
              <a
                href="https://facebook.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors text-xs"
                aria-label="Facebook"
              >
                f
              </a>
              <a
                href="https://twitter.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors text-xs"
                aria-label="Twitter"
              >
                𝕏
              </a>
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors text-xs"
                aria-label="Instagram"
              >
                ig
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noreferrer"
                className="hover:text-white transition-colors text-xs"
                aria-label="LinkedIn"
              >
                in
              </a>
            </div>

            {/* Language toggle (English / Arabic) */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ar' : 'en')}
              className="flex items-center gap-1.5 px-2.5 py-1 rounded bg-slate-800 text-slate-200 hover:bg-slate-700 text-xs font-semibold cursor-pointer border border-slate-700"
              title="Toggle language (English / العربية)"
              aria-label="Toggle language"
            >
              <Globe className="w-3.5 h-3.5 text-[#c87042]" />
              <span className="font-sans">{language === 'en' ? 'عربي' : 'EN'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar (White / Dark surface) */}
      <div
        className={`${
          darkMode ? 'bg-slate-900 border-slate-800 text-white' : 'bg-white border-slate-200/80 text-slate-900'
        } border-b shadow-sm transition-colors`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 py-3.5 flex items-center justify-between gap-6">
          {/* Brand Logo */}
          <button
            onClick={() => navigateTo('home')}
            className="flex items-center text-left cursor-pointer group"
            aria-label="Go to homepage"
          >
            <Logo isDark={darkMode} />
          </button>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-7 text-sm font-semibold tracking-wide">
            <button
              onClick={() => navigateTo('home')}
              className={`hover:text-[#c87042] transition-colors py-1 cursor-pointer ${
                currentPage === 'home' ? 'text-[#c87042] border-b-2 border-[#c87042]' : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {language === 'ar' ? 'الرئيسية' : 'HOME'}
            </button>

            <button
              onClick={() => navigateTo('about')}
              className={`hover:text-[#c87042] transition-colors py-1 cursor-pointer ${
                currentPage === 'about' ? 'text-[#c87042] border-b-2 border-[#c87042]' : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {language === 'ar' ? 'من نحن' : 'ABOUT US'}
            </button>

            <button
              onClick={() => navigateTo('continuing-education')}
              className={`hover:text-[#c87042] transition-colors py-1 cursor-pointer ${
                currentPage === 'continuing-education'
                  ? 'text-[#c87042] border-b-2 border-[#c87042]'
                  : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {language === 'ar' ? 'التدريب والتعليم المستمر' : 'ALL COURSES'}
            </button>

            {/* Pages Dropdown */}
            <div className="relative">
              <button
                onClick={() => setPagesDropdownOpen(!pagesDropdownOpen)}
                onMouseEnter={() => setPagesDropdownOpen(true)}
                className={`flex items-center gap-1 hover:text-[#c87042] transition-colors py-1 cursor-pointer ${
                  [
                    'creativity-innovation',
                    'community-wellness',
                    'content-knowledge',
                    'research',
                    'events',
                    'membership'
                  ].includes(currentPage)
                    ? 'text-[#c87042] font-bold'
                    : 'text-slate-800 dark:text-slate-200'
                }`}
                aria-expanded={pagesDropdownOpen}
                aria-haspopup="true"
              >
                <span>{language === 'ar' ? 'الصفحات' : 'PAGES'}</span>
                <ChevronDown className="w-4 h-4 opacity-70" />
              </button>

              {pagesDropdownOpen && (
                <div
                  onMouseLeave={() => setPagesDropdownOpen(false)}
                  className={`absolute top-full left-0 mt-1 w-72 rounded-xl shadow-xl border p-2 z-50 animate-in fade-in slide-in-from-top-2 duration-150 ${
                    darkMode ? 'bg-slate-900 border-slate-700' : 'bg-white border-slate-200'
                  }`}
                >
                  {pagesMenuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => navigateTo(item.id)}
                      className={`w-full text-left px-3.5 py-2.5 rounded-lg transition-colors cursor-pointer group flex flex-col ${
                        currentPage === item.id
                          ? 'bg-[#c87042]/10 text-[#c87042]'
                          : darkMode
                          ? 'hover:bg-slate-800 text-slate-200'
                          : 'hover:bg-slate-50 text-slate-800'
                      }`}
                    >
                      <span className="font-semibold text-sm group-hover:text-[#c87042] transition-colors">
                        {item.label}
                      </span>
                      <span className="text-xs text-slate-600 dark:text-slate-400 mt-0.5 line-clamp-1">{item.desc}</span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            <button
              onClick={() => navigateTo('shop')}
              className={`hover:text-[#c87042] transition-colors py-1 cursor-pointer ${
                currentPage === 'shop' ? 'text-[#c87042] border-b-2 border-[#c87042]' : 'text-slate-800 dark:text-slate-200'
              }`}
            >
              {language === 'ar' ? 'المتجر' : 'SHOP'}
            </button>
          </nav>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-3">
            {/* Cart Button */}
            <button
              onClick={openCart}
              className={`relative p-2 rounded-lg transition-colors cursor-pointer ${
                darkMode ? 'hover:bg-slate-800 text-slate-200' : 'hover:bg-slate-100 text-slate-800'
              }`}
              aria-label="Open Shopping Cart"
            >
              <ShoppingBag className="w-5 h-5" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-[#c87042] text-white text-[11px] font-bold w-5 h-5 rounded-full flex items-center justify-center shadow">
                  {cartCount}
                </span>
              )}
            </button>

            {/* Dark Mode Toggle */}
            <button
              onClick={() => setDarkMode(!darkMode)}
              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                darkMode ? 'hover:bg-slate-800 text-amber-400' : 'hover:bg-slate-100 text-slate-700'
              }`}
              title={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
              aria-label="Toggle dark mode"
            >
              {darkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
            </button>

            {/* Call Us Button */}
            <button
              onClick={openAppointmentModal}
              className="hidden sm:inline-flex items-center gap-2 bg-[#c87042] hover:bg-[#b56034] text-white text-sm font-semibold px-5 py-2.5 rounded-lg shadow-sm hover:shadow transition-all cursor-pointer whitespace-nowrap active:scale-95"
            >
              <Phone className="w-4 h-4" />
              <span>{language === 'ar' ? 'اتصل بنا' : 'Call Us'}</span>
            </button>

            {/* Mobile Hamburger Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
              aria-label="Toggle Navigation Menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Slide-down Menu */}
        {mobileMenuOpen && (
          <div
            className={`lg:hidden px-6 py-5 border-t border-slate-200 dark:border-slate-800 flex flex-col gap-3 ${
              darkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-800'
            }`}
          >
            <button
              onClick={() => navigateTo('home')}
              className={`text-left font-semibold py-2 px-3 rounded-md ${
                currentPage === 'home' ? 'bg-[#c87042] text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {language === 'ar' ? 'الرئيسية' : 'HOME'}
            </button>
            <button
              onClick={() => navigateTo('about')}
              className={`text-left font-semibold py-2 px-3 rounded-md ${
                currentPage === 'about' ? 'bg-[#c87042] text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {language === 'ar' ? 'من نحن' : 'ABOUT US'}
            </button>
            <button
              onClick={() => navigateTo('continuing-education')}
              className={`text-left font-semibold py-2 px-3 rounded-md ${
                currentPage === 'continuing-education'
                  ? 'bg-[#c87042] text-white'
                  : 'hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {language === 'ar' ? 'التدريب والتعليم المستمر' : 'ALL COURSES'}
            </button>

            <div className="py-2 border-t border-b border-slate-100 dark:border-slate-800 my-1">
              <span className="text-xs font-bold text-[#c87042] uppercase tracking-wider px-3 mb-2 block">
                {language === 'ar' ? 'الوحدات والصفحات' : 'PAGES & UNITS'}
              </span>
              <div className="grid grid-cols-1 gap-1">
                {pagesMenuItems.map((item) => (
                  <button
                    key={item.id}
                    onClick={() => navigateTo(item.id)}
                    className={`text-left text-sm py-2 px-4 rounded-md transition-colors ${
                      currentPage === item.id
                        ? 'bg-[#c87042]/20 text-[#c87042] font-semibold'
                        : 'hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => navigateTo('shop')}
              className={`text-left font-semibold py-2 px-3 rounded-md ${
                currentPage === 'shop' ? 'bg-[#c87042] text-white' : 'hover:bg-slate-100 dark:hover:bg-slate-800'
              }`}
            >
              {language === 'ar' ? 'المتجر' : 'SHOP'}
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openAppointmentModal();
              }}
              className="mt-2 w-full flex items-center justify-center gap-2 bg-[#c87042] hover:bg-[#b56034] text-white py-2.5 rounded-lg font-semibold text-sm shadow"
            >
              <Phone className="w-4 h-4" />
              <span>{language === 'ar' ? 'اتصل بنا / حجز موعد' : 'Call Us / Book Consultation'}</span>
            </button>
          </div>
        )}
      </div>
    </header>
  );
};
