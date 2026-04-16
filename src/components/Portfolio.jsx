import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ChevronLeft, ChevronRight, MapPin, Home, Building2 } from 'lucide-react';

// ─── Project Data ──────────────────────────────────────────────────────────────
const PROJECTS = [
  // RESIDENTIAL – EXTERIOR
  {
    id: 1,
    category: 'residential',
    type: 'exterior',
    name: 'Project Ariyalai',
    style: 'Modern Villa',
    description:
      'A modern residence with clean lines, stone accents, and expansive glass windows. Landscaped greenery and a welcoming portico enhance its elegant curb appeal.',
    images: [
      '/Portfolio/Residential/Exterior/Project Ariyalai/1.jpeg',
      '/Portfolio/Residential/Exterior/Project Ariyalai/2.jpeg',
      '/Portfolio/Residential/Exterior/Project Ariyalai/3.jpeg',
    ],
  },

  {
    id: 2,
    category: 'residential',
    type: 'exterior',
    name: 'Project Negombo',
    style: 'Coastal Luxury',
    description:
      'A coastal‑inspired residence that blends contemporary design with tropical elegance.,Neutral façades accented by timber and stone open to expansive glass windows, while landscaped greenery and airy balconies highlight its relaxed seaside charm.',
    images: [
      '/Portfolio/Residential/Exterior/Project Negamboo/N1.jpeg',
      '/Portfolio/Residential/Exterior/Project Negamboo/N2.jpeg',
      '/Portfolio/Residential/Exterior/Project Negamboo/N3.jpeg',
      '/Portfolio/Residential/Exterior/Project Negamboo/N5.jpeg',
    ],
  },
  {
    id: 3,
    category: 'residential',
    type: 'exterior',
    name: 'Project Temple Road',
    style: 'Contemporary',
    description:
      'A contemporary residence with clean architectural lines and a balanced façade, blending stone cladding and neutral finishes. Expansive glass windows and landscaped greenery highlight its modern elegance and welcoming curb appeal.',
    images: [
      '/Portfolio/Residential/Exterior/Project Temple Road/T1.jpeg',
      '/Portfolio/Residential/Exterior/Project Temple Road/T2.jpeg',
    ],
  },

  {
    id: 4,
    category: 'residential',
    type: 'exterior',
    name: 'Project Uduvil',
    style: 'Minimalist Modern',
    description:
      'A refined residence that blends modern design with traditional charm.,Neutral façades accented by stone and timber open to wide glass windows, while landscaped pathways and a welcoming portico create an elegant, inviting exterior.',
    images: [
      '/Portfolio/Residential/Exterior/Project uduvil/2.jpeg',
      '/Portfolio/Residential/Exterior/Project uduvil/4.jpeg',
      '/Portfolio/Residential/Exterior/Project uduvil/g.jpeg',
    ],
  },
  {
    id: 5,
    category: 'residential',
    type: 'exterior',
    name: 'Project Navalar Road',
    style: 'Classic Elegance',
    description:
      'A sleek contemporary residence with a balanced façade, combining stone cladding and neutral finishes.,Expansive glass windows and landscaped pathways enhance its modern elegance and welcoming street presence.',
    images: [
      '/Portfolio/Residential/Exterior/Project Navalar road/1.jpeg',
      '/Portfolio/Residential/Exterior/Project Navalar road/2.jpeg',
    ],
  },
  // RESIDENTIAL – INTERIOR
  {
    id: 6,
    category: 'residential',
    type: 'interior',
    name: 'Bathroom Design',
    style: 'Spa Luxury',
    description:
      'A sleek modern bathroom featuring clean lines and a minimalist aesthetic.,Neutral tiles and soft lighting create a calming atmosphere, while a glass shower enclosure and elegant vanity highlight contemporary luxury.',
    images: [
      '/Portfolio/Residential/Interior/Bathroom/B2.jpeg',
      '/Portfolio/Residential/Interior/Bathroom/B3.jpeg',
      '/Portfolio/Residential/Interior/Bathroom/B4.jpeg',
    ],
  },
  {
    id: 7,
    category: 'residential',
    type: 'interior',
    name: 'Bedroom Design',
    style: 'Modern Minimal',
    description:
      'A serene modern bedroom with clean lines and a minimalist layout.,Soft neutral tones, elegant wooden accents, and ambient lighting create a warm, inviting atmosphere, while large windows bring in natural light to enhance the space.',
    images: [
      '/Portfolio/Residential/Interior/bedroom/b1.jpeg',
      '/Portfolio/Residential/Interior/bedroom/b2.jpeg',
      '/Portfolio/Residential/Interior/bedroom/b3.jpeg',
    ],
  },
  {
    id: 8,
    category: 'residential',
    type: 'interior',
    name: 'Kitchen Design',
    style: 'Chef\'s Elegance',
    description:
      'A modern open‑concept kitchen with sleek cabinetry and a minimalist layout.,Neutral tones are paired with stone countertops and ambient lighting, while stainless steel appliances and a central island highlight its contemporary elegance.',
    images: [
      '/Portfolio/Residential/Interior/kitchen/k1.jpeg',
      '/Portfolio/Residential/Interior/kitchen/k2.jpeg',
      '/Portfolio/Residential/Interior/kitchen/k3.jpeg',
    ],
  },
  {
    id: 9,
    category: 'residential',
    type: 'interior',
    name: 'TV / Living Area',
    style: 'Contemporary Living',
    description:
      'A modern living space centered around a sleek entertainment wall with a mounted flat‑screen TV.,Neutral tones, elegant wooden accents, and ambient lighting create a cozy yet sophisticated atmosphere, while comfortable seating and decorative elements enhance the room’s inviting appeal.',
    images: [
      '/Portfolio/Residential/Interior/living area/l1.jpeg',
      '/Portfolio/Residential/Interior/living area/l2.jpeg',
      '/Portfolio/Residential/Interior/living area/l3.jpeg',
      '/Portfolio/Residential/Interior/living area/l4.jpeg',
      '/Portfolio/Residential/Interior/living area/l5.jpeg',
      '/Portfolio/Residential/Interior/living area/l6.jpeg',
      '/Portfolio/Residential/Interior/living area/l7.jpeg',
    ],
  },
  // COMMERCIAL – EXTERIOR
  {
    id: 10,
    category: 'commercial',
    type: 'exterior',
    name: 'Hilife Residence',
    style: 'Corporate Modern',
    description:
      'A luxury modern residence with bold architectural lines and a refined façade.,Stone cladding, expansive glass panels, and landscaped greenery combine to create an elegant, timeless exterior with strong curb appeal.',
    images: [
      '/Portfolio/Commertial/Exterior/H1.jpeg',
      '/Portfolio/Commertial/Exterior/H2.jpeg',
      '/Portfolio/Commertial/Exterior/H4.jpeg',
    ],
  },
  // COMMERCIAL – INTERIOR
  {
    id: 11,
    category: 'commercial',
    type: 'interior',
    name: 'Jewellery Shop Design',
    style: 'Luxury Retail',
    description:
      'A luxurious retail interior featuring elegant display counters with glass showcases and warm ambient lighting.,Neutral tones accented with gold finishes highlight the jewelry pieces, while sleek shelving and a refined layout create a sophisticated shopping experience.',
    images: [
      '/Portfolio/Commertial/Interior/jewellery shop/j1.png',
      '/Portfolio/Commertial/Interior/jewellery shop/j2.png',
      '/Portfolio/Commertial/Interior/jewellery shop/j3.png',

    ],
  },
  {
    id: 12,
    category: 'commercial',
    type: 'interior',
    name: 'Restaurant Interior',
    style: 'Fine Dining',
    description:
      'A stylish dining space with a warm, inviting atmosphere.,Elegant wooden finishes, ambient lighting, and modern seating arrangements create a refined yet comfortable environment, while decorative accents highlight the restaurant’s contemporary charm.',
    images: [
      '/Portfolio/Commertial/Interior/Restaurant/R1.png',
      '/Portfolio/Commertial/Interior/Restaurant/R2.png',

    ],
  },
  {
    id: 13,
    category: 'commercial',
    type: 'interior',
    name: 'Salon Interior Design',
    style: 'Modern Chic',
    description:
      'A chic and modern salon featuring sleek styling stations with illuminated mirrors.,Neutral tones accented by metallic finishes and warm lighting create a luxurious atmosphere, while comfortable seating and elegant décor enhance the client experience.',
    images: [
      '/Portfolio/Commertial/Interior/saloon/beauty saloon/bs1.jpeg',
      '/Portfolio/Commertial/Interior/saloon/beauty saloon/bs2.jpeg',
    ],
  },
];

// ─── Modal / Lightbox ──────────────────────────────────────────────────────────
const Modal = ({ project, onClose }) => {
  const [imgIndex, setImgIndex] = useState(0);

  const prev = () =>
    setImgIndex((i) => (i - 1 + project.images.length) % project.images.length);
  const next = () =>
    setImgIndex((i) => (i + 1) % project.images.length);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="fixed inset-0 z-[100] flex items-center justify-center bg-[#0e0e0e]/95 backdrop-blur-md p-4"
      onClick={onClose}
    >
      <motion.div
        initial={{ y: 50, opacity: 0, scale: 0.98 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        exit={{ y: 20, opacity: 0, scale: 0.98 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className="relative w-full max-w-6xl glass shadow-2xl overflow-hidden flex flex-col md:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 z-20 p-2 text-white/50 hover:text-primary transition-colors group"
        >
          <X size={24} className="group-hover:rotate-90 transition-transform duration-500" />
        </button>

        {/* Image Slider Side */}
        <div className="relative w-full md:w-2/3 aspect-square md:aspect-auto overflow-hidden bg-black">
          <AnimatePresence mode="wait">
            <motion.img
              key={imgIndex}
              src={project.images[imgIndex]}
              alt={project.name}
              onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=1200'; }}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.6 }}
              className="w-full h-full object-cover"
            />
          </AnimatePresence>

          {project.images.length > 1 && (
            <>
              {/* Prev / Next */}
              <button
                onClick={prev}
                className="absolute left-4 top-1/2 -translate-y-1/2 p-3 bg-black/40 backdrop-blur-sm border border-white/5 hover:border-primary/50 text-white/70 hover:text-primary transition-all duration-300"
              >
                <ChevronLeft size={20} className="stroke-[1.5]" />
              </button>
              <button
                onClick={next}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-3 bg-black/40 backdrop-blur-sm border border-white/5 hover:border-primary/50 text-white/70 hover:text-primary transition-all duration-300"
              >
                <ChevronRight size={20} className="stroke-[1.5]" />
              </button>

              {/* Progress Lines */}
              <div className="absolute bottom-6 left-1/2 -translate-x-1/2 flex gap-2 w-1/2 max-w-[200px]">
                {project.images.map((_, i) => (
                  <button
                    key={i}
                    onClick={() => setImgIndex(i)}
                    className={`h-[2px] flex-1 transition-all duration-500 ${i === imgIndex ? 'bg-primary' : 'bg-white/20 hover:bg-white/50'}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Info Side */}
        <div className="w-full md:w-1/3 p-8 lg:p-12 flex flex-col justify-center bg-[#0e0e0e]/60">
          <div className="flex flex-wrap items-center gap-3 mb-8">
            <span className="text-[10px] uppercase tracking-[0.3em] text-primary border border-primary/20 px-4 py-2 bg-primary/[0.02]">
              {project.style}
            </span>
          </div>

          <h3 className="text-3xl lg:text-4xl font-playfair font-bold text-white mb-6 leading-tight">
            {project.name}
          </h3>

          <div className="w-12 h-[1px] bg-primary/40 mb-6" />

          <p className="text-white/50 leading-relaxed text-sm lg:text-base font-light italic mb-8">
            "{project.description}"
          </p>

          <div className="grid grid-cols-2 gap-6 pt-8 border-t border-white/5">
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">Category</p>
              <p className="text-sm text-white/80 capitalize">{project.category}</p>
            </div>
            <div>
              <p className="text-[10px] uppercase tracking-[0.2em] text-white/30 mb-2">Type</p>
              <p className="text-sm text-white/80 capitalize">{project.type}</p>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
};

// ─── Project Card ──────────────────────────────────────────────────────────────
const ProjectCard = ({ project, onClick, index }) => {
  const aspectClass = index % 3 === 0 ? "aspect-square" : index % 3 === 1 ? "aspect-[3/4]" : "aspect-[4/5]";

  return (
  <motion.div
    layout
    initial={{ opacity: 0, y: 50, scale: 0.95 }}
    animate={{ opacity: 1, y: 0, scale: 1 }}
    exit={{ opacity: 0, scale: 0.9 }}
    transition={{ delay: (index % 6) * 0.1, duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    onClick={() => onClick(project)}
    className={`group relative overflow-hidden ${aspectClass} cursor-pointer bg-[#0e0e0e]`}
  >
    <img
      src={project.images[0]}
      alt={project.name}
      onError={(e) => { e.target.onerror = null; e.target.src = 'https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&q=80&w=800'; }}
      className="w-full h-full object-cover origin-center opacity-80 grayscale transition-all duration-[1.5s] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:grayscale-0 group-hover:opacity-100 group-hover:scale-105"
    />
    
    <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-[#0e0e0e]/80 opacity-60 group-hover:opacity-100 transition-opacity duration-700" />

    <div className="absolute inset-x-4 bottom-4 z-20 flex flex-col justify-end p-6 border border-white/0 group-hover:border-white/10 glass translate-y-8 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]">
      <span className="text-primary uppercase tracking-[0.3em] font-medium text-[10px] mb-2">{project.style}</span>
      <h4 className="text-2xl font-playfair font-bold mb-2 text-white">{project.name}</h4>
      <p className="text-white/60 text-xs line-clamp-2 italic mb-4 leading-relaxed">{project.description}</p>
      
      <div className="flex items-center gap-3">
        <span className="text-[10px] uppercase tracking-[0.2em] text-primary">View Project</span>
        <div className="w-8 h-[1px] bg-primary/50 group-hover:w-16 group-hover:bg-primary transition-all duration-500" />
      </div>
    </div>
  </motion.div>
  );
};

// ─── Main Portfolio Component ──────────────────────────────────────────────────
const Portfolio = () => {
  const [category, setCategory] = useState('all');    // all | residential | commercial
  const [type, setType] = useState('all');             // all | exterior | interior
  const [selected, setSelected] = useState(null);

  const filtered = PROJECTS.filter((p) => {
    const catMatch = category === 'all' || p.category === category;
    const typeMatch = type === 'all' || p.type === type;
    return catMatch && typeMatch;
  });

  const catTabs = [
    { key: 'all', label: 'All Projects' },
    { key: 'residential', label: '🏡 Residential', icon: <Home size={14} /> },
    { key: 'commercial', label: '🏢 Commercial', icon: <Building2 size={14} /> },
  ];

  const typeTabs = [
    { key: 'all', label: 'All' },
    { key: 'exterior', label: 'Exterior' },
    { key: 'interior', label: 'Interior' },
  ];

  return (
    <section id="portfolio" className="py-32 bg-background relative overflow-hidden">
      {/* Decorative center line */}
      <div className="absolute left-1/2 top-0 w-[1px] h-full bg-gradient-to-b from-transparent via-primary/[0.05] to-transparent -translate-x-1/2 hidden lg:block" />

      <div className="container mx-auto px-6 md:px-12 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="section-label justify-center">Our Work</span>
          <h2 className="text-5xl md:text-6xl font-playfair font-bold mb-6">
            Featured <span className="text-gradient italic">Portfolio</span>
          </h2>
          <p className="text-white/40 max-w-2xl mx-auto leading-relaxed">
            A curated collection of residential and commercial design projects,
            reflecting our commitment to elegance, functionality, and timeless aesthetics.
          </p>
        </div>

        {/* Category Tabs */}
        <div className="flex justify-center gap-2 mb-5 flex-wrap">
          {catTabs.map((t) => (
            <button
              key={t.key}
              onClick={() => { setCategory(t.key); setType('all'); }}
              className={`px-6 py-2 text-sm uppercase tracking-widest transition-all duration-300 border ${category === t.key
                ? 'border-primary bg-primary text-black font-semibold'
                : 'border-white/10 text-secondary/50 hover:text-secondary hover:border-white/30'
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Sub-type Tabs */}
        <div className="flex justify-center gap-6 mb-14">
          {typeTabs.map((t) => (
            <button
              key={t.key}
              onClick={() => setType(t.key)}
              className={`text-xs uppercase tracking-[0.2em] pb-1 transition-all duration-300 border-b-2 ${type === t.key
                ? 'border-primary text-primary'
                : 'border-transparent text-secondary/30 hover:text-secondary/60'
                }`}
            >
              {t.label}
            </button>
          ))}
        </div>

        {/* Project Count */}
        <p className="text-secondary/30 text-xs uppercase tracking-widest mb-8 text-center">
          Showing {filtered.length} project{filtered.length !== 1 ? 's' : ''}
        </p>

        {/* Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 auto-rows-max items-start">
          <AnimatePresence mode="popLayout">
            {filtered.map((project, i) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={i}
                onClick={setSelected}
              />
            ))}
          </AnimatePresence>
        </div>

        {/* Empty State */}
        {filtered.length === 0 && (
          <div className="text-center py-24 text-secondary/30">
            <p className="text-xl font-playfair">No projects found.</p>
          </div>
        )}
      </div>

      {/* Modal */}
      <AnimatePresence>
        {selected && (
          <Modal project={selected} onClose={() => setSelected(null)} />
        )}
      </AnimatePresence>
    </section>
  );
};

export default Portfolio;
