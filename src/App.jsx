import React, { useState, useEffect } from 'react';
import { ShopProvider, useShop } from './context/ShopContext';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { Home } from './components/Home';
import { Shop } from './components/Shop';
import { ProductDetail } from './components/ProductDetail';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { AuthModal } from './components/AuthModal';
import { CheckoutModal } from './components/CheckoutModal';
import { AdminModal } from './components/AdminModal';
import { ShoppingBag, X, Heart, Eye, Plus, Minus, Truck, ShieldCheck, Sparkles, User } from 'lucide-react';

const AppContent = () => {
  const {
    currentPage,
    cart, isCartOpen, setIsCartOpen, cartTotal, cartItemCount, removeFromCart, updateQuantity,
    wishlist, isWishlistOpen, setIsWishlistOpen, toggleWishlist, isInWishlist,
    isQuickViewOpen, setIsQuickViewOpen, quickViewProduct,
    toastMessage, triggerConfetti,
    navigateTo
  } = useShop();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false);
  const [isCheckoutModalOpen, setIsCheckoutModalOpen] = useState(false);
  const [isAdminModalOpen, setIsAdminModalOpen] = useState(false);

  // Render the right page
  const renderPage = () => {
    switch (currentPage) {
      case 'home': return <Home />;
      case 'shop': return <Shop />;
      case 'product': return <ProductDetail />;
      case 'about': return <About />;
      case 'contact': return <Contact />;
      default: return <Home />;
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] overflow-x-hidden">
      {/* Navbar - passing auth toggle */}
      <Navbar
        mobileMenuOpen={mobileMenuOpen}
        setMobileMenuOpen={setMobileMenuOpen}
        onOpenAuth={() => setIsAuthModalOpen(true)}
      />

      {/* Main Content */}
      <main className="pt-20 lg:pt-0">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer onOpenAdmin={() => setIsAdminModalOpen(true)} />

      {/* Modals */}
      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} />
      <CheckoutModal isOpen={isCheckoutModalOpen} onClose={() => setIsCheckoutModalOpen(false)} />
      <AdminModal isOpen={isAdminModalOpen} onClose={() => setIsAdminModalOpen(false)} />

      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-6 right-6 z-50 animate-in slide-in-from-right duration-300">
          <div className="bg-[#151312] text-[#FAF7F2] px-6 py-3.5 rounded-full flex items-center gap-3 shadow-2xl border border-[#C5A059]/30">
            <Sparkles className="w-4 h-4 text-[#C5A059]" />
            <span className="text-xs font-sans font-medium">{toastMessage}</span>
          </div>
        </div>
      )}

      {/* Cart Sidebar */}
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end lg:justify-end" onClick={() => setIsCartOpen(false)}>
          <div className="bg-white w-full lg:w-96 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#E4D9C8] flex items-center justify-between">
              <h2 className="font-serif text-xl font-medium text-[#151312]">Your Shopping Bag</h2>
              <button onClick={() => setIsCartOpen(false)} className="p-2 text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {cart.length === 0 ? (
                <div className="text-center py-16 text-[#5F5650] font-light">
                  <ShoppingBag className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-sm">Your bag is empty.</p>
                  <button onClick={() => { setIsCartOpen(false); navigateTo('shop'); }} className="mt-4 text-xs font-sans font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#151312]">
                    Continue Shopping &rarr;
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {cart.map(item => (
                    <div key={item.cartItemId} className="flex gap-4">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F0ECE6] flex-shrink-0">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between gap-2">
                          <h3 className="font-serif text-sm font-medium text-[#151312] line-clamp-1">{item.name}</h3>
                          <button onClick={() => removeFromCart(item.cartItemId)} className="p-1 text-gray-400 hover:text-red-500">
                            <X className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-xs text-[#5F5650] mt-1">{item.selectedColor?.name} &bull; {item.selectedSize?.name}</p>
                        {item.customText && <p className="text-[10px] text-[#C5A059] font-sans uppercase tracking-wider mt-1">Monogram: {item.customText}</p>}

                        <div className="flex items-center justify-between mt-2">
                          <div className="flex items-center border border-[#E4D9C8] rounded-full bg-[#FAF7F2]">
                            <button onClick={() => updateQuantity(item.cartItemId, -1)} className="px-2.5 py-1.5 text-xs font-bold text-[#292524]">-</button>
                            <span className="w-8 text-center text-xs font-bold">{item.quantity}</span>
                            <button onClick={() => updateQuantity(item.cartItemId, 1)} className="px-2.5 py-1.5 text-xs font-bold text-[#292524]">+</button>
                          </div>
                          <span className="font-serif font-bold text-[#151312]">${(item.unitPrice * item.quantity).toFixed(2)}</span>
                        </div>
                      </div>
                    </div>
                  ))}

                  {/* Cart Summary */}
                  <div className="border-t border-[#E4D9C8] pt-6 space-y-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5F5650]">Subtotal ({cartItemCount} items)</span>
                      <span className="font-bold text-[#151312]">${cartTotal.toFixed(2)}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-[#5F5650]">Shipping</span>
                      <span className="font-bold text-[#151312]">{cartTotal >= 100 ? 'Free' : 'Calculated at Checkout'}</span>
                    </div>
                    <div className="flex justify-between text-lg font-bold text-[#151312] border-t border-[#E4D9C8] pt-4">
                      <span>Total</span>
                      <span>${cartTotal.toFixed(2)}</span>
                    </div>

                    <div className="flex items-center justify-between text-xs text-[#5F5650] mb-4">
                      <div className="flex items-center gap-1.5">
                        <Truck className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>Free express over $100</span>
                      </div>
                      <div className="flex items-center gap-1.5">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C5A059]" />
                        <span>30-day returns</span>
                      </div>
                    </div>

                    <button
                      onClick={() => { setIsCartOpen(false); setIsCheckoutModalOpen(true); }}
                      className="w-full py-4 bg-[#151312] text-[#FAF7F2] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all shadow-lg flex items-center justify-center gap-2"
                    >
                      Proceed to Checkout
                      <Sparkles className="w-4 h-4" />
                    </button>

                    <button onClick={() => { setIsCartOpen(false); navigateTo('shop'); }} className="w-full py-3 text-xs font-sans font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#151312] transition-colors">
                      Continue Shopping
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Wishlist Sidebar */}
      {isWishlistOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" onClick={() => setIsWishlistOpen(false)}>
          <div className="bg-white w-full lg:w-80 h-full shadow-2xl flex flex-col animate-in slide-in-from-right duration-300" onClick={(e) => e.stopPropagation()}>
            <div className="p-6 border-b border-[#E4D9C8] flex items-center justify-between">
              <h2 className="font-serif text-xl font-medium text-[#151312]">Your Wishlist</h2>
              <button onClick={() => setIsWishlistOpen(false)} className="p-2 text-gray-400 hover:text-black">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {wishlist.length === 0 ? (
                <div className="text-center py-16 text-[#5F5650] font-light">
                  <Heart className="w-12 h-12 mx-auto mb-4 text-gray-300" />
                  <p className="text-sm">Your wishlist is empty.</p>
                  <button onClick={() => { setIsWishlistOpen(false); navigateTo('shop'); }} className="mt-4 text-xs font-sans font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#151312]">
                    Discover Masterpieces &rarr;
                  </button>
                </div>
              ) : (
                <div className="space-y-6">
                  {wishlist.map(item => (
                    <div key={item.id} className="flex gap-4 group">
                      <div className="w-20 h-20 rounded-lg overflow-hidden bg-[#F0ECE6] flex-shrink-0 relative">
                        <img src={item.images[0]} alt={item.name} className="w-full h-full object-cover" />
                        <button
                          onClick={() => toggleWishlist(item)}
                          className="absolute top-1 right-1 p-1.5 bg-white/90 rounded-full opacity-0 group-hover:opacity-100 transition-opacity text-[#C5A059]"
                        >
                          <Heart className="w-3.5 h-3.5 fill-current" />
                        </button>
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-serif text-sm font-medium text-[#151312] line-clamp-1">{item.name}</h3>
                        <p className="text-xs text-[#5F5650] mt-1">${item.price.toFixed(2)}</p>
                        <button
                          onClick={() => navigateTo('product', item)}
                          className="mt-3 text-xs font-sans font-bold uppercase tracking-widest text-[#C5A059] hover:text-[#151312] flex items-center gap-1"
                        >
                          View Details &rarr;
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Quick View Modal */}
      {isQuickViewOpen && quickViewProduct && (
        <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={() => setIsQuickViewOpen(false)}>
          <div className="bg-white max-w-4xl w-full max-h-[90vh] overflow-y-auto rounded-3xl shadow-2xl animate-in zoom-in-95 duration-200" onClick={(e) => e.stopPropagation()}>
            <div className="grid grid-cols-1 lg:grid-cols-2 p-6 lg:p-10 gap-8">
              {/* Image Gallery */}
              <div className="relative h-[350px] rounded-2xl overflow-hidden bg-[#F0ECE6]">
                <img src={quickViewProduct.images[0]} alt={quickViewProduct.name} className="w-full h-full object-cover" />
                <button onClick={() => setIsQuickViewOpen(false)} className="absolute top-3 right-3 p-2 bg-white/90 rounded-full shadow hover:bg-white transition-colors">
                  <X className="w-5 h-5 text-[#151312]" />
                </button>
                <button
                  onClick={() => toggleWishlist(quickViewProduct)}
                  className={`absolute top-3 left-3 p-2 rounded-full shadow transition-colors ${isInWishlist(quickViewProduct.id) ? 'bg-[#C5A059] text-white' : 'bg-white/90 text-[#151312] hover:bg-[#C5A059] hover:text-white'}`}
                >
                  <Heart className="w-5 h-5" />
                </button>
              </div>

              {/* Details */}
              <div className="flex flex-col justify-center">
                <h3 className="font-serif text-2xl sm:text-3xl font-normal text-[#151312] mb-2">{quickViewProduct.name}</h3>
                <p className="text-xs text-[#5F5650] mb-4">{quickViewProduct.tagline}</p>
                <div className="flex items-baseline gap-3 mb-6">
                  <span className="font-serif text-2xl font-bold text-[#151312]">${quickViewProduct.price.toFixed(2)}</span>
                </div>

                <button
                  onClick={() => { setIsQuickViewOpen(false); navigateTo('product', quickViewProduct); }}
                  className="w-full sm:w-auto py-4 bg-[#151312] text-[#FAF7F2] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  Configure & Add to Bag
                  <Eye className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const App = () => {
  return (
    <ShopProvider>
      <AppContent />
    </ShopProvider>
  );
};

export default App;
