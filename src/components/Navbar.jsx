import React from 'react';
import { useShop } from '../context/ShopContext';
import { ShoppingBag, Heart, Search, Menu, X, Sparkles, Phone, Mail, Award, BookOpen } from 'lucide-react';

export const Navbar = ({ mobileMenuOpen, setMobileMenuOpen }) => {
  const {
    currentPage, navigateTo,
    cartItemCount, setIsCartOpen,
    wishlist, setIsWishlistOpen,
    searchQuery, setSearchQuery
  } = useShop();

  const [isSearchOpen, setIsSearchOpen] = React.useState(false);

  return (
    <>
      {/* 1. Announcement Bar */}
      <div className="bg-[#1C1917] text-[#FAF7F2] text-xs py-2 px-4 text-center font-sans tracking-widest relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-[#C5A059]/20 to-transparent animate-pulse"></div>
        <div className="container mx-auto flex items-center justify-center gap-2 relative z-10">
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
          <span>COMPLIMENTARY WORLDWIDE EXPRESS SHIPPING ON ORDERS OVER $100 &bull; USE CODE <strong className="text-[#C5A059]">CHRONICLE20</strong> FOR 20% OFF</span>
          <Sparkles className="w-3.5 h-3.5 text-[#C5A059]" />
        </div>
      </div>

      {/* 2. Minimal Navigation Bar */}
      <header className="sticky top-0 z-40 bg-[#FAF7F2]/95 backdrop-blur-md border-b border-[#E4D9C8]/60 transition-all duration-300">
        <div className="container mx-auto px-4 lg:px-8 h-20 flex items-center justify-between">

          {/* Mobile Menu Button */}
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="lg:hidden p-2 text-[#292524] hover:text-[#C5A059] transition-colors"
            aria-label="Toggle Menu"
          >
            {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>

          {/* Brand Logo */}
          <div
            onClick={() => navigateTo('home')}
            className="cursor-pointer flex flex-col items-center group"
          >
            <h1 className="font-cinzel text-2xl lg:text-3xl font-bold tracking-luxury text-[#1C1917] group-hover:text-[#C5A059] transition-colors">
              ZISHAN
            </h1>
            <span className="text-[10px] font-sans tracking-[0.3em] uppercase text-[#C5A059] font-medium -mt-1">
              Diaries &bull; Est. London
            </span>
          </div>

          {/* Desktop Nav Links */}
          <nav className="hidden lg:flex items-center gap-8 font-sans text-xs tracking-widest font-medium uppercase text-[#423B37]">
            <button
              onClick={() => navigateTo('home')}
              className={`hover:text-[#C5A059] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#C5A059] after:transition-all ${currentPage === 'home' ? 'text-[#C5A059] after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
            >
              Home
            </button>
            <button
              onClick={() => navigateTo('shop')}
              className={`hover:text-[#C5A059] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#C5A059] after:transition-all ${currentPage === 'shop' ? 'text-[#C5A059] after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
            >
              Collections
            </button>
            <button
              onClick={() => navigateTo('about')}
              className={`hover:text-[#C5A059] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#C5A059] after:transition-all ${currentPage === 'about' ? 'text-[#C5A059] after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
            >
              Our Story
            </button>
            <button
              onClick={() => navigateTo('contact')}
              className={`hover:text-[#C5A059] transition-colors py-2 relative after:absolute after:bottom-0 after:left-0 after:right-0 after:h-[1px] after:bg-[#C5A059] after:transition-all ${currentPage === 'contact' ? 'text-[#C5A059] after:scale-x-100' : 'after:scale-x-0 hover:after:scale-x-100'}`}
            >
              Contact
            </button>
          </nav>

          {/* Action Icons */}
          <div className="flex items-center gap-4">
            {/* Search Toggle */}
            <div className="relative">
              {isSearchOpen ? (
                <div className="flex items-center bg-white border border-[#C5A059] rounded-full px-3 py-1 shadow-sm transition-all">
                  <Search className="w-4 h-4 text-[#C5A059] mr-2" />
                  <input
                    type="text"
                    placeholder="Search diaries..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    onKeyDown={(e) => { if (e.key === 'Enter') { navigateTo('shop'); setIsSearchOpen(false); }}}
                    autoFocus
                    className="text-xs bg-transparent outline-none w-32 md:w-48 text-[#292524]"
                  />
                  <button onClick={() => setIsSearchOpen(false)} className="text-gray-400 hover:text-gray-600 ml-1">
                    <X className="w-3.5 h-3.5" />
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => setIsSearchOpen(true)}
                  className="p-2 text-[#292524] hover:text-[#C5A059] transition-colors"
                  aria-label="Search"
                >
                  <Search className="w-5 h-5" />
                </button>
              )}
            </div>

            {/* Wishlist Icon */}
            <button
              onClick={() => setIsWishlistOpen(true)}
              className="p-2 text-[#292524] hover:text-[#C5A059] transition-colors relative"
              aria-label="Wishlist"
            >
              <Heart className="w-5 h-5" />
              {wishlist.length > 0 && (
                <span className="absolute top-1 right-1 w-4 h-4 bg-[#C5A059] text-white text-[10px] font-bold rounded-full flex items-center justify-center">
                  {wishlist.length}
                </span>
              )}
            </button>

            {/* Shopping Bag */}
            <button
              onClick={() => setIsCartOpen(true)}
              className="flex items-center gap-2 bg-[#1C1917] text-[#FAF7F2] px-4 py-2.5 rounded-full hover:bg-[#C5A059] hover:text-[#1C1917] transition-all duration-300 shadow-sm"
              aria-label="Shopping Bag"
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="text-xs font-sans font-semibold tracking-wider">
                {cartItemCount}
              </span>
            </button>
          </div>

        </div>
      </header>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden flex">
          <div className="bg-[#FAF7F2] w-4/5 max-w-sm h-full shadow-2xl flex flex-col p-6 animate-in slide-in-from-left duration-300">
            <div className="flex items-center justify-between pb-6 border-b border-[#E4D9C8]">
              <div className="flex flex-col">
                <h2 className="font-cinzel text-xl font-bold tracking-luxury text-[#1C1917]">ZISHAN</h2>
                <span className="text-[9px] font-sans tracking-widest text-[#C5A059]">Chronicle Your Legacy</span>
              </div>
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="p-2 text-gray-500 hover:text-black"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            <nav className="flex flex-col gap-6 pt-8 font-sans text-sm tracking-widest font-medium uppercase">
              <button
                onClick={() => { navigateTo('home'); setMobileMenuOpen(false); }}
                className={`text-left py-2 border-b border-[#F5EFE6] ${currentPage === 'home' ? 'text-[#C5A059] font-bold' : 'text-[#292524]'}`}
              >
                Home
              </button>
              <button
                onClick={() => { navigateTo('shop'); setMobileMenuOpen(false); }}
                className={`text-left py-2 border-b border-[#F5EFE6] ${currentPage === 'shop' ? 'text-[#C5A059] font-bold' : 'text-[#292524]'}`}
              >
                Collections & Shop
              </button>
              <button
                onClick={() => { navigateTo('about'); setMobileMenuOpen(false); }}
                className={`text-left py-2 border-b border-[#F5EFE6] ${currentPage === 'about' ? 'text-[#C5A059] font-bold' : 'text-[#292524]'}`}
              >
                Our Story
              </button>
              <button
                onClick={() => { navigateTo('contact'); setMobileMenuOpen(false); }}
                className={`text-left py-2 border-b border-[#F5EFE6] ${currentPage === 'contact' ? 'text-[#C5A059] font-bold' : 'text-[#292524]'}`}
              >
                Contact Us
              </button>
            </nav>

            <div className="mt-auto pt-6 border-t border-[#E4D9C8] flex flex-col gap-3 text-xs text-[#5F5650]">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-[#C5A059]" />
                <span>concierge@zishandiaries.com</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-[#C5A059]" />
                <span>+44 (0) 20 7946 0912</span>
              </div>
            </div>
          </div>
          <div className="flex-1" onClick={() => setMobileMenuOpen(false)}></div>
        </div>
      )}
    </>
  );
};
