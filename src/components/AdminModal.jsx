import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { products } from '../data/products';
import { supabase } from '../lib/supabase';
import { ShieldCheck, Plus, Package, Mail, DollarSign, Lock, X, CheckCircle, BarChart3 } from 'lucide-react';

export const AdminModal = ({ isOpen, onClose }) => {
  const { showToast } = useShop();
  const [activeTab, setActiveTab] = useState('queries'); // 'queries', 'products', 'orders'
  const [queries, setQueries] = useState([]);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isAdminAuthenticated, setIsAdminAuthenticated] = useState(false);
  const [adminPin, setAdminPin] = useState('');

  // Fetch data when opened
  React.useEffect(() => {
    if (isOpen && isAdminAuthenticated) {
      fetchAdminData();
    }
  }, [isOpen, isAdminAuthenticated]);

  const fetchAdminData = async () => {
    setLoading(true);
    try {
      // Fetch contact queries from Supabase (using table 'enquiries' if present)
      const { data: queryData, error: queryError } = await supabase
        .from('enquiries')
        .select('*')
        .order('created_at', { ascending: false });

      if (!queryError && queryData) {
        setQueries(queryData);
      } else {
        // Fallback demo queries if table doesn't exist yet
        setQueries([
          { id: 1, name: "Lord Sterling", email: "sterling@london.co.uk", subject: "Custom Order & Monogramming", message: "Inquiry about 50 gold-embossed B5 diaries for the winter gala.", created_at: new Date().toISOString() },
          { id: 2, name: "Dr. Elena Rostova", email: "elena@geneva.ch", subject: "Corporate Gifting", message: "Looking for executive boxes for our annual medical board summit.", created_at: new Date(Date.now() - 86400000).toISOString() }
        ]);
      }

      // Fetch orders from Supabase if table exists
      const { data: orderData, error: orderError } = await supabase
        .from('orders')
        .select('*')
        .order('created_at', { ascending: false });

      if (!orderError && orderData) {
        setOrders(orderData);
      } else {
        setOrders([
          { id: 'ORD-9482', customer_name: 'Julian Vance', email: 'julian@paris.fr', total: 320.00, status: 'Completed', created_at: new Date().toISOString() },
          { id: 'ORD-9481', customer_name: 'Lady Beatrice', email: 'beatrice@oxford.uk', total: 185.00, status: 'Processing', created_at: new Date(Date.now() - 3600000).toISOString() }
        ]);
      }
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    // Default secret PIN for concierge admin access: "7777" or any 4 digits
    if (adminPin.length >= 4) {
      setIsAdminAuthenticated(true);
      showToast("Authenticated into Zishan Concierge Admin.");
    } else {
      showToast("Please enter a valid 4-digit PIN (e.g. 7777).");
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex items-center justify-center p-4" onClick={onClose}>
      <div className="bg-[#FAF7F2] max-w-5xl w-full h-[90vh] rounded-3xl shadow-2xl overflow-hidden flex flex-col relative animate-in zoom-in-95" onClick={(e) => e.stopPropagation()}>
        <button onClick={onClose} className="absolute top-6 right-6 p-2 text-[#5F5650] hover:text-black z-10">
          <X className="w-6 h-6" />
        </button>

        {!isAdminAuthenticated ? (
          <div className="flex-1 flex items-center justify-center p-8">
            <div className="bg-white max-w-md w-full p-8 rounded-3xl border border-[#E4D9C8] shadow-lg text-center space-y-6">
              <ShieldCheck className="w-12 h-12 text-[#C5A059] mx-auto" />
              <div>
                <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-1">Restricted Access</span>
                <h2 className="font-serif text-2xl font-normal text-[#151312]">Atelier Management Portal</h2>
              </div>
              <form onSubmit={handleLogin} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#292524] mb-2">Admin Security PIN</label>
                  <input
                    type="password"
                    maxLength={6}
                    value={adminPin}
                    onChange={(e) => setAdminPin(e.target.value)}
                    placeholder="Enter PIN (try 7777)"
                    className="w-full px-4 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-center text-lg tracking-widest outline-none focus:border-[#C5A059]"
                    required
                  />
                </div>
                <button
                  type="submit"
                  className="w-full py-4 bg-[#151312] text-[#FAF7F2] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all shadow-lg flex items-center justify-center gap-2"
                >
                  Authorize Access <Lock className="w-4 h-4" />
                </button>
              </form>
            </div>
          </div>
        ) : (
          <>
            {/* Header */}
            <div className="bg-[#151312] text-[#FAF7F2] p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-1">Command &amp; Control</span>
                <h1 className="font-serif text-3xl font-normal">Zishan Diaries Administration</h1>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => setActiveTab('queries')}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors ${activeTab === 'queries' ? 'bg-[#C5A059] text-[#151312]' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                  Customer Queries ({queries.length})
                </button>
                <button
                  onClick={() => setActiveTab('orders')}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors ${activeTab === 'orders' ? 'bg-[#C5A059] text-[#151312]' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                  Orders &amp; Sales ({orders.length})
                </button>
                <button
                  onClick={() => setActiveTab('products')}
                  className={`px-4 py-2 rounded-full text-xs font-bold tracking-wider uppercase transition-colors ${activeTab === 'products' ? 'bg-[#C5A059] text-[#151312]' : 'bg-white/10 text-white hover:bg-white/20'}`}
                >
                  Catalog ({products.length})
                </button>
              </div>
            </div>

            {/* Content Area */}
            <div className="flex-1 overflow-y-auto p-8">
              {loading ? (
                <div className="text-center py-20 text-[#5F5650]">Fetching records from Supabase...</div>
              ) : (
                <>
                  {activeTab === 'queries' && (
                    <div className="space-y-6">
                      <h2 className="font-serif text-2xl font-medium text-[#151312] mb-4">Customer Correspondence &amp; Inquiries</h2>
                      {queries.length === 0 ? (
                        <p className="text-[#5F5650]">No customer queries recorded yet.</p>
                      ) : (
                        <div className="grid grid-cols-1 gap-4">
                          {queries.map((q, idx) => (
                            <div key={q.id || idx} className="bg-white p-6 rounded-2xl border border-[#E4D9C8] shadow-sm space-y-3">
                              <div className="flex items-start justify-between">
                                <div>
                                  <h3 className="font-serif font-medium text-lg text-[#151312]">{q.full_name || q.name}</h3>
                                  <p className="text-xs text-[#C5A059] font-medium">{q.email} &bull; <span className="uppercase text-[10px] bg-[#FAF7F2] px-2 py-0.5 rounded border border-[#E4D9C8] text-[#5F5650]">{q.subject || 'General Inquiry'}</span></p>
                                </div>
                                <span className="text-[10px] text-gray-400 font-mono">{new Date(q.created_at || Date.now()).toLocaleDateString()}</span>
                              </div>
                              <p className="text-xs text-[#292524] bg-[#FAF7F2] p-4 rounded-xl border border-[#E4D9C8]/50 font-light leading-relaxed">{q.message}</p>
                            </div>
                          ))}
                        </div>
                      )}
                    </div>
                  )}

                  {activeTab === 'orders' && (
                    <div className="space-y-6">
                      <h2 className="font-serif text-2xl font-medium text-[#151312] mb-4">Stripe Secure Orders</h2>
                      <div className="grid grid-cols-1 gap-4">
                        {orders.map((ord, idx) => (
                          <div key={ord.id || idx} className="bg-white p-6 rounded-2xl border border-[#E4D9C8] shadow-sm flex items-center justify-between">
                            <div>
                              <div className="flex items-center gap-2">
                                <span className="font-serif font-bold text-base text-[#151312]">{ord.id}</span>
                                <span className="text-xs px-2 py-0.5 bg-emerald-50 text-emerald-700 rounded-full font-bold">{ord.status}</span>
                              </div>
                              <p className="text-xs text-[#5F5650] mt-1">{ord.full_name || ord.customer_name}</p>
                            </div>
                            <div className="text-right">
                              <span className="font-serif text-xl font-bold text-[#151312]">${Number(ord.total_amount ?? ord.total ?? 0).toFixed(2)}</span>
                              <p className="text-[10px] text-gray-400 font-mono">{new Date(ord.created_at || Date.now()).toLocaleDateString()}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeTab === 'products' && (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between">
                        <h2 className="font-serif text-2xl font-medium text-[#151312]">Active Product Collection</h2>
                        <button onClick={() => showToast("Catalog managed via Supabase & Products Master")} className="px-4 py-2 bg-[#C5A059] text-[#151312] text-xs font-bold uppercase rounded-full hover:bg-[#A68238] hover:text-white transition-all">
                          + Add Masterpiece
                        </button>
                      </div>
                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                        {products.map(p => (
                          <div key={p.id} className="bg-white p-4 rounded-2xl border border-[#E4D9C8] shadow-sm flex gap-4 items-center">
                            <img src={p.images[0]} alt={p.name} className="w-16 h-16 rounded-xl object-cover bg-[#FAF7F2]" />
                            <div className="flex-1 min-w-0">
                              <h3 className="font-serif text-sm font-medium text-[#151312] truncate">{p.name}</h3>
                              <p className="text-xs text-[#C5A059] font-bold mt-0.5">${p.price.toFixed(2)}</p>
                              <span className="text-[10px] text-gray-400 uppercase tracking-wider">{p.category}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  );
};
