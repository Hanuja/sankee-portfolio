import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const testimonials = [
  {
    text: "Dream Interiors transformed our house into a warm, elegant, and modern home far beyond our expectations. Every single detail was thoughtfully considered.",
    author: "Sarah Johnson",
    role: "Homeowner · Jaffna",
    initial: "S",
  },
  {
    text: "Professional, creative, and highly detail-oriented. Every corner of our new showroom reflects perfection. The 3D visualization was incredibly accurate.",
    author: "Michael Chen",
    role: "CEO · Luxe Retail",
    initial: "M",
  },
  {
    text: "They truly understood our vision and brought it to life beautifully. Working with Dream Interiors was an effortless and inspiring experience.",
    author: "Emma Williams",
    role: "Property Developer",
    initial: "E",
  },
];

const Testimonials = () => {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);

  const go = (dir) => {
    setDirection(dir);
    setCurrent((prev) => (prev + dir + testimonials.length) % testimonials.length);
  };

  const variants = {
    enter:  (d) => ({ opacity: 0, x: d > 0 ? 60 : -60, scale: 0.96 }),
    center: { opacity: 1, x: 0, scale: 1 },
    exit:   (d) => ({ opacity: 0, x: d > 0 ? -60 : 60, scale: 0.96 }),
  };

  return (
    <section className="py-32 bg-[#0e0e0e] relative overflow-hidden">
      {/* Large gold watermark */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-none select-none overflow-hidden">
        <span className="font-playfair text-[22vw] font-bold text-white/[0.018] whitespace-nowrap">
          TESTIMONIALS
        </span>
      </div>

      {/* Top & bottom gold rules */}
      <div className="gold-rule w-full absolute top-0 left-0 opacity-30" />
      <div className="gold-rule w-full absolute bottom-0 left-0 opacity-30" />

      <div className="container mx-auto px-6 md:px-14 relative z-10">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="section-label justify-center">Client Stories</span>
          <h2 className="text-5xl md:text-6xl font-playfair font-bold">
            What They <span className="text-gradient italic">Say</span>
          </h2>
        </div>

        {/* Testimonial Card */}
        <div className="max-w-4xl mx-auto">
          <div className="relative min-h-[280px] flex items-center justify-center">
            <AnimatePresence custom={direction} mode="wait">
              <motion.div
                key={current}
                custom={direction}
                variants={variants}
                initial="enter"
                animate="center"
                exit="exit"
                transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                className="w-full text-center px-4"
              >
                {/* Opening quote mark */}
                <div className="text-primary/20 font-playfair text-[8rem] leading-none select-none -mb-8">"</div>

                <p className="text-xl md:text-3xl font-playfair text-white/80 leading-relaxed mb-12 italic">
                  {testimonials[current].text}
                </p>

                {/* Author */}
                <div className="flex flex-col items-center gap-3">
                  <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center text-primary font-bold font-playfair text-lg glow-gold-sm">
                    {testimonials[current].initial}
                  </div>
                  <div>
                    <p className="text-white font-medium tracking-wide">{testimonials[current].author}</p>
                    <p className="text-white/30 text-xs uppercase tracking-[0.2em] mt-1">{testimonials[current].role}</p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Controls */}
          <div className="flex items-center justify-center gap-8 mt-12">
            <button
              onClick={() => go(-1)}
              className="p-3 border border-white/10 hover:border-primary text-white/30 hover:text-primary transition-all duration-300 group"
            >
              <ChevronLeft size={20} />
            </button>

            {/* Dots */}
            <div className="flex gap-3">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => { setDirection(i > current ? 1 : -1); setCurrent(i); }}
                  className={`h-[2px] transition-all duration-500 ${
                    i === current ? 'w-10 bg-primary' : 'w-4 bg-white/20 hover:bg-white/40'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={() => go(1)}
              className="p-3 border border-white/10 hover:border-primary text-white/30 hover:text-primary transition-all duration-300"
            >
              <ChevronRight size={20} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
