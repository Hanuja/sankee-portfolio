import React from 'react';
import { motion } from 'framer-motion';
import { Layout, Compass, Box, Palette, Lightbulb, Armchair } from 'lucide-react';

const services = [
  {
    icon: <Layout size={28} />,
    title: 'Space Planning',
    desc: 'Optimizing flow and functionality tailored to your unique spatial requirements and daily lifestyle.',
    num: '01',
  },
  {
    icon: <Compass size={28} />,
    title: 'Architectural Design',
    desc: 'Conceptual exterior designs that fuse aesthetic beauty with structural integrity and character.',
    num: '02',
  },
  {
    icon: <Box size={28} />,
    title: '3D Visualization',
    desc: 'Hyper-realistic renderings that bring your future space to life before a single wall is touched.',
    num: '03',
  },
  {
    icon: <Palette size={28} />,
    title: 'Material Selection',
    desc: 'Expert curation of textures, fabrics, and finishes for a cohesive and elevated luxury feel.',
    num: '04',
  },
  {
    icon: <Lightbulb size={28} />,
    title: 'Lighting Design',
    desc: 'Strategic illumination to enhance mood, highlight architecture, and ensure ultimate comfort.',
    num: '05',
  },
  {
    icon: <Armchair size={28} />,
    title: 'Furniture Curation',
    desc: 'Bespoke furniture selection and layout to complement and complete the interior architecture.',
    num: '06',
  },
];

const Services = () => {
  return (
    <section id="services" className="py-32 bg-[#0e0e0e] relative overflow-hidden">
      {/* Background accent */}
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-primary/[0.04] blur-[150px] rounded-full pointer-events-none" />

      <div className="container mx-auto px-6 md:px-14">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
          <div>
            <span className="section-label">What We Offer</span>
            <h2 className="text-5xl md:text-6xl font-playfair font-bold leading-tight">
              Services &<br />
              <span className="text-gradient italic">Expertise</span>
            </h2>
          </div>
          <p className="text-white/40 max-w-sm text-sm leading-relaxed md:text-right">
            We combine creative vision with technical skill to deliver end-to-end design solutions for every space.
          </p>
        </div>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-px bg-white/[0.04]">
          {services.map((service, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }}
              transition={{ delay: index * 0.08, duration: 0.6 }}
              className="group relative bg-[#0e0e0e] p-10 overflow-hidden cursor-default"
            >
              {/* Hover gold fill */}
              <div className="absolute inset-0 bg-gradient-to-br from-primary/[0.08] to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />

              {/* Number */}
              <span className="absolute top-8 right-10 font-playfair text-6xl font-bold text-white/[0.04] group-hover:text-primary/10 transition-colors duration-500 leading-none select-none">
                {service.num}
              </span>

              {/* Icon */}
              <div className="relative z-10 mb-8 inline-flex p-4 border border-white/[0.06] group-hover:border-primary/30 text-white/40 group-hover:text-primary transition-all duration-500">
                {service.icon}
              </div>

              {/* Content */}
              <h3 className="relative z-10 text-xl font-playfair font-bold mb-4 group-hover:text-gradient transition-colors duration-300">
                {service.title}
              </h3>
              <p className="relative z-10 text-white/40 text-sm leading-relaxed group-hover:text-white/60 transition-colors duration-300">
                {service.desc}
              </p>

              {/* Bottom line reveal */}
              <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-gradient-to-r from-primary to-transparent group-hover:w-full transition-all duration-700 ease-out" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
