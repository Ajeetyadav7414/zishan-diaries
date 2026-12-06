import React from 'react';
import { useShop } from '../context/ShopContext';
import { Phone, Mail, MapPin, ArrowRight, ShieldCheck, Sparkles, BookOpen } from 'lucide-react';
import { Instagram } from './InstagramIcon';

export const Footer = ({ onOpenAdmin }) => {
  const { navigateTo, setSelectedCategory } = useShop();

  const handleCategoryClick = (cat) => {
    setSelectedCategory(cat);
    navigateTo('shop');
  };

  return (
    <footer className="bg-[#1C1917] text-[#FAF7F2] pt-16 pb-8 border-t border-[#C5A059]/20">
      <div className="container mx-auto px-4 lg:px-8">

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 mb-16">

          {/* Brand Column (4 cols) */}
          <div className="lg:col-span-4 space-y-5">
            <div className="flex flex-col">
              <h2 className="font-cinzel text-2xl font-bold tracking-luxury text-[#FAF7F2]">ZISHAN</h2>
              <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold">Chronicle Your Legacy.</span>
            </div>
            <p className="text-xs text-[#B8ADA4] font-light leading-relaxed max-w-xs">
              Premium hand-bound diaries and archival leather journals crafted in Florence and London for those who value the permanence of ink on ivory paper.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/zishandiaries"
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#C5A059] hover:text-[#151312] transition-all"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="tel:+442079460912"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#C5A059] hover:text-[#151312] transition-all"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:concierge@zishandiaries.com"
                className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-gray-300 hover:bg-[#C5A059] hover:text-[#151312] transition-all"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Shop Column (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium text-[#FAF7F2] mb-5 tracking-wide">Explore Collections</h3>
            <ul className="space-y-3 text-xs font-sans text-[#B8ADA4]">
              <li>
                <button onClick={() => handleCategoryClick('Premium Diaries')} className="hover:text-[#C5A059] transition-colors">Premium Diaries</button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('Personal Journals')} className="hover:text-[#C5A059] transition-colors">Personal Journals</button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('Customised Diaries')} className="hover:text-[#C5A059] transition-colors">Customised Diaries</button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('Corporate Diaries')} className="hover:text-[#C5A059] transition-colors">Corporate Diaries</button>
              </li>
              <li>
                <button onClick={() => handleCategoryClick('Planners & Notebooks')} className="hover:text-[#C5A059] transition-colors">Planners &amp; Notebooks</button>
              </li>
            </ul>
          </div>

          {/* Atelier & Concierge Column (3 cols) */}
          <div className="lg:col-span-3">
            <h3 className="font-serif text-lg font-medium text-[#FAF7F2] mb-5 tracking-wide">Atelier &amp; Concierge</h3>
            <ul className="space-y-3 text-xs font-sans text-[#B8ADA4]">
              <li>
                <button onClick={() => navigateTo('about')} className="hover:text-[#C5A059] transition-colors">Our Heritage Story</button>
              </li>
              <li>
                <button onClick={() => navigateTo('contact')} className="hover:text-[#C5A059] transition-colors">Contact Concierge</button>
              </li>
              <li>
                <button onClick={() => navigateTo('shop')} className="hover:text-[#C5A059] transition-colors">Bespoke Monogramming</button>
              </li>
              <li>
                <a href="#" className="hover:text-[#C5A059] transition-colors">Shipping &amp; Returns Policy</a>
              </li>
            </ul>
          </div>

          {/* Footer Newsletter / Contact Info (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="font-serif text-lg font-medium text-[#FAF7F2] mb-5 tracking-wide">Atelier Address</h3>
            <div className="space-y-3 text-xs font-sans text-[#B8ADA4]">
              <div className="flex items-start gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#C5A059] shrink-0 mt-0.5" />
                <span>Mayfair House, Burlington Gardens<br/>London W1S 1DX, UK</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-3.5 h-3.5 text-[#C5A059] shrink-0" />
                <span className="break-all">concierge@zishandiaries.com</span>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Footer Bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[10px] font-sans tracking-widest text-[#877B73]">
          <span>&copy; 2026 ZISHAN DIARIES LTD. ALL RIGHTS RESERVED.</span>
          <div className="flex items-center gap-6">
            <span className="text-[#C5A059]">CHRONICLE YOUR LEGACY.</span>
            <div className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
              <span>SECURE &amp; ENCRYPTED PAYMENTS</span>
            </div>
            <button
              onClick={onOpenAdmin}
              className="text-[9px] text-gray-500 hover:text-[#C5A059] transition-colors underline"
            >
              Atelier Admin
            </button>
          </div>
        </div>

      </div>
    </footer>
  );
};