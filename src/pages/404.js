import React from 'react';
import Link from 'next/link';
import { FaHome, FaArrowRight, FaWhatsapp } from 'react-icons/fa';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import { buildWhatsAppUrl } from '@/data/empresa';

export default function Custom404() {
  return (
    <Layout>
      <SEO title="Página não encontrada" noIndex />

      <section className="flex min-h-[65vh] items-center justify-center bg-brand-surface py-20">
        <div className="container-site">
          <div className="mx-auto max-w-xl rounded-3xl border border-slate-200 bg-white p-8 sm:p-12 text-center shadow-soft">
            <span className="inline-block rounded-full bg-brand-teal/10 px-4 py-1 text-xs font-bold uppercase tracking-widest text-brand-teal">
              Erro 404
            </span>
            <h1 className="mt-4 font-display text-3xl sm:text-4xl font-extrabold text-brand-navy">
              Página não encontrada
            </h1>
            <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-600">
              O endereço que você tentou acessar não existe ou foi movido. Use os atalhos abaixo para continuar navegando pela JE Calhas.
            </p>

            <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
              <Link href="/" className="btn-navy">
                <FaHome aria-hidden="true" />
                Voltar ao Início
              </Link>
              <Link href="/produtos" className="btn-outline-teal">
                Ver Produtos
                <FaArrowRight className="text-xs" aria-hidden="true" />
              </Link>
            </div>

            <div className="mt-6 border-t border-slate-100 pt-5">
              <a
                href={buildWhatsAppUrl('Olá! Preciso de ajuda para solicitar um orçamento.')}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm font-semibold text-whatsapp-dark hover:underline"
              >
                <FaWhatsapp className="text-base" aria-hidden="true" />
                Ou fale diretamente no WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </Layout>
  );
}
