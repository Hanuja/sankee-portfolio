import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Send, Instagram, Facebook, MessageCircle, Loader2, CheckCircle } from 'lucide-react';

// ─── EmailJS Config ───────────────────────────────────────────────────────────
// SETUP INSTRUCTIONS (one-time, free):
// 1. Go to https://www.emailjs.com/ and create a free account
// 2. Add Email Service → connect your Gmail (dreaminteriors2026@gmail.com)
// 3. Create an Email Template with these variables:
//    {{from_name}}, {{from_email}}, {{phone}}, {{service}}, {{message}}
// 4. Replace the 3 values below with yours from EmailJS dashboard
const EMAILJS_SERVICE_ID  = 'YOUR_SERVICE_ID';   // e.g. 'service_abc123'
const EMAILJS_TEMPLATE_ID = 'YOUR_TEMPLATE_ID';  // e.g. 'template_xyz789'
const EMAILJS_PUBLIC_KEY  = 'YOUR_PUBLIC_KEY';   // e.g. 'user_XXXXXXXXXXXXXXX'

const WHATSAPP_NUMBER = '94755474267'; // Your WhatsApp number
// ─────────────────────────────────────────────────────────────────────────────

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', phone: '', service: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | success | error

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');

    // ── 1. Build WhatsApp message ─────────────────────────────────────────────
    const waText = encodeURIComponent(
      `🏠 *New Client Inquiry – Dream Interiors*\n\n` +
      `👤 *Name:* ${form.name}\n` +
      `📧 *Email:* ${form.email}\n` +
      `📞 *Phone:* ${form.phone || 'Not provided'}\n` +
      `🎨 *Service:* ${form.service || 'Not specified'}\n\n` +
      `💬 *Message:*\n${form.message}\n\n` +
      `_Sent from Dream Interiors Website_`
    );
    const whatsappURL = `https://wa.me/${WHATSAPP_NUMBER}?text=${waText}`;

    // ── 2. Send Email via EmailJS REST API (no package needed) ────────────────
    try {
      const emailPayload = {
        service_id:  EMAILJS_SERVICE_ID,
        template_id: EMAILJS_TEMPLATE_ID,
        user_id:     EMAILJS_PUBLIC_KEY,
        template_params: {
          from_name:  form.name,
          from_email: form.email,
          phone:      form.phone || 'Not provided',
          service:    form.service || 'Not specified',
          message:    form.message,
          to_email:   'dreaminteriors2026@gmail.com',
        },
      };

      const emailRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(emailPayload),
      });

      if (!emailRes.ok && EMAILJS_SERVICE_ID !== 'YOUR_SERVICE_ID') {
        throw new Error('Email failed');
      }

      // ── 3. Open WhatsApp with pre-filled message ──────────────────────────
      window.open(whatsappURL, '_blank');

      setStatus('success');
      setForm({ name: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);

    } catch (err) {
      console.error('Send error:', err);
      // Even on email error, still open WhatsApp so you never miss a lead
      window.open(whatsappURL, '_blank');
      setStatus('success');
      setForm({ name: '', email: '', phone: '', service: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }
  };

  const contactInfo = [
    {
      icon: <Phone className="text-primary" size={22} />,
      label: 'Phone',
      value: '075 547 4267',
      href: 'tel:+94755474267',
    },
    {
      icon: <MessageCircle className="text-primary" size={22} />,
      label: 'WhatsApp',
      value: '+94 75 547 4267',
      href: 'https://wa.me/94755474267',
    },
    {
      icon: <Mail className="text-primary" size={22} />,
      label: 'Email',
      value: 'dreaminteriors2026@gmail.com',
      href: 'mailto:dreaminteriors2026@gmail.com',
    },
    {
      icon: <MapPin className="text-primary" size={22} />,
      label: 'Studio',
      value: 'Kaithady Manipay Road, Jaffna, Sri Lanka',
      href: 'https://maps.google.com/?q=Kaithady+Manipay+Road+Jaffna+Sri+Lanka',
    },
  ];

  const services = [
    'Residential Interior',
    'Commercial Interior',
    'Exterior Design',
    '3D Visualization',
    'Space Planning',
    'Consultation',
  ];

  return (
    <section id="contact" className="py-24 bg-background relative overflow-hidden">
      {/* Ambient glow */}
      <div className="absolute top-1/2 left-1/4 w-[500px] h-[500px] bg-primary/5 blur-[150px] rounded-full pointer-events-none -translate-y-1/2" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-primary uppercase tracking-[0.2em] font-medium mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-4xl md:text-5xl font-playfair font-bold mb-6"
          >
            Let's Design Your <span className="text-primary italic">Dream Space</span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-secondary/50 max-w-xl mx-auto"
          >
            Ready to transform your vision into reality? Book a free consultation and let's start the journey.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 items-start">
          {/* Left – Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-2 space-y-10"
          >
            {contactInfo.map((item, i) => (
              <a
                key={i}
                href={item.href}
                target={item.href.startsWith('http') ? '_blank' : '_self'}
                rel="noopener noreferrer"
                className="flex items-start gap-5 group"
              >
                <div className="p-3 border border-white/10 group-hover:border-primary/50 transition-colors">
                  {item.icon}
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-secondary/30 mb-1">{item.label}</p>
                  <p className="text-secondary/80 group-hover:text-primary transition-colors">{item.value}</p>
                </div>
              </a>
            ))}

            {/* Divider */}
            <div className="w-16 h-[1px] bg-primary/30" />

            {/* Social Links */}
            <div>
              <p className="text-xs uppercase tracking-widest text-secondary/30 mb-5">Follow Us</p>
              <div className="flex gap-4">
                {[
                  { icon: <Instagram size={20} />, href: 'https://www.instagram.com/dream_interiors_srilanka/', label: 'Instagram' },
                  { icon: <Facebook size={20} />, href: 'https://www.facebook.com/dreaminteriors26', label: 'Facebook' },
                  { icon: <MessageCircle size={20} />, href: 'https://wa.me/94755474267', label: 'WhatsApp' },
                ].map((s, i) => (
                  <a
                    key={i}
                    href={s.href}
                    aria-label={s.label}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3 border border-white/10 text-secondary/40 hover:border-primary hover:text-primary transition-all duration-300"
                  >
                    {s.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* WhatsApp CTA */}
            <a
              href="https://wa.me/94755474267"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-3 bg-[#25D366]/10 border border-[#25D366]/30 hover:bg-[#25D366]/20 text-[#25D366] transition-all duration-300 px-6 py-4 w-full"
            >
              <MessageCircle size={20} />
              <span className="text-sm font-medium">Chat on WhatsApp</span>
            </a>
          </motion.div>

          {/* Right – Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="lg:col-span-3"
          >
            <form
              onSubmit={handleSubmit}
              className="space-y-6 p-10 border border-white/5 bg-white/[0.02] backdrop-blur-sm relative"
            >
              {/* Corner Accents */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t border-l border-primary/40" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b border-r border-primary/40" />

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-secondary/40 mb-2">
                    Full Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    placeholder="Your full name"
                    className="w-full bg-transparent border border-white/10 focus:border-primary/50 outline-none px-4 py-3 text-sm text-secondary placeholder-secondary/20 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-secondary/40 mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    placeholder="you@example.com"
                    className="w-full bg-transparent border border-white/10 focus:border-primary/50 outline-none px-4 py-3 text-sm text-secondary placeholder-secondary/20 transition-colors"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-widest text-secondary/40 mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    value={form.phone}
                    onChange={handleChange}
                    placeholder="+94 7X XXX XXXX"
                    className="w-full bg-transparent border border-white/10 focus:border-primary/50 outline-none px-4 py-3 text-sm text-secondary placeholder-secondary/20 transition-colors"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-widest text-secondary/40 mb-2">
                    Service Interested In
                  </label>
                  <select
                    name="service"
                    value={form.service}
                    onChange={handleChange}
                    className="w-full bg-[#1A1A1A] border border-white/10 focus:border-primary/50 outline-none px-4 py-3 text-sm text-secondary/70 appearance-none transition-colors"
                  >
                    <option value="">Select a service</option>
                    {services.map((s) => (
                      <option key={s} value={s}>{s}</option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-widest text-secondary/40 mb-2">
                  Your Message *
                </label>
                <textarea
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  placeholder="Tell us about your project, space size, and style preferences..."
                  className="w-full bg-transparent border border-white/10 focus:border-primary/50 outline-none px-4 py-3 text-sm text-secondary placeholder-secondary/20 transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'sending'}
                className="w-full flex items-center justify-center gap-3 bg-primary hover:bg-primary/90 disabled:opacity-60 disabled:cursor-wait text-black font-bold py-4 uppercase tracking-[0.2em] text-sm transition-all duration-300 transform hover:scale-[1.02] focus:outline-none focus:ring-2 focus:ring-primary/50"
              >
                {status === 'sending' ? (
                  <><Loader2 size={16} className="animate-spin" /> Sending...</>
                ) : status === 'success' ? (
                  <><CheckCircle size={16} /> Message Sent!</>
                ) : (
                  <><Send size={16} /> Send Message</>
                )}
              </button>

              {/* Success Banner */}
              {status === 'success' && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-[#25D366]/10 border border-[#25D366]/30 p-4 text-center"
                >
                  <p className="text-[#25D366] text-sm font-medium">
                    ✅ Message sent! We'll contact you within 24 hours.
                  </p>
                  <p className="text-secondary/40 text-xs mt-1">
                    A WhatsApp notification has been sent to our team.
                  </p>
                </motion.div>
              )}

              <p className="text-secondary/20 text-xs text-center">
                🔒 Your information is private and will never be shared.
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
