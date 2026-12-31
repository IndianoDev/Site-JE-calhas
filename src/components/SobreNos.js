import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { FaArrowRight, FaCheckCircle } from 'react-icons/fa';
import { EMPRESA } from '@/data/empresa';

const DESTAQUES = [
  'Fabricação sob medida para cada projeto',
  'Equipe própria com instalação limpa e vedada',
  `Atendimento ágil em ${EMPRESA.areaAtuacao}`,
];

const SobreNos = () => {
  return (
    <section className="bg-white py-16 sm:py-24">
      <div className="container-site">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-14">
          {/* Imagem */}
          <div className="lg:col-span-6">
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl shadow-elevated">
                <Image
                  src="/img/PHOTO-2024-03-31-16-05-40 2.jpg"
                  alt="Serviço executado pela equipe JE Calhas"
                  fill
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-500 hover:scale-105"
                />
              </div>

              {/* Selo flutuante de experiência */}
              <div className="absolute -bottom-5 right-4 sm:right-6 rounded-2xl border border-slate-100 bg-white px-5 py-3.5 shadow-elevated">
                <p className="font-display text-2xl sm:text-3xl font-extrabold leading-none text-brand-teal">
                  {EMPRESA.experienciaAnos} anos
                </p>
                <p className="mt-1 text-xs font-semibold text-brand-navy">
                  de experiência no DF
                </p>
              </div>
            </div>
          </div>

          {/* Conteúdo */}
          <div className="mt-4 lg:col-span-6 lg:mt-0">
            <span className="section-eyebrow">Sobre Nós</span>
            <h2 className="section-heading mt-2">
              Somos a {EMPRESA.nome}
            </h2>
            <div className="mt-3 h-1 w-16 rounded-full bg-gradient-to-r from-brand-teal to-brand-teal-light" />

            <p className="mt-6 text-base leading-relaxed text-slate-600">
              Especialistas em soluções para coberturas, sistemas de drenagem pluvial e estruturas metálicas há mais de 10 anos, combinando precisão técnica com atendimento próximo e transparente para proteger o seu patrimônio.
            </p>

            <ul className="mt-6 space-y-3">
              {DESTAQUES.map((item) => (
                <li key={item} className="flex items-start gap-3 text-sm sm:text-base font-medium text-brand-navy">
                  <FaCheckCircle className="mt-1 shrink-0 text-brand-teal" aria-hidden="true" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="mt-8">
              <Link href="/sobre" className="btn-navy">
                Conheça Nossa História
                <FaArrowRight className="text-xs" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default SobreNos;
