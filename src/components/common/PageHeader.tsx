import React, { useState } from 'react';
import { PageId, Language } from '../../types';
import { Link2, Check, ChevronRight, Share2 } from 'lucide-react';

interface PageHeaderProps {
  pageId: PageId;
  title: string;
  subtitle?: string;
  categoryTag?: string;
  language: Language;
  onNavigateHome: () => void;
}

export const PageHeader: React.FC<PageHeaderProps> = ({
  pageId,
  title,
  subtitle,
  categoryTag,
  language,
  onNavigateHome
}) => {
  const [copied, setCopied] = useState(false);
  const isArabic = language === 'ar';

  const handleCopy = () => {
    const fullUrl = `${window.location.origin}${window.location.pathname}#${pageId}`;
    navigator.clipboard.writeText(fullUrl).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    });
  };

  return (
    <div className="w-full bg-linear-to-b from-slate-50 via-slate-50/60 to-white dark:from-slate-900/90 dark:via-slate-900/40 dark:to-transparent border-b border-slate-200/70 dark:border-slate-800/80 pt-6 pb-8 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Breadcrumb & Share Strip */}
        <div className="flex flex-wrap items-center justify-between gap-3 text-xs mb-4">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-slate-700 dark:text-slate-300 font-medium">
            <button
              onClick={onNavigateHome}
              className="hover:text-[#9c441a] dark:hover:text-[#f0a57a] transition-colors cursor-pointer font-semibold"
            >
              {isArabic ? 'الرئيسية' : 'Home'}
            </button>
            <ChevronRight className={`w-3.5 h-3.5 text-slate-500 ${isArabic ? 'rotate-180' : ''}`} />
            <span className="text-slate-900 dark:text-slate-100 font-bold truncate max-w-[200px] sm:max-w-none">
              {title}
            </span>
          </nav>

          {/* Shareable Page URL Button */}
          <div className="flex items-center gap-2">
            <button
              onClick={handleCopy}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-800 dark:text-slate-200 hover:border-[#9c441a] hover:text-[#9c441a] dark:hover:border-[#c87042] transition-all shadow-xs cursor-pointer"
              title={isArabic ? 'نسخ الرابط المباشر لهذه الصفحة' : 'Copy direct link to this page'}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-400 font-bold">
                    {isArabic ? 'تم نسخ الرابط!' : 'Link Copied!'}
                  </span>
                </>
              ) : (
                <>
                  <Link2 className="w-3.5 h-3.5" />
                  <span>#{pageId}</span>
                  <span className="text-[11px] text-slate-600 dark:text-slate-400 ml-1 font-medium">
                    ({isArabic ? 'نسخ الرابط' : 'Copy Link'})
                  </span>
                </>
              )}
            </button>
          </div>
        </div>

        {/* Title, Category Badge, and Subtitle */}
        <div className="space-y-2">
          {categoryTag && (
            <span className="inline-block text-[11px] font-bold tracking-wider uppercase text-[#9c441a] dark:text-[#f0a57a] bg-[#9c441a]/10 dark:bg-[#c87042]/20 px-3 py-1 rounded-full">
              {categoryTag}
            </span>
          )}
          <h1 className="text-2xl sm:text-3xl md:text-4xl font-extrabold text-[#192734] dark:text-white font-serif tracking-tight leading-tight">
            {title}
          </h1>
          {subtitle && (
            <p className="text-sm sm:text-base text-slate-700 dark:text-slate-200 max-w-3xl leading-relaxed font-normal">
              {subtitle}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
