import React from 'react';

export function CTA() {
  return (
    <section className="py-32 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-[#EC4899]/10 blur-[150px] pointer-events-none rounded-full"></div>
      <div className="absolute top-1/2 left-1/3 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-[#A78BFA]/10 blur-[150px] pointer-events-none rounded-full"></div>
      
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="glass-premium rounded-[2rem] p-8 sm:p-16 border-white/[0.05] bg-white/[0.02] flex flex-col lg:flex-row items-center gap-12 lg:gap-20">
          <div className="flex-1 text-left">
            <h2 className="text-4xl md:text-5xl font-medium text-white mb-6 leading-tight tracking-tight">
              Pronto para dominar <span className="text-[#FF2D85]">o feed com UGC Lab?</span>
            </h2>
            <p className="text-base text-[#94A3B8] mb-12 max-w-md font-light leading-relaxed">
              Descubra o poder da criação sem limites onde cada pixel é pensado para converter e encantar seu público.
            </p>
            <div className="flex flex-col sm:flex-row items-center gap-4">
              <a className="w-full sm:w-auto px-8 py-4 rounded-full bg-[#FF2D85] text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 shadow-[0_0_30px_rgba(255,45,133,0.3)] hover:scale-105 transition-transform" href="#planos">
                Assinar agora
              </a>
              <a className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/5 border border-white/10 text-white font-bold text-xs uppercase tracking-widest flex items-center justify-center gap-2 hover:bg-white/10 transition-colors" href="https://app.ugclab.com.br/auth" target="_blank" rel="noopener noreferrer">
                Já tenho conta
              </a>
            </div>
          </div>
          <div className="flex-1 w-full max-w-md space-y-4">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
              <div className="w-10 h-10 rounded-full bg-[#FF2D85]/10 flex items-center justify-center"></div>
              <span className="text-sm font-medium text-white/80 tracking-wide">Geração ultra veloz</span>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
              <div className="w-10 h-10 rounded-full bg-[#FF2D85]/10 flex items-center justify-center"></div>
              <span className="text-sm font-medium text-white/80 tracking-wide">Segurança e privacidade total</span>
            </div>
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/[0.03] border border-white/[0.05]">
              <div className="w-10 h-10 rounded-full bg-[#FF2D85]/10 flex items-center justify-center"></div>
              <span className="text-sm font-medium text-white/80 tracking-wide">Recursos exclusivos UGC Lab</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="py-8 relative overflow-hidden">
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex flex-col md:flex-row items-center gap-4">
            <a className="flex items-center gap-2" href="#inicio">
              <img className="h-6 w-auto" src="https://www.ugclab.com.br/__l5e/assets-v1/00f03cb2-4d7b-4449-9d45-a0a01790a126/ugc-lab-logo.png" alt="UGC Lab" />
              <span className="font-medium text-white text-lg tracking-tight font-sans">
                UGC Lab
              </span>
            </a>
            <span className="hidden md:block text-[#64748B] text-sm">|</span>
            <p className="text-sm text-[#64748B]">© 2026 UGC Lab</p>
          </div>
          <div className="flex gap-8 text-sm items-center">
            <a className="text-[#94A3B8] hover:text-white transition-colors" href="#recursos">Recursos</a>
            <a className="text-[#94A3B8] hover:text-white transition-colors" href="#planos">Planos</a>
            <a className="text-[#94A3B8] hover:text-white transition-colors" href="https://app.ugclab.com.br/auth" target="_blank" rel="noopener noreferrer">Entrar</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
