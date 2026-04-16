import React from 'react';
import { motion } from 'framer-motion';

const CTA = () => {
  return (
    <section id="contact" className="py-32 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6 md:px-12 text-center relative z-10">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="max-w-4xl mx-auto py-20 px-8 border border-white/5 bg-accent/5 relative"
        >
          {/* Corner Decorations */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t border-l border-primary/40" />
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b border-r border-primary/40" />

          <h2 className="text-4xl md:text-6xl font-playfair font-bold mb-8">
            Let’s Design Your <span className="text-primary italic">Dream Space</span>
          </h2>
          <p className="text-secondary/60 text-lg mb-12 max-w-2xl mx-auto font-light">
            Ready to transform your vision into reality? Book a free consultation today and let's start the journey towards your perfect interior.
          </p>
          <button className="bg-primary hover:bg-gold/90 text-black font-bold px-12 py-5 rounded-sm transition-all duration-300 transform hover:scale-105 uppercase tracking-[0.3em] text-sm shadow-xl shadow-primary/10">
            Get Free Consultation
          </button>
        </motion.div>
      </div>

      {/* Decorative Gradient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary/5 blur-[120px] rounded-full pointer-events-none" />
    </section>
  );
};

export default CTA;
