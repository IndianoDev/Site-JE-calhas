import React from 'react';
import { FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl } from '@/data/empresa';

const WhatsAppButton = ({ mensagem }) => {
  return (
    <a
      href={buildWhatsAppUrl(mensagem)}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Falar com a JE Calhas pelo WhatsApp"
      title="Fale conosco pelo WhatsApp"
      className="group fixed bottom-5 right-5 z-40 inline-flex h-14 items-center justify-center rounded-full bg-gradient-to-br from-whatsapp to-whatsapp-dark px-4 text-white shadow-elevated animate-pulse-ring transition-all duration-300 hover:scale-105 hover:shadow-xl focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-whatsapp focus-visible:ring-offset-2"
    >
      <FaWhatsapp className="h-7 w-7 shrink-0" aria-hidden="true" />
      <span className="hidden max-w-0 overflow-hidden whitespace-nowrap text-sm font-bold transition-all duration-300 md:inline-block md:group-hover:ml-2.5 md:group-hover:max-w-[140px]">
        Fale Conosco
      </span>
    </a>
  );
};

export default WhatsAppButton;
