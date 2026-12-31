import React from 'react';
import Head from 'next/head';
import { EMPRESA } from '@/data/empresa';

const localBusinessSchema = {
  '@context': 'https://schema.org',
  '@type': 'HomeAndConstructionBusiness',
  name: EMPRESA.nome,
  description: EMPRESA.descricaoCurta,
  telephone: `+${EMPRESA.contato.whatsappNumero}`,
  email: EMPRESA.contato.email,
  areaServed: {
    '@type': 'State',
    name: 'Distrito Federal',
  },
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'SHSN',
    addressLocality: EMPRESA.endereco.cidade,
    addressRegion: EMPRESA.endereco.estado,
    addressCountry: EMPRESA.endereco.pais,
  },
  openingHoursSpecification: [
    {
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: EMPRESA.horario.diasSemana,
      opens: EMPRESA.horario.abre,
      closes: EMPRESA.horario.fecha,
    },
  ],
  sameAs: [EMPRESA.redesSociais.instagram, EMPRESA.redesSociais.facebook],
};

const SEO = ({
  title,
  description = EMPRESA.descricaoCurta,
  image = '/img/hero/slide-1.webp',
  includeLocalBusiness = false,
  noIndex = false,
}) => {
  const fullTitle = title ? `${title} | ${EMPRESA.nome}` : EMPRESA.nomeCompleto;

  return (
    <Head>
      <title>{fullTitle}</title>
      <meta name="description" content={description} />
      <meta name="viewport" content="width=device-width, initial-scale=1" />
      {noIndex && <meta name="robots" content="noindex, nofollow" />}

      {/* Open Graph */}
      <meta property="og:type" content="website" />
      <meta property="og:locale" content="pt_BR" />
      <meta property="og:site_name" content={EMPRESA.nome} />
      <meta property="og:title" content={fullTitle} />
      <meta property="og:description" content={description} />
      <meta property="og:image" content={image} />

      {/* Twitter Card */}
      <meta name="twitter:card" content="summary_large_image" />
      <meta name="twitter:title" content={fullTitle} />
      <meta name="twitter:description" content={description} />
      <meta name="twitter:image" content={image} />

      {includeLocalBusiness && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusinessSchema) }}
        />
      )}
    </Head>
  );
};

export default SEO;
