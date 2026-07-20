import React from 'react';

export function Showcase() {
  return (
    <div id="galeria" className="mb-32 mt-20">
      <div className="text-center mb-16">
        <p className="text-[#FF2D85] text-[10px] font-bold tracking-[0.3em] uppercase mb-4">SHOWCASE</p>
        <h3 className="text-4xl md:text-6xl font-medium mb-6 text-white tracking-tight">
          Vídeos que <span className="text-[#FF2D85]">convertem.</span>
        </h3>
        <p className="text-[#94A3B8] text-lg font-light">
          Conteúdo gerado por criadores que usam a plataforma para escalar resultados.
        </p>
      </div>
      <div className="container mx-auto px-4 max-w-6xl">
        <div className="relative overflow-hidden rounded-3xl glass-premium border border-white/10 shadow-2xl bg-black/50 aspect-video flex items-center justify-center">
          <video
            src="/carrosel.mp4"
            autoPlay
            muted
            loop
            playsInline
            className="w-full h-full object-cover opacity-90 hover:opacity-100 transition-opacity duration-500"
          />
        </div>
      </div>
    </div>
  );
}
