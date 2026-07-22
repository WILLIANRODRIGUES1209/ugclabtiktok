import React, { useState, useEffect } from 'react';
import { checkoutConfig } from '../config/checkout';

export function Pricing() {
  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [message, setMessage] = useState({ text: '', type: '' });

  // Load coupon from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const cupomParam = params.get('coupon') || params.get('cupom');
    
    if (cupomParam) {
      applyCoupon(cupomParam, false);
    } else {
      setAppliedCoupon("");
      setCouponInput("");
      localStorage.removeItem('ugclab_coupon');
      window.dispatchEvent(new Event('couponChanged'));
    }
  }, []);

  const applyCoupon = (code: string, updateUrl: boolean = true) => {
    const cleanCode = code.trim().toUpperCase();
    if (checkoutConfig.coupons[cleanCode]) {
      setAppliedCoupon(cleanCode);
      setCouponInput(cleanCode);
      localStorage.setItem('ugclab_coupon', cleanCode);
      if (updateUrl) {
        window.history.replaceState(null, '', `?coupon=${cleanCode}${window.location.hash}`);
      }
      window.dispatchEvent(new Event('couponChanged'));
      setMessage({ text: "Cupom aplicado com sucesso!", type: 'success' });
    } else if (cleanCode === "") {
      setAppliedCoupon("");
      localStorage.removeItem('ugclab_coupon');
      if (updateUrl) {
        window.history.replaceState(null, '', window.location.pathname + window.location.hash);
      }
      window.dispatchEvent(new Event('couponChanged'));
      setMessage({ text: "", type: '' });
    } else {
      setAppliedCoupon("");
      localStorage.removeItem('ugclab_coupon');
      if (updateUrl) {
        window.history.replaceState(null, '', window.location.pathname + window.location.hash);
      }
      window.dispatchEvent(new Event('couponChanged'));
      setMessage({ text: "Cupom inválido.", type: 'error' });
    }
  };

  const handleApplyCoupon = () => {
    applyCoupon(couponInput, true);
  };

  const activePlan = appliedCoupon && checkoutConfig.coupons[appliedCoupon] 
    ? checkoutConfig.coupons[appliedCoupon] 
    : checkoutConfig.default;

  return (
    <section id="planos" className="py-24 relative overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-[#FF2D85]/5 blur-[150px] pointer-events-none"></div>
      <div className="container mx-auto px-4 max-w-6xl relative z-10">
        <div className="text-center mb-16">
          <p className="text-[#FF2D85] text-[10px] font-bold tracking-[0.3em] uppercase mb-4">PLANOS</p>
          <h2 className="text-4xl md:text-6xl font-medium mb-6 text-white tracking-tight">
            Escolha o ritmo da sua <span className="text-[#FF2D85]">criação.</span>
          </h2>
          <p className="text-[#94A3B8] text-lg max-w-xl mx-auto font-light">
            Cancele quando quiser. Sem letras miúdas.
          </p>
          <div className="mt-10 flex flex-col items-center gap-4">
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full max-w-md">
              <div className="flex flex-col sm:flex-row items-center justify-center gap-3 w-full">
                <div className="relative w-full max-w-[320px]">
                  <input
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value)}
                    placeholder="Possui um cupom de desconto?"
                    className="w-full bg-white/5 border border-white/10 rounded-full py-3 px-6 text-white text-sm focus:outline-none focus:border-[#FF2D85]/50 transition-colors"
                  />
                </div>
                <button 
                  onClick={handleApplyCoupon}
                  className="bg-[#FF2D85] hover:bg-[#E62976] disabled:opacity-50 text-white text-[10px] font-bold py-3 px-8 rounded-full transition-all uppercase tracking-widest flex items-center justify-center gap-2"
                >
                  Aplicar
                </button>
              </div>
            </div>
            {message.text && message.type === 'success' && (
              <div className="mt-2 relative overflow-hidden rounded-2xl bg-gradient-to-r from-[#FF2D85]/20 to-purple-500/20 border border-[#FF2D85]/30 p-4 shadow-[0_0_30px_rgba(255,45,133,0.15)] animate-fade-in w-full max-w-md">
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#FF2D85] to-purple-500"></div>
                <div className="flex items-center gap-3">
                  <div className="flex-shrink-0 w-10 h-10 rounded-full bg-[#FF2D85]/20 flex items-center justify-center border border-[#FF2D85]/30">
                    <span className="text-xl">🎉</span>
                  </div>
                  <div className="text-left">
                    <p className="text-[#FF2D85] font-bold text-sm sm:text-base uppercase tracking-wide">
                      {activePlan.discountText || 'CUPOM APLICADO'}
                    </p>
                    <p className="text-white text-xs sm:text-sm font-medium mt-0.5">
                      + BIBLIOTECA DE PROMPTS DESBLOQUEADO
                    </p>
                  </div>
                </div>
              </div>
            )}
            {message.text && message.type === 'error' && (
              <p className="text-sm text-red-400 mt-2">
                {message.text}
              </p>
            )}
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 gap-6 max-w-3xl mx-auto items-stretch">
          <div className={`relative glass-premium rounded-[1.5rem] p-6 flex flex-col h-full transition-all duration-500 border-white/[0.05] bg-white/[0.02] group/card ${activePlan.hasDiscount ? 'ring-2 ring-[#FF2D85]/50 shadow-[0_0_30px_rgba(255,45,133,0.15)]' : ''}`}>
            <div className="mb-4 relative z-10">
              <h3 className="text-lg font-medium text-white mb-1">Mensal</h3>
              <p className="text-[#94A3B8] text-[11px] font-light leading-relaxed max-w-[200px]">
                Acesso completo ao UGC Lab com flexibilidade total.
              </p>
            </div>
            <div className="mb-6 relative z-10">
              <div className="flex items-baseline gap-2">
                {activePlan.hasDiscount ? (
                  <div className="flex flex-col">
                    <span className="text-xl font-medium text-white/50 line-through">R$ {checkoutConfig.default.priceMonthly}</span>
                    <span className="text-4xl font-bold text-[#FF2D85]">R$ {activePlan.priceMonthly}</span>
                  </div>
                ) : (
                  <span className="text-3xl font-medium text-white">R$ {activePlan.priceMonthly}</span>
                )}
                <span className="text-[#94A3B8] text-[9px] font-light uppercase tracking-wider">/MÊS</span>
              </div>
            </div>
            <div className="space-y-2 mb-6 flex-grow relative z-10">
              {['Acesso mensal à plataforma', 'Espionagem de produtos em alta', 'Gerador de vídeos com IA', 'Gerador de imagens com IA', 'Calendário de postagens', 'Tutorial completo passo a passo', 'Indique e Ganhe'].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 group/item">
                  <span className="text-[#94A3B8] text-[10px] font-light group-hover/item:text-white transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <a className="w-full py-3.5 rounded-full font-medium text-[10px] uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 border border-white/10 bg-white/[0.03] hover:bg-white/[0.08] text-white shadow-inner relative z-10" href={activePlan.monthly}>
              ASSINAR MENSAL
            </a>
          </div>

          <div className={`relative glass-premium rounded-[1.5rem] p-6 flex flex-col h-full transition-all duration-500 group/card shadow-[0_0_50px_rgba(255,45,133,0.1)] border-[#FF2D85]/30 bg-[#FF2D85]/[0.03] ${activePlan.hasDiscount ? 'ring-2 ring-[#FF2D85] shadow-[0_0_40px_rgba(255,45,133,0.3)]' : ''}`}>
            <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1.5 rounded-full bg-[#FF2D85] text-white text-[10px] font-bold flex items-center gap-2 whitespace-nowrap shadow-lg uppercase tracking-wider z-20 transition-transform duration-300 group-hover/card:scale-110">
              MELHOR CUSTO-BENEFÍCIO
            </div>
            <div className="mb-4 relative z-10">
              <h3 className="text-lg font-medium text-white mb-1">Vitalício</h3>
              <p className="text-[#94A3B8] text-[11px] font-light leading-relaxed max-w-[200px]">
                Pague uma vez. Use para sempre, sem mensalidade.
              </p>
            </div>
            <div className="mb-6 relative z-10">
              <div className="flex items-baseline gap-2">
                {activePlan.hasDiscount ? (
                  <div className="flex flex-col gap-1">
                    <span className="text-xl font-medium text-white/50 line-through">R$ {checkoutConfig.default.priceYearly}</span>
                    <div className="flex items-baseline gap-2">
                      <span className="text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-[#FF2D85] to-[#FF7B54] drop-shadow-[0_0_15px_rgba(255,45,133,0.5)]">{activePlan.installmentYearly}</span>
                    </div>
                    <div className="mt-2 bg-[#FF2D85]/20 text-[#FF2D85] border border-[#FF2D85]/30 px-3 py-1.5 rounded-lg text-xs font-bold inline-block w-max animate-pulse">
                      🔥 ACESSO VITALÍCIO LIBERADO
                    </div>
                    <span className="text-base sm:text-lg font-bold text-transparent bg-clip-text bg-gradient-to-r from-[#FF2D85] to-[#FF7B54] mt-1">ou R$ {activePlan.priceYearly} à vista</span>
                  </div>
                ) : (
                  <div className="flex flex-col gap-1">
                    <span className="text-3xl font-medium text-white">{activePlan.installmentYearly}</span>
                    <span className="text-base sm:text-lg font-medium text-white/80 mt-1">ou R$ {activePlan.priceYearly} à vista</span>
                  </div>
                )}
              </div>
            </div>
            <div className="space-y-2 mb-6 flex-grow relative z-10">
              {['Tudo do plano Mensal', 'Acesso vitalício à plataforma', 'Gerador de vídeos com IA', 'Gerador de imagens com IA', 'Suporte prioritário', 'Comunidade Exclusiva', 'Treinamento Personalizado', 'Indique e Ganhe', 'Bônus exclusivos'].map((item, i) => (
                <div key={i} className="flex items-center gap-2.5 group/item">
                  <span className="text-[#94A3B8] text-[10px] font-light group-hover/item:text-white transition-colors">
                    {item}
                  </span>
                </div>
              ))}
            </div>
            <a className="w-full py-3.5 rounded-full font-medium text-[10px] uppercase tracking-[0.2em] transition-all duration-300 flex items-center justify-center gap-2 border border-white/10 hover:bg-white/[0.08] text-white shadow-inner relative z-10 hover:border-[#FF2D85]/30 bg-white/[0.05]" href={activePlan.yearly}>
              GARANTIR VITALÍCIO
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
