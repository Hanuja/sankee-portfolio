import React from 'react';
import { motion } from 'framer-motion';

const stats = [
  { value: '10+',  label: 'Projects Completed' },
  { value: '100%', label: 'Client Satisfaction' },
  { value: '5+',   label: 'Design Categories' },
  { value: '2026', label: 'Startup – A New Journey Begins' },
];

const Stats = () => {
  return (
    <section className="relative overflow-hidden">
      {/* Gold bar */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#a07840] via-[#C8A96A] to-[#a07840]" />
      {/* Subtle texture */}
      <div className="absolute inset-0 opacity-10"
        style={{ backgroundImage: 'repeating-linear-gradient(90deg, transparent, transparent 60px, rgba(0,0,0,0.15) 60px, rgba(0,0,0,0.15) 61px)' }}
      />

      <div className="container mx-auto px-6 md:px-14 relative z-10 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 divide-x divide-black/20">
          {stats.map((stat, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.6 }}
              className="text-center px-6 py-2 first:pl-0"
            >
              <motion.p
                initial={{ scale: 0.5 }}
                whileInView={{ scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 + 0.2, type: 'spring', stiffness: 200 }}
                className="text-5xl md:text-6xl font-playfair font-bold text-black leading-none"
              >
                {stat.value}
              </motion.p>
              <p className="text-black/60 text-[10px] uppercase tracking-[0.2em] mt-3 leading-relaxed">{stat.label}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Stats;
