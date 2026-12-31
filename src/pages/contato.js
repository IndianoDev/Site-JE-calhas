import React, { useState, useEffect, useMemo } from 'react';
import { useRouter } from 'next/router';
import Image from 'next/image';
import {
  FaWhatsapp,
  FaPaperPlane,
  FaPhone,
  FaEnvelope,
  FaMapMarkerAlt,
  FaClock,
  FaCheckCircle,
  FaExclamationCircle,
  FaUser,
  FaRulerHorizontal,
} from 'react-icons/fa';
import Layout from '@/components/Layout';
import SEO from '@/components/SEO';
import PageHero from '@/components/PageHero';
import Breadcrumbs from '@/components/Breadcrumbs';
import {
  EMPRESA,
  SERVICOS_ORCAMENTO,
  TIPOS_IMOVEL,
  REGIOES_DF,
  buildWhatsAppUrl,
  buildOrcamentoWhatsAppMessage,
} from '@/data/empresa';

function formatPhoneBR(value) {
  const digits = value.replace(/\D/g, '').slice(0, 11);
  if (digits.length <= 2) return digits;
  if (digits.length <= 6) return `(${digits.slice(0, 2)}) ${digits.slice(2)}`;
  if (digits.length <= 10) {
    return `(${digits.slice(0, 2)}) ${digits.slice(2, 6)}-${digits.slice(6)}`;
  }
  return `(${digits.slice(0, 2)}) ${digits.slice(2, 7)}-${digits.slice(7)}`;
}

export default function Contato() {
  const router = useRouter();

  const [formData, setFormData] = useState({
    servico: 'calhas',
    tipoImovel: 'residencial',
    regiao: 'Ceilândia',
    metragem: '',
    nome: '',
    telefone: '',
    email: '',
    mensagem: '',
    website: '', // honeypot anti-spam
  });

  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [feedback, setFeedback] = useState(null);

  // Pré-seleciona serviço e modelo caso venha via URL (?servico=calhas&modelo=...)
  useEffect(() => {
    if (!router.isReady) return;
    const { servico, modelo } = router.query;

    setFormData((prev) => {
      const next = { ...prev };
      if (typeof servico === 'string' && SERVICOS_ORCAMENTO.some((s) => s.id === servico)) {
        next.servico = servico;
      }
      if (typeof modelo === 'string' && modelo.trim() && !prev.mensagem) {
        next.mensagem = `Gostaria de orçamento para o modelo: ${modelo.trim()}.`;
      }
      return next;
    });
  }, [router.isReady, router.query]);

  const servicoAtual = useMemo(
    () => SERVICOS_ORCAMENTO.find((s) => s.id === formData.servico) || SERVICOS_ORCAMENTO[0],
    [formData.servico]
  );

  const tipoImovelAtual = useMemo(
    () => TIPOS_IMOVEL.find((t) => t.id === formData.tipoImovel) || TIPOS_IMOVEL[0],
    [formData.tipoImovel]
  );

  const handleFieldChange = (field, value) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const buildCurrentWhatsAppHref = () => {
    const msg = buildOrcamentoWhatsAppMessage({
      nome: formData.nome.trim(),
      telefone: formData.telefone.trim(),
      email: formData.email.trim(),
      servicoLabel: servicoAtual.label,
      tipoImovelLabel: tipoImovelAtual.label,
      regiao: formData.regiao,
      metragem: formData.metragem.trim(),
      mensagem: formData.mensagem.trim(),
    });
    return buildWhatsAppUrl(msg);
  };

  const validateForWhatsApp = () => {
    const nextErrors = {};
    if (formData.nome.trim().length < 2) {
      nextErrors.nome = 'Informe seu nome para iniciarmos o atendimento.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const validateForEmail = () => {
    const nextErrors = {};
    if (formData.nome.trim().length < 2) {
      nextErrors.nome = 'Informe seu nome completo.';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      nextErrors.email = 'Informe um e-mail válido.';
    }
    if (formData.telefone.replace(/\D/g, '').length < 10) {
      nextErrors.telefone = 'Informe um telefone ou WhatsApp com DDD.';
    }
    if (formData.mensagem.trim().length < 8) {
      nextErrors.mensagem = 'Descreva brevemente o que você precisa.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSendWhatsApp = () => {
    setFeedback(null);
    if (!validateForWhatsApp()) return;
    window.open(buildCurrentWhatsAppHref(), '_blank', 'noopener,noreferrer');
  };

  const handleSubmitEmail = async (e) => {
    e.preventDefault();
    setFeedback(null);
    if (!validateForEmail()) return;

    setIsLoading(true);
    try {
      const response = await fetch('/api/contato', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          nome: formData.nome.trim(),
          email: formData.email.trim(),
          telefone: formData.telefone.trim(),
          servico: servicoAtual.label,
          tipoImovel: tipoImovelAtual.label,
          regiao: formData.regiao,
          metragem: formData.metragem.trim(),
          mensagem: formData.mensagem.trim(),
          website: formData.website,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        setFeedback({
          type: 'success',
          message:
            'Solicitação enviada com sucesso! Nossa equipe retornará o mais breve possível.',
        });
        setFormData((prev) => ({
          ...prev,
          metragem: '',
          nome: '',
          telefone: '',
          email: '',
          mensagem: '',
          website: '',
        }));
      } else {
        setFeedback({
          type: 'error',
          message:
            data.error ||
            'Não foi possível enviar por e-mail agora. Você pode enviar esses mesmos dados direto pelo WhatsApp.',
          showWhatsAppFallback: true,
        });
      }
    } catch {
      setFeedback({
        type: 'error',
        message:
          'Ocorreu uma instabilidade ao enviar o e-mail. Use o botão abaixo para enviar seus dados direto no WhatsApp.',
        showWhatsAppFallback: true,
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Layout>
      <SEO
        title="Solicitar Orçamento e Contato"
        description={`Peça seu orçamento sem compromisso com a ${EMPRESA.nome}. Atendimento rápido pelo WhatsApp ou e-mail em ${EMPRESA.areaAtuacao}.`}
      />

      <PageHero
        eyebrow="Orçamento Sem Compromisso"
        title="Solicite seu Orçamento"
        subtitle={`Preencha as informações abaixo e escolha enviar direto pelo WhatsApp (mais rápido) ou por e-mail. Atendemos ${EMPRESA.areaAtuacao}.`}
      />

      <Breadcrumbs items={[{ label: 'Contato e Orçamento' }]} />

      <section className="bg-brand-surface py-14 sm:py-20">
        <div className="container-site">
          <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-10">
            {/* Formulário Guiado */}
            <div className="lg:col-span-7 xl:col-span-8">
              <form
                onSubmit={handleSubmitEmail}
                noValidate
                className="rounded-3xl border border-slate-200/80 bg-white p-6 sm:p-8 lg:p-10 shadow-soft"
              >
                {/* Honeypot anti-spam oculto */}
                <div className="hidden" aria-hidden="true">
                  <label htmlFor="website">Não preencha este campo</label>
                  <input
                    id="website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={formData.website}
                    onChange={(e) => handleFieldChange('website', e.target.value)}
                  />
                </div>

                {/* Etapa 1: Serviço */}
                <div>
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-teal text-xs font-bold text-white">
                      1
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-brand-navy">
                      Qual serviço você precisa?
                    </h2>
                  </div>

                  <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {SERVICOS_ORCAMENTO.map((item) => {
                      const selected = formData.servico === item.id;
                      return (
                        <button
                          key={item.id}
                          type="button"
                          onClick={() => handleFieldChange('servico', item.id)}
                          aria-pressed={selected}
                          className={`flex items-start justify-between gap-3 rounded-2xl border p-4 text-left transition-all ${
                            selected
                              ? 'border-brand-teal bg-brand-teal/5 ring-2 ring-brand-teal/20'
                              : 'border-slate-200 bg-white hover:border-brand-teal/50 hover:bg-slate-50'
                          }`}
                        >
                          <div>
                            <p className="font-display text-sm font-bold text-brand-navy">
                              {item.label}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-slate-500">
                              {item.descricao}
                            </p>
                          </div>
                          <span
                            className={`mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full border ${
                              selected
                                ? 'border-brand-teal bg-brand-teal text-white'
                                : 'border-slate-300 bg-white'
                            }`}
                          >
                            {selected && <FaCheckCircle className="text-xs" aria-hidden="true" />}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Etapa 2: Sobre o imóvel */}
                <div className="mt-8 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-teal text-xs font-bold text-white">
                      2
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-brand-navy">
                      Sobre o imóvel e localização
                    </h2>
                  </div>

                  {/* Tipo de imóvel */}
                  <div className="mt-4">
                    <span className="block text-xs font-bold uppercase tracking-wider text-slate-500">
                      Tipo de imóvel
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {TIPOS_IMOVEL.map((tipo) => {
                        const selected = formData.tipoImovel === tipo.id;
                        return (
                          <button
                            key={tipo.id}
                            type="button"
                            onClick={() => handleFieldChange('tipoImovel', tipo.id)}
                            aria-pressed={selected}
                            className={`rounded-full px-4 py-2 text-xs sm:text-sm font-semibold transition-all ${
                              selected
                                ? 'bg-brand-navy text-white shadow-sm'
                                : 'border border-slate-200 bg-slate-50 text-slate-700 hover:border-brand-navy/40'
                            }`}
                          >
                            {tipo.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Região + Metragem */}
                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="regiao"
                        className="block text-sm font-semibold text-brand-navy"
                      >
                        Cidade / Região do DF
                      </label>
                      <select
                        id="regiao"
                        name="regiao"
                        value={formData.regiao}
                        onChange={(e) => handleFieldChange('regiao', e.target.value)}
                        className="mt-1.5 w-full rounded-xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-800 transition-all focus:border-brand-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                      >
                        {REGIOES_DF.map((regiao) => (
                          <option key={regiao} value={regiao}>
                            {regiao}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="metragem"
                        className="block text-sm font-semibold text-brand-navy"
                      >
                        Metragem aproximada{' '}
                        <span className="font-normal text-slate-400">(opcional)</span>
                      </label>
                      <div className="relative mt-1.5">
                        <FaRulerHorizontal
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="metragem"
                          type="text"
                          name="metragem"
                          placeholder="Ex.: 20 metros ou 80m²"
                          value={formData.metragem}
                          onChange={(e) => handleFieldChange('metragem', e.target.value)}
                          className="w-full rounded-xl border border-slate-200 bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 transition-all focus:border-brand-teal focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-teal/20"
                        />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Etapa 3: Seus dados */}
                <div className="mt-8 border-t border-slate-100 pt-8">
                  <div className="flex items-center gap-2.5">
                    <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-teal text-xs font-bold text-white">
                      3
                    </span>
                    <h2 className="font-display text-lg sm:text-xl font-bold text-brand-navy">
                      Seus dados e detalhes do projeto
                    </h2>
                  </div>

                  <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label htmlFor="nome" className="block text-sm font-semibold text-brand-navy">
                        Seu Nome *
                      </label>
                      <div className="relative mt-1.5">
                        <FaUser
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="nome"
                          type="text"
                          name="nome"
                          autoComplete="name"
                          placeholder="Nome completo"
                          value={formData.nome}
                          onChange={(e) => handleFieldChange('nome', e.target.value)}
                          aria-invalid={Boolean(errors.nome)}
                          className={`w-full rounded-xl border bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.nome
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-brand-teal focus:ring-brand-teal/20'
                          }`}
                        />
                      </div>
                      {errors.nome && <p className="mt-1 text-xs font-medium text-red-600">{errors.nome}</p>}
                    </div>

                    <div>
                      <label
                        htmlFor="telefone"
                        className="block text-sm font-semibold text-brand-navy"
                      >
                        WhatsApp / Telefone *
                      </label>
                      <div className="relative mt-1.5">
                        <FaPhone
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="telefone"
                          type="tel"
                          name="telefone"
                          autoComplete="tel"
                          placeholder="(61) 99999-9999"
                          value={formData.telefone}
                          onChange={(e) => handleFieldChange('telefone', formatPhoneBR(e.target.value))}
                          aria-invalid={Boolean(errors.telefone)}
                          className={`w-full rounded-xl border bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.telefone
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-brand-teal focus:ring-brand-teal/20'
                          }`}
                        />
                      </div>
                      {errors.telefone && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.telefone}</p>
                      )}
                    </div>

                    <div>
                      <label htmlFor="email" className="block text-sm font-semibold text-brand-navy">
                        E-mail *
                      </label>
                      <div className="relative mt-1.5">
                        <FaEnvelope
                          className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400"
                          aria-hidden="true"
                        />
                        <input
                          id="email"
                          type="email"
                          name="email"
                          autoComplete="email"
                          placeholder="seuemail@exemplo.com"
                          value={formData.email}
                          onChange={(e) => handleFieldChange('email', e.target.value)}
                          aria-invalid={Boolean(errors.email)}
                          className={`w-full rounded-xl border bg-slate-50 py-3 pl-10 pr-4 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                            errors.email
                              ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                              : 'border-slate-200 focus:border-brand-teal focus:ring-brand-teal/20'
                          }`}
                        />
                      </div>
                      {errors.email && <p className="mt-1 text-xs font-medium text-red-600">{errors.email}</p>}
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="mensagem"
                        className="block text-sm font-semibold text-brand-navy"
                      >
                        Detalhes do projeto *
                      </label>
                      <textarea
                        id="mensagem"
                        name="mensagem"
                        rows={4}
                        placeholder="Conte um pouco sobre o telhado, cor desejada ou se precisa de visita técnica para medição..."
                        value={formData.mensagem}
                        onChange={(e) => handleFieldChange('mensagem', e.target.value)}
                        aria-invalid={Boolean(errors.mensagem)}
                        className={`mt-1.5 w-full resize-y rounded-xl border bg-slate-50 p-4 text-sm text-slate-800 transition-all focus:bg-white focus:outline-none focus:ring-2 ${
                          errors.mensagem
                            ? 'border-red-400 focus:border-red-500 focus:ring-red-200'
                            : 'border-slate-200 focus:border-brand-teal focus:ring-brand-teal/20'
                        }`}
                      />
                      {errors.mensagem && (
                        <p className="mt-1 text-xs font-medium text-red-600">{errors.mensagem}</p>
                      )}
                    </div>
                  </div>
                </div>

                {/* Botões de Envio */}
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleSendWhatsApp}
                    className="btn-whatsapp flex-1 !py-3.5"
                  >
                    <FaWhatsapp className="text-lg" aria-hidden="true" />
                    Enviar pelo WhatsApp (Mais rápido)
                  </button>

                  <button
                    type="submit"
                    disabled={isLoading}
                    className="btn-navy flex-1 !py-3.5"
                  >
                    <FaPaperPlane className="text-sm" aria-hidden="true" />
                    {isLoading ? 'Enviando...' : 'Enviar por E-mail'}
                  </button>
                </div>

                {/* Feedback */}
                {feedback && (
                  <div
                    role="status"
                    className={`mt-5 rounded-2xl border p-4 text-sm ${
                      feedback.type === 'success'
                        ? 'border-emerald-200 bg-emerald-50 text-emerald-900'
                        : 'border-red-200 bg-red-50 text-red-900'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      {feedback.type === 'success' ? (
                        <FaCheckCircle className="mt-0.5 shrink-0 text-emerald-600" aria-hidden="true" />
                      ) : (
                        <FaExclamationCircle className="mt-0.5 shrink-0 text-red-600" aria-hidden="true" />
                      )}
                      <div className="space-y-3">
                        <p className="font-medium">{feedback.message}</p>
                        {feedback.showWhatsAppFallback && (
                          <a
                            href={buildCurrentWhatsAppHref()}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="btn-whatsapp !px-5 !py-2 !text-xs"
                          >
                            <FaWhatsapp className="text-base" aria-hidden="true" />
                            Enviar estes dados pelo WhatsApp agora
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </form>
            </div>

            {/* Coluna Lateral: Canais Diretos */}
            <aside className="space-y-6 lg:col-span-5 xl:col-span-4">
              <div className="rounded-3xl bg-brand-navy p-6 sm:p-8 text-white shadow-elevated">
                <h2 className="font-display text-xl font-bold text-white">
                  Canais de Atendimento
                </h2>
                <p className="mt-2 text-sm text-slate-300">
                  Prefere falar direto com um especialista? Escolha o canal mais prático para você.
                </p>

                <ul className="mt-6 space-y-4 text-sm">
                  <li>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-whatsapp/20 text-lg text-whatsapp">
                        <FaWhatsapp aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-xs text-slate-300">WhatsApp / Celular</span>
                        <span className="font-semibold text-white">
                          {EMPRESA.contato.whatsappFormatado}
                        </span>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a
                      href={`tel:${EMPRESA.contato.telefoneFixoNumero}`}
                      className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal/20 text-base text-brand-teal-light">
                        <FaPhone aria-hidden="true" />
                      </span>
                      <div>
                        <span className="block text-xs text-slate-300">Telefone Fixo</span>
                        <span className="font-semibold text-white">
                          {EMPRESA.contato.telefoneFixoFormatado}
                        </span>
                      </div>
                    </a>
                  </li>

                  <li>
                    <a
                      href={`mailto:${EMPRESA.contato.email}`}
                      className="flex items-center gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5 transition-colors hover:bg-white/10"
                    >
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal/20 text-base text-brand-teal-light">
                        <FaEnvelope aria-hidden="true" />
                      </span>
                      <div className="min-w-0">
                        <span className="block text-xs text-slate-300">E-mail</span>
                        <span className="block truncate font-semibold text-white">
                          {EMPRESA.contato.email}
                        </span>
                      </div>
                    </a>
                  </li>

                  <li className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal/20 text-base text-brand-teal-light">
                      <FaMapMarkerAlt aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs text-slate-300">Localização</span>
                      <span className="font-semibold text-white">{EMPRESA.endereco.curto}</span>
                      <span className="block text-xs text-slate-300">
                        Atendemos {EMPRESA.areaAtuacao}
                      </span>
                    </div>
                  </li>

                  <li className="flex items-start gap-3.5 rounded-2xl border border-white/10 bg-white/5 p-3.5">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-brand-teal/20 text-base text-brand-teal-light">
                      <FaClock aria-hidden="true" />
                    </span>
                    <div>
                      <span className="block text-xs text-slate-300">Horário de Funcionamento</span>
                      <span className="font-semibold text-white">{EMPRESA.horario.texto}</span>
                    </div>
                  </li>
                </ul>
              </div>

              <div className="overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-soft">
                <div className="relative aspect-[16/10] w-full">
                  <Image
                    src="/img/PHOTO-2024-03-31-16-05-40 2.jpg"
                    alt="Instalação realizada pela equipe JE Calhas"
                    fill
                    sizes="(max-width: 1024px) 100vw, 35vw"
                    className="object-cover"
                  />
                </div>
                <div className="p-5">
                  <p className="font-display text-sm font-bold text-brand-navy">
                    Visita técnica e orçamento sem compromisso
                  </p>
                  <p className="mt-1 text-xs leading-relaxed text-slate-600">
                    Envie fotos do local pelo WhatsApp para agilizar ainda mais a estimativa do seu projeto.
                  </p>
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </Layout>
  );
}
