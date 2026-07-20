/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Solutions } from './components/Solutions';
import { Showcase } from './components/Showcase';
import { HowItWorks } from './components/HowItWorks';
import { Pricing } from './components/Pricing';
import { FAQ } from './components/FAQ';
import { CTA, Footer } from './components/CTA';
import { CouponBanner } from './components/CouponBanner';

export default function App() {
  return (
    <div className="min-h-screen bg-[#05060F] relative font-sans">
      <CouponBanner />
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden bg-[#05060F]">
        <div className="absolute inset-0 grid-bg opacity-100"></div>
        <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[60%] bg-[#FF2D85]/10 blur-[150px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-[#FF2D85]/5 blur-[150px] rounded-full"></div>
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[#080A18]/50 blur-[120px] rounded-full"></div>
      </div>
      
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <Solutions />
          <Showcase />
          <HowItWorks />
          <Pricing />
          <FAQ />
          <CTA />
        </main>
        <Footer />
      </div>
    </div>
  );
}
