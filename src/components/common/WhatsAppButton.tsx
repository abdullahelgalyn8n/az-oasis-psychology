import React from 'react';
import { MessageCircle } from 'lucide-react';
import { Language } from '../../types';

interface WhatsAppButtonProps {
  language: Language;
}

export const WhatsAppButton: React.FC<WhatsAppButtonProps> = ({ language }) => {
  const phoneNumber = '201115347770';
  const defaultMessage =
    language === 'ar'
      ? 'مرحبًا واحة الإبداع النفسي، أود الاستفسار عن برامج التدريب والاستشارات.'
      : 'Hello Oasis Psychology Creations, I would like to inquire about your training programs and consultations.';
  const whatsappUrl = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(defaultMessage)}`;

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat with Oasis Psychology on WhatsApp"
      className="fixed bottom-6 left-6 z-40 bg-[#25D366] hover:bg-[#20bd5a] text-white p-3.5 rounded-full shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110 flex items-center justify-center group"
    >
      <MessageCircle className="w-7 h-7 fill-current stroke-none" />
      <span className="max-w-0 overflow-hidden whitespace-nowrap group-hover:max-w-xs transition-all duration-300 ease-in-out text-xs font-semibold px-0 group-hover:px-2">
        {language === 'ar' ? 'تواصل عبر واتساب' : 'Chat on WhatsApp'}
      </span>
    </a>
  );
};
