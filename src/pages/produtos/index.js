import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import FaixaContato from '@/components/FaixaContato';
import { SERVICOS_DESTAQUE, CATEGORIAS_PRODUTOS } from '@/data/produtos';

export default function ProdutosIndex() {
  return (
    <Layout>
      <SEO
        title="Produtos e Soluções"
        description="Conheça nossa linha completa de calhas, rufos, coifas e estruturas metálicas sob medida em Brasília, DF e Entorno."
      />

      <PageHero
        eyebrow="Catálogo Completo"
        title="Nossos Produtos e Soluções"
        subtitle="Fabricação sob medida e instalação especializada para proteger residências, comércios e galpões com máxima durabilidade."
        ctaHref="/contato"
        ctaLabel="Pedir Orçamento"
        whatsappMensagem="Olá! Gostaria de conhecer melhor os produtos da JE Calhas e pedir um orçamento."
      />

      <Breadcrumbs items={[{ label: 'Produtos' }]} />

      {/* 3 Linhas Principais */}
      <section className="bg-white py-16 sm:py-20">
        <div className="container-site">
          <div className="mx-auto max-w-2xl text-center">
            <span className="section-eyebrow">Linhas Principais</span>
            <h2 className="section-heading mt-2">Explore cada especialidade</h2>
            <div className="mx-auto mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-brand-teal to-brand-teal-light" />
          </div>

          <div className="mt-12 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3">
            {SERVICOS_DESTAQUE.map((servico) => (
              <article
                key={servico.slug}
                className="group flex flex-col overflow-hidden rounded-3xl border border-slate-100 bg-white shadow-soft transition-all duration-300 hover:-translate-y-1.5 hover:shadow-elevated"
              >
                <Link href={servico.href} className="relative block aspect-[16/10] overflow-hidden">
                  <Image
                    src={servico.imagem}
                    alt={servico.titulo}
                    fill
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-brand-navy-dark/80 via-brand-navy-dark/20 to-transparent" />
                  <h3 className="absolute bottom-4 left-5 right-5 font-display text-xl font-bold text-white">
                    {servico.titulo}
                  </h3>
                </Link>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <p className="text-sm sm:text-base leading-relaxed text-slate-600">
                    {servico.resumo}
                  </p>
                  <div className="mt-6 flex items-center justify-between gap-3 border-t border-slate-100 pt-4">
                    <Link
                      href={servico.href}
                      className="inline-flex items-center gap-2 text-sm font-bold text-brand-teal hover:text-brand-navy"
                    >
                      Ver Detalhes
                      <FaArrowRight className="text-xs" aria-hidden="true" />
                    </Link>
                    <Link
                      href={`/contato?servico=${servico.servicoId}`}
                      className="rounded-full bg-brand-surface px-3.5 py-1.5 text-xs font-semibold text-brand-navy transition-colors hover:bg-brand-navy hover:text-white"
                    >
                      Orçar
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Categorias e Variações */}
      <section className="bg-brand-surface py-16 sm:py-24">
        <div className="container-site space-y-16 sm:space-y-24">
          {CATEGORIAS_PRODUTOS.map((categoria, idx) => {
            const reversed = idx % 2 !== 0;
            return (
              <div
                key={categoria.id}
                className="grid grid-cols-1 items-center gap-8 lg:grid-cols-12 lg:gap-12"
              >
                <div className={`lg:col-span-6 ${reversed ? 'lg:order-2' : ''}`}>
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl bg-white shadow-elevated">
                    <Image
                      src={categoria.imagem}
                      alt={categoria.nome}
                      fill
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover transition-transform duration-500 hover:scale-105"
                    />
                  </div>
                </div>

                <div className={`lg:col-span-6 ${reversed ? 'lg:order-1' : ''}`}>
                  <h2 className="section-heading">{categoria.nome}</h2>
                  <div className="mt-3 h-1 w-14 rounded-full bg-brand-teal" />
                  <p className="mt-4 text-base leading-relaxed text-slate-600">
                    {categoria.descricao}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                    {categoria.itens.map((item) => (
                      <li
                        key={item}
                        className="flex items-center gap-2.5 rounded-xl border border-slate-200/70 bg-white px-4 py-2.5 text-sm font-medium text-brand-navy shadow-sm"
                      >
                        <FaCheckCircle className="shrink-0 text-brand-teal" aria-hidden="true" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <Link href={`/contato?servico=${categoria.servicoId}`} className="btn-primary !px-5 !py-2.5 !text-sm">
                      Solicitar Orçamento
                      <FaArrowRight className="text-xs" aria-hidden="true" />
                    </Link>
                    {categoria.href.startsWith('/produtos/') && (
                      <Link href={categoria.href} className="btn-outline-teal !px-5 !py-2 !text-sm">
                        Ver Página Técnica
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      <FaixaContato
        titulo="Precisa de uma peça sob medida?"
        descricao="Nossa equipe desenvolve cortes, dobras e projetos personalizados para atender exatamente à necessidade da sua obra."
      />
    </Layout>
  );
}
