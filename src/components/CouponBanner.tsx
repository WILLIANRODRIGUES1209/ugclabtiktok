import React, { useState, useEffect } from 'react';
import { Clock } from 'lucide-react';
import { checkoutConfig } from '../config/checkout';

export function CouponBanner() {
  const [coupon, setCoupon] = useState('');
  const [timeLeft, setTimeLeft] = useState(5 * 60 + 57); // 5 minutes 57 seconds

  useEffect(() => {
    // Check URL first on initial load to match the logic of Pricing.tsx
    const params = new URLSearchParams(window.location.search);
    const cupomParam = params.get('coupon') || params.get('cupom');
    
    if (!cupomParam) {
      setCoupon('');
      document.body.classList.remove('has-banner');
    } else {
      const cleanCode = cupomParam.toUpperCase();
      if (checkoutConfig.coupons[cleanCode]) {
        setCoupon(cleanCode);
        document.body.classList.add('has-banner');
      }
    }

    const checkCoupon = () => {
      const savedCoupon = localStorage.getItem('ugclab_coupon');
      if (savedCoupon && checkoutConfig.coupons[savedCoupon]) {
        setCoupon(savedCoupon);
        document.body.classList.add('has-banner');
      } else {
        setCoupon('');
        document.body.classList.remove('has-banner');
      }
    };

    window.addEventListener('storage', checkCoupon);
    window.addEventListener('couponChanged', checkCoupon);

    return () => {
      window.removeEventListener('storage', checkCoupon);
      window.removeEventListener('couponChanged', checkCoupon);
      document.body.classList.remove('has-banner');
    };
  }, []);

  useEffect(() => {
    if (!coupon) return;
    
    const timer = setInterval(() => {
      setTimeLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    
    return () => clearInterval(timer);
  }, [coupon]);

  if (!coupon) return null;

  const minutes = Math.floor(timeLeft / 60);
  const seconds = timeLeft % 60;
  const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

  const scrollToPricing = () => {
    const el = document.getElementById('planos');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="fixed top-0 left-0 w-full z-[9999] bg-[#FF2D85] text-white py-2 px-4 shadow-lg h-16 sm:h-12 flex items-center justify-center">
      <div className="container mx-auto max-w-6xl flex flex-col sm:flex-row items-center justify-between gap-1 sm:gap-4">
        <div className="flex items-center gap-2 font-medium justify-center text-[11px] sm:text-xs md:text-sm">
          <Clock size={16} className="animate-pulse flex-shrink-0" />
          <span>Seu cupom</span>
          <span className="bg-black/20 px-2 py-0.5 rounded font-bold uppercase tracking-wider">{coupon}</span>
          <span>expira em</span>
          <span className="font-mono text-sm sm:text-base font-bold bg-white text-[#FF2D85] px-1.5 py-0.5 rounded shadow-sm flex-shrink-0">
            {formattedTime}
          </span>
          <button 
            onClick={scrollToPricing}
            className="bg-black text-white px-3 sm:px-4 py-1 sm:py-1.5 rounded-full font-bold uppercase tracking-widest text-[10px] sm:text-[11px] hover:bg-black/80 transition-colors ml-2 hidden sm:block flex-shrink-0 whitespace-nowrap"
          >
            Adquirir agora &rarr;
          </button>
        </div>
        
        <div className="flex items-center gap-2 text-center text-white/90 font-medium text-[10px] sm:text-xs">
          <span className="hidden lg:inline whitespace-nowrap">🔥 3 pessoas utilizando esse cupom agora. Adquira antes que o cupom esgote!</span>
          <span className="hidden sm:inline lg:hidden whitespace-nowrap">🔥 3 pessoas utilizando agora!</span>
        </div>
      </div>
    </div>
  );
}
