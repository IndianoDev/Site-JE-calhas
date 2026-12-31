import React from 'react';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import ProductGallery, { PhotoGridLightbox } from '@/components/ProductGallery';
import IconBadge from '@/components/IconBadge';
import FaixaContato from '@/components/FaixaContato';
import { PRODUTO_ESTRUTURAS } from '@/data/produtos';

export default function EstruturasMetalicasPage() {
  const data = PRODUTO_ESTRUTURAS;

  return (
    <Layout whatsappMensagem="Olá! Gostaria de solicitar um orçamento para Estrutura Metálica.">
      <SEO title={data.seoTitle} description={data.seoDescription} image={data.galeriaPrincipal[0].src} />

      <PageHero
        eyebrow="Engenharia e Montagem"
        title={data.titulo}
        subtitle={data.subtitulo}
        ctaHref={`/contato?servico=${data.servicoId}`}
        ctaLabel="Orçar Estrutura Metálica"
        whatsappMensagem="Olá! Gostaria de solicitar um orçamento para Estrutura Metálica."
      />

      <Breadcrumbs
        items={[
          { label: 'Produtos', href: '/produtos' },
          { label: 'Estruturas Metálicas' },
        ]}
      />

      {/* Galeria Principal com Lightbox */}
      <section className="bg-white py-12 sm:py-16">
        <div className="container-site">
          <ProductGallery images={data.galeriaPrincipal} />
        </div>
      </section>

      {/* Tipos de Estruturas */}
      <section className="bg-brand-surface py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Aplicações</span>
            <h2 className="section-heading mt-2">Nossas Soluções em Estruturas</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-brand-teal" />
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {data.tipos.map((tipo) => (
              <div
                key={tipo.id}
                className="rounded-2xl border border-slate-200/70 border-t-4 border-t-brand-teal bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-soft"
              >
                <IconBadge name={tipo.icone} />
                <h3 className="mt-4 font-display text-lg font-bold text-brand-navy">
                  {tipo.nome}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {tipo.descricao}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Sobre + Especificações Técnicas */}
      <section className="bg-white py-16 sm:py-24">
        <div className="container-site">
          <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-5">
              <span className="section-eyebrow">Qualidade Estrutural</span>
              <h2 className="section-heading">Sobre Nossas Estruturas</h2>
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
            <span className="section-eyebrow">Por que escolher</span>
            <h2 className="section-heading mt-2">Vantagens das Estruturas Metálicas</h2>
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

      {/* Galeria de Projetos Realizados */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto mb-10 max-w-2xl text-center">
            <span className="section-eyebrow">Portfólio</span>
            <h2 className="section-heading mt-2">Projetos Realizados</h2>
            <p className="mt-3 text-sm sm:text-base text-slate-600">
              Clique em qualquer foto para visualizar em tela cheia.
            </p>
          </div>
          <PhotoGridLightbox images={data.galeriaProjetos} />
        </div>
      </section>

      <FaixaContato
        titulo="Pronto para tirar sua estrutura metálica do papel?"
        descricao="Solicite um orçamento sob medida para telhados, galpões ou mezaninos em Brasília e Entorno."
        servicoQuery={data.servicoId}
      />
    </Layout>
  );
}
