import React from 'react';

export function Hero() {
  const marketplaces = ['Shopee', 'Amazon', 'TikTok Shop', 'Mercado Livre', 'Aliexpress'];

  return (
    <section id="inicio" className="relative flex flex-col lg:min-h-screen lg:justify-end overflow-hidden bg-gradient-to-br from-[#1a0b2e] via-[#0F0817] to-[#05060F]">
      <div className="relative w-full lg:absolute lg:inset-0 lg:z-0 lg:h-full">
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#05060F]/5 via-transparent to-[#05060F] z-10"></div>
        <img 
          className="block w-full h-auto lg:h-full lg:object-cover" 
          src="https://www.ugclab.com.br/__l5e/assets-v1/1af1d274-a99c-42ee-a13b-e937535153d5/hero-ugc-lab.png" 
          alt="UGC Lab Background" 
        />
        <div className="absolute inset-x-0 bottom-4 sm:bottom-8 z-20 lg:hidden">
          <div className="container mx-auto px-6 max-w-7xl">
            <div className="flex flex-row items-center justify-center gap-3 w-full max-w-[400px] sm:max-w-[500px] mx-auto px-2">
              <a className="flex-1 px-4 sm:px-8 py-3 sm:py-3.5 rounded-full bg-[#FF2D85]/20 border border-[#FF2D85]/40 backdrop-blur-xl text-white text-[10px] xs:text-[11px] sm:text-[13px] font-bold hover:bg-[#FF2D85]/30 hover:shadow-[0_0_25px_rgba(255,45,133,0.2)] transition-all uppercase tracking-wider flex items-center justify-center gap-2 group relative overflow-hidden whitespace-nowrap" href="#planos">
                <span className="relative z-10 flex items-center gap-2">Assinar agora</span>
              </a>
              <a className="flex-1 px-4 sm:px-8 py-3 sm:py-3.5 rounded-full bg-white/5 border border-white/20 backdrop-blur-md text-[#C9D2E3] text-[10px] xs:text-[11px] sm:text-[13px] font-medium hover:bg-white/10 transition-all text-center whitespace-nowrap" href="#como-funciona">
                Ver como funciona
              </a>
            </div>
          </div>
        </div>
      </div>
      <div className="hidden lg:block container mx-auto px-6 max-w-7xl relative z-20 w-full mb-24">
        <div className="flex flex-col items-center text-center max-w-4xl mx-auto">
          <div className="flex flex-row items-center justify-center gap-3">
            <a className="px-8 py-3.5 rounded-full bg-[#FF2D85]/20 border border-[#FF2D85]/40 backdrop-blur-xl text-white text-[13px] font-bold hover:bg-[#FF2D85]/30 hover:shadow-[0_0_25px_rgba(255,45,133,0.2)] transition-all uppercase tracking-wider flex items-center justify-center gap-2 group relative overflow-hidden" href="#planos">
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF2D85]/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10 flex items-center gap-2">Assinar agora</span>
            </a>
            <a className="px-8 py-3.5 rounded-full bg-white/5 border border-white/20 backdrop-blur-md text-[#C9D2E3] text-[13px] font-medium hover:bg-white/10 transition-all text-center whitespace-nowrap" href="#como-funciona">
              Ver como funciona
            </a>
          </div>
        </div>
      </div>
      <div className="w-full py-4 relative z-20 bg-black border-y border-white/5">
        <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-center gap-4 md:gap-12">
          <p className="text-[9px] font-bold text-[#FF2D85]/80 uppercase tracking-[0.2em] whitespace-nowrap">
            Marketplaces Integrados:
          </p>
          <div className="overflow-hidden relative flex-1 max-w-4xl">
            <div className="flex gap-12 items-center animate-marquee whitespace-nowrap">
              {[...Array(3)].map((_, i) => (
                <div key={i} className="flex gap-12 items-center">
                  {marketplaces.map((m, j) => (
                    <span key={j} className="text-xs font-bold text-white/40 uppercase tracking-widest">{m}</span>
                  ))}
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
