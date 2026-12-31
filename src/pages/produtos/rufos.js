import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaCheckCircle, FaArrowRight } from 'react-icons/fa';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductGallery from '@/components/ProductGallery';
import IconBadge from '@/components/IconBadge';
import FaixaContato from '@/components/FaixaContato';
import { PRODUTO_RUFOS } from '@/data/produtos';

export default function RufosPage() {
  const data = PRODUTO_RUFOS;

  return (
    <Layout whatsappMensagem="Olá! Gostaria de solicitar um orçamento de Rufos Profissionais.">
      <SEO title={data.seoTitle} description={data.seoDescription} image={data.galeriaPrincipal[0].src} />

      <PageHero
        eyebrow="Vedação e Acabamento"
        title={data.titulo}
        subtitle={data.subtitulo}
        ctaHref={`/contato?servico=${data.servicoId}`}
        ctaLabel="Orçar Rufos"
        whatsappMensagem="Olá! Gostaria de solicitar um orçamento para Rufos."
      />

      <Breadcrumbs
        items={[
          { label: 'Produtos', href: '/produtos' },
          { label: 'Rufos' },
        ]}
      />

      {/* 7 Modelos de Rufos */}
      <section className="bg-white py-14 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Linha Completa</span>
            <h2 className="section-heading mt-2">Nossos 7 Modelos de Rufos</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-brand-teal" />
            <p className="mt-4 text-sm sm:text-base text-slate-600">
              Cada perfil é dobrado sob medida para garantir encaixe exato e eliminar pontos de infiltração.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {data.modelos.map((modelo) => (
              <article
                key={modelo.id}
                className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1 hover:shadow-elevated"
              >
                <div className="relative aspect-square w-full overflow-hidden bg-slate-50">
                  <Image
                    src={modelo.imagem}
                    alt={modelo.nome}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <div>
                    <h3 className="font-display text-base font-bold text-brand-navy">
                      {modelo.nome}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-600">
                      {modelo.descricao}
                    </p>
                  </div>
                  <Link
                    href={`/contato?servico=rufos&modelo=${encodeURIComponent(modelo.nome)}`}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-brand-teal hover:text-brand-navy"
                  >
                    Orçar este modelo
                    <FaArrowRight className="text-[10px]" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Galeria de Instalações */}
      <section className="bg-brand-surface py-14 sm:py-20">
        <div className="container-site">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="section-eyebrow">Obras Executadas</span>
            <h2 className="section-heading mt-2">Rufos Instalados na Prática</h2>
          </div>
          <ProductGallery images={data.galeriaPrincipal} />
        </div>
      </section>

      {/* Especificações + Aplicação Correta */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200/80 bg-brand-surface p-6 sm:p-8 shadow-soft">
                <h2 className="font-display text-xl sm:text-2xl font-bold text-brand-navy">
                  Especificações Técnicas
                </h2>
                <div className="mt-5 grid grid-cols-1 gap-3.5 sm:grid-cols-2">
                  {data.especificacoes.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-2xl border border-slate-200/70 bg-white p-4"
                    >
                      <p className="text-xs font-bold uppercase tracking-wider text-brand-teal">
                        {item.titulo}
                      </p>
                      <p className="mt-1 text-sm font-semibold text-brand-navy">
                        {item.valor}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow">Orientação Técnica</span>
              <h2 className="section-heading">Aplicação Correta</h2>
              <div className="h-1 w-16 rounded-full bg-brand-teal" />
              <p className="text-base leading-relaxed text-slate-600">
                Os rufos são fundamentais para evitar infiltrações e manchas nas junções entre telhados, paredes e muros. Conheça a função de cada perfil:
              </p>
              <ul className="space-y-3">
                {data.aplicacoesTexto.map((item) => (
                  <li
                    key={item.titulo}
                    className="flex items-start gap-3 rounded-2xl border border-slate-100 bg-slate-50/70 p-4"
                  >
                    <FaCheckCircle className="mt-1 shrink-0 text-brand-teal" aria-hidden="true" />
                    <span className="text-sm sm:text-base text-slate-700">
                      <strong className="text-brand-navy">{item.titulo}:</strong> {item.detalhe}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Vantagens */}
      <section className="bg-brand-surface py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Benefícios</span>
            <h2 className="section-heading mt-2">Vantagens dos Nossos Rufos</h2>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.vantagens.map((item) => (
              <div
                key={item.id}
                className="rounded-2xl border border-slate-200/70 bg-white p-6 text-center shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <IconBadge name={item.icone} className="mx-auto" />
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                  {item.titulo}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {item.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FaixaContato
        titulo="Precisa de ajuda para escolher o rufo ideal?"
        descricao="Envie uma foto ou medida aproximada pelo WhatsApp ou formulário guiado e nossa equipe indica o perfil certo para o seu telhado."
        servicoQuery={data.servicoId}
      />
    </Layout>
  );
}
