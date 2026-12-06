import React, { useState, useMemo } from 'react';
import { useShop } from '../context/ShopContext';
import { products, categories } from '../data/products';
import { Search, SlidersHorizontal, Star, Heart, Eye, X, ArrowUpDown, Sparkles } from 'lucide-react';

export const Shop = () => {
  const {
    selectedCategory, setSelectedCategory,
    navigateTo, openQuickView,
    toggleWishlist, isInWishlist,
    searchQuery, setSearchQuery
  } = useShop();

  const [priceFilter, setPriceFilter] = useState(400);
  const [sortBy, setSortBy] = useState('featured'); // 'featured', 'price-low', 'price-high', 'rating'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  // Filter & Sort products
  const filteredProducts = useMemo(() => {
    return products.filter(product => {
      const matchesCategory = selectedCategory === 'All Collections' || product.category === selectedCategory;
      const matchesSearch = searchQuery === '' ||
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.category.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesPrice = product.price <= priceFilter;

      return matchesCategory && matchesSearch && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      if (sortBy === 'rating') return b.rating - a.rating;
      return 0; // featured
    });
  }, [selectedCategory, searchQuery, priceFilter, sortBy]);

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-12">
      <div className="container mx-auto px-4 lg:px-8">

        {/* Page Header */}
        <div className="text-center max-w-3xl mx-auto mb-12">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-2">Artisanal Catalog</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#151312] mb-4">
            {selectedCategory === 'All Collections' ? 'The Complete Archive' : selectedCategory}
          </h1>
          <p className="text-sm sm:text-base text-[#5F5650] font-light">
            Explore our curated selection of handcrafted diaries, archival journals, and bespoke leather stationery.
          </p>
        </div>

        {/* Controls Bar: Search, Category Chips, Sort, Mobile Filter */}
        <div className="bg-white p-6 rounded-2xl border border-[#E4D9C8] shadow-sm mb-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">

          {/* Categories Horizontal Scroll */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-full text-xs font-sans font-semibold tracking-wider whitespace-nowrap transition-all ${selectedCategory === cat ? 'bg-[#151312] text-[#FAF7F2] shadow' : 'bg-[#FAF7F2] text-[#5F5650] hover:bg-[#E4D9C8]/50'}`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Search and Sort controls */}
          <div className="flex items-center gap-4 flex-wrap lg:flex-nowrap justify-end">
            {/* Search Input */}
            <div className="relative flex-1 sm:w-64">
              <Search className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search diaries, journals..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-[#FAF7F2] border border-[#E4D9C8] rounded-full text-xs text-[#292524] outline-none focus:border-[#C5A059]"
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-black">
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            {/* Sort Dropdown */}
            <div className="relative flex items-center gap-2 bg-[#FAF7F2] border border-[#E4D9C8] rounded-full px-4 py-2">
              <ArrowUpDown className="w-3.5 h-3.5 text-[#C5A059]" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="text-xs bg-transparent text-[#292524] font-medium outline-none cursor-pointer"
              >
                <option value="featured">Sort by: Featured</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>

            {/* Mobile Filter Toggle */}
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden flex items-center gap-2 bg-[#C5A059] text-white px-4 py-2 rounded-full text-xs font-bold"
            >
              <SlidersHorizontal className="w-3.5 h-3.5" />
              Filter (${priceFilter})
            </button>
          </div>
        </div>

        {/* Main Layout: Sidebar Filters + Product Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">

          {/* Desktop Filter Sidebar */}
          <div className="hidden lg:block bg-white p-6 rounded-2xl border border-[#E4D9C8] h-fit sticky top-28">
            <h3 className="font-serif text-xl font-medium text-[#151312] mb-6 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#C5A059]" />
              Refine Results
            </h3>

            {/* Price Filter */}
            <div className="mb-8 pb-6 border-b border-[#E4D9C8]">
              <div className="flex justify-between items-center mb-4">
                <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#292524]">Maximum Price</label>
                <span className="font-serif text-lg font-bold text-[#C5A059]">${priceFilter}</span>
              </div>
              <input
                type="range"
                min="40"
                max="400"
                step="10"
                value={priceFilter}
                onChange={(e) => setPriceFilter(Number(e.target.value))}
                className="w-full accent-[#C5A059] cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-gray-400 mt-2 font-mono">
                <span>$40</span>
                <span>$400</span>
              </div>
            </div>

            {/* Quick Guarantees */}
            <div className="space-y-4 text-xs text-[#5F5650] font-light">
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>Complimentary Gold Foil Monogramming available on select items.</span>
              </div>
              <div className="flex items-center gap-3">
                <Sparkles className="w-4 h-4 text-[#C5A059] shrink-0" />
                <span>100% Recycled Archival Cotton & Tuscan Calfskin.</span>
              </div>
            </div>
          </div>

          {/* Products Grid */}
          <div className="lg:col-span-3">
            {filteredProducts.length === 0 ? (
              <div className="bg-white rounded-2xl border border-[#E4D9C8] p-16 text-center">
                <h3 className="font-serif text-2xl font-medium text-[#151312] mb-2">No Masterpieces Found</h3>
                <p className="text-xs text-[#5F5650] mb-6">Try adjusting your search criteria or price filter.</p>
                <button
                  onClick={() => { setSelectedCategory('All Collections'); setSearchQuery(''); setPriceFilter(400); }}
                  className="px-6 py-3 bg-[#151312] text-[#FAF7F2] text-xs font-sans font-bold tracking-widest uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all"
                >
                  Reset All Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                {filteredProducts.map(product => (
                  <div
                    key={product.id}
                    className="bg-white rounded-2xl overflow-hidden border border-[#E4D9C8] group shadow-sm hover:shadow-luxury transition-all duration-500 flex flex-col"
                  >
                    {/* Image & Quick View */}
                    <div className="relative h-64 overflow-hidden product-image-container bg-[#F0ECE6]">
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

                      <div className="absolute inset-x-4 bottom-4 flex items-center justify-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <button
                          onClick={() => openQuickView(product)}
                          className="flex-1 bg-white/90 backdrop-blur-md text-[#151312] py-2 px-3 rounded-lg text-xs font-sans font-bold uppercase tracking-wider hover:bg-[#C5A059] hover:text-white transition-colors flex items-center justify-center gap-1.5 shadow"
                        >
                          <Eye className="w-3.5 h-3.5" />
                          Quick View
                        </button>
                        <button
                          onClick={() => toggleWishlist(product)}
                          className={`p-2 rounded-lg backdrop-blur-md transition-colors shadow ${isInWishlist(product.id) ? 'bg-[#C5A059] text-white' : 'bg-white/90 text-[#151312] hover:bg-[#C5A059] hover:text-white'}`}
                        >
                          <Heart className="w-4 h-4" />
                        </button>
                      </div>
                    </div>

                    {/* Content */}
                    <div className="p-5 flex flex-col flex-1">
                      <div className="flex items-center justify-between text-xs mb-2">
                        <span className="text-[#C5A059] font-medium uppercase tracking-widest text-[10px]">{product.category}</span>
                        <div className="flex items-center gap-1 text-[#C5A059]">
                          <Star className="w-3 h-3 fill-current" />
                          <span className="font-bold text-[#292524]">{product.rating}</span>
                        </div>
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

                      <div className="mt-auto flex items-center justify-between pt-4 border-t border-[#F5EFE6]">
                        <div className="flex items-baseline gap-2">
                          <span className="font-serif text-lg font-bold text-[#151312]">${product.price.toFixed(2)}</span>
                          {product.originalPrice > product.price && (
                            <span className="text-xs text-gray-400 line-through">${product.originalPrice.toFixed(2)}</span>
                          )}
                        </div>

                        <button
                          onClick={() => navigateTo('product', product)}
                          className="text-xs font-sans font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#151312] transition-colors"
                        >
                          View &rarr;
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Mobile Filter Modal */}
      {mobileFilterOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden flex justify-end">
          <div className="bg-white w-4/5 max-w-sm h-full p-6 flex flex-col shadow-2xl animate-in slide-in-from-right">
            <div className="flex items-center justify-between pb-4 border-b border-[#E4D9C8]">
              <h3 className="font-serif text-xl font-medium text-[#151312]">Filter Products</h3>
              <button onClick={() => setMobileFilterOpen(false)} className="p-2">
                <X className="w-6 h-6" />
              </button>
            </div>

            <div className="py-6 flex-1">
              <label className="text-xs font-sans font-bold uppercase tracking-wider text-[#292524] block mb-2">Maximum Price: ${priceFilter}</label>
              <input
                type="range"
                min="40"
                max="400"
                step="10"
                value={priceFilter}
                onChange={(e) => setPriceFilter(Number(e.target.value))}
                className="w-full accent-[#C5A059]"
              />
            </div>

            <button
              onClick={() => setMobileFilterOpen(false)}
              className="w-full py-4 bg-[#151312] text-[#FAF7F2] text-xs font-bold uppercase tracking-widest rounded-full"
            >
              Apply Filters
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
