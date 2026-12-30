import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Mail, MapPin, Clock, ArrowRight, ChevronDown, Loader2 } from 'lucide-react';
import { motion } from 'framer-motion';
import { sendContactEmail } from '../lib/api';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', gender: '', age: '', message: '', agree: false, privacyAgree: false });
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);
  const [statusMsg, setStatusMsg] = useState({ type: '', text: '' });
  const [errors, setErrors] = useState({});

  const validateField = (field, val) => {
    let err = '';
    if (field === 'name') {
      if (!val || !val.trim()) err = 'Full name is required.';
      else if (val.trim().length < 2) err = 'Name must be at least 2 characters.';
    } else if (field === 'email') {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!val || !val.trim()) err = 'Email address is required.';
      else if (!emailRegex.test(val.trim())) err = 'Please enter a valid email address (e.g. name@domain.com).';
    } else if (field === 'phone') {
      const digits = val ? val.replace(/\D/g, '') : '';
      const mobileDigits = digits.length === 12 && digits.startsWith('91') ? digits.slice(2) : digits;
      if (!val || !val.trim()) err = 'Mobile number is required.';
      else if (mobileDigits.length !== 10) err = 'Please enter a valid 10-digit mobile number.';
      else if (!/^[6-9]\d{9}$/.test(mobileDigits)) err = 'Mobile number must start with 6, 7, 8, or 9.';
    }
    return err;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const nameErr = validateField('name', form.name);
    const emailErr = validateField('email', form.email);
    const phoneErr = validateField('phone', form.phone);
    const newErrors = {};
    if (nameErr) newErrors.name = nameErr;
    if (emailErr) newErrors.email = emailErr;
    if (phoneErr) newErrors.phone = phoneErr;
    if (!form.agree) newErrors.agree = 'Please acknowledge the procedure policy.';
    if (!form.privacyAgree) newErrors.privacyAgree = 'Please agree to the Privacy Policy to continue.';
    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    setLoading(true);
    setStatusMsg({ type: '', text: '' });

    const result = await sendContactEmail(form);
    setLoading(false);

    if (result.success) {
      setSubmitted(true);
      setStatusMsg({ type: 'success', text: 'Inquiry sent successfully! Our team will reach out to you.' });
      setForm({ name: '', email: '', phone: '', date: '', gender: '', age: '', message: '', agree: false, privacyAgree: false });
      setTimeout(() => {
        setSubmitted(false);
        setStatusMsg({ type: '', text: '' });
      }, 5000);
    } else {
      setStatusMsg({ type: 'error', text: result.error || 'Failed to send email. Please check server configuration or try again.' });
    }
  };

  return (
    <section id="contact" className="py-6 lg:py-10 bg-[#f3f1fb]">
      <div className="max-w-[1400px] mx-auto px-4 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Left info */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 text-[#3b7a24] font-display font-semibold mb-3">
              <span className="w-8 h-px bg-[#3b7a24]" />
              <span className="text-sm">We'd love to hear from you</span>
            </div>
            <h2 className="font-display font-extrabold text-navy text-2xl lg:text-3xl leading-[1.1] mb-8">
              Let's talk with us!
            </h2>

            <div className="space-y-4">
              {[
                { icon: Mail, title: 'Contact Us', desc: 'For inquiries, please contact us at:', link: 'drsolav1@gmail.com', href: 'mailto:drsolav1@gmail.com' },
                { icon: MapPin, title: 'Address', desc: 'Location Address Details:', link: 'Sr. No. 268, Behind Crystal Honda Showroom, Near Mantri Alpine and DSK Toyota, Mumbai - Bangalore Highway, Bavdhan, Pune - 411 021', href: '#' },
                { icon: Clock, title: 'Work Time Information', desc: 'Working Hours Details:', link: 'Monday – Saturday: 7.00am – 7.00pm', href: '#' },
              ].map(({ icon: Icon, title, desc, link, href }) => (
                <div key={title} className="group bg-white rounded-2xl p-5 flex items-start gap-4 soft-shadow hover:-translate-y-1 transition-all">
                  <div className="w-12 h-12 rounded-xl bg-[#3b7a24] text-white flex items-center justify-center shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="font-display font-bold text-navy text-base">{title}</h4>
                    <p className="text-navy/60 text-xs mb-1">{desc}</p>
                    <a href={href} className="font-display font-semibold text-navy text-sm group-hover:text-[#3b7a24] transition-colors">{link}</a>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right form */}
          <motion.form 
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.8, delay: 0.2 }}
            onSubmit={handleSubmit}
            noValidate
            className="bg-white rounded-[24px] p-5 lg:p-7 shadow-xl shadow-[#0e1a6b]/5 border border-gray-100"
          >
            <p className="text-navy/70 text-xs mb-6">By submitting this form you are agreeing to our Privacy Policy. We guarantee not to disclose your information.</p>
            
            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  value={form.name}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^a-zA-Z\s]/g, '');
                    setForm({ ...form, name: val });
                    if (errors.name) setErrors(prev => ({ ...prev, name: validateField('name', val) }));
                  }}
                  onBlur={() => setErrors(prev => ({ ...prev, name: validateField('name', form.name) }))}
                  type="text"
                  placeholder="Your Name *"
                  required
                  className={`w-full bg-gray-50 border rounded-full px-4 py-3 text-sm text-navy placeholder:text-navy/50 outline-none transition-colors ${
                    errors.name ? 'border-red-500 ring-1 ring-red-500/30' : 'border-gray-200 focus:border-[#3b7a24]'
                  }`}
                />
                {errors.name && <span className="text-red-500 text-[11px] ml-4 mt-1 block font-medium">{errors.name}</span>}
              </div>
              <div>
                <input
                  value={form.email}
                  onChange={(e) => {
                    const val = e.target.value;
                    setForm({ ...form, email: val });
                    if (errors.email) setErrors(prev => ({ ...prev, email: validateField('email', val) }));
                  }}
                  onBlur={() => setErrors(prev => ({ ...prev, email: validateField('email', form.email) }))}
                  type="email"
                  placeholder="Your Email *"
                  required
                  className={`w-full bg-gray-50 border rounded-full px-4 py-3 text-sm text-navy placeholder:text-navy/50 outline-none transition-colors ${
                    errors.email ? 'border-red-500 ring-1 ring-red-500/30' : 'border-gray-200 focus:border-[#3b7a24]'
                  }`}
                />
                {errors.email && <span className="text-red-500 text-[11px] ml-4 mt-1 block font-medium">{errors.email}</span>}
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div>
                <input
                  value={form.phone}
                  maxLength={14}
                  onChange={(e) => {
                    const val = e.target.value.replace(/[^0-9\s+-]/g, '');
                    setForm({ ...form, phone: val });
                    if (errors.phone) setErrors(prev => ({ ...prev, phone: validateField('phone', val) }));
                  }}
                  onBlur={() => setErrors(prev => ({ ...prev, phone: validateField('phone', form.phone) }))}
                  type="tel"
                  placeholder="Your Mobile Number *"
                  required
                  className={`w-full bg-gray-50 border rounded-full px-4 py-3 text-sm text-navy placeholder:text-navy/50 outline-none transition-colors ${
                    errors.phone ? 'border-red-500 ring-1 ring-red-500/30' : 'border-gray-200 focus:border-[#3b7a24]'
                  }`}
                />
                {errors.phone && <span className="text-red-500 text-[11px] ml-4 mt-1 block font-medium">{errors.phone}</span>}
              </div>
              <div className="relative">
                <input value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} type="date" min={new Date().toLocaleDateString('en-CA')} required className="w-full bg-gray-50 border border-gray-200 rounded-full px-4 py-3 text-sm text-navy outline-none focus:border-[#3b7a24] transition-colors appearance-none [color-scheme:light]" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 mb-4">
              <div className="relative">
                <select value={form.gender} onChange={(e) => setForm({ ...form, gender: e.target.value })} required className="appearance-none w-full bg-gray-50 border border-gray-200 rounded-full px-4 py-3 text-sm text-navy outline-none focus:border-[#3b7a24] transition-colors">
                  <option value="" className="text-navy">Gender *</option>
                  <option value="Male" className="text-navy">Male</option>
                  <option value="Female" className="text-navy">Female</option>
                  <option value="Other" className="text-navy">Other</option>
                </select>
                <ChevronDown className="w-4 h-4 text-navy/50 absolute right-4 top-1/2 -translate-y-1/2 pointer-events-none" />
              </div>
              <input value={form.age} onChange={(e) => setForm({ ...form, age: e.target.value })} type="number" placeholder="Your Age *" required min="0" max="150" className="bg-gray-50 border border-gray-200 rounded-full px-4 py-3 text-sm text-navy placeholder:text-navy/50 outline-none focus:border-[#3b7a24] transition-colors" />
            </div>

            <textarea value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} placeholder="Your Message..." rows={2} className="w-full bg-gray-50 border border-gray-200 rounded-[20px] px-4 py-3 text-sm text-navy placeholder:text-navy/50 outline-none focus:border-[#3b7a24] transition-colors mb-4 resize-none" />
            
            <div className="space-y-3 mb-6">
              <div>
                <label className="flex items-start gap-2 text-navy text-xs cursor-pointer font-bold">
                  <input
                    type="checkbox"
                    checked={form.agree}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setForm({ ...form, agree: checked });
                      if (errors.agree) {
                        setErrors((prev) => ({ ...prev, agree: checked ? '' : 'Please acknowledge the procedure policy.' }));
                      }
                    }}
                    required
                    className="accent-[#3b7a24] w-4 h-4 mt-0.5 shrink-0"
                  />
                  <span>Procedures are performed on a first-come, first-served basis. *</span>
                </label>
                {errors.agree && <span className="text-red-500 text-[11px] ml-6 mt-1 block font-medium">{errors.agree}</span>}
              </div>

              <div>
                <label className="flex items-start gap-2 text-navy text-xs cursor-pointer font-semibold">
                  <input
                    type="checkbox"
                    checked={form.privacyAgree}
                    onChange={(e) => {
                      const checked = e.target.checked;
                      setForm({ ...form, privacyAgree: checked });
                      if (errors.privacyAgree) {
                        setErrors((prev) => ({ ...prev, privacyAgree: checked ? '' : 'Please agree to the Privacy Policy to continue.' }));
                      }
                    }}
                    required
                    className="accent-[#3b7a24] w-4 h-4 mt-0.5 shrink-0"
                  />
                  <span>
                    I agree to the{' '}
                    <Link
                      to="/privacy-policy"
                      className="text-[#3b7a24] underline underline-offset-2 hover:text-[#0e1a6b] font-bold"
                    >
                      Privacy Policy
                    </Link>{' '}
                    and consent to SPECT LAB using my information to respond to my inquiry. *
                  </span>
                </label>
                {errors.privacyAgree && <span className="text-red-500 text-[11px] ml-6 mt-1 block font-medium">{errors.privacyAgree}</span>}
              </div>
            </div>
            
            {statusMsg.text && (
              <div className={`p-3 rounded-xl text-xs mb-4 text-center font-medium ${
                statusMsg.type === 'success' ? 'bg-[#3b7a24]/10 text-[#3b7a24] border border-[#3b7a24]/20' : 'bg-red-50 text-red-600 border border-red-100'
              }`}>
                {statusMsg.text}
              </div>
            )}

            <div className='flex justify-center'>
              <button 
                type="submit" 
                disabled={loading}
                className="group inline-flex items-center gap-2 bg-[#3b7a24] hover:bg-[#2d661b] text-white font-display font-bold pl-5 pr-1.5 py-1.5 rounded transition-colors w-full sm:w-auto justify-center text-sm disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
              >
                {loading ? 'Sending...' : submitted ? 'Inquiry Sent!' : 'SUBMIT'}
                <span className="w-8 h-8 rounded-full bg-white text-[#3b7a24] flex items-center justify-center group-hover:rotate-45 transition-transform">
                  {loading ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <ArrowRight className="w-3.5 h-3.5" />}
                </span>
              </button>
            </div>
          </motion.form>
        </div>
      </div>
    </section>
  );
}
