import React from 'react';
import { motion } from 'framer-motion';

const About = () => {
  return (
    <section id="about" className="py-32 bg-[#0e0e0e] overflow-hidden relative">
      {/* Background glow */}
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/[0.04] blur-[120px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-14">
        <div className="flex flex-col lg:flex-row items-center gap-20">

          {/* Image Side */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2 relative"
          >
            {/* Main image */}
            <div className="relative z-10 overflow-hidden">
              <motion.img
                initial={{ scale: 1.1 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
                src="/logo/logo1.jpg"
                alt="Dream Interiors Studio"
                className="w-full aspect-[4/5] object-cover hover:scale-105 transition-transform duration-700"
              />
              {/* Shimmer overlay */}
              <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/30" />
            </div>

            {/* Decorative golden frame */}
            <div className="absolute top-8 -right-8 bottom-[-32px] w-[calc(100%-32px)] border border-primary/20 -z-0 hidden lg:block" />

            {/* Badge */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.6 }}
              className="absolute -bottom-6 -left-6 glass-gold p-7 glow-gold-sm hidden md:block z-20"
            >
              <p className="text-gradient font-playfair font-bold text-5xl leading-none">10+</p>
              <p className="text-white/50 text-[10px] uppercase tracking-[0.25em] mt-2">Projects Completed</p>
            </motion.div>
          </motion.div>

          {/* Text Side */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: '-80px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
            className="lg:w-1/2"
          >
            <span className="section-label">About Us</span>

            <h2 className="text-5xl md:text-6xl font-playfair font-bold leading-[1.1] mb-8">
              We Craft Spaces<br />
              That Tell <span className="text-gradient italic">Your Story</span>
            </h2>

            <div className="gold-rule mb-8 w-24" />

            <div className="space-y-6 text-white/50 leading-relaxed text-base">
              <p>
                Dream Interiors is a modern interior design studio focused on creating elegant, functional spaces tailored to your lifestyle. We believe that a well-designed space is not just about aesthetics—it's about how it makes you feel.
              </p>
              <p>
                Our team combines creative vision with technical expertise to deliver high-quality interior and exterior design solutions. From minimalist villas to luxury corporate offices, we bring sophistication to every space.
              </p>
            </div>

            {/* Feature pills */}
            <div className="flex flex-wrap gap-3 mt-8 mb-10">
              {['Interior Design', 'Exterior Design', '3D Visualization', 'Space Planning'].map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] uppercase tracking-[0.2em] border border-primary/20 text-primary/70 px-4 py-2"
                >
                  {tag}
                </span>
              ))}
            </div>

            <motion.a
              href="#portfolio"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              className="btn-gold inline-flex items-center gap-3"
            >
              View Our Work
              <span className="text-lg">→</span>
            </motion.a>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default About;
