import React from 'react';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductGallery, { PhotoGridLightbox } from '@/components/ProductGallery';
import IconBadge from '@/components/IconBadge';
import FaixaContato from '@/components/FaixaContato';
import { PRODUTO_CALHAS } from '@/data/produtos';

export default function CalhasPage() {
  const data = PRODUTO_CALHAS;

  return (
    <Layout whatsappMensagem="Olá! Gostaria de solicitar um orçamento de Calhas Premium.">
      <SEO title={data.seoTitle} description={data.seoDescription} image={data.galeriaPrincipal[0].src} />

      <PageHero
        eyebrow="Drenagem Pluvial"
        title={data.titulo}
        subtitle={data.subtitulo}
        ctaHref={`/contato?servico=${data.servicoId}`}
        ctaLabel="Orçar Calhas"
        whatsappMensagem="Olá! Gostaria de solicitar um orçamento para Calhas."
      />

      <Breadcrumbs
        items={[
          { label: 'Produtos', href: '/produtos' },
          { label: 'Calhas' },
        ]}
      />

      {/* Galeria Principal com Lightbox */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-site">
          <ProductGallery images={data.galeriaPrincipal} />
        </div>
      </section>

      {/* Sobre + Especificações Técnicas */}
      <section className="bg-white pb-16 sm:pb-24">
        <div className="container-site">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow">Detalhes Técnicos</span>
              <h2 className="section-heading">Sobre Nossas Calhas</h2>
              <div className="h-1 w-16 rounded-full bg-brand-teal" />
              {data.sobreParagrafos.map((paragrafo, idx) => (
                <p key={idx} className="text-base leading-relaxed text-slate-600">
                  {paragrafo}
                </p>
              ))}
            </div>

            <div className="lg:col-span-6">
              <div className="rounded-3xl border border-slate-200/80 bg-brand-surface p-6 sm:p-8 shadow-soft">
                <h3 className="font-display text-xl font-bold text-brand-navy">
                  Especificações Técnicas
                </h3>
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
          </div>
        </div>
      </section>

      {/* Vantagens */}
      <section className="bg-brand-surface py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Benefícios</span>
            <h2 className="section-heading mt-2">Por que escolher nossas calhas?</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Qualidade de fabricação e instalação que fazem a diferença na proteção do seu imóvel.
            </p>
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

      {/* Galeria de Aplicações (com Lightbox) */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center mb-10">
            <span className="section-eyebrow">Portfólio</span>
            <h2 className="section-heading mt-2">Nossas Calhas em Ação</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Clique em qualquer foto para ampliar e conferir o acabamento das instalações.
            </p>
          </div>
          <PhotoGridLightbox images={data.galeriaAplicacoes} />
        </div>
      </section>

      <FaixaContato
        titulo="Solicite seu orçamento de calhas"
        descricao="Receba atendimento rápido e personalizado para o seu imóvel em Brasília, DF e Entorno."
        servicoQuery={data.servicoId}
      />
    </Layout>
  );
}
