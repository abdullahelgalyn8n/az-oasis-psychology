import React, { useState } from 'react';
import { Clock, MapPin, Calendar, CheckCircle2, Users, Sparkles, ArrowRight, X } from 'lucide-react';
import { Language, PageId, EventItem } from '../../types';
import { eventsData } from '../../data/mockData';
import { PageHeader } from '../common/PageHeader';

interface EventsViewProps {
  navigateTo: (page: PageId) => void;
  openAppointmentModal: () => void;
  language: Language;
}

export const EventsView: React.FC<EventsViewProps> = ({
  navigateTo,
  openAppointmentModal,
  language
}) => {
  const isArabic = language === 'ar';
  const [activeTab, setActiveTab] = useState<'happening' | 'upcoming' | 'expired'>('happening');
  const [rsvpEvent, setRsvpEvent] = useState<EventItem | null>(null);
  const [rsvpSuccess, setRsvpSuccess] = useState(false);
  const [attendeeName, setAttendeeName] = useState('');
  const [attendeeEmail, setAttendeeEmail] = useState('');

  const filteredEvents = eventsData.filter((ev) => ev.status === activeTab);

  const handleRsvpSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!attendeeName || !attendeeEmail) return;
    setRsvpSuccess(true);
  };

  const closeRsvp = () => {
    setRsvpEvent(null);
    setRsvpSuccess(false);
    setAttendeeName('');
    setAttendeeEmail('');
  };

  return (
    <div className="w-full min-h-screen bg-slate-50/40 dark:bg-slate-950 pb-20">
      {/* Standardized Page Header with Breadcrumbs & Direct URL */}
      <PageHeader
        pageId="events"
        title={isArabic ? 'الفعاليات وورش العمل والمؤتمرات' : 'Events & Workshops'}
        subtitle={
          isArabic
            ? 'مؤتمرات دولية، ورش عمل إكلينيكية، وندوات تدريبية تتيح التواصل المباشر مع خبراء الصحة النفسية.'
            : 'International symposiums, clinical masterclasses, and interactive workshops uniting psychology experts.'
        }
        categoryTag={isArabic ? 'الفعاليات والمؤتمرات' : 'Symposiums & Gatherings'}
        language={language}
        onNavigateHome={() => navigateTo('home')}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-8 space-y-10">
        {/* Navigation Tabs */}
        <div className="flex justify-center border-b border-slate-300 dark:border-slate-800 pb-4">
          <div className="flex items-center gap-2 sm:gap-3 bg-white dark:bg-slate-900 p-1.5 rounded-2xl border border-slate-300 dark:border-slate-800 shadow-xs">
            <button
              onClick={() => setActiveTab('happening')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'happening'
                  ? 'bg-[#c87042] text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-bold'
              }`}
            >
              {isArabic ? 'فعاليات جارية' : 'HAPPENING'}
            </button>
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'upcoming'
                  ? 'bg-[#c87042] text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-bold'
              }`}
            >
              {isArabic ? 'فعاليات قادمة' : 'UPCOMING'}
            </button>
            <button
              onClick={() => setActiveTab('expired')}
              className={`px-5 py-2.5 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                activeTab === 'expired'
                  ? 'bg-[#c87042] text-white shadow-md'
                  : 'text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white font-bold'
              }`}
            >
              {isArabic ? 'أرشيف الفعاليات' : 'EXPIRED'}
            </button>
          </div>
        </div>

        {/* Event Cards Grid */}
        <div className="space-y-6">
          {filteredEvents.length === 0 ? (
            <div className="text-center py-16 bg-white dark:bg-slate-900 rounded-3xl border border-slate-300 dark:border-slate-800 p-8 space-y-3">
              <Calendar className="w-12 h-12 text-slate-400 mx-auto" />
              <p className="text-slate-700 dark:text-slate-300 text-sm font-bold">
                {isArabic ? 'لا توجد فعاليات في هذا القسم حالياً' : 'No events listed in this category at this moment.'}
              </p>
            </div>
          ) : (
            filteredEvents.map((event) => (
              <div
                key={event.id}
                className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-300 dark:border-slate-800 shadow-sm hover:shadow-xl hover:border-[#9c441a]/50 transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-8 items-center"
              >
                {/* Date Block & Thumbnail */}
                <div className="md:col-span-3 flex md:flex-col items-center justify-center gap-4 bg-slate-100 dark:bg-slate-800/60 p-4 rounded-2xl border border-slate-300 dark:border-slate-700/60 text-center">
                  <div className="bg-[#192734] text-white p-3 rounded-xl min-w-[70px]">
                    <span className="block text-2xl font-black font-mono leading-none">{event.day}</span>
                    <span className="block text-[11px] font-bold uppercase tracking-wider text-[#f0a57a] mt-0.5">
                      {event.month}
                    </span>
                  </div>
                  {event.image && (
                    <img
                      src={event.image}
                      alt={event.title}
                      className="w-24 h-24 sm:w-28 sm:h-28 object-cover rounded-xl shadow-xs"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = '/assets/images/book-school.png';
                      }}
                    />
                  )}
                </div>

                {/* Event Details */}
                <div className="md:col-span-6 space-y-3">
                  <div className="flex items-center gap-2">
                    <span className="text-[10px] font-bold px-2.5 py-0.5 rounded-full bg-[#9c441a]/10 dark:bg-[#c87042]/20 text-[#9c441a] dark:text-[#f0a57a] uppercase tracking-wider">
                      {event.category || 'Symposium'}
                    </span>
                    {event.capacity && (
                      <span className="text-[11px] text-slate-600 dark:text-slate-400 font-semibold">
                        {event.capacity}
                      </span>
                    )}
                  </div>

                  <h3 className="text-lg sm:text-xl font-bold text-[#192734] dark:text-white leading-snug">
                    {isArabic && event.arabicTitle ? event.arabicTitle : event.title}
                  </h3>

                  <p className="text-xs text-slate-700 dark:text-slate-200 leading-relaxed font-normal">
                    {isArabic && event.arabicDescription ? event.arabicDescription : event.description}
                  </p>

                  <div className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300 pt-2 border-t border-slate-200 dark:border-slate-800 font-medium">
                    <div className="flex items-center gap-2">
                      <Clock className="w-4 h-4 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
                      <span>{event.time}</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <MapPin className="w-4 h-4 text-[#9c441a] dark:text-[#f0a57a] shrink-0" />
                      <span>{event.location}</span>
                    </div>
                  </div>
                </div>

                {/* RSVP / Action Column */}
                <div className="md:col-span-3 flex flex-col justify-center items-stretch gap-2.5">
                  {event.status === 'expired' ? (
                    <button
                      onClick={() => navigateTo('content-knowledge')}
                      className="w-full py-3 rounded-xl border border-slate-300 dark:border-slate-700 text-xs font-bold text-slate-800 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer text-center"
                    >
                      {isArabic ? 'مشاهدة الأرشيف والتسجيل' : 'View Recorded Session'}
                    </button>
                  ) : (
                    <>
                      <button
                        onClick={() => setRsvpEvent(event)}
                        className="w-full py-3 rounded-xl bg-[#c87042] hover:bg-[#b05d32] text-white text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer text-center"
                      >
                        {isArabic ? 'تأكيد الحضور (RSVP)' : 'Reserve Your Seat'}
                      </button>
                      <button
                        onClick={openAppointmentModal}
                        className="w-full py-2 text-xs font-bold text-slate-700 hover:text-[#9c441a] dark:text-slate-300 transition-colors cursor-pointer text-center"
                      >
                        {isArabic ? 'استفسار عن الفعالية' : 'Ask Question'}
                      </button>
                    </>
                  )}
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* RSVP Modal */}
      {rsvpEvent && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-in fade-in"
          onClick={closeRsvp}
        >
          <div
            className="bg-white dark:bg-slate-900 rounded-3xl p-6 sm:p-8 max-w-lg w-full border border-slate-300 dark:border-slate-800 shadow-2xl space-y-4 relative"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={closeRsvp}
              className="absolute top-4 right-4 p-2 text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-full cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            {rsvpSuccess ? (
              <div className="text-center py-6 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-slate-900 dark:text-white">
                  {isArabic ? 'تم حجز مقعدك بنجاح!' : 'Your Seat is Reserved!'}
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed font-medium">
                  {isArabic
                    ? `شكراً لك ${attendeeName}، تم إرسال رابط القاعة الافتراضية وجدول الفعالية إلى ${attendeeEmail}.`
                    : `Thank you, ${attendeeName}. A calendar invitation and virtual access credentials have been sent to ${attendeeEmail}.`}
                </p>
                <button
                  onClick={closeRsvp}
                  className="mt-4 px-6 py-2.5 bg-[#c87042] text-white text-xs font-bold rounded-xl cursor-pointer"
                >
                  {isArabic ? 'تم' : 'Done'}
                </button>
              </div>
            ) : (
              <form onSubmit={handleRsvpSubmit} className="space-y-4 text-xs">
                <div>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-[#9c441a] dark:text-[#f0a57a]">
                    Event Registration
                  </span>
                  <h4 className="text-base font-bold text-slate-900 dark:text-white leading-snug mt-1">
                    {isArabic && rsvpEvent.arabicTitle ? rsvpEvent.arabicTitle : rsvpEvent.title}
                  </h4>
                  <p className="text-slate-700 dark:text-slate-300 text-[11px] font-medium mt-0.5">
                    {rsvpEvent.time} · {rsvpEvent.location}
                  </p>
                </div>

                <div className="space-y-3 pt-2">
                  <div>
                    <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      {isArabic ? 'الاسم بالكامل *' : 'Full Name *'}
                    </label>
                    <input
                      type="text"
                      required
                      value={attendeeName}
                      onChange={(e) => setAttendeeName(e.target.value)}
                      placeholder="e.g. Dr. Sarah Connor"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-slate-800 dark:text-slate-200 block mb-1">
                      {isArabic ? 'البريد الإلكتروني *' : 'Email Address *'}
                    </label>
                    <input
                      type="email"
                      required
                      value={attendeeEmail}
                      onChange={(e) => setAttendeeEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full px-3.5 py-2.5 rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                    />
                  </div>
                </div>

                <div className="pt-2">
                  <button
                    type="submit"
                    className="w-full py-3 bg-[#c87042] hover:bg-[#b05d32] text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-md cursor-pointer"
                  >
                    {isArabic ? 'تأكيد الحجز المجاني' : 'Confirm Free RSVP'}
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
