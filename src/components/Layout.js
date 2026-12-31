import React from 'react';
import Cabecalho from './Cabecalho';
import Rodape from './Rodape';
import WhatsAppButton from './WhatsAppButton';

const Layout = ({ children, whatsappMensagem }) => {
  return (
    <div className="flex min-h-screen flex-col bg-white text-slate-800">
      <Cabecalho />
      <main id="conteudo-principal" className="flex-1">
        {children}
      </main>
      <Rodape />
      <WhatsAppButton mensagem={whatsappMensagem} />
    </div>
  );
};

export default Layout;
