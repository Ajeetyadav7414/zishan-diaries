import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import { Star, ShieldCheck, Truck, RotateCcw, Heart, Share2, Check, Sparkles } from 'lucide-react';

export const ProductDetail = () => {
  const { selectedProduct, addToCart, toggleWishlist, isInWishlist, navigateTo, showToast } = useShop();

  const product = selectedProduct || products[0];

  const [activeImage, setActiveImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(product.colors?.[0]);
  const [selectedSize, setSelectedSize] = useState(product.sizes?.[0]);
  const [quantity, setQuantity] = useState(1);
  const [customText, setCustomText] = useState('');
  const [activeTab, setActiveTab] = useState('description'); // 'description', 'specs', 'delivery'

  const currentPrice = product.price + (selectedSize?.priceModifier || 0);

  const relatedProducts = products.filter(p => p.category === product.category && p.id !== product.id).slice(0, 3);

  const handleAddToCart = () => {
    addToCart(product, selectedColor, selectedSize, quantity, customText);
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Breadcrumb */}
        <div className="text-xs font-sans tracking-widest text-[#5F5650] mb-8 uppercase flex items-center gap-2">
          <button onClick={() => navigateTo('home')} className="hover:text-[#C5A059]">Home</button>
          <span>/</span>
          <button onClick={() => navigateTo('shop')} className="hover:text-[#C5A059]">Collections</button>
          <span>/</span>
          <span className="text-[#151312] font-semibold">{product.name}</span>
        </div>

        {/* Main Product Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 bg-white p-6 sm:p-10 rounded-3xl border border-[#E4D9C8] shadow-sm mb-16">

          {/* Left: Image Gallery (7 Cols) */}
          <div className="lg:col-span-7 flex flex-col-reverse sm:flex-row gap-4">
            {/* Thumbnails */}
            <div className="flex sm:flex-col gap-3 overflow-x-auto sm:overflow-y-auto">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImage(idx)}
                  className={`w-20 h-24 rounded-xl overflow-hidden border-2 transition-all ${activeImage === idx ? 'border-[#C5A059] shadow-md scale-95' : 'border-[#E4D9C8] opacity-70 hover:opacity-100'}`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>

            {/* Main Active Image */}
            <div className="flex-1 h-[450px] sm:h-[600px] rounded-2xl overflow-hidden bg-[#F0ECE6] relative group">
              <img
                src={product.images[activeImage]}
                alt={product.name}
                className="w-full h-full object-cover object-center"
              />
              <button
                onClick={() => toggleWishlist(product)}
                className={`absolute top-4 right-4 p-3 rounded-full backdrop-blur-md shadow transition-colors ${isInWishlist(product.id) ? 'bg-[#C5A059] text-white' : 'bg-white/90 text-[#151312] hover:bg-[#C5A059] hover:text-white'}`}
              >
                <Heart className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Right: Product Configurations & Purchase (5 Cols) */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-sans tracking-[0.2em] uppercase text-[#C5A059] font-bold">{product.category}</span>
                <div className="flex items-center gap-1 text-[#C5A059]">
                  <Star className="w-4 h-4 fill-current" />
                  <span className="font-bold text-[#292524] text-sm">{product.rating}</span>
                  <span className="text-xs text-gray-400">({product.reviewsCount} reviews)</span>
                </div>
              </div>

              <h1 className="font-serif text-3xl sm:text-4xl font-normal text-[#151312] mb-3 leading-tight">
                {product.name}
              </h1>

              <p className="text-xs text-[#5F5650] font-light mb-6 leading-relaxed">
                {product.tagline}
              </p>

              <div className="flex items-baseline gap-3 mb-8 pb-6 border-b border-[#E4D9C8]">
                <span className="font-serif text-3xl font-bold text-[#151312]">${currentPrice.toFixed(2)}</span>
                {product.originalPrice > product.price && (
                  <span className="text-sm text-gray-400 line-through">${(product.originalPrice + (selectedSize?.priceModifier || 0)).toFixed(2)}</span>
                )}
                <span className="ml-auto text-[10px] font-sans tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full uppercase font-bold">In Stock &bull; Ready</span>
              </div>

              {/* Color Selection */}
              {product.colors && product.colors.length > 0 && (
                <div className="mb-6">
                  <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#292524] block mb-3">
                    Cover Hue: <span className="text-[#C5A059] font-normal">{selectedColor?.name}</span>
                  </label>
                  <div className="flex items-center gap-3">
                    {product.colors.map((color) => (
                      <button
                        key={color.name}
                        onClick={() => setSelectedColor(color)}
                        title={color.name}
                        className={`w-8 h-8 rounded-full border-2 transition-all ${selectedColor?.name === color.name ? 'border-[#C5A059] scale-110 shadow-md ring-2 ring-[#C5A059]/30' : 'border-gray-300 hover:scale-105'}`}
                        style={{ backgroundColor: color.hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Size / Edition Selection */}
              {product.sizes && product.sizes.length > 0 && (
                <div className="mb-6">
                  <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#292524] block mb-3">
                    Select Edition / Format
                  </label>
                  <div className="space-y-2">
                    {product.sizes.map((size) => (
                      <button
                        key={size.name}
                        onClick={() => setSelectedSize(size)}
                        className={`w-full text-left px-4 py-3 rounded-xl border text-xs font-sans font-medium transition-all flex items-center justify-between ${selectedSize?.name === size.name ? 'border-[#C5A059] bg-[#C5A059]/5 text-[#151312] font-bold shadow-sm' : 'border-[#E4D9C8] bg-[#FAF7F2] text-[#5F5650] hover:border-[#C5A059]'}`}
                      >
                        <span>{size.name}</span>
                        <span className="font-serif font-bold text-[#C5A059]">
                          {size.priceModifier === 0 ? 'Included' : `+$${size.priceModifier}`}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Custom Monogram Option */}
              <div className="mb-6 bg-[#FAF7F2] p-4 rounded-xl border border-[#E4D9C8]">
                <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#292524] block mb-1 flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
                  Complimentary Gold Foil Monogram (Max 4 Initials)
                </label>
                <p className="text-[10px] text-[#5F5650] mb-2 font-light">Enter initials to be hot-stamped in 24k gold leaf on the cover.</p>
                <input
                  type="text"
                  maxLength={4}
                  placeholder="e.g. Z. A."
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value.toUpperCase())}
                  className="w-full px-4 py-2 bg-white border border-[#E4D9C8] rounded-lg text-xs font-mono uppercase tracking-widest outline-none focus:border-[#C5A059]"
                />
              </div>

              {/* Quantity & Add to Cart */}
              <div className="flex items-center gap-4 mb-8">
                <div className="flex items-center border border-[#E4D9C8] rounded-full bg-[#FAF7F2]">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="px-4 py-3 text-sm font-bold text-[#292524] hover:text-[#C5A059]"
                  >
                    -
                  </button>
                  <span className="w-8 text-center text-xs font-bold font-sans">{quantity}</span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="px-4 py-3 text-sm font-bold text-[#292524] hover:text-[#C5A059]"
                  >
                    +
                  </button>
                </div>

                <button
                  onClick={handleAddToCart}
                  className="flex-1 py-4 bg-[#151312] text-[#FAF7F2] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  Add to Shopping Bag &bull; ${(currentPrice * quantity).toFixed(2)}
                </button>
              </div>
            </div>

            {/* Quick Trust Badges */}
            <div className="grid grid-cols-3 gap-2 pt-6 border-t border-[#E4D9C8] text-center text-[10px] font-sans tracking-wider text-[#5F5650]">
              <div className="flex flex-col items-center gap-1">
                <Truck className="w-4 h-4 text-[#C5A059]" />
                <span>Free Express Shipping</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <ShieldCheck className="w-4 h-4 text-[#C5A059]" />
                <span>30-Day Guarantee</span>
              </div>
              <div className="flex flex-col items-center gap-1">
                <RotateCcw className="w-4 h-4 text-[#C5A059]" />
                <span>Easy Returns</span>
              </div>
            </div>

          </div>
        </div>

        {/* Tabs: Description, Specifications, Delivery */}
        <div className="bg-white rounded-3xl border border-[#E4D9C8] p-8 sm:p-12 mb-16 shadow-sm">
          <div className="flex items-center gap-8 border-b border-[#E4D9C8] pb-4 mb-8">
            <button
              onClick={() => setActiveTab('description')}
              className={`font-serif text-lg sm:text-xl font-medium pb-2 relative transition-colors ${activeTab === 'description' ? 'text-[#151312] border-b-2 border-[#C5A059]' : 'text-gray-400 hover:text-[#151312]'}`}
            >
              Artisanal Description
            </button>
            <button
              onClick={() => setActiveTab('specs')}
              className={`font-serif text-lg sm:text-xl font-medium pb-2 relative transition-colors ${activeTab === 'specs' ? 'text-[#151312] border-b-2 border-[#C5A059]' : 'text-gray-400 hover:text-[#151312]'}`}
            >
              Specifications
            </button>
            <button
              onClick={() => setActiveTab('delivery')}
              className={`font-serif text-lg sm:text-xl font-medium pb-2 relative transition-colors ${activeTab === 'delivery' ? 'text-[#151312] border-b-2 border-[#C5A059]' : 'text-gray-400 hover:text-[#151312]'}`}
            >
              Delivery & Packaging
            </button>
          </div>

          {activeTab === 'description' && (
            <div className="max-w-3xl text-sm sm:text-base text-[#5F5650] font-light leading-relaxed space-y-4">
              <p>{product.description}</p>
              <p>Every single Zishan diary undergoes a 12-step hand-finishing process by veteran artisans in Florence. The spine is reinforced for decades of daily opening, and the ribbons are cut from pure Lyon silk.</p>
            </div>
          )}

          {activeTab === 'specs' && (
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl">
              {product.specifications?.map((spec, idx) => (
                <div key={idx} className="bg-[#FAF7F2] p-4 rounded-xl border border-[#E4D9C8] flex justify-between items-center text-xs">
                  <span className="font-bold text-[#292524]">{spec.label}</span>
                  <span className="text-[#5F5650]">{spec.value}</span>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'delivery' && (
            <div className="max-w-2xl text-sm text-[#5F5650] font-light leading-relaxed space-y-3">
              <p>{product.deliveryInfo}</p>
              <p>All items are shipped with signature tracking. In the rare event of damage in transit, our concierge service guarantees an immediate replacement.</p>
            </div>
          )}
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <div>
            <div className="text-center mb-10">
              <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-2">Companions</span>
              <h2 className="font-serif text-3xl font-normal text-[#151312]">You May Also Cherish</h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              {relatedProducts.map(rel => (
                <div
                  key={rel.id}
                  onClick={() => navigateTo('product', rel)}
                  className="bg-white rounded-2xl overflow-hidden border border-[#E4D9C8] group shadow-sm hover:shadow-luxury transition-all cursor-pointer flex flex-col"
                >
                  <div className="h-64 overflow-hidden bg-[#F0ECE6]">
                    <img src={rel.images[0]} alt={rel.name} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                  </div>
                  <div className="p-5 flex flex-col flex-1">
                    <h3 className="font-serif text-lg font-medium text-[#151312] mb-1">{rel.name}</h3>
                    <p className="text-xs text-[#5F5650] mb-4 line-clamp-1">{rel.tagline}</p>
                    <div className="mt-auto flex items-center justify-between pt-3 border-t border-[#F5EFE6]">
                      <span className="font-serif font-bold text-lg text-[#151312]">${rel.price.toFixed(2)}</span>
                      <span className="text-xs font-sans font-bold text-[#C5A059] uppercase tracking-wider">View &rarr;</span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

      </div>
    </div>
  );
};
