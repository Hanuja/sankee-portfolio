import React, { useEffect, useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ArrowDown } from 'lucide-react';

const Hero = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] });
  const bgY    = useTransform(scrollYProgress, [0, 1], ['0%', '25%']);
  const textY  = useTransform(scrollYProgress, [0, 1], ['0%', '15%']);
  const opacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const words = ['Timeless', 'Spaces', 'with', 'Modern', 'Elegance'];

  return (
    <section ref={ref} className="relative h-screen w-full flex items-center overflow-hidden grain">
      {/* Parallax Background */}
      <motion.div style={{ y: bgY }} className="absolute inset-0 z-0 scale-110">
        <img
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=2400"
          alt="Luxury Interior"
          className="w-full h-full object-cover"
        />
        {/* Multi-layer overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-black/90 via-black/60 to-black/30" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
      </motion.div>

      {/* Floating Decorative Lines */}
      <div className="absolute inset-0 z-10 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ opacity: [0.2, 0.5, 0.2] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 right-[15%] w-[1px] h-40 bg-gradient-to-b from-transparent via-primary to-transparent"
        />
        <motion.div
          animate={{ opacity: [0.1, 0.3, 0.1] }}
          transition={{ duration: 6, repeat: Infinity, delay: 1 }}
          className="absolute bottom-1/3 right-1/3 w-[1px] h-24 bg-gradient-to-b from-transparent via-white/20 to-transparent"
        />
        {/* Corner decoration */}
        <div className="absolute top-24 right-24 w-20 h-20 border-t border-r border-primary/20 hidden md:block" />
        <div className="absolute bottom-24 right-24 w-10 h-10 border-b border-r border-primary/10 hidden md:block" />
      </div>

      {/* Content */}
      <motion.div style={{ y: textY, opacity }} className="container mx-auto px-6 md:px-14 relative z-20">
        <div className="max-w-5xl">

          {/* Label */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 1, delay: 0.2 }}
            className="section-label mb-8"
          >
            Since 2026 · Dream Interiors
          </motion.div>

          {/* Headline — word by word */}
          <h1 className="text-5xl sm:text-7xl md:text-[7rem] font-playfair font-bold leading-[1.05] mb-8">
            <span className="block text-white">Designing</span>
            <div className="flex flex-wrap gap-x-6">
              {words.map((word, i) => (
                <motion.span
                  key={word}
                  initial={{ opacity: 0, y: 40, rotateX: 90 }}
                  animate={{ opacity: 1, y: 0, rotateX: 0 }}
                  transition={{ duration: 0.7, delay: 0.4 + i * 0.12, ease: [0.16, 1, 0.3, 1] }}
                  className={i % 2 === 0 ? 'text-white' : 'text-gradient italic'}
                >
                  {word}
                </motion.span>
              ))}
            </div>
          </h1>

          {/* Sub */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.2 }}
            className="text-white/50 text-lg md:text-xl max-w-xl mb-14 font-light leading-relaxed"
          >
            We transform your vision into sophisticated, functional interiors. Experience the harmony of luxury and comfort.
          </motion.p>

          {/* CTA Buttons */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 1.5 }}
            className="flex flex-col sm:flex-row gap-5"
          >
            <a href="#portfolio" className="btn-gold">
              View Portfolio
            </a>
            <a href="#contact" className="btn-outline">
              Book Consultation
            </a>
          </motion.div>
        </div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2.2 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-3"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="flex flex-col items-center gap-2 text-white/30"
        >
          <span className="text-[9px] uppercase tracking-[0.4em]">Scroll</span>
          <ArrowDown size={14} className="text-primary" />
        </motion.div>
      </motion.div>

      {/* Bottom gradient fade */}
      <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-[#0e0e0e] to-transparent z-20 pointer-events-none" />
    </section>
  );
};

export default Hero;
