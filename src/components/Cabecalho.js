import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import {
  FaClock,
  FaMapMarkerAlt,
  FaPhone,
  FaWhatsapp,
  FaChevronDown,
  FaBars,
  FaTimes,
  FaArrowRight,
  FaLayerGroup,
  FaShieldAlt,
  FaIndustry,
  FaThLarge,
} from 'react-icons/fa';
import { EMPRESA, buildWhatsAppUrl } from '@/data/empresa';

const PRODUTOS_MENU = [
  {
    href: '/produtos',
    label: 'Todos os Produtos',
    desc: 'Veja a linha completa de soluções',
    icon: FaThLarge,
  },
  {
    href: '/produtos/calhas',
    label: 'Calhas Premium',
    desc: 'Drenagem pluvial sob medida',
    icon: FaLayerGroup,
  },
  {
    href: '/produtos/rufos',
    label: 'Rufos Profissionais',
    desc: '7 modelos contra infiltrações',
    icon: FaShieldAlt,
  },
  {
    href: '/produtos/estruturas-metalicas',
    label: 'Estruturas Metálicas',
    desc: 'Telhados, galpões e mezaninos',
    icon: FaIndustry,
  },
];

const Cabecalho = () => {
  const router = useRouter();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileProdutosOpen, setMobileProdutosOpen] = useState(false);
  const [desktopDropdownOpen, setDesktopDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const currentPath = router.pathname;
  const isProdutosActive = currentPath.startsWith('/produtos');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Fecha menus ao trocar de rota
  useEffect(() => {
    setMobileOpen(false);
    setDesktopDropdownOpen(false);
  }, [router.asPath]);

  // Trava scroll do body e permite fechar com Escape quando o drawer mobile está aberto
  useEffect(() => {
    if (!mobileOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  // Fecha dropdown desktop ao clicar fora ou apertar Escape
  useEffect(() => {
    if (!desktopDropdownOpen) return;
    const handleClickOutside = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDesktopDropdownOpen(false);
      }
    };
    const handleEscape = (e) => {
      if (e.key === 'Escape') setDesktopDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    window.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      window.removeEventListener('keydown', handleEscape);
    };
  }, [desktopDropdownOpen]);

  const navLinkClass = (active) =>
    `relative inline-flex items-center px-3 py-2 text-sm font-semibold transition-colors duration-200 ${
      active
        ? 'text-brand-teal'
        : 'text-brand-navy hover:text-brand-teal'
    }`;

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-40">
        {/* Link de acessibilidade para pular navegação */}
        <a
          href="#conteudo-principal"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-brand-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white focus:shadow-lg"
        >
          Pular para o conteúdo principal
        </a>

        {/* Faixa Superior (Top Bar) */}
        <div
          className={`overflow-hidden bg-brand-navy text-slate-200 transition-all duration-300 ${
            scrolled ? 'max-h-0 opacity-0' : 'max-h-14 border-b border-white/10 opacity-100'
          }`}
        >
          <div className="container-site flex items-center justify-between gap-2 py-2 text-xs">
            <div className="flex items-center gap-4 truncate">
              <span className="inline-flex items-center gap-1.5 truncate">
                <FaClock className="shrink-0 text-brand-teal-light" aria-hidden="true" />
                <span className="hidden sm:inline">{EMPRESA.horario.texto}</span>
                <span className="sm:hidden">{EMPRESA.horario.curto}</span>
              </span>
              <span className="hidden md:inline-flex items-center gap-1.5 text-slate-300">
                <FaMapMarkerAlt className="shrink-0 text-brand-teal-light" aria-hidden="true" />
                {EMPRESA.endereco.curto}
              </span>
            </div>

            <div className="flex shrink-0 items-center gap-4">
              <a
                href={`tel:+${EMPRESA.contato.whatsappNumero}`}
                className="hidden sm:inline-flex items-center gap-1.5 text-slate-200 transition-colors hover:text-white"
              >
                <FaPhone className="text-[11px] text-brand-teal-light" aria-hidden="true" />
                {EMPRESA.contato.whatsappFormatado}
              </a>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 font-semibold text-whatsapp transition-opacity hover:opacity-90"
              >
                <FaWhatsapp className="text-sm" aria-hidden="true" />
                <span className="hidden xs:inline">WhatsApp</span>
                <span className="hidden md:inline">Direto</span>
              </a>
            </div>
          </div>
        </div>

        {/* Barra Principal */}
        <nav
          aria-label="Navegação principal"
          className={`border-b transition-all duration-300 ${
            scrolled
              ? 'border-slate-200/80 bg-white/95 py-2 shadow-soft backdrop-blur-md'
              : 'border-slate-100 bg-white/95 py-3 backdrop-blur-md'
          }`}
        >
          <div className="container-site flex items-center justify-between gap-4">
            {/* Marca */}
            <Link
              href="/"
              className="group flex items-center gap-3 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal rounded-lg"
            >
              <div
                className={`relative overflow-hidden rounded-full ring-2 ring-brand-teal/20 transition-all duration-300 group-hover:ring-brand-teal ${
                  scrolled ? 'h-11 w-11' : 'h-12 w-12 sm:h-14 sm:w-14'
                }`}
              >
                <Image
                  src={EMPRESA.logo}
                  alt="Logo JE Calhas"
                  fill
                  sizes="56px"
                  priority
                  className="object-cover"
                />
              </div>
              <div className="flex flex-col">
                <span className="font-display text-lg sm:text-xl font-extrabold leading-none text-brand-navy">
                  {EMPRESA.nome}
                </span>
                <span className="mt-0.5 text-[11px] font-medium tracking-wide text-slate-500">
                  Calhas, Rufos e Estruturas
                </span>
              </div>
            </Link>

            {/* Menu Desktop */}
            <div className="hidden lg:flex lg:items-center lg:gap-1">
              <Link href="/" className={navLinkClass(currentPath === '/')}>
                Home
                {currentPath === '/' && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-teal" />
                )}
              </Link>

              <Link href="/sobre" className={navLinkClass(currentPath === '/sobre')}>
                Sobre Nós
                {currentPath === '/sobre' && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-teal" />
                )}
              </Link>

              {/* Dropdown de Produtos */}
              <div
                ref={dropdownRef}
                className="relative"
                onMouseEnter={() => setDesktopDropdownOpen(true)}
                onMouseLeave={() => setDesktopDropdownOpen(false)}
              >
                <button
                  type="button"
                  onClick={() => setDesktopDropdownOpen((prev) => !prev)}
                  aria-expanded={desktopDropdownOpen}
                  aria-haspopup="true"
                  className={`${navLinkClass(isProdutosActive)} gap-1.5`}
                >
                  Produtos
                  <FaChevronDown
                    className={`text-[10px] transition-transform duration-200 ${
                      desktopDropdownOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                  {isProdutosActive && (
                    <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-teal" />
                  )}
                </button>

                <div
                  className={`absolute left-1/2 top-full w-80 -translate-x-1/2 pt-3 transition-all duration-200 ${
                    desktopDropdownOpen
                      ? 'pointer-events-auto translate-y-0 opacity-100'
                      : 'pointer-events-none -translate-y-2 opacity-0'
                  }`}
                >
                  <div className="rounded-2xl border border-slate-100 bg-white p-2 shadow-elevated">
                    {PRODUTOS_MENU.map((item) => {
                      const Icon = item.icon;
                      const itemActive = currentPath === item.href;
                      return (
                        <Link
                          key={item.href}
                          href={item.href}
                          className={`flex items-start gap-3 rounded-xl px-3.5 py-2.5 transition-colors ${
                            itemActive
                              ? 'bg-brand-surface text-brand-teal'
                              : 'text-slate-700 hover:bg-brand-surface hover:text-brand-navy'
                          }`}
                        >
                          <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-brand-teal/10 text-brand-teal">
                            <Icon className="text-base" aria-hidden="true" />
                          </span>
                          <div>
                            <div className="text-sm font-semibold text-brand-navy">{item.label}</div>
                            <div className="text-xs text-slate-500">{item.desc}</div>
                          </div>
                        </Link>
                      );
                    })}
                  </div>
                </div>
              </div>

              <Link href="/contato" className={navLinkClass(currentPath === '/contato')}>
                Contato
                {currentPath === '/contato' && (
                  <span className="absolute inset-x-3 -bottom-0.5 h-0.5 rounded-full bg-brand-teal" />
                )}
              </Link>

              <div className="ml-3">
                <Link href="/contato" className="btn-primary !px-5 !py-2.5 !text-sm">
                  Peça seu Orçamento
                  <FaArrowRight className="text-xs" aria-hidden="true" />
                </Link>
              </div>
            </div>

            {/* Ações Mobile */}
            <div className="flex items-center gap-2 lg:hidden">
              <Link
                href="/contato"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-full bg-brand-teal px-4 py-2 text-xs font-semibold text-white shadow-sm"
              >
                Orçamento
              </Link>
              <button
                type="button"
                onClick={() => setMobileOpen(true)}
                aria-label="Abrir menu de navegação"
                aria-expanded={mobileOpen}
                aria-controls="menu-mobile-drawer"
                className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-slate-200 bg-white text-brand-navy transition-colors hover:bg-brand-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-brand-teal"
              >
                <FaBars className="text-lg" aria-hidden="true" />
              </button>
            </div>
          </div>
        </nav>
      </header>

      {/* Espaçador do header fixo */}
      <div className="h-[104px] sm:h-[112px]" aria-hidden="true" />

      {/* Drawer Mobile */}
      <div
        id="menu-mobile-drawer"
        aria-hidden={!mobileOpen}
        className={`fixed inset-0 z-50 lg:hidden transition-opacity duration-300 ${
          mobileOpen ? 'pointer-events-auto opacity-100' : 'pointer-events-none opacity-0'
        }`}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className="absolute inset-0 bg-brand-navy-dark/60 backdrop-blur-sm"
        />

        {/* Painel */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu mobile"
          className={`absolute right-0 top-0 flex h-full w-[86%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 ease-out ${
            mobileOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        >
          <div className="flex items-center justify-between border-b border-slate-100 px-5 py-4">
            <div className="flex items-center gap-2.5">
              <div className="relative h-10 w-10 overflow-hidden rounded-full ring-2 ring-brand-teal/20">
                <Image src={EMPRESA.logo} alt="JE Calhas" fill sizes="40px" className="object-cover" />
              </div>
              <span className="font-display text-lg font-bold text-brand-navy">{EMPRESA.nome}</span>
            </div>
            <button
              type="button"
              onClick={() => setMobileOpen(false)}
              aria-label="Fechar menu"
              className="inline-flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-colors hover:bg-slate-100 hover:text-brand-navy"
            >
              <FaTimes className="text-lg" aria-hidden="true" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto px-4 py-5">
            <nav className="flex flex-col gap-1">
              <Link
                href="/"
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                  currentPath === '/'
                    ? 'bg-brand-surface text-brand-teal'
                    : 'text-brand-navy hover:bg-slate-50'
                }`}
              >
                Home
              </Link>

              <Link
                href="/sobre"
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                  currentPath === '/sobre'
                    ? 'bg-brand-surface text-brand-teal'
                    : 'text-brand-navy hover:bg-slate-50'
                }`}
              >
                Sobre Nós
              </Link>

              {/* Acordeão Produtos */}
              <div className="rounded-xl">
                <button
                  type="button"
                  onClick={() => setMobileProdutosOpen((prev) => !prev)}
                  aria-expanded={mobileProdutosOpen}
                  className={`flex w-full items-center justify-between rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                    isProdutosActive
                      ? 'bg-brand-surface text-brand-teal'
                      : 'text-brand-navy hover:bg-slate-50'
                  }`}
                >
                  <span>Produtos</span>
                  <FaChevronDown
                    className={`text-xs transition-transform duration-200 ${
                      mobileProdutosOpen ? 'rotate-180' : ''
                    }`}
                    aria-hidden="true"
                  />
                </button>

                {mobileProdutosOpen && (
                  <div className="mt-1 ml-3 flex flex-col gap-1 border-l-2 border-brand-teal/20 pl-3">
                    {PRODUTOS_MENU.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        className={`rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                          currentPath === item.href
                            ? 'bg-brand-teal/10 font-semibold text-brand-teal'
                            : 'text-slate-600 hover:bg-slate-50 hover:text-brand-navy'
                        }`}
                      >
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>

              <Link
                href="/contato"
                className={`rounded-xl px-4 py-3 text-base font-semibold transition-colors ${
                  currentPath === '/contato'
                    ? 'bg-brand-surface text-brand-teal'
                    : 'text-brand-navy hover:bg-slate-50'
                }`}
              >
                Contato
              </Link>
            </nav>

            {/* Bloco de contato rápido no drawer */}
            <div className="mt-6 rounded-2xl bg-brand-surface p-4 text-xs text-slate-600 space-y-2.5">
              <div className="flex items-center gap-2 font-medium text-brand-navy">
                <FaClock className="text-brand-teal shrink-0" aria-hidden="true" />
                <span>{EMPRESA.horario.texto}</span>
              </div>
              <div className="flex items-center gap-2">
                <FaMapMarkerAlt className="text-brand-teal shrink-0" aria-hidden="true" />
                <span>{EMPRESA.endereco.curto}</span>
              </div>
              <a
                href={`tel:+${EMPRESA.contato.whatsappNumero}`}
                className="flex items-center gap-2 font-semibold text-brand-navy"
              >
                <FaPhone className="text-brand-teal shrink-0" aria-hidden="true" />
                <span>{EMPRESA.contato.whatsappFormatado}</span>
              </a>
            </div>
          </div>

          <div className="border-t border-slate-100 p-4 space-y-2.5">
            <Link href="/contato" className="btn-primary w-full !py-3">
              Solicitar Orçamento
              <FaArrowRight className="text-xs" aria-hidden="true" />
            </Link>
            <a
              href={buildWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp w-full !py-3"
            >
              <FaWhatsapp className="text-lg" aria-hidden="true" />
              Chamar no WhatsApp
            </a>
          </div>
        </aside>
      </div>
    </>
  );
};

export default Cabecalho;
