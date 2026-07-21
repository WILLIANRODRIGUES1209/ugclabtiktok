import React, { useState } from 'react';
import { Menu, X } from 'lucide-react';

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div 
      className="fixed left-1/2 -translate-x-1/2 z-50 w-[95%] max-w-5xl transition-all duration-300"
      style={{ top: 'calc(1.5rem + var(--banner-height))' }}
    >
      <nav className={`relative transition-all duration-500 border shadow-2xl overflow-hidden backdrop-blur-2xl bg-white/[0.02] border-white/10 ${isOpen ? 'rounded-[2rem]' : 'rounded-full'}`}>
        <div className="px-6 h-12 sm:h-14 flex items-center justify-between relative z-10">
          <a className="flex items-center gap-2" href="#inicio">
            <img className="h-6 w-auto" src="https://www.ugclab.com.br/__l5e/assets-v1/00f03cb2-4d7b-4449-9d45-a0a01790a126/ugc-lab-logo.png" alt="UGC Lab" />
            <span className="font-medium text-white text-base tracking-tight hidden sm:inline-block font-sans">
              UGC Lab
            </span>
          </a>
          
          <div className="hidden md:flex items-center gap-8">
            <a className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" href="#recursos">Recursos</a>
            <a className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" href="#galeria">Galeria</a>
            <a className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" href="#como-funciona">Como funciona</a>
            <a className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" href="#planos">Planos</a>
            <a className="text-sm font-medium text-[#94A3B8] hover:text-white transition-colors" href="#faq">FAQ</a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white text-[12px] font-bold hover:bg-white/10 transition-all uppercase tracking-wider" href="https://app.ugclab.com.br/auth" target="_blank" rel="noopener noreferrer">
              Entrar
            </a>
            <a className="px-5 py-2 rounded-full bg-[#FF2D85]/15 border border-[#FF2D85]/30 backdrop-blur-md text-white text-[12px] font-bold hover:bg-[#FF2D85]/25 transition-all hover:shadow-[0_0_15px_rgba(255,45,133,0.2)] uppercase tracking-wider relative overflow-hidden group" href="#planos">
              <div className="absolute inset-0 bg-gradient-to-r from-[#FF2D85]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
              <span className="relative z-10">Assinar</span>
            </a>
          </div>

          <button 
            className="md:hidden w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-white transition-all hover:bg-white/10"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>

        {/* Mobile menu */}
        {isOpen && (
          <div className="md:hidden px-6 py-4 border-t border-white/10 bg-black/50">
            <div className="flex flex-col gap-4">
              <a className="text-sm font-medium text-[#94A3B8] hover:text-white" href="#recursos" onClick={() => setIsOpen(false)}>Recursos</a>
              <a className="text-sm font-medium text-[#94A3B8] hover:text-white" href="#galeria" onClick={() => setIsOpen(false)}>Galeria</a>
              <a className="text-sm font-medium text-[#94A3B8] hover:text-white" href="#como-funciona" onClick={() => setIsOpen(false)}>Como funciona</a>
              <a className="text-sm font-medium text-[#94A3B8] hover:text-white" href="#planos" onClick={() => setIsOpen(false)}>Planos</a>
              <a className="text-sm font-medium text-[#94A3B8] hover:text-white" href="#faq" onClick={() => setIsOpen(false)}>FAQ</a>
              <div className="flex flex-col gap-2 mt-4 pt-4 border-t border-white/10">
                <a className="px-5 py-2 rounded-full bg-white/5 border border-white/10 text-white text-[12px] font-bold text-center uppercase tracking-wider" href="https://app.ugclab.com.br/auth" target="_blank" rel="noopener noreferrer">Entrar</a>
                <a className="px-5 py-2 rounded-full bg-[#FF2D85]/15 border border-[#FF2D85]/30 text-white text-[12px] font-bold text-center uppercase tracking-wider" href="#planos">Assinar</a>
              </div>
            </div>
          </div>
        )}
      </nav>
    </div>
  );
}
