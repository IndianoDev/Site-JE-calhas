import React from 'react';
import Image from 'next/image';
import { FaMedal, FaHandshake, FaLightbulb, FaCheckCircle } from 'react-icons/fa';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaixaContato from '@/components/FaixaContato';
import { EMPRESA } from '@/data/empresa';

const VALORES = [
  {
    icon: FaMedal,
    titulo: 'Qualidade Garantida',
    descricao:
      'Utilizamos chapas selecionadas e técnicas comprovadas de dobragem e instalação para entregar máxima durabilidade e vedação.',
  },
  {
    icon: FaHandshake,
    titulo: 'Compromisso Total',
    descricao:
      'Honramos prazos e mantemos comunicação transparente em todas as etapas, da visita técnica à entrega final da obra.',
  },
  {
    icon: FaLightbulb,
    titulo: 'Soluções Sob Medida',
    descricao:
      'Cada telhado tem suas particularidades. Adaptamos cada peça ao projeto para garantir escoamento eficiente e visual limpo.',
  },
];

const DIFERENCIAIS = [
  'Equipe técnica própria e experiente em coberturas e estruturas',
  'Materiais de alta resistência preparados para o clima do DF',
  'Garantia e suporte pós-instalação em nossos produtos e serviços',
  `Atendimento ágil em todo o território de ${EMPRESA.areaAtuacao}`,
  'Fabricação personalizada de calhas, rufos, coifas e peças especiais',
];

export default function Sobre() {
  return (
    <Layout>
      <SEO
        title="Sobre Nós"
        description={`Conheça a história e os valores da ${EMPRESA.nome} — especialistas em calhas, rufos e estruturas metálicas em ${EMPRESA.areaAtuacao}.`}
      />

      <PageHero
        eyebrow="Nossa Empresa"
        title="Protegendo seu patrimônio com excelência"
        subtitle={`Há mais de ${EMPRESA.experienciaAnos} anos oferecendo soluções em calhas, rufos, coifas e estruturas metálicas em ${EMPRESA.areaAtuacao}.`}
      />

      <Breadcrumbs items={[{ label: 'Sobre Nós' }]} />

      {/* Nossa História */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow">Nossa História</span>
              <h2 className="section-heading">Experiência construída obra após obra</h2>
              <div className="h-1 w-16 rounded-full bg-gradient-to-r from-brand-teal to-brand-teal-light" />

              <p className="text-base sm:text-lg font-medium leading-relaxed text-brand-navy">
                A <strong>{EMPRESA.nome}</strong> nasceu da necessidade de oferecer soluções confiáveis em sistemas de calhas, rufos e coberturas metálicas, unindo precisão técnica e atendimento próximo.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Desde a nossa fundação, nos dedicamos a proteger residências, comércios e galpões com materiais duráveis e instalações bem executadas. Nossa equipe é formada por profissionais experientes que avaliam os detalhes de cada telhado antes de fabricar e instalar.
              </p>
              <p className="text-base leading-relaxed text-slate-600">
                Na {EMPRESA.nome}, não entregamos apenas peças metálicas — entregamos{' '}
                <strong className="text-brand-navy">proteção contra infiltrações, acabamento valorizado e tranquilidade</strong>{' '}
                para clientes em todo o território de <strong className="text-brand-navy">{EMPRESA.areaAtuacao}</strong>.
              </p>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-elevated">
                <Image
                  src="/img/sobre-carro-je-calhas.jpg"
                  alt="Veículo personalizado da equipe JE Calhas transportando calha sob medida"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Nossos Valores */}
      <section className="bg-brand-surface py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">O que nos guia</span>
            <h2 className="section-heading mt-2">Nossos Valores</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-brand-teal to-brand-teal-light" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VALORES.map((valor) => {
              const Icon = valor.icon;
              return (
                <div
                  key={valor.titulo}
                  className="rounded-3xl border border-slate-200/70 bg-white p-7 shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
                >
                  <div className="inline-flex h-13 w-13 items-center justify-center rounded-2xl bg-brand-teal/10 p-3.5 text-2xl text-brand-teal">
                    <Icon aria-hidden="true" />
                  </div>
                  <h3 className="mt-5 font-display text-xl font-bold text-brand-navy">
                    {valor.titulo}
                  </h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
                    {valor.descricao}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Por que escolher */}
      <section className="bg-brand-navy py-16 sm:py-20 text-white">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            <div className="text-center">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.16em] text-brand-teal-light">
                Diferenciais
              </span>
              <h2 className="mt-2 font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-white">
                Por que escolher a {EMPRESA.nome}?
              </h2>
            </div>

            <ul className="mt-10 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {DIFERENCIAIS.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-sm"
                >
                  <FaCheckCircle className="mt-1 shrink-0 text-lg text-brand-teal-light" aria-hidden="true" />
                  <span className="text-sm sm:text-base text-slate-100">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <FaixaContato
        titulo="Pronto para proteger o seu imóvel?"
        descricao="Nossa equipe está pronta para indicar e instalar a melhor solução em calhas, rufos e estruturas metálicas para sua residência ou empresa."
      />
    </Layout>
  );
}
