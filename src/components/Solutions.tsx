import React, { useState } from 'react';

const tabs = ['VITRINE', 'AVATARES', 'REVOLUÇÃO', 'FLUXO', 'TOKEDITOR'];

export function Solutions() {
  const [activeTab, setActiveTab] = useState('VITRINE');

  return (
    <section id="solucoes" className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none"></div>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-20">
          <p className="text-[#FF2D85] text-[10px] font-bold tracking-[0.3em] uppercase mb-4">
            SOLUÇÕES INTELIGENTES
          </p>
          <h2 className="text-4xl md:text-6xl font-medium mb-6 text-white tracking-tight">
            Tudo o que você precisa para <span className="text-[#FF2D85]">escalar seus resultados.</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-2xl mx-auto font-light mb-12">
            Descubra as ferramentas que vão transformar seu processo de criação de conteúdo.
          </p>
        </div>

        <div className="glass-premium rounded-[2.5rem] overflow-hidden border-white/[0.08] flex flex-col lg:flex-row min-h-[600px] mb-12">
          <div className="lg:w-[40%] p-8 sm:p-12 flex flex-col justify-center">
            <div>
              <div className="text-[11px] font-bold text-[#FF2D85]/60 tracking-[0.2em] mb-6 flex items-center gap-2">
                <span>01 / 05</span>
                <div className="h-[1px] w-8 bg-white/10"></div>
                <span className="uppercase">VITRINE</span>
              </div>
              <h3 className="text-3xl sm:text-4xl font-medium text-white mb-6 tracking-tight leading-tight">
                Descubra os campeões <span className="text-[#FF2D85]">antes da concorrência.</span>
              </h3>
              <p className="text-[#94A3B8] font-light leading-relaxed mb-8">
                Uma vitrine viva, atualizada a cada hora, com os produtos que estão bombando no momento. Salve seus favoritos e dispare a criação de conteúdo direto do card.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#FF2D85]/10 border border-[#FF2D85]/20 flex items-center justify-center"></div>
                  <span className="text-sm text-[#C9D2E3] font-light">Curadoria atualizada de hora em hora</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#FF2D85]/10 border border-[#FF2D85]/20 flex items-center justify-center"></div>
                  <span className="text-sm text-[#C9D2E3] font-light">Filtros por nicho e tendência</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="w-5 h-5 rounded-full bg-[#FF2D85]/10 border border-[#FF2D85]/20 flex items-center justify-center"></div>
                  <span className="text-sm text-[#C9D2E3] font-light">Geração de UGC com um clique</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:w-[60%] bg-[#0A0C1A] relative border-l border-white/5 flex items-center justify-center p-8">
            <div className="w-full h-full rounded-2xl overflow-hidden shadow-2xl border border-white/10 relative">
              <img className="w-full h-full object-cover" src="https://www.ugclab.com.br/__l5e/assets-v1/12b05415-7962-44a2-885a-09ec0194ac04/vitrine.png" alt="VITRINE" />
            </div>
          </div>
        </div>

        <div className="flex flex-wrap justify-center gap-2 mb-24">
          {tabs.map((tab) => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`px-5 py-2.5 rounded-full border transition-all duration-300 flex items-center gap-2 group ${
                activeTab === tab 
                ? 'bg-[#FF2D85]/20 border-[#FF2D85]/40 text-white shadow-[0_0_20px_rgba(255,45,133,0.15)]' 
                : 'bg-white/[0.03] border-white/10 text-[#94A3B8] hover:bg-white/[0.08] backdrop-blur-md'
              }`}
            >
              <span className="text-[11px] font-medium uppercase tracking-widest">{tab}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
