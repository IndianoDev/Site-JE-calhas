import React, { useState, useEffect, useCallback, useRef } from 'react';
import Image from 'next/image';
import { FaChevronLeft, FaChevronRight, FaExpand, FaTimes } from 'react-icons/fa';

export const LightboxModal = ({ images, activeIndex, onClose, onNavigate }) => {
  const touchStartX = useRef(null);

  useEffect(() => {
    if (activeIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') onNavigate((activeIndex + 1) % images.length);
      if (e.key === 'ArrowLeft') onNavigate((activeIndex - 1 + images.length) % images.length);
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [activeIndex, images.length, onClose, onNavigate]);

  if (activeIndex === null || !images[activeIndex]) return null;

  const current = images[activeIndex];

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) onNavigate((activeIndex + 1) % images.length);
      else onNavigate((activeIndex - 1 + images.length) % images.length);
    }
    touchStartX.current = null;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Visualização ampliada da imagem"
      onClick={onClose}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-brand-navy-dark/95 p-4 backdrop-blur-md"
    >
      {/* Topo */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="mb-3 flex w-full max-w-5xl items-center justify-between text-white"
      >
        <span className="rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold">
          {activeIndex + 1} / {images.length}
        </span>
        <button
          type="button"
          onClick={onClose}
          aria-label="Fechar visualização ampliada"
          className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-colors hover:bg-white/20"
        >
          <FaTimes className="text-lg" aria-hidden="true" />
        </button>
      </div>

      {/* Imagem */}
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative flex w-full max-w-5xl items-center justify-center"
      >
        <div className="relative aspect-[16/10] w-full max-h-[75vh] overflow-hidden rounded-2xl bg-black/30">
          <Image
            src={current.src}
            alt={current.alt}
            fill
            sizes="95vw"
            className="object-contain"
          />
        </div>

        {images.length > 1 && (
          <>
            <button
              type="button"
              onClick={() => onNavigate((activeIndex - 1 + images.length) % images.length)}
              aria-label="Imagem anterior"
              className="absolute left-2 sm:left-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-brand-teal"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => onNavigate((activeIndex + 1) % images.length)}
              aria-label="Próxima imagem"
              className="absolute right-2 sm:right-4 top-1/2 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full bg-black/50 text-white transition-colors hover:bg-brand-teal"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </>
        )}
      </div>

      {/* Legenda */}
      {(current.caption || current.alt) && (
        <p className="mt-4 max-w-2xl text-center text-sm text-slate-200">
          {current.caption || current.alt}
        </p>
      )}
    </div>
  );
};

const ProductGallery = ({ images = [] }) => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const touchStartX = useRef(null);

  const total = images.length;

  const goTo = useCallback(
    (index) => {
      setActiveIndex((index + total) % total);
    },
    [total]
  );

  if (total === 0) return null;

  const current = images[activeIndex];

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const delta = e.changedTouches[0].clientX - touchStartX.current;
    if (Math.abs(delta) > 45) {
      if (delta < 0) goTo(activeIndex + 1);
      else goTo(activeIndex - 1);
    }
    touchStartX.current = null;
  };

  return (
    <div className="mx-auto max-w-4xl">
      {/* Frame principal */}
      <div
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        className="group relative aspect-[16/10] w-full overflow-hidden rounded-2xl bg-slate-100 shadow-elevated"
      >
        <Image
          src={current.src}
          alt={current.alt}
          fill
          priority={activeIndex === 0}
          sizes="(max-width: 1024px) 100vw, 896px"
          className="object-cover transition-transform duration-500 group-hover:scale-[1.02]"
        />

        {/* Botão de ampliar */}
        <button
          type="button"
          onClick={() => setLightboxIndex(activeIndex)}
          aria-label="Ampliar imagem em tela cheia"
          className="absolute right-4 top-4 z-10 inline-flex items-center gap-2 rounded-full bg-brand-navy-dark/75 px-3.5 py-2 text-xs font-semibold text-white backdrop-blur-md transition-all hover:bg-brand-teal"
        >
          <FaExpand className="text-[11px]" aria-hidden="true" />
          <span className="hidden sm:inline">Ampliar</span>
        </button>

        {/* Setas */}
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => goTo(activeIndex - 1)}
              aria-label="Foto anterior"
              className="absolute left-3 sm:left-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-brand-navy-dark/60 text-white backdrop-blur-sm transition-all hover:bg-brand-teal"
            >
              <FaChevronLeft aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => goTo(activeIndex + 1)}
              aria-label="Próxima foto"
              className="absolute right-3 sm:right-4 top-1/2 z-10 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-brand-navy-dark/60 text-white backdrop-blur-sm transition-all hover:bg-brand-teal"
            >
              <FaChevronRight aria-hidden="true" />
            </button>
          </>
        )}

        {/* Legenda inferior */}
        {current.caption && (
          <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 via-black/30 to-transparent px-5 pb-4 pt-10 text-sm text-white">
            {current.caption}
          </div>
        )}
      </div>

      {/* Miniaturas */}
      {total > 1 && (
        <div className="mt-4 grid grid-cols-4 gap-3">
          {images.map((img, idx) => {
            const isSelected = idx === activeIndex;
            return (
              <button
                key={img.id || idx}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Ver foto ${idx + 1}: ${img.alt}`}
                aria-current={isSelected ? 'true' : undefined}
                className={`relative aspect-[16/10] overflow-hidden rounded-xl transition-all ${
                  isSelected
                    ? 'ring-2 ring-brand-teal ring-offset-2 opacity-100'
                    : 'opacity-65 hover:opacity-100'
                }`}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes="(max-width: 768px) 25vw, 210px"
                  className="object-cover"
                />
              </button>
            );
          })}
        </div>
      )}

      <LightboxModal
        images={images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </div>
  );
};

export const PhotoGridLightbox = ({ images = [] }) => {
  const [lightboxIndex, setLightboxIndex] = useState(null);

  return (
    <>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
        {images.map((img, idx) => (
          <button
            key={img.id || idx}
            type="button"
            onClick={() => setLightboxIndex(idx)}
            className="group relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 text-left shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
          >
            <Image
              src={img.src}
              alt={img.alt}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
            <div className="absolute inset-0 flex items-end justify-between bg-gradient-to-t from-brand-navy-dark/70 via-transparent to-transparent p-3.5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
              <span className="text-xs font-medium text-white line-clamp-1">
                {img.caption || img.alt}
              </span>
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-white/20 text-white backdrop-blur-sm">
                <FaExpand className="text-xs" aria-hidden="true" />
              </span>
            </div>
          </button>
        ))}
      </div>

      <LightboxModal
        images={images}
        activeIndex={lightboxIndex}
        onClose={() => setLightboxIndex(null)}
        onNavigate={(idx) => setLightboxIndex(idx)}
      />
    </>
  );
};

export default ProductGallery;
