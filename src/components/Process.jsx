import React from 'react';
import { motion } from 'framer-motion';

const steps = [
  {
    num: '01',
    title: 'Discovery',
    desc: 'We begin with a deep-dive consultation to understand your vision, lifestyle, budget, and the unique story of your space.',
  },
  {
    num: '02',
    title: 'Concept',
    desc: 'Our designers craft mood boards, spatial sketches, and material palettes that translate your brief into a tangible aesthetic direction.',
  },
  {
    num: '03',
    title: 'Design',
    desc: 'Detailed 3D visualizations and technical drawings are developed, refining every element until it matches the approved design vision.',
  },
  {
    num: '04',
    title: 'Execution',
    desc: 'We oversee the full transformation process end-to-end, ensuring every detail is crafted and delivered to exacting standards.',
  },
];

const Process = () => {
  return (
    <section className="py-32 bg-[#0a0a0a] relative overflow-hidden">
      {/* Decorative center line */}
      <div className="absolute left-1/2 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-white/[0.06] to-transparent -translate-x-1/2 hidden lg:block" />

      <div className="container mx-auto px-6 md:px-14">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-24">
          <span className="section-label justify-center">Our Methodology</span>
          <h2 className="text-5xl md:text-6xl font-playfair font-bold leading-tight">
            The Design <span className="text-gradient italic">Journey</span>
          </h2>
        </div>

        {/* Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-0 relative">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ delay: index * 0.15, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className="relative group px-8 py-10 border-l border-white/[0.05] first:border-l-0 hover:bg-white/[0.02] transition-colors duration-500"
            >
              {/* Step number — large ghost */}
              <div className="font-playfair text-[7rem] font-bold leading-none text-white/[0.04] select-none mb-6 group-hover:text-primary/[0.08] transition-colors duration-500">
                {step.num}
              </div>

              {/* Gold dot */}
              <div className="w-2 h-2 rounded-full bg-primary mb-6 glow-gold-sm" />

              <h3 className="text-2xl font-playfair font-bold mb-4 group-hover:text-gradient transition-all duration-300">
                {step.title}
              </h3>
              <p className="text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                {step.desc}
              </p>

              {/* Arrow connector (all except last) */}
              {index < steps.length - 1 && (
                <div className="hidden lg:block absolute top-[5.5rem] right-0 translate-x-1/2 z-10">
                  <div className="w-3 h-3 border-t border-r border-primary/30 rotate-45" />
                </div>
              )}
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Process;
