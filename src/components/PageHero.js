import React from 'react';
import Link from 'next/link';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl } from '@/data/empresa';

const PageHero = ({ eyebrow, title, subtitle, ctaHref, ctaLabel, whatsappMensagem }) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-brand-navy-dark via-brand-navy to-brand-teal py-14 sm:py-20 text-white">
      {/* Padrão geométrico sutil */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-10"
        style={{
          backgroundImage:
            'radial-gradient(circle at 20% 20%, #ffffff 1px, transparent 1px), radial-gradient(circle at 80% 70%, #ffffff 1px, transparent 1px)',
          backgroundSize: '36px 36px',
        }}
      />

      <div className="container-site relative z-10 text-center">
        {eyebrow && (
          <span className="mb-3 inline-flex items-center rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-bold uppercase tracking-[0.16em] text-brand-teal-light backdrop-blur-sm">
            {eyebrow}
          </span>
        )}
        <h1 className="mx-auto max-w-3xl font-display text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-white">
          {title}
        </h1>
        {subtitle && (
          <p className="mx-auto mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-200">
            {subtitle}
          </p>
        )}

        {(ctaHref || whatsappMensagem) && (
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            {ctaHref && ctaLabel && (
              <Link href={ctaHref} className="btn-primary !bg-white !bg-none !text-brand-navy hover:!bg-slate-100 !shadow-lg">
                {ctaLabel}
                <FaArrowRight className="text-xs" aria-hidden="true" />
              </Link>
            )}
            {whatsappMensagem && (
              <a
                href={buildWhatsAppUrl(whatsappMensagem)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <FaWhatsapp className="text-lg" aria-hidden="true" />
                Orçar pelo WhatsApp
              </a>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default PageHero;
