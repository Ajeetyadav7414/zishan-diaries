import React from 'react';
import { useShop } from '../context/ShopContext';
import { products, brandStory, testimonials, instagramGallery } from '../data/products';
import { ArrowRight, Star, ShieldCheck, Truck, Clock, Sparkles, Heart, Eye, Check, Award } from 'lucide-react';

export const Home = () => {
  const { navigateTo, openQuickView, toggleWishlist, isInWishlist, setSelectedCategory } = useShop();

  const bestSellers = products.filter(p => p.isBestSeller);
  const featuredCollections = [
    { title: "Premium Diaries", subtitle: "Full-Grain Italian Leather", image: "https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=800", count: "8 Masterpieces" },
    { title: "Personal Journals", subtitle: "Velvety Archival Parchment", image: "https://images.unsplash.com/photo-1512820790803-83ca734da794?auto=format&fit=crop&q=80&w=800", count: "6 Styles" },
    { title: "Customised Diaries", subtitle: "Gold Foil Monogramming", image: "https://images.unsplash.com/photo-1583485088034-697b5bc54ccd?auto=format&fit=crop&q=80&w=800", count: "Bespoke Service" },
    { title: "Corporate Diaries", subtitle: "Executive Gift Suites", image: "https://images.unsplash.com/photo-1522961542210-9366f4e12d4d?auto=format&fit=crop&q=80&w=800", count: "Exclusive Sets" }
  ];

  return (
    <div className="min-h-screen bg-[#FAF7F2]">

      {/* 3. Hero Section */}
      <section className="relative min-h-[85vh] lg:min-h-[90vh] flex items-center justify-center overflow-hidden bg-[#151312] text-[#FAF7F2]">
        {/* Background Image with Opacity & Vignette */}
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1544816155-12df9643f363?auto=format&fit=crop&q=80&w=2000"
            alt="Zishan Diaries Luxury Hero"
            className="w-full h-full object-cover object-center opacity-45 scale-105 animate-pulse duration-1000"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#151312] via-[#151312]/60 to-transparent"></div>
          <div className="absolute inset-0 bg-radial from-transparent via-black/40 to-black/80"></div>
        </div>

        <div className="container mx-auto px-4 lg:px-8 relative z-10 text-center max-w-4xl py-20">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#C5A059]/15 border border-[#C5A059]/40 text-[#EAD7A5] text-xs font-sans tracking-widest uppercase mb-6 backdrop-blur-sm">
            <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
            <span>The 2026 Masterpiece Collection</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-6xl lg:text-7xl font-normal tracking-tight text-[#FAF7F2] mb-6 leading-[1.1]">
            Every Page Holds <br />
            <span className="italic font-light text-[#EAD7A5]">a Possibility.</span>
          </h1>

          <p className="font-sans text-base sm:text-lg text-[#D5C5B0] max-w-2xl mx-auto mb-10 font-light leading-relaxed">
            Chronicle your legacy with handcrafted full-grain Italian leather diaries, archival 140gsm parchment, and bespoke 24k gold leaf embossing.
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => { setSelectedCategory('All Collections'); navigateTo('shop'); }}
              className="w-full sm:w-auto px-8 py-4 bg-[#C5A059] text-[#151312] font-sans text-xs tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#EAD7A5] transition-all duration-300 shadow-gold-glow flex items-center justify-center gap-3 group"
            >
              Shop Collection
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button
              onClick={() => navigateTo('about')}
              className="w-full sm:w-auto px-8 py-4 bg-transparent border border-[#FAF7F2]/30 text-[#FAF7F2] font-sans text-xs tracking-[0.2em] font-medium uppercase rounded-full hover:bg-white/10 transition-all duration-300"
            >
              Our Heritage Story
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 hidden md:flex flex-col items-center gap-2 text-[#D5C5B0]/60 text-[10px] tracking-widest uppercase">
          <span>Scroll to Explore</span>
          <div className="w-px h-8 bg-gradient-to-b from-[#C5A059] to-transparent animate-bounce"></div>
        </div>
      </section>

      {/* Brand Ethos Strip */}
      <section className="bg-[#1C1917] text-[#FAF7F2] py-10 border-y border-[#C5A059]/20">
        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
          <div className="flex flex-col items-center gap-3 p-4">
            <ShieldCheck className="w-8 h-8 text-[#C5A059]" />
            <h3 className="font-serif text-lg font-medium text-[#FAF7F2]">Lifetime Archival Quality</h3>
            <p className="text-xs text-[#B8ADA4] font-light leading-relaxed">Acid-free pH neutral papers engineered to preserve ink and memories for generations.</p>
          </div>
          <div className="flex flex-col items-center gap-3 p-4 border-y md:border-y-0 md:border-x border-white/10">
            <Truck className="w-8 h-8 text-[#C5A059]" />
            <h3 className="font-serif text-lg font-medium text-[#FAF7F2]">White-Glove Worldwide Delivery</h3>
            <p className="text-xs text-[#B8ADA4] font-light leading-relaxed">Securely packaged in our signature embossed luxury keepsake boxes.</p>
          </div>
          <div className="flex flex-col items-center gap-3 p-4">
            <Award className="w-8 h-8 text-[#C5A059]" />
            <h3 className="font-serif text-lg font-medium text-[#FAF7F2]">Master Florentine Craftsmanship</h3>
            <p className="text-xs text-[#B8ADA4] font-light leading-relaxed">Hand-bound by veteran bookbinders using ethical vegetable-tanned hides.</p>
          </div>
        </div>
      </section>

      {/* 7. Featured Collections Grid */}
      <section className="py-24 container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-3">Curated Series</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#151312] mb-4">Featured Collections</h2>
          <div className="w-16 h-0.5 bg-[#C5A059] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {featuredCollections.map((col, idx) => (
            <div
              key={idx}
              onClick={() => { setSelectedCategory(col.title); navigateTo('shop'); }}
              className="group relative h-[420px] rounded-2xl overflow-hidden cursor-pointer shadow-luxury hover:shadow-luxury-hover transition-all duration-500"
            >
              <img
                src={col.image}
                alt={col.title}
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#151312] via-[#151312]/30 to-transparent opacity-85 group-hover:opacity-90 transition-opacity"></div>
              <div className="absolute inset-0 p-8 flex flex-col justify-end text-[#FAF7F2]">
                <span className="text-[10px] font-sans tracking-[0.255em] uppercase text-[#C5A059] font-bold mb-1">{col.count}</span>
                <h3 className="font-serif text-2xl font-normal mb-2 group-hover:text-[#EAD7A5] transition-colors">{col.title}</h3>
                <p className="text-xs text-gray-300 font-light mb-4">{col.subtitle}</p>
                <div className="flex items-center gap-2 text-xs font-sans tracking-widest uppercase text-[#C5A059] font-semibold group-hover:translate-x-2 transition-transform">
                  <span>Explore Series</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 8. Best-Selling Diaries */}
      <section className="py-20 bg-[#F5EFE6]/60 border-y border-[#E4D9C8]">
        <div className="container mx-auto px-4 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-3">Coveted Masterpieces</span>
              <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#151312]">Best-Selling Diaries</h2>
            </div>
            <button
              onClick={() => { setSelectedCategory('All Collections'); navigateTo('shop'); }}
              className="mt-4 md:mt-0 inline-flex items-center gap-2 text-xs font-sans tracking-[0.2em] font-bold uppercase text-[#151312] hover:text-[#C5A059] transition-colors group"
            >
              <span>View All Products ({products.length})</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {bestSellers.map(product => (
              <div
                key={product.id}
                className="bg-[#FAF7F2] rounded-2xl overflow-hidden border border-[#E4D9C8] group shadow-sm hover:shadow-luxury transition-all duration-500 flex flex-col"
              >
                {/* Product Image & Badges */}
                <div className="relative h-72 overflow-hidden product-image-container bg-[#F0ECE6]">
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    className="w-full h-full object-cover object-center"
                  />
                  {product.isNew && (
                    <span className="absolute top-3 left-3 bg-[#C5A059] text-[#151312] text-[10px] font-bold px-3 py-1 uppercase tracking-widest rounded-full shadow">
                      New
                    </span>
                  )}
                  {product.originalPrice > product.price && (
                    <span className="absolute top-3 right-3 bg-[#A85A43] text-white text-[10px] font-bold px-2.5 py-1 uppercase tracking-widest rounded-full shadow">
                      Sale
                    </span>
                  )}

                  {/* Quick Action Overlay Buttons */}
                  <div className="absolute inset-x-4 bottom-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button
                      onClick={() => openQuickView(product)}
                      className="flex-1 bg-white/90 backdrop-blur-md text-[#151312] py-2.5 px-3 rounded-lg text-xs font-sans font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-white transition-colors flex items-center justify-center gap-1.5 shadow"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      Quick View
                    </button>
                    <button
                      onClick={() => toggleWishlist(product)}
                      className={`p-2.5 rounded-lg backdrop-blur-md transition-colors shadow ${isInWishlist(product.id) ? 'bg-[#C5A059] text-white' : 'bg-white/90 text-[#151312] hover:bg-[#C5A059] hover:text-white'}`}
                      aria-label="Wishlist"
                    >
                      <Heart className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Product Details */}
                <div className="p-6 flex flex-col flex-1">
                  <div className="flex items-center gap-1 text-[#C5A059] mb-2">
                    <Star className="w-3.5 h-3.5 fill-current" />
                    <span className="text-xs font-bold text-[#292524]">{product.rating}</span>
                    <span className="text-xs text-gray-400">({product.reviewsCount})</span>
                  </div>

                  <h3
                    onClick={() => navigateTo('product', product)}
                    className="font-serif text-lg font-medium text-[#151312] mb-1 cursor-pointer hover:text-[#C5A059] transition-colors line-clamp-1"
                  >
                    {product.name}
                  </h3>

                  <p className="text-xs text-[#5F5650] mb-4 line-clamp-2 font-light">
                    {product.tagline}
                  </p>

                  <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#E4D9C8]">
                    <div className="flex items-baseline gap-2">
                      <span className="font-serif text-xl font-bold text-[#151312]">${product.price.toFixed(2)}</span>
                      {product.originalPrice > product.price && (
                        <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                      )}
                    </div>

                    <button
                      onClick={() => navigateTo('product', product)}
                      className="text-xs font-sans font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#151312] transition-colors"
                    >
                      Configure &rarr;
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Brand Story Section */}
      <section className="py-24 container mx-auto px-4 lg:px-8">
        <div className="bg-[#1C1917] text-[#FAF7F2] rounded-3xl overflow-hidden shadow-2xl grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[400px] lg:min-h-full">
            <img
              src="https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&q=80&w=1000"
              alt="Bookbinding Craftsmanship"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent lg:hidden"></div>
          </div>
          <div className="p-8 sm:p-12 lg:p-16 flex flex-col justify-center">
            <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold mb-3">Our Philosophy</span>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-normal mb-6 text-[#FAF7F2] leading-tight">
              {brandStory.title}
            </h2>
            <p className="text-sm sm:text-base text-[#D5C5B0] font-light leading-relaxed mb-6">
              {brandStory.content1}
            </p>
            <p className="text-sm sm:text-base text-[#D5C5B0] font-light leading-relaxed mb-8">
              {brandStory.content2}
            </p>

            <blockquote className="border-l-2 border-[#C5A059] pl-6 my-4 italic font-serif text-lg text-[#EAD7A5]">
              {brandStory.quote}
              <span className="block text-xs font-sans not-italic text-[#B8ADA4] mt-2 tracking-widest uppercase">&mdash; {brandStory.author}</span>
            </blockquote>

            <div className="mt-8">
              <button
                onClick={() => navigateTo('about')}
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#C5A059] text-[#151312] font-sans text-xs tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#EAD7A5] transition-all"
              >
                Read Full Brand Story
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 10. Why Choose Zishan Diaries */}
      <section className="py-20 bg-[#F5EFE6]">
        <div className="container mx-auto px-4 lg:px-8 text-center max-w-4xl">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-3">The Uncompromising Standard</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#151312] mb-6">Why Choose Zishan Diaries</h2>
          <p className="text-sm text-[#5F5650] max-w-2xl mx-auto mb-16 font-light">
            We reject mass production in favor of meticulous human craft, sustainable materials, and time-honored European bookbinding traditions.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-left">
            <div className="bg-[#FAF7F2] p-8 rounded-2xl border border-[#E4D9C8] shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center font-serif text-xl font-bold mb-6">01</div>
              <h3 className="font-serif text-xl font-medium text-[#151312] mb-3">Fountain-Pen Ready</h3>
              <p className="text-xs text-[#5F5650] font-light leading-relaxed">
                Heavyweight 120gsm to 140gsm pH-neutral paper prevents feathering and bleed-through, ensuring crisp calligraphy and smooth ink glide.
              </p>
            </div>

            <div className="bg-[#FAF7F2] p-8 rounded-2xl border border-[#E4D9C8] shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center font-serif text-xl font-bold mb-6">02</div>
              <h3 className="font-serif text-xl font-medium text-[#151312] mb-3">Smyth-Sewn Flat Binding</h3>
              <p className="text-xs text-[#5F5650] font-light leading-relaxed">
                Signatures are sewn with reinforced linen thread, allowing every diary to open effortlessly flat at 180 degrees without cracking the spine.
              </p>
            </div>

            <div className="bg-[#FAF7F2] p-8 rounded-2xl border border-[#E4D9C8] shadow-sm">
              <div className="w-12 h-12 rounded-xl bg-[#C5A059]/15 text-[#C5A059] flex items-center justify-center font-serif text-xl font-bold mb-6">03</div>
              <h3 className="font-serif text-xl font-medium text-[#151312] mb-3">Ethical Italian Leathers</h3>
              <p className="text-xs text-[#5F5650] font-light leading-relaxed">
                Vegetable-tanned hides using natural tree barks and extracts, developing a rich, personalized patina that deepens with every year of use.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 11. Customer Testimonials */}
      <section className="py-24 container mx-auto px-4 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-3">Testimonials</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#151312] mb-4">Words from Connoisseurs</h2>
          <div className="w-16 h-0.5 bg-[#C5A059] mx-auto"></div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {testimonials.map(t => (
            <div key={t.id} className="bg-white p-8 rounded-2xl border border-[#E4D9C8] shadow-sm flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-1 text-[#C5A059] mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="font-serif text-base text-[#292524] italic leading-relaxed mb-6">
                  "{t.quote}"
                </p>
              </div>

              <div className="pt-4 border-t border-[#F5EFE6] flex items-center justify-between">
                <div>
                  <h4 className="font-serif text-base font-semibold text-[#151312]">{t.name}</h4>
                  <p className="text-xs text-[#5F5650] font-light">{t.role}</p>
                </div>
                <span className="text-[10px] font-sans tracking-widest text-[#C5A059] uppercase">{t.location}</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 12. Instagram-Style Gallery */}
      <section className="py-20 bg-[#151312] text-[#FAF7F2] overflow-hidden">
        <div className="container mx-auto px-4 lg:px-8 text-center mb-12">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-2">Social Chronicles</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-normal mb-2">Follow @ZishanDiaries</h2>
          <p className="text-xs text-gray-400 font-light">Tag your journal spreads with #ChronicleYourLegacy to be featured.</p>
        </div>

        <div className="container mx-auto px-4 lg:px-8 grid grid-cols-2 md:grid-cols-4 gap-4">
          {instagramGallery.map(item => (
            <div key={item.id} className="relative group h-72 rounded-2xl overflow-hidden shadow-lg">
              <img
                src={item.image}
                alt="Instagram feed"
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
              />
              <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white p-4">
                <Heart className="w-8 h-8 text-[#C5A059] mb-2 fill-current animate-pulse" />
                <span className="font-sans text-xs font-bold tracking-widest uppercase">{item.handle}</span>
                <span className="text-xs text-gray-300 mt-1">{item.likes} Likes</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 13. Newsletter Subscription */}
      <section className="py-24 bg-[#FAF7F2] relative overflow-hidden border-t border-[#E4D9C8]">
        <div className="container mx-auto px-4 lg:px-8 max-w-3xl text-center relative z-10">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-3">Join The Inner Circle</span>
          <h2 className="font-serif text-3xl sm:text-5xl font-normal text-[#151312] mb-4">Receive Private Invitations</h2>
          <p className="text-sm text-[#5F5650] font-light mb-8">
            Subscribe to receive private announcements for limited-edition leather runs, master bookbinding workshops, and 15% off your first order.
          </p>

          <form onSubmit={(e) => { e.preventDefault(); alert("Thank you for subscribing to Zishan Diaries."); }} className="flex flex-col sm:flex-row gap-3 max-w-lg mx-auto">
            <input
              type="email"
              placeholder="Enter your email address..."
              required
              className="flex-1 px-6 py-4 rounded-full bg-white border border-[#E4D9C8] text-sm text-[#292524] outline-none focus:border-[#C5A059] shadow-sm"
            />
            <button
              type="submit"
              className="px-8 py-4 bg-[#151312] text-[#FAF7F2] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all shadow"
            >
              Subscribe
            </button>
          </form>
          <p className="text-[10px] text-gray-400 mt-3 font-light">We respect your privacy. Unsubscribe at any time.</p>
        </div>
      </section>

    </div>
  );
};
