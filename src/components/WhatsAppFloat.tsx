import React from 'react';
import { MessageCircle } from 'lucide-react';
import { getWhatsAppUrl } from '../config/agencyConfig';

export const WhatsAppFloat: React.FC = () => {
  const whatsappUrl = getWhatsAppUrl();

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Chat with ASCELYN on WhatsApp"
      title="Chat with ASCELYN on WhatsApp (+91 80008 24148)"
      className="fixed bottom-5 right-5 z-40 inline-flex h-12 w-12 md:h-14 md:w-14 items-center justify-center rounded-full bg-ascelyn-gradient text-white shadow-[0_10px_28px_rgba(124,58,237,0.45)] transition-transform duration-200 hover:scale-105 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
    >
      <MessageCircle className="h-6 w-6" aria-hidden="true" />
    </a>
  );
};
