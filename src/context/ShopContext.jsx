import React, { createContext, useContext, useState, useEffect } from 'react';
import confetti from 'canvas-confetti';

const ShopContext = createContext();

export const ShopProvider = ({ children }) => {
  const [currentPage, setCurrentPage] = useState('home'); // 'home', 'shop', 'product', 'about', 'contact'
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All Collections');
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState(false);
  const [isQuickViewOpen, setIsQuickViewOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMessage, setToastMessage] = useState(null);

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('zishan_cart');
    if (savedCart) {
      try { setCart(JSON.parse(savedCart)); } catch (e) { console.error(e); }
    }
    const savedWishlist = localStorage.getItem('zishan_wishlist');
    if (savedWishlist) {
      try { setWishlist(JSON.parse(savedWishlist)); } catch (e) { console.error(e); }
    }
  }, []);

  // Save cart to localStorage
  useEffect(() => {
    localStorage.setItem('zishan_cart', JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem('zishan_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  const showToast = (message) => {
    setToastMessage(message);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  };

  const addToCart = (product, selectedColor, selectedSize, quantity = 1, customText = '') => {
    const cartItemId = `${product.id}-${selectedColor?.name || 'default'}-${selectedSize?.name || 'default'}-${customText}`;

    setCart(prevCart => {
      const existingIndex = prevCart.findIndex(item => item.cartItemId === cartItemId);
      if (existingIndex > -1) {
        const newCart = [...prevCart];
        newCart[existingIndex].quantity += quantity;
        return newCart;
      } else {
        const basePrice = product.price + (selectedSize?.priceModifier || 0);
        return [...prevCart, {
          ...product,
          cartItemId,
          selectedColor: selectedColor || product.colors?.[0],
          selectedSize: selectedSize || product.sizes?.[0],
          unitPrice: basePrice,
          quantity,
          customText
        }];
      }
    });

    showToast(`Added "${product.name}" to your shopping bag.`);
    setIsCartOpen(true);
  };

  const removeFromCart = (cartItemId) => {
    setCart(prev => prev.filter(item => item.cartItemId !== cartItemId));
    showToast("Item removed from bag.");
  };

  const updateQuantity = (cartItemId, delta) => {
    setCart(prev => prev.map(item => {
      if (item.cartItemId === cartItemId) {
        const newQty = item.quantity + delta;
        return newQty > 0 ? { ...item, quantity: newQty } : null;
      }
      return item;
    }).filter(Boolean));
  };

  const toggleWishlist = (product) => {
    setWishlist(prev => {
      const exists = prev.some(item => item.id === product.id);
      if (exists) {
        showToast(`Removed "${product.name}" from wishlist.`);
        return prev.filter(item => item.id !== product.id);
      } else {
        showToast(`Added "${product.name}" to your wishlist.`);
        return [...prev, product];
      }
    });
  };

  const isInWishlist = (productId) => {
    return wishlist.some(item => item.id === productId);
  };

  const cartTotal = cart.reduce((sum, item) => sum + (item.unitPrice * item.quantity), 0);
  const cartItemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const navigateTo = (page, product = null) => {
    if (product) {
      setSelectedProduct(product);
    }
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openQuickView = (product) => {
    setQuickViewProduct(product);
    setIsQuickViewOpen(true);
  };

  const triggerConfetti = () => {
    confetti({
      particleCount: 120,
      spread: 70,
      origin: { y: 0.6 },
      colors: ['#C5A059', '#FAF7F2', '#292524', '#D4AF37']
    });
  };

  return (
    <ShopContext.Provider value={{
      currentPage, navigateTo,
      selectedProduct, setSelectedProduct,
      selectedCategory, setSelectedCategory,
      cart, addToCart, removeFromCart, updateQuantity,
      isCartOpen, setIsCartOpen, cartTotal, cartItemCount,
      wishlist, toggleWishlist, isInWishlist, isWishlistOpen, setIsWishlistOpen,
      isQuickViewOpen, setIsQuickViewOpen, quickViewProduct, openQuickView,
      searchQuery, setSearchQuery,
      toastMessage, showToast,
      triggerConfetti
    }}>
      {children}
    </ShopContext.Provider>
  );
};

export const useShop = () => useContext(ShopContext);
