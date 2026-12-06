import React from 'react';
import { useShop } from '../context/ShopContext';
import { brandStory } from '../data/products';
import { Award, ShieldCheck, Heart, Sparkles, BookOpen } from 'lucide-react';

export const About = () => {
  const { navigateTo } = useShop();

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-16">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-3">Our Heritage</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#151312] mb-6 leading-tight">
            Diaries as Sanctum &amp; Legacy
          </h1>
          <p className="text-base sm:text-lg text-[#5F5650] font-light leading-relaxed">
            {brandStory.subtitle}
          </p>
        </div>

        {/* Hero Editorial Image */}
        <div className="h-[450px] sm:h-[550px] rounded-3xl overflow-hidden shadow-2xl mb-16 relative">
          <img
            src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=1600"
            alt="Zishan Diaries Workshop"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent flex items-end p-8 sm:p-12">
            <div className="text-white max-w-xl">
              <span className="text-xs font-sans tracking-widest text-[#EAD7A5] uppercase font-bold">Florence &amp; London</span>
              <p className="font-serif text-xl sm:text-2xl mt-1 italic">"Where ink meets ivory paper, history is written."</p>
            </div>
          </div>
        </div>

        {/* Two-Column Storytelling */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 mb-20 items-center">
          <div className="space-y-6">
            <h2 className="font-serif text-3xl sm:text-4xl font-normal text-[#151312]">
              The Philosophy of Permanent Ink
            </h2>
            <p className="text-sm sm:text-base text-[#5F5650] font-light leading-relaxed">
              {brandStory.content1}
            </p>
            <p className="text-sm sm:text-base text-[#5F5650] font-light leading-relaxed">
              {brandStory.content2}
            </p>
          </div>

          <div className="bg-white p-8 sm:p-10 rounded-3xl border border-[#E4D9C8] shadow-sm space-y-6">
            <h3 className="font-serif text-2xl font-medium text-[#151312]">The Three Pillars of Zishan</h3>

            <div className="space-y-4">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center font-bold shrink-0">1</div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#151312]">Uncompromising Materials</h4>
                  <p className="text-xs text-[#5F5650] font-light leading-relaxed">Only vegetable-tanned full-grain Tuscan calfskin and 140gsm archival cotton rag.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center font-bold shrink-0">2</div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#151312]">Mindful Introspection</h4>
                  <p className="text-xs text-[#5F5650] font-light leading-relaxed">Layouts designed to calm the anxious mind, encourage deep journaling, and structure ambitions.</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center font-bold shrink-0">3</div>
                <div>
                  <h4 className="font-serif text-lg font-medium text-[#151312]">Intergenerational Durability</h4>
                  <p className="text-xs text-[#5F5650] font-light leading-relaxed">Smyth-sewn bindings built to withstand decades of handling and remain family heirlooms.</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Founder Quote Banner */}
        <div className="bg-[#151312] text-[#FAF7F2] rounded-3xl p-10 sm:p-16 text-center relative overflow-hidden mb-16">
          <div className="absolute inset-0 bg-paper-texture opacity-5"></div>
          <blockquote className="font-serif text-xl sm:text-3xl italic text-[#EAD7A5] max-w-2xl mx-auto mb-6 relative z-10">
            {brandStory.quote}
          </blockquote>
          <span className="text-xs font-sans tracking-[0.25em] uppercase text-gray-400 font-semibold block relative z-10">
            &mdash; {brandStory.author}
          </span>
        </div>

        {/* Call to action */}
        <div className="text-center">
          <button
            onClick={() => navigateTo('shop')}
            className="px-8 py-4 bg-[#C5A059] text-[#151312] font-sans text-xs tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#EAD7A5] transition-all shadow-gold-glow"
          >
            Explore The Collections &rarr;
          </button>
        </div>

      </div>
    </div>
  );
};
