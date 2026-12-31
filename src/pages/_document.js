import React from 'react';
import { Html, Head, Main, NextScript } from 'next/document';

export default function Document() {
  return (
    <Html lang="pt-BR">
      <Head>
        <link rel="icon" href="/img/favicon.png" type="image/png" />
        <meta name="theme-color" content="#1D3D52" />
      </Head>
      <body>
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
