import nodemailer from 'nodemailer';

// Rate limit em memória (5 requisições a cada 15 min por IP)
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX = 5;
const ipRequests = new Map();

function checkRateLimit(ip) {
  const now = Date.now();
  // Limpeza periódica para evitar crescimento ilimitado
  if (ipRequests.size > 500) {
    for (const [key, entry] of ipRequests.entries()) {
      if (now - entry.windowStart > RATE_LIMIT_WINDOW_MS) {
        ipRequests.delete(key);
      }
    }
  }

  const record = ipRequests.get(ip);
  if (!record || now - record.windowStart > RATE_LIMIT_WINDOW_MS) {
    ipRequests.set(ip, { count: 1, windowStart: now });
    return true;
  }

  if (record.count >= RATE_LIMIT_MAX) {
    return false;
  }

  record.count += 1;
  return true;
}

function escapeHtml(value = '') {
  return String(value)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeLine(value = '', maxLen = 180) {
  return String(value).replace(/[\r\n]+/g, ' ').trim().slice(0, maxLen);
}

let cachedTransporter = null;

function getTransporter() {
  if (!process.env.EMAIL_USER || !process.env.EMAIL_PASS) {
    return null;
  }
  if (!cachedTransporter) {
    cachedTransporter = nodemailer.createTransport({
      host: process.env.SMTP_HOST || 'smtp.gmail.com',
      port: Number(process.env.SMTP_PORT || 465),
      secure: process.env.SMTP_SECURE !== 'false',
      auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS,
      },
      tls: {
        rejectUnauthorized: process.env.NODE_ENV !== 'development',
      },
    });
  }
  return cachedTransporter;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Método não permitido.' });
  }

  const forwarded = req.headers['x-forwarded-for'];
  const clientIp =
    (Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0]?.trim()) ||
    req.socket?.remoteAddress ||
    'unknown';

  if (!checkRateLimit(clientIp)) {
    return res.status(429).json({
      error: 'Muitas tentativas em pouco tempo. Aguarde alguns minutos ou fale pelo WhatsApp.',
    });
  }

  const body = req.body || {};

  // Honeypot anti-spam: se preenchido por bot, responde sucesso silencioso
  if (body.website && String(body.website).trim().length > 0) {
    return res.status(200).json({ success: true, message: 'Mensagem recebida.' });
  }

  const nome = sanitizeLine(body.nome, 120);
  const email = sanitizeLine(body.email, 160);
  const telefone = sanitizeLine(body.telefone, 40);
  const servico = sanitizeLine(body.servico, 80) || 'Não especificado';
  const tipoImovel = sanitizeLine(body.tipoImovel, 60) || 'Não especificado';
  const regiao = sanitizeLine(body.regiao, 80) || 'Não informada';
  const metragem = sanitizeLine(body.metragem, 80) || 'Não informada';
  const mensagem = String(body.mensagem || '').trim().slice(0, 2500);

  if (!nome || nome.length < 2) {
    return res.status(400).json({ error: 'Informe seu nome completo.' });
  }
  if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return res.status(400).json({ error: 'Informe um e-mail válido.' });
  }
  if (!mensagem || mensagem.length < 5) {
    return res.status(400).json({ error: 'Descreva brevemente o projeto ou dúvida.' });
  }

  const transporter = getTransporter();
  if (!transporter) {
    console.warn('[api/contato] Variáveis EMAIL_USER/EMAIL_PASS não configuradas.');
    return res.status(503).json({
      error:
        'O envio por e-mail não está configurado neste ambiente no momento. Envie seu orçamento diretamente pelo WhatsApp!',
    });
  }

  const safeNome = escapeHtml(nome);
  const safeEmail = escapeHtml(email);
  const safeTelefone = escapeHtml(telefone || 'Não informado');
  const safeServico = escapeHtml(servico);
  const safeTipoImovel = escapeHtml(tipoImovel);
  const safeRegiao = escapeHtml(regiao);
  const safeMetragem = escapeHtml(metragem);
  const safeMensagem = escapeHtml(mensagem).replace(/\n/g, '<br />');

  const mailOptions = {
    from: `"Site JE Calhas" <${process.env.EMAIL_USER}>`,
    replyTo: email,
    to: process.env.EMAIL_TO || process.env.EMAIL_USER,
    subject: `Orçamento (${servico}) — ${nome} | Site JE Calhas`,
    html: `
      <div style="font-family: Arial, Helvetica, sans-serif; max-width: 620px; margin: 0 auto; color: #1e293b; border: 1px solid #e2e8f0; border-radius: 12px; overflow: hidden;">
        <div style="background: #1D3D52; color: #ffffff; padding: 24px 28px;">
          <h1 style="margin: 0; font-size: 20px;">Nova Solicitação de Orçamento</h1>
          <p style="margin: 6px 0 0; font-size: 13px; color: #cbd5e1;">Recebida pelo formulário guiado do site JE Calhas</p>
        </div>
        <div style="padding: 24px 28px; line-height: 1.6;">
          <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
            <tr><td style="padding: 6px 0; color: #64748b; width: 150px;"><strong>Serviço:</strong></td><td style="padding: 6px 0; color: #0095A4; font-weight: bold;">${safeServico}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;"><strong>Tipo de imóvel:</strong></td><td style="padding: 6px 0;">${safeTipoImovel}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;"><strong>Região:</strong></td><td style="padding: 6px 0;">${safeRegiao}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;"><strong>Metragem:</strong></td><td style="padding: 6px 0;">${safeMetragem}</td></tr>
            <tr><td colspan="2" style="padding: 10px 0;"><hr style="border: 0; border-top: 1px solid #e2e8f0;" /></td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;"><strong>Nome:</strong></td><td style="padding: 6px 0;">${safeNome}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;"><strong>Telefone/WhatsApp:</strong></td><td style="padding: 6px 0;">${safeTelefone}</td></tr>
            <tr><td style="padding: 6px 0; color: #64748b;"><strong>E-mail:</strong></td><td style="padding: 6px 0;"><a href="mailto:${safeEmail}" style="color: #0095A4;">${safeEmail}</a></td></tr>
          </table>
          <div style="margin-top: 18px; background: #f8fafc; border-left: 4px solid #0095A4; padding: 14px 16px; border-radius: 6px;">
            <strong style="display: block; margin-bottom: 6px; color: #1D3D52;">Detalhes do projeto:</strong>
            <div style="font-size: 14px; color: #334155;">${safeMensagem}</div>
          </div>
        </div>
      </div>
    `,
  };

  try {
    await transporter.sendMail(mailOptions);
    return res.status(200).json({ success: true, message: 'Solicitação enviada com sucesso!' });
  } catch (error) {
    console.error('[api/contato] Erro no envio do e-mail:', error);
    return res.status(500).json({
      error: 'Falha ao enviar o e-mail. Tente novamente ou envie seus dados pelo WhatsApp.',
    });
  }
}
