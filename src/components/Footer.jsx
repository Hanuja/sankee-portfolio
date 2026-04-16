import React from 'react';
import { Facebook, Instagram, Mail, Phone, MapPin, MessageCircle, ArrowUpRight } from 'lucide-react';

const Footer = () => {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#080808] relative overflow-hidden">
      {/* Top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />

      {/* CTA Banner */}
      <div className="border-b border-white/[0.05] py-20 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/[0.06] via-transparent to-primary/[0.03]" />
        <div className="container mx-auto px-6 md:px-14 flex flex-col md:flex-row items-center justify-between gap-8 relative z-10">
          <div>
            <p className="text-white/30 text-xs uppercase tracking-[0.3em] mb-3">Ready to Begin?</p>
            <h3 className="text-4xl md:text-5xl font-playfair font-bold">
              Let's Design Your <br />
              <span className="text-gradient italic">Dream Space</span>
            </h3>
          </div>
          <a
            href="#contact"
            className="btn-gold flex items-center gap-3 shrink-0"
          >
            Get Free Consultation
            <ArrowUpRight size={16} />
          </a>
        </div>
      </div>

      {/* Main Footer */}
      <div className="container mx-auto px-6 md:px-14 pt-20 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-14 mb-16">

          {/* Brand */}
          <div className="lg:col-span-1">
            <div className="mb-6">
              <p className="font-playfair text-2xl font-bold tracking-[0.15em] text-gradient">DREAM</p>
              <p className="font-poppins text-[9px] tracking-[0.5em] text-white/30 uppercase mt-0.5">interiors</p>
            </div>
            <p className="text-white/30 text-sm leading-relaxed mb-8">
              Crafting sophisticated, functional, and timeless interiors since 2026. Jaffna, Sri Lanka.
            </p>

            {/* Social */}
            <div className="flex gap-3">
              <a href="https://www.instagram.com/dream_interiors_srilanka/" target="_blank" rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2.5 border border-white/[0.07] text-white/30 hover:border-primary hover:text-primary transition-all duration-300">
                <Instagram size={16} />
              </a>
              <a href="https://www.facebook.com/dreaminteriors26" target="_blank" rel="noopener noreferrer"
                aria-label="Facebook"
                className="p-2.5 border border-white/[0.07] text-white/30 hover:border-primary hover:text-primary transition-all duration-300">
                <Facebook size={16} />
              </a>
              <a href="https://wa.me/94755474267" target="_blank" rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2.5 border border-white/[0.07] text-white/30 hover:border-primary hover:text-primary transition-all duration-300">
                <MessageCircle size={16} />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <p className="font-playfair text-base font-bold mb-7 text-white/70">Quick Links</p>
            <ul className="space-y-3">
              {[
                { name: 'Home', href: '#' },
                { name: 'About Us', href: '#about' },
                { name: 'Portfolio', href: '#portfolio' },
                { name: 'Services', href: '#services' },
                { name: 'Contact', href: '#contact' },
              ].map((link, i) => (
                <li key={i}>
                  <a
                    href={link.href}
                    className="text-white/30 text-sm hover:text-primary transition-colors duration-300 flex items-center gap-2 group"
                  >
                    <span className="w-4 h-[1px] bg-primary/0 group-hover:bg-primary/60 transition-all duration-300" />
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <p className="font-playfair text-base font-bold mb-7 text-white/70">Services</p>
            <ul className="space-y-3">
              {['Residential Interior', 'Commercial Interior', 'Exterior Design', '3D Visualization', 'Space Planning'].map((s, i) => (
                <li key={i} className="text-white/30 text-sm flex items-center gap-2 group">
                  <span className="w-1 h-1 rounded-full bg-primary/30" />
                  {s}
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-playfair text-base font-bold mb-7 text-white/70">Contact</p>
            <ul className="space-y-5">
              <li>
                <a href="tel:+94755474267" className="flex items-start gap-3 text-white/30 hover:text-primary transition-colors group">
                  <Phone size={15} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm">075 547 4267</span>
                </a>
              </li>
              <li>
                <a href="https://wa.me/94755474267" target="_blank" rel="noopener noreferrer" className="flex items-start gap-3 text-white/30 hover:text-primary transition-colors">
                  <MessageCircle size={15} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm">+94 75 547 4267</span>
                </a>
              </li>
              <li>
                <a href="mailto:dreaminteriors2026@gmail.com" className="flex items-start gap-3 text-white/30 hover:text-primary transition-colors">
                  <Mail size={15} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm">dreaminteriors2026@gmail.com</span>
                </a>
              </li>
              <li>
                <a href="https://maps.google.com/?q=Kaithady+Manipay+Road+Jaffna+Sri+Lanka" target="_blank" rel="noopener noreferrer"
                  className="flex items-start gap-3 text-white/30 hover:text-primary transition-colors">
                  <MapPin size={15} className="text-primary mt-0.5 shrink-0" />
                  <span className="text-sm">Kaithady Manipay Road,<br />Jaffna, Sri Lanka</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/[0.05] pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-white/20 text-xs">
            © {year} Dream Interiors. All rights reserved.
          </p>
          <div className="flex gap-8 text-[10px] uppercase tracking-[0.2em] text-white/20">
            <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
            <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
