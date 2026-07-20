import React, { useState, useEffect } from 'react';

export function HowItWorks() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const steps = [
    {
      step: 'PASSO 01',
      title: 'Escolha um produto',
      desc: 'Selecione um produto ou envie o seu.'
    },
    {
      step: 'PASSO 02',
      title: 'Crie seu conteúdo',
      desc: 'Gere vídeos, imagens e roteiros com IA.'
    },
    {
      step: 'PASSO 03',
      title: 'Publique e venda',
      desc: 'Use o conteúdo em TikTok Shop, anúncios ou redes sociais.'
    }
  ];

  useEffect(() => {
    if (isHovered) return;
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % steps.length);
    }, 3000);
    return () => clearInterval(timer);
  }, [isHovered, steps.length]);

  return (
    <div id="como-funciona" className="container mx-auto px-4 max-w-6xl mt-40 mb-24">
      <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
        <div className="lg:w-1/2 text-left">
          <p className="text-[#A78BFA] text-[10px] font-bold tracking-[0.3em] uppercase mb-4">
            COMO FUNCIONA
          </p>
          <h2 className="text-4xl md:text-6xl font-medium mb-6 text-white tracking-tight leading-tight">
            Três passos.<br/>
            <span className="text-gradient">Resultado de estúdio.</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-md font-light leading-relaxed mb-8">
            Do briefing à publicação em minutos. Clique no baralho para passar para o próximo passo.
          </p>
        </div>
        <div 
          className="lg:w-1/2 relative h-[450px] w-full max-w-[500px] flex items-center justify-center cursor-pointer"
          onClick={() => setActiveIndex((prev) => (prev + 1) % steps.length)}
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          <div className="relative w-full h-full flex items-center justify-center">
            {steps.map((step, idx) => {
              const pos = (idx - activeIndex + steps.length) % steps.length;
              return (
              <div 
                key={idx}
                className="glass-premium rounded-[2.5rem] p-8 sm:p-10 w-[280px] sm:w-[320px] h-[380px] absolute border-white/[0.08] shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex flex-col justify-between group transition-all duration-500 bg-[#0A0C1A]/95"
                style={{
                  zIndex: steps.length - pos,
                  transform: isHovered 
                    ? `translateX(${(pos - 1) * -70}px) rotate(${(pos - 1) * -5}deg) translateY(${pos * 10}px)` 
                    : `translateY(${pos * 20}px) scale(${1 - pos * 0.05})`,
                  opacity: 1 - pos * 0.15
                }}
              >
                <div>
                  <div className="text-[10px] font-bold text-[#A78BFA]/80 tracking-[0.3em] mb-6 uppercase">
                    {step.step}
                  </div>
                  <h3 className="text-2xl font-medium text-white mb-4 tracking-tight">
                    {step.title}
                  </h3>
                  <p className="text-[#94A3B8] text-sm font-light leading-relaxed">
                    {step.desc}
                  </p>
                </div>
                <div className="flex justify-between items-end">
                  <div className="h-[1px] bg-white/10 flex-1 mr-4 mb-2"></div>
                  <span className="text-[10px] font-mono text-[#A78BFA]/40">
                    0{idx + 1}/03
                  </span>
                </div>
              </div>
            )})}
          </div>
        </div>
      </div>
    </div>
  );
}

