import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import {
  FaArrowRight,
  FaCheckCircle,
  FaRulerCombined,
  FaShieldAlt,
  FaMapMarkerAlt,
} from 'react-icons/fa';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import HeroSlider from '@/components/HeroSlider';
import FaixaContato from '@/components/FaixaContato';
import SobreNos from '@/components/SobreNos';
import { HERO_SLIDES, SERVICOS_DESTAQUE, PROCESSO_ATENDIMENTO } from '@/data/produtos';
import { EMPRESA } from '@/data/empresa';

const DIFERENCIAIS_RAPIDOS = [
  {
    icon: FaRulerCombined,
    titulo: 'Fabricação Sob Medida',
    texto: 'Peças dobradas na medida exata do seu telhado.',
  },
  {
    icon: FaShieldAlt,
    titulo: 'Alta Durabilidade',
    texto: 'Materiais resistentes ao sol e às chuvas intensas.',
  },
  {
    icon: FaMapMarkerAlt,
    titulo: EMPRESA.areaAtuacao,
    texto: 'Atendimento rápido em todas as regiões administrativas.',
  },
  {
    icon: FaCheckCircle,
    titulo: 'Orçamento Sem Compromisso',
    texto: 'Atendimento ágil via WhatsApp ou formulário guiado.',
  },
];

export default function Home() {
  return (
    <Layout>
      <SEO
        title="Soluções em Coberturas, Calhas e Estruturas Metálicas"
        description={EMPRESA.descricaoCurta}
        includeLocalBusiness
      />

      {/* Hero Carousel */}
      <HeroSlider slides={HERO_SLIDES} />

      {/* Faixa de Diferenciais Rápidos */}
      <section className="border-b border-slate-100 bg-brand-surface py-8 sm:py-10">
        <div className="container-site">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {DIFERENCIAIS_RAPIDOS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.titulo}
                  className="flex items-start gap-3.5 rounded-2xl border border-slate-200/70 bg-white p-4 shadow-sm"
                >
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-brand-teal/10 text-lg text-brand-teal">
                    <Icon aria-hidden="true" />
                  </span>
                  <div>
                    <h2 className="font-display text-sm font-bold text-brand-navy">
                      {item.titulo}
                    </h2>
                    <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                      {item.texto}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Serviços em Destaque */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Conheça nossos</span>
            <h2 className="section-heading mt-2">Serviços em Destaque</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-brand-teal to-brand-teal-light" />
            <p className="mt-4 text-sm sm:text-base text-slate-600">
              Qualidade estrutural, acabamento limpo e proteção completa contra infiltrações para residências, comércios e galpões.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICOS_DESTAQUE.map((servico) => (
              <article
                key={servico.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated"
              >
                <Link href={servico.href} className="relative block aspect-[16/10] w-full overflow-hidden">
                  <Image
                    src={servico.imagem}
                    alt={servico.titulo}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 via-brand-navy-dark/20 to-transparent" />
                  <span className="absolute left-4 top-4 rounded-full bg-white/90 px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-brand-navy backdrop-blur-sm">
                    {servico.tag}
                  </span>
                  <h3 className="absolute bottom-4 left-5 right-5 font-display text-xl font-bold text-white">
                    {servico.titulo}
                  </h3>
                </Link>

                <div className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {servico.resumo}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-slate-100">
                    <Link
                      href={servico.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-brand-teal transition-colors hover:text-brand-navy"
                    >
                      Ver Detalhes
                      <FaArrowRight className="text-xs transition-transform group-hover:translate-x-1" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contato?servico=${servico.servicoId}`}
                      className="rounded-full bg-brand-surface px-3.5 py-1.5 text-xs font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                    >
                      Orçar agora
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/produtos" className="btn-outline-teal">
              Ver Toda a Linha de Produtos
              <FaArrowRight className="text-xs" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>

      {/* Como Trabalhamos */}
      <section className="bg-brand-surface py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Processo Transparente</span>
            <h2 className="section-heading mt-2">Como funciona o atendimento</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-brand-teal to-brand-teal-light" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESSO_ATENDIMENTO.map((etapa) => (
              <div
                key={etapa.numero}
                className="relative rounded-2xl border border-slate-200/70 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <span className="font-display text-3xl font-extrabold text-brand-teal/25">
                  {etapa.numero}
                </span>
                <h3 className="mt-2 font-display text-lg font-bold text-brand-navy">
                  {etapa.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {etapa.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Faixa de Contato */}
      <FaixaContato />

      {/* Sobre Nós */}
      <SobreNos />
    </Layout>
  );
}
