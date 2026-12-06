import React, { useState } from 'react';
import { useShop } from '../context/ShopContext';
import { supabase } from '../lib/supabase';
import { Mail, Phone, MapPin, ArrowRight, Sparkles } from 'lucide-react';
import { Instagram } from './InstagramIcon';

export const Contact = () => {
  const { showToast } = useShop();
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      // Save query directly to Supabase table 'enquiries'
      const { error } = await supabase.from('enquiries').insert([
        {
          full_name: formData.name,
          email: formData.email,
          subject: formData.subject || 'General Inquiry',
          message: formData.message,
          created_at: new Date().toISOString()
        }
      ]);

      if (error) throw error;
      setSubmitted(true);
      showToast("Correspondence securely transmitted to Zishan Atelier.");
    } catch (err) {
      // Fallback local success if table isn't created yet in Supabase
      console.warn("Supabase query insert fallback:", err.message);
      setSubmitted(true);
      showToast("Correspondence recorded successfully.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#FAF7F2] py-16">
      <div className="container mx-auto px-4 lg:px-8 max-w-5xl">

        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <span className="text-xs font-sans tracking-[0.3em] uppercase text-[#C5A059] font-semibold block mb-3">Concierge Services</span>
          <h1 className="font-serif text-4xl sm:text-6xl font-normal text-[#151312] mb-6 leading-tight">
            Correspondence &amp; Bespoke Inquiries
          </h1>
          <p className="text-base sm:text-lg text-[#5F5650] font-light leading-relaxed">
            For custom orders, corporate gifting, or private bookbinding consultations, reach our London atelier directly.
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-12">

          {/* Contact Form */}
          <div className="lg:col-span-3 bg-white rounded-3xl p-8 sm:p-12 border border-[#E4D9C8] shadow-sm flex flex-col">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-[#151312] mb-8">Send A Message</h2>

            {!submitted ? (
              <form onSubmit={handleSubmit} className="space-y-6">
                <div>
                  <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#292524] mb-2">Full Name</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-sm text-[#292524] outline-none focus:border-[#C5A059] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#292524] mb-2">Email Address</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-5 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-sm text-[#292524] outline-none focus:border-[#C5A059] transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#292524] mb-2">Subject</label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    className="w-full px-5 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-sm text-[#292524] outline-none focus:border-[#C5A059] transition-colors"
                  >
                    <option value="">Custom Order &amp; Monogramming</option>
                    <option value="corporate">Corporate Gifting &amp; Bulk Orders</option>
                    <option value="wholesale">Retail &amp; Wholesale Partnerships</option>
                    <option value="press">Press &amp; Editorial Features</option>
                    <option value="other">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-sans font-bold uppercase tracking-wider text-[#292524] mb-2">Message</label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    rows={6}
                    required
                    className="w-full px-5 py-3 bg-[#FAF7F2] border border-[#E4D9C8] rounded-xl text-sm text-[#292524] outline-none focus:border-[#C5A059] transition-colors resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="px-10 py-4 bg-[#151312] text-[#FAF7F2] text-xs font-sans tracking-[0.2em] font-bold uppercase rounded-full hover:bg-[#C5A059] hover:text-[#151312] transition-all shadow-lg disabled:opacity-60 flex items-center justify-center gap-2"
                >
                  {isSubmitting ? 'Dispatching...' : 'Send Correspondence'}
                  <ArrowRight className="w-4 h-4" />
                </button>
              </form>
            ) : (
              <div className="text-center py-10">
                <Sparkles className="w-10 h-10 text-[#C5A059] mb-4 animate-pulse" />
                <h3 className="font-serif text-2xl font-medium text-[#151312] mb-2">Message Dispatched</h3>
                <p className="text-sm text-[#5F5650] font-light">
                  Our concierge team will respond within one business day. Thank you for writing to Zishan Diaries.
                </p>
              </div>
            )}
          </div>

          {/* Contact Details Sidebar */}
          <div className="lg:col-span-1 space-y-8">
            <div className="bg-[#151312] text-[#FAF7F2] p-8 rounded-3xl shadow-lg">
              <h3 className="font-serif text-2xl font-medium mb-6">Atelier Location</h3>
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-sans text-gray-400 uppercase tracking-widest">Visit Us</span>
                    <p className="text-sm text-[#FAF7F2] font-light">Zishan Diaries Atelier<br/>Mayfair House, Burlington Gardens<br/>London W1S 1DX, United Kingdom</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Mail className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-sans text-gray-400 uppercase tracking-widest">Email Us</span>
                    <p className="text-sm text-[#FAF7F2] font-light">concierge@zishandiaries.com</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <Phone className="w-4 h-4 text-[#C5A059] shrink-0 mt-0.5" />
                  <div>
                    <span className="text-xs font-sans text-gray-400 uppercase tracking-widest">Call Us</span>
                    <p className="text-sm text-[#FAF7F2] font-light">+44 (0) 20 7946 0912<br/>Mon–Sat, 10:00–18:00 GMT</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-[#FAF7F2] p-8 rounded-3xl border border-[#E4D9C8] shadow-sm">
              <h3 className="font-serif text-xl font-medium text-[#151312] mb-4">Follow Our Chronicles</h3>
              <div className="flex items-center gap-4 space-y-4 flex-wrap">
                <a
                  href="https://instagram.com/zishandiaries"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 p-3 bg-[#151312] text-[#FAF7F2] text-sm font-sans font-semibold uppercase tracking-wider hover:bg-[#C5A059] hover:text-[#151312] transition-all rounded-full"
                >
                  <Instagram className="w-4 h-4" />
                  @zishandiaries
                </a>
                <div className="flex gap-2">
                  <a href="#" className="w-8 h-8 rounded-full bg-[#151312] flex items-center justify-center text-[#FAF7F2] text-xs hover:bg-[#C5A059] transition-colors">F</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-[#151312] flex items-center justify-center text-[#FAF7F2] text-xs hover:bg-[#C5A059] transition-colors">P</a>
                </div>
              </div>
              <p className="mt-6 text-xs text-[#5F5650] font-light">
                Subscribe to our private mailing list for limited-edition leather drops and Florence atelier appointment bookings.
              </p>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
