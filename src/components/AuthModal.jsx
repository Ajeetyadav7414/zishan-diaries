import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { supabase } from '../lib/supabase';
import { Lock, Mail, User, Sparkles, X, ArrowRight } from 'lucide-react';

export const AuthModal = ({ isOpen, onClose }) => {
  const { showToast } = useShop();
  const [isLogin, setIsLogin] = useState(true);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);

  if (!isOpen) return null;

  const handleAuth = async (e) => {
    e.preventDefault();
    setLoading(true);

    try {
      if (isLogin) {
        const { error } = await supabase.auth.signInWithPassword({ email, password });
        if (error) throw error;
        showToast("Welcome back to Zishan Diaries.");
      } else {
        const { error } = await supabase.auth.signUp({
          email,
          password,
          options: { data: { full_name: name } }
        });
        if (error) throw error;
        showToast("Account created successfully. Please check your email to verify.");
      }
      onClose();
    } catch (err) {
      showToast(err.message || "Authentication failed. Check Supabase keys.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-white max-w-md w-full rounded-3xl p-8 shadow-2xl relative animate-in zoom-in-95" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-gray-400 hover:text-black">
          <X className="w-5 h-5" />
        </button>

        <div className="text-center mb-8">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-2">Member Portal</span>
          <h2 className="font-serif text-3xl font-normal text-[#151312]">
            {isLogin ? 'Sign In to Your Account' : 'Join the Inner Circle'}
          </h2>
        </div>

        <form onSubmit={handleAuth} className="space-y-4">
          {!isLogin && (
            <div>
              <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#292524] mb-1">Full Name</label>
              <div className="relative">
                <User className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Lord Alistair"
                  className="w-full pl-10 pr-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
                />
              </div>
            </div>
          )}

          <div>
            <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#292524] mb-1">Email Address</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="connoisseur@zishan.com"
                className="w-full pl-10 pr-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#292524] mb-1">Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-[#C5A059] absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full pl-10 pr-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-xs outline-none focus:border-[#C5A059]"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-4 bg-[#151312] text-[#FAF7F2] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all shadow-lg flex items-center justify-center gap-2 mt-6"
          >
            {loading ? 'Processing...' : (isLogin ? 'Sign In' : 'Create Account')}
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        <div className="text-center mt-6 pt-6 border-t border-[#E4D9C8]">
          <button
            onClick={() => setIsLogin(!isLogin)}
            className="text-xs text-[#5F5650] hover:text-[#C5A059] transition-colors"
          >
            {isLogin ? "Don't have an account? <strong className='text-[#C5A059]'>Sign Up</strong>" : "Already a member? <strong className='text-[#C5A059]'>Sign In</strong>"}
          </button>
        </div>
      </div>
    </div>
  );
};
