import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaChevronLeft, FaChevronRight, FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl } from '@/data/empresa';

const AUTOPLAY_MS = 6000;

const HeroSlider = ({ slides }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(null);

  const total = slides.length;

  const goTo = useCallback(
    (index) => {
      setActiveIndex((index + total) % total);
    },
    [total]
  );

  const next = useCallback(() => goTo(activeIndex + 1), [activeIndex, goTo]);
  const prev = useCallback(() => goTo(activeIndex - 1), [activeIndex, goTo]);

  useEffect(() => {
    if (isPaused || total <= 1) return;
    const timer = setInterval(next, AUTOPLAY_MS);
    return () => clearInterval(timer);
  }, [isPaused, next, total]);

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) next();
      else prev();
    }
    touchStartX.current = null;
  };

  const currentSlide = slides[activeIndex];

  return (
    <section
      aria-roledescription="carousel"
      aria-label="Destaques JE Calhas"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="relative h-[520px] sm:h-[580px] lg:h-[640px] w-full overflow-hidden bg-brand-navy-dark select-none"
    >
      {/* Camada de Imagens com Crossfade e zero CLS via CSS responsivo */}
      {slides.map((slide, index) => {
        const isActive = index === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-in-out ${
              isActive ? 'z-10 opacity-100' : 'z-0 opacity-0 pointer-events-none'
            }`}
          >
            {/* Imagem Desktop */}
            <Image
              src={slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              sizes="100vw"
              className="hidden md:block object-cover object-center"
            />
            {/* Imagem Mobile */}
            <Image
              src={slide.imageMobile || slide.image}
              alt={slide.title}
              fill
              priority={index === 0}
              sizes="100vw"
              className="block md:hidden object-cover object-top"
            />
            {/* Gradiente de contraste legível */}
            <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/90 via-brand-navy-dark/50 to-brand-navy-dark/25" />
            <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark/75 via-brand-navy-dark/30 to-transparent" />
          </div>
        );
      })}

      {/* Conteúdo textual único (garante apenas um <h1> semântico na Home) */}
      <div className="relative z-20 flex h-full items-end pb-16 sm:items-center sm:pb-0">
        <div className="container-site">
          <div key={currentSlide.id} className="max-w-2xl animate-fade-in-up">
            {currentSlide.badge && (
              <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-brand-teal-light backdrop-blur-md">
                <span className="h-2 w-2 rounded-full bg-brand-teal-light" aria-hidden="true" />
                {currentSlide.badge}
              </span>
            )}

            <h1 className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.12] text-white drop-shadow-sm">
              {currentSlide.title}
            </h1>

            <p className="mt-4 max-w-xl text-base sm:text-lg leading-relaxed text-slate-200">
              {currentSlide.subtitle}
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <Link href={currentSlide.ctaHref} className="btn-primary !px-7 !py-3.5">
                {currentSlide.ctaLabel}
                <FaArrowRight className="text-xs" aria-hidden="true" />
              </Link>
              <a
                href={buildWhatsAppUrl(`Olá! Gostaria de solicitar um orçamento sobre ${currentSlide.title}.`)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/30 bg-white/10 px-6 py-3.5 text-sm sm:text-base font-semibold text-white backdrop-blur-md transition-all duration-200 hover:bg-white hover:text-brand-navy"
              >
                <FaWhatsapp className="text-lg text-whatsapp" aria-hidden="true" />
                Orçar no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Controles Laterais (Desktop) */}
      {total > 1 && (
        <>
          <button
            type="button"
            onClick={prev}
            aria-label="Slide anterior"
            className="hidden sm:flex absolute left-4 lg:left-6 top-1/2 z-30 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-navy-dark/50 text-white backdrop-blur-md transition-all hover:bg-brand-teal hover:border-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FaChevronLeft aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={next}
            aria-label="Próximo slide"
            className="hidden sm:flex absolute right-4 lg:right-6 top-1/2 z-30 h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/25 bg-brand-navy-dark/50 text-white backdrop-blur-md transition-all hover:bg-brand-teal hover:border-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            <FaChevronRight aria-hidden="true" />
          </button>

          {/* Indicadores */}
          <div className="absolute inset-x-0 bottom-5 z-30 flex items-center justify-center gap-2.5">
            {slides.map((slide, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => goTo(index)}
                  aria-label={`Ir para slide ${index + 1}: ${slide.title}`}
                  aria-current={isActive ? 'true' : undefined}
                  className={`h-2.5 rounded-full transition-all duration-300 ${
                    isActive
                      ? 'w-9 bg-brand-teal-light shadow-sm'
                      : 'w-2.5 bg-white/50 hover:bg-white/80'
                  }`}
                />
              );
            })}
          </div>
        </>
      )}
    </section>
  );
};

export default HeroSlider;
