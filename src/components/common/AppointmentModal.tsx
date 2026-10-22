import React, { useState } from 'react';
import { X, Calendar, Clock, CheckCircle2, User, Mail, Phone, MessageSquare } from 'lucide-react';
import { Language } from '../../types';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  language
}) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [serviceType, setServiceType] = useState('clinical-consultation');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('morning');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !phone.trim() || !preferredDate) {
      setError(
        language === 'ar'
          ? 'يرجى ملء جميع الحقول المطلوبة'
          : 'Please fill in all required fields'
      );
      return;
    }
    setError('');
    setIsSubmitted(true);
  };

  const handleReset = () => {
    setIsSubmitted(false);
    setFullName('');
    setEmail('');
    setPhone('');
    setPreferredDate('');
    setNotes('');
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/70 backdrop-blur-sm animate-in fade-in duration-200"
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-title"
    >
      <div className="bg-white dark:bg-slate-900 w-full max-w-lg rounded-2xl shadow-2xl border border-slate-200 dark:border-slate-800 overflow-hidden text-slate-800 dark:text-slate-100 max-h-[90vh] flex flex-col">
        {/* Header */}
        <div className="bg-[#1c2a38] text-white px-6 py-5 flex items-center justify-between">
          <div>
            <h3 id="appointment-title" className="text-lg font-bold">
              {language === 'ar' ? 'طلب موعد أو استشارة' : 'Request an Appointment'}
            </h3>
            <p className="text-xs text-slate-300 mt-0.5">
              {language === 'ar'
                ? 'مع د. يسرى مرسي وفريق واحة الإبداع النفسي'
                : 'With Dr. Yosra Morsy & Oasis Psychology Creations'}
            </p>
          </div>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-white p-1 rounded-lg transition-colors cursor-pointer"
            aria-label="Close dialog"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-8">
              <CheckCircle2 className="w-16 h-16 text-emerald-500 mx-auto mb-4 animate-bounce" />
              <h4 className="text-xl font-bold text-slate-900 dark:text-white">
                {language === 'ar' ? 'تم استلام طلبك بنجاح!' : 'Appointment Request Received!'}
              </h4>
              <p className="text-sm text-slate-600 dark:text-slate-300 mt-2 max-w-md mx-auto">
                {language === 'ar'
                  ? `شكرًا لك ${fullName}. سيتواصل معك فريق الاستقبال عبر البريد الإلكتروني أو الهاتف (${phone}) لتأكيد الموعد المناسب وتفاصيل الجلسة.`
                  : `Thank you, ${fullName}. Our clinic team will reach out via email or phone (${phone}) shortly to confirm session scheduling and preparation instructions.`}
              </p>
              <div className="mt-6 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs text-left max-w-md mx-auto">
                <p className="font-semibold text-slate-800 dark:text-slate-200 mb-1">
                  Summary:
                </p>
                <p>• Service: {serviceType.replace('-', ' ').toUpperCase()}</p>
                <p>• Date: {preferredDate} ({preferredTime})</p>
                <p>• Contact: {email}</p>
              </div>
              <button
                onClick={handleReset}
                className="mt-6 px-6 py-2.5 bg-[#c87042] text-white rounded-lg font-semibold text-sm hover:bg-[#b56034] transition-colors cursor-pointer"
              >
                {language === 'ar' ? 'إغلاق' : 'Close'}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {error && (
                <div className="p-3 text-xs bg-red-50 text-red-700 dark:bg-red-950/40 dark:text-red-300 rounded-lg border border-red-200 dark:border-red-900">
                  {error}
                </div>
              )}

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-1">
                  {language === 'ar' ? 'الاسم الكامل *' : 'Full Name *'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="e.g. Sarah Connor"
                    className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-1">
                    {language === 'ar' ? 'البريد الإلكتروني *' : 'Email Address *'}
                  </label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3 top-3" />
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="name@example.com"
                      className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-1">
                    {language === 'ar' ? 'رقم الهاتف / واتساب *' : 'Phone / WhatsApp *'}
                  </label>
                  <div className="relative">
                    <Phone className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3 top-3" />
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+20 111 534 7770"
                      className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                    />
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-1">
                  {language === 'ar' ? 'نوع الخدمة المطلوبة' : 'Service Type'}
                </label>
                <select
                  value={serviceType}
                  onChange={(e) => setServiceType(e.target.value)}
                  className="w-full px-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                >
                  <option value="clinical-consultation">Individual Psychotherapy / Clinical Consultation</option>
                  <option value="professional-supervision">Clinical Supervision for Therapists</option>
                  <option value="internship-inquiry">Internship Program Application</option>
                  <option value="sensory-virtual-room">Sensory Virtual Room Session</option>
                  <option value="oasis-circle">Oasis Support / Healing Circle</option>
                  <option value="institutional-workshop">Institutional / Academic Workshop Collaboration</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-1">
                    {language === 'ar' ? 'التاريخ المفضل *' : 'Preferred Date *'}
                  </label>
                  <div className="relative">
                    <Calendar className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3 top-3" />
                    <input
                      type="date"
                      required
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-1">
                    {language === 'ar' ? 'الفترة المناسبة' : 'Time of Day'}
                  </label>
                  <div className="relative">
                    <Clock className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3 top-3" />
                    <select
                      value={preferredTime}
                      onChange={(e) => setPreferredTime(e.target.value)}
                      className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                    >
                      <option value="morning">Morning (10:00 AM - 1:00 PM)</option>
                      <option value="afternoon">Afternoon (1:00 PM - 5:00 PM)</option>
                      <option value="evening">Evening (5:00 PM - 9:00 PM)</option>
                    </select>
                  </div>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-slate-800 dark:text-slate-200 mb-1">
                  {language === 'ar' ? 'ملاحظات أو استفسار إضافي' : 'Notes or Specific Requests'}
                </label>
                <div className="relative">
                  <MessageSquare className="w-4 h-4 text-slate-500 dark:text-slate-400 absolute left-3 top-3" />
                  <textarea
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Brief background or areas you'd like to address..."
                    className="w-full pl-9 pr-3 py-2 text-sm border rounded-lg border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-slate-100 placeholder:text-slate-500 focus:outline-none focus:ring-2 focus:ring-[#9c441a]"
                  />
                </div>
              </div>

              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-[#c87042] hover:bg-[#b56034] text-white rounded-lg font-bold text-sm shadow hover:shadow-md transition-all cursor-pointer"
                >
                  {language === 'ar' ? 'تأكيد إرسال الطلب' : 'Submit Appointment Request'}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
