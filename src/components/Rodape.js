import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  FaInstagram,
  FaFacebookF,
  FaWhatsapp,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaArrowUp,
} from 'react-icons/fa';
import { EMPRESA, buildWhatsAppUrl } from '@/data/empresa';

const LINKS_INSTITUCIONAIS = [
  { nome: 'Home', href: '/' },
  { nome: 'Sobre Nós', href: '/sobre' },
  { nome: 'Todos os Produtos', href: '/produtos' },
  { nome: 'Solicitar Orçamento', href: '/contato' },
];

const LINKS_SERVICOS = [
  { nome: 'Calhas Premium', href: '/produtos/calhas' },
  { nome: 'Rufos Profissionais', href: '/produtos/rufos' },
  { nome: 'Estruturas Metálicas', href: '/produtos/estruturas-metalicas' },
  { nome: 'Coifas e Peças Sob Medida', href: '/contato?servico=coifas' },
];

const Rodape = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <>
      <footer className="bg-brand-navy-dark text-slate-300">
        {/* Linha decorativa superior */}
        <div className="h-1 w-full bg-gradient-to-r from-brand-teal via-brand-teal-light to-brand-navy" />

        <div className="container-site py-14 lg:py-16">
          <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-4">
            {/* Marca */}
            <div className="space-y-4">
              <Link href="/" className="inline-flex items-center gap-3">
                <div className="relative h-14 w-14 overflow-hidden rounded-full ring-2 ring-brand-teal">
                  <Image
                    src={EMPRESA.logo}
                    alt={`Logo ${EMPRESA.nome}`}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div>
                  <span className="block font-display text-xl font-bold text-white">
                    {EMPRESA.nome}
                  </span>
                  <span className="text-xs text-brand-teal-light">
                    {EMPRESA.areaAtuacao}
                  </span>
                </div>
              </Link>
              <p className="text-sm leading-relaxed text-slate-400">
                {EMPRESA.slogan} Mais de {EMPRESA.experienciaAnos} anos entregando soluções duráveis em calhas, rufos e estruturas metálicas.
              </p>
              <div className="flex items-center gap-2.5 pt-1">
                <a
                  href={EMPRESA.redesSociais.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Instagram da JE Calhas"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-brand-teal"
                >
                  <FaInstagram />
                </a>
                <a
                  href={EMPRESA.redesSociais.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="Facebook da JE Calhas"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-brand-teal"
                >
                  <FaFacebookF />
                </a>
                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="WhatsApp da JE Calhas"
                  className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 text-white transition-all hover:-translate-y-0.5 hover:bg-whatsapp"
                >
                  <FaWhatsapp />
                </a>
              </div>
            </div>

            {/* Institucional */}
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-white">
                Navegação
              </h3>
              <ul className="space-y-2.5 text-sm">
                {LINKS_INSTITUCIONAIS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center text-slate-300 transition-colors hover:text-brand-teal-light"
                    >
                      {link.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Serviços */}
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-white">
                Soluções
              </h3>
              <ul className="space-y-2.5 text-sm">
                {LINKS_SERVICOS.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center text-slate-300 transition-colors hover:text-brand-teal-light"
                    >
                      {link.nome}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Contato */}
            <div>
              <h3 className="mb-4 font-display text-base font-bold text-white">
                Atendimento
              </h3>
              <ul className="space-y-3 text-sm">
                <li>
                  <a
                    href={`tel:+${EMPRESA.contato.whatsappNumero}`}
                    className="flex items-center gap-3 text-slate-300 transition-colors hover:text-brand-teal-light"
                  >
                    <FaWhatsapp className="shrink-0 text-whatsapp" aria-hidden="true" />
                    <span>{EMPRESA.contato.whatsappFormatado}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${EMPRESA.contato.telefoneFixoNumero}`}
                    className="flex items-center gap-3 text-slate-300 transition-colors hover:text-brand-teal-light"
                  >
                    <FaPhone className="shrink-0 text-brand-teal-light" aria-hidden="true" />
                    <span>{EMPRESA.contato.telefoneFixoFormatado}</span>
                  </a>
                </li>
                <li>
                  <a
                    href={`mailto:${EMPRESA.contato.email}`}
                    className="flex items-center gap-3 text-slate-300 transition-colors hover:text-brand-teal-light"
                  >
                    <FaEnvelope className="shrink-0 text-brand-teal-light" aria-hidden="true" />
                    <span className="break-all">{EMPRESA.contato.email}</span>
                  </a>
                </li>
                <li className="flex items-start gap-3 text-slate-400">
                  <FaMapMarkerAlt className="mt-1 shrink-0 text-brand-teal-light" aria-hidden="true" />
                  <span>{EMPRESA.endereco.curto}</span>
                </li>
                <li className="flex items-start gap-3 text-slate-400">
                  <FaClock className="mt-1 shrink-0 text-brand-teal-light" aria-hidden="true" />
                  <span>{EMPRESA.horario.texto}</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-white/10 pt-6 text-xs text-slate-400 sm:flex-row">
            <p>© {new Date().getFullYear()} {EMPRESA.nome}. Todos os direitos reservados.</p>
            <p>Atendimento em {EMPRESA.areaAtuacao}</p>
          </div>
        </div>
      </footer>

      {/* Botão Voltar ao Topo */}
      <button
        type="button"
        onClick={scrollToTop}
        aria-label="Voltar ao topo"
        className={`fixed bottom-5 left-5 z-30 flex h-11 w-11 items-center justify-center rounded-full border border-white/20 bg-brand-navy text-white shadow-lg transition-all duration-300 hover:bg-brand-teal focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal ${
          showTop
            ? 'translate-y-0 opacity-100 pointer-events-auto'
            : 'translate-y-4 opacity-0 pointer-events-none'
        }`}
      >
        <FaArrowUp className="text-sm" aria-hidden="true" />
      </button>
    </>
  );
};

export default Rodape;
