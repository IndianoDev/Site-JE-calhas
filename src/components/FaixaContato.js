import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import { buildWhatsAppUrl } from '@/data/empresa';

const FaixaContato = ({
  titulo = 'Pronto para proteger o seu imóvel?',
  descricao = 'Solicite um orçamento sem compromisso com a JE Calhas. Atendemos Brasília, DF e Entorno com fabricação sob medida e equipe especializada.',
  servicoQuery,
}) => {
  const contatoHref = servicoQuery ? `/contato?servico=${servicoQuery}` : '/contato';

  return (
    <section className="relative overflow-hidden py-20 sm:py-24">
      <Image
        src="/img/call us.jpg"
        alt="Atendimento JE Calhas"
        fill
        sizes="100vw"
        className="object-cover object-center"
      />
      <div className="absolute inset-0 bg-gradient-to-r from-brand-navy-dark/92 via-brand-navy/85 to-brand-teal-dark/80" />

      <div className="container-site relative z-10">
        <div className="mx-auto max-w-3xl rounded-3xl border border-white/15 bg-brand-navy-dark/70 p-8 sm:p-12 text-center text-white shadow-2xl backdrop-blur-md">
          <div className="mx-auto mb-5 h-1.5 w-16 rounded-full bg-gradient-to-r from-brand-teal to-brand-teal-light" />
          <h2 className="font-display text-2xl sm:text-3xl lg:text-4xl font-extrabold text-white">
            {titulo}
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-sm sm:text-base leading-relaxed text-slate-200">
            {descricao}
          </p>
          <div className="mt-8 flex flex-wrap items-center justify-center gap-3.5">
            <Link href={contatoHref} className="btn-primary !px-7 !py-3.5">
              Solicitar Orçamento
              <FaArrowRight className="text-xs" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp !px-7 !py-3.5"
            >
              <FaWhatsapp className="text-lg" aria-hidden="true" />
              Chamar no WhatsApp
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default FaixaContato;
