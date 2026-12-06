import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { supabase } from '../lib/supabase';
import { loadStripe } from '@stripe/stripe-js';
import { CreditCard, ShieldCheck, Lock, Sparkles, X, CheckCircle2 } from 'lucide-react';

const stripePromise = loadStripe(import.meta.env.VITE_STRIPE_PUBLISHABLE_KEY || 'pk_test_placeholder');

export const CheckoutModal = ({ isOpen, onClose }) => {
  const { cart, cartTotal, triggerConfetti, showToast } = useShop();
  const [step, setStep] = useState('shipping'); // 'shipping', 'payment', 'success'
  const [shippingInfo, setShippingInfo] = useState({
    fullName: '',
    email: '',
    address: '',
    city: '',
    country: '',
    postalCode: ''
  });
  const [isProcessing, setIsProcessing] = useState(false);

  if (!isOpen) return null;

  const handleShippingSubmit = (e) => {
    e.preventDefault();
    setStep('payment');
  };

  const handleStripeCheckout = async () => {
    setIsProcessing(true);

    try {
      // 1. In a real app, you would call your backend to create a Stripe PaymentIntent
      // 2. Here we simulate the payment success

      // 3. Record the order in Supabase for the Admin Panel
      const orderId = `ORD-${Math.floor(100000 + Math.random() * 900000)}`;
      const { error } = await supabase.from('orders').insert([
        {
          id: orderId,
          full_name: shippingInfo.fullName,
          total_amount: cartTotal,
          status: 'Completed',
          shipping_address: `${shippingInfo.address}, ${shippingInfo.city}, ${shippingInfo.country} ${shippingInfo.postalCode}`,
          created_at: new Date().toISOString()
        }
      ]);

      if (error) {
        console.error("Error saving order to Supabase:", error.message);
        // We continue anyway for demo purposes, but show a warning in console
      }

      // Simulate network delay for Stripe processing
      setTimeout(() => {
        setIsProcessing(false);
        setStep('success');
        triggerConfetti();
        showToast("Order placed successfully via Stripe secure payment.");
      }, 1500);

    } catch (err) {
      console.error("Payment flow error:", err);
      setIsProcessing(false);
      showToast("Payment processing encountered an issue.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white max-w-2xl w-full rounded-3xl shadow-2xl overflow-hidden relative animate-in zoom-in-95" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-black z-10">
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="bg-[#151312] text-[#FAF7F2] p-8 text-center relative">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-1">Secure Checkout</span>
          <h2 className="font-serif text-2xl sm:text-3xl font-normal">Zishan Diaries Concierge</h2>
        </div>

        <div className="p-8">
          {step === 'shipping' && (
            <form onSubmit={handleShippingSubmit} className="space-y-4">
              <h3 className="font-serif text-xl font-medium text-[#151312] mb-4">1. Shipping Destination</h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292524] mb-1">Full Name</label>
                  <input
                    type="text"
                    required
                    placeholder="Lord Sterling"
                    value={shippingInfo.fullName}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, fullName: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292524] mb-1">Email Address</label>
                  <input
                    type="email"
                    required
                    placeholder="sterling@london.co.uk"
                    value={shippingInfo.email}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, email: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold uppercase tracking-wider text-[#292524] mb-1">Street Address</label>
                <input
                  type="text"
                  required
                  placeholder="Mayfair House, 12 Burlington Gardens"
                  value={shippingInfo.address}
                  onChange={(e) => setShippingInfo({ ...shippingInfo, address: e.target.value })}
                  className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                />
              </div>

              <div className="grid grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292524] mb-1">City</label>
                  <input
                    type="text"
                    required
                    placeholder="London"
                    value={shippingInfo.city}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, city: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292524] mb-1">Country</label>
                  <input
                    type="text"
                    required
                    placeholder="United Kingdom"
                    value={shippingInfo.country}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, country: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292524] mb-1">Postal Code</label>
                  <input
                    type="text"
                    required
                    placeholder="W1S 1DX"
                    value={shippingInfo.postalCode}
                    onChange={(e) => setShippingInfo({ ...shippingInfo, postalCode: e.target.value })}
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-4 bg-[#151312] text-[#FAF7F2] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all shadow-lg mt-6"
              >
                Proceed to Stripe Payment (${cartTotal.toFixed(2)}) &rarr;
              </button>
            </form>
          )}

          {step === 'payment' && (
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="font-serif text-xl font-medium text-[#151312]">2. Stripe Secure Payment</h3>
                <span className="text-xs text-[#C5A059] font-bold flex items-center gap-1">
                  <Lock className="w-3.5 h-3.5" /> 256-bit Encrypted
                </span>
              </div>

              <div className="bg-[#FAF7F2] p-6 rounded-2xl border border-[#E4D9C8] space-y-4">
                <div className="flex justify-between text-xs text-[#5F5650]">
                  <span>Order Total:</span>
                  <span className="font-bold text-[#151312] text-sm">${cartTotal.toFixed(2)}</span>
                </div>
                <div className="flex justify-between text-xs text-[#5F5650]">
                  <span>Destination:</span>
                  <span className="font-medium text-[#151312]">{shippingInfo.city}, {shippingInfo.country}</span>
                </div>
              </div>

              {/* Simulated Stripe Elements Box */}
              <div className="p-6 bg-white border border-[#C5A059] rounded-2xl shadow-sm space-y-4">
                <div className="flex items-center justify-between text-xs font-bold text-[#151312]">
                  <span>Credit / Debit Card (Stripe)</span>
                  <CreditCard className="w-5 h-5 text-[#C5A059]" />
                </div>
                <div className="p-3 bg-[#FAF7F2] rounded-xl border border-gray-200 text-xs text-gray-500 flex items-center justify-between">
                  <span>•••• •••• •••• 4242</span>
                  <span>MM/YY CVC</span>
                </div>
                <p className="text-[10px] text-gray-400">Test Mode Active &bull; Secure Stripe Gateway Integration</p>
              </div>

              <div className="flex gap-4">
                <button
                  onClick={() => setStep('shipping')}
                  className="px-6 py-3 border border-[#E4D9C8] text-xs font-bold rounded-full hover:bg-gray-50"
                >
                  &larr; Back
                </button>
                <button
                  onClick={handleStripeCheckout}
                  disabled={isProcessing}
                  className="flex-1 py-4 bg-[#C5A059] text-[#151312] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#A68238] hover:text-white transition-all shadow-gold-glow flex items-center justify-center gap-2"
                >
                  {isProcessing ? 'Processing Payment...' : `Pay $${cartTotal.toFixed(2)} via Stripe`}
                </button>
              </div>
            </div>
          )}

          {step === 'success' && (
            <div className="text-center py-8 space-y-4">
              <CheckCircle2 className="w-16 h-16 text-emerald-600 mx-auto animate-bounce" />
              <h3 className="font-serif text-3xl font-medium text-[#151312]">Legacy Chronicle Confirmed</h3>
              <p className="text-sm text-[#5F5650] max-w-md mx-auto font-light">
                Thank you, <strong className="text-[#151312]">{shippingInfo.fullName}</strong>. Your order has been securely processed via Stripe. A confirmation email has been dispatched to <strong className="text-[#151312]">{shippingInfo.email}</strong>.
              </p>
              <div className="pt-6">
                <button
                  onClick={onClose}
                  className="px-8 py-3 bg-[#151312] text-[#FAF7F2] text-xs font-bold uppercase tracking-widest rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all"
                >
                  Return to Zishan Diaries
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
