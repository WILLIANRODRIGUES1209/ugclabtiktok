import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';

export function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(null);

  const faqs = [
    {
      q: 'O que é o UGC Lab?',
      a: 'O UGC Lab é uma plataforma completa de criação de conteúdo com IA, focada em gerar vídeos e imagens virais para e-commerce e redes sociais sem que você precise aparecer'
    },
    {
      q: 'Preciso ter experiência com IA ou edição de vídeo?',
      a: 'Não! Nossa plataforma foi desenhada para ser intuitiva. A IA cuida de toda a parte complexa de criação e edição, permitindo que qualquer pessoa crie conteúdos profissionais em minutos.'
    },
    {
      q: 'Posso usar meus próprios produtos?',
      a: 'Com certeza! Você pode enviar fotos ou links dos seus próprios produtos e nossa IA gerará conteúdos personalizados para eles.'
    },
    {
      q: 'Como funcionam os avatares?',
      a: 'Nossos avatares são gerados por IA e podem falar qualquer texto que você digitar, com expressões e movimentos naturais, eliminando a necessidade de contratar atores ou gravar a si mesmo.'
    },
    {
      q: 'Posso cancelar quando quiser?',
      a: 'Sim! No plano mensal você tem total liberdade para cancelar sua assinatura a qualquer momento, sem taxas de cancelamento ou letras miúdas.'
    },
    {
      q: 'As criações são minhas?',
      a: 'Sim, todos os conteúdos gerados através da plataforma UGC Lab são de sua propriedade exclusiva para uso comercial em suas campanhas e redes sociais.'
    },
    {
      q: 'Quais formas de pagamento são aceitas?',
      a: 'Aceitamos cartões de crédito, PIX e boleto bancário através de nossa plataforma de checkout segura.'
    }
  ];

  const toggle = (index: number) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section id="faq" className="py-24 relative">
      <div className="container mx-auto px-4 max-w-4xl relative z-10">
        <div className="text-center mb-16">
          <p className="text-[#FF2D85] text-[10px] font-bold tracking-[0.3em] uppercase mb-4">PERGUNTAS FREQUENTES</p>
          <h2 className="text-4xl md:text-6xl font-medium mb-6 text-white tracking-tight">
            Tudo o que você <span className="text-[#FF2D85]">ainda quer descobrir.</span>
          </h2>
          <p className="text-[#94A3B8] text-lg font-light">
            Esclareça seus pontos e entenda como a UGC Lab vai impulsionar seu negócio.
          </p>
        </div>
        <div className="glass-premium rounded-[2rem] overflow-hidden border-white/[0.05] bg-white/[0.02] p-2">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-white/[0.05] last:border-0">
              <button 
                className="w-full flex items-center justify-between p-6 text-left hover:bg-white/[0.03] transition-colors"
                onClick={() => toggle(index)}
              >
                <h3 className="font-medium text-base text-white/90 pr-8">
                  {faq.q}
                </h3>
                <div className="flex-shrink-0 text-[#94A3B8]">
                  <ChevronDown className={`transition-transform duration-300 ${openIndex === index ? 'rotate-180' : ''}`} size={20} />
                </div>
              </button>
              <div 
                className={`overflow-hidden transition-all duration-400 ${openIndex === index ? 'max-h-[500px] opacity-100' : 'max-h-0 opacity-0'}`}
              >
                <div className="p-6 pt-0 text-[#94A3B8] font-light text-sm">
                  {faq.a}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
