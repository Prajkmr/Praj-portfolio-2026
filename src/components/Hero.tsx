import { motion, AnimatePresence } from 'motion/react';
import { Mail, Phone, Linkedin, MapPin } from 'lucide-react';
import { resumeData } from '../data/resume';
import { useState, useEffect } from 'react';

export default function Hero() {
  const { personal } = resumeData;
  const [titleIndex, setTitleIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setTitleIndex((prev) => (prev + 1) % personal.rotatingTitles.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [personal.rotatingTitles.length]);

  return (
    <section id="hero" className="relative min-h-screen flex flex-col items-center justify-center pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl w-full mx-auto flex flex-col items-center text-center z-10">
        {/* The Hook */}
        <motion.h1 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.8, duration: 0.8 }}
          className="text-5xl sm:text-7xl font-bold tracking-tight text-white mb-4"
        >
          {personal.name}
        </motion.h1>

        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.0, duration: 0.8 }}
          className="h-12 sm:h-16 flex items-center justify-center overflow-hidden"
        >
          <AnimatePresence mode="wait">
            <motion.h2
              key={titleIndex}
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -40, opacity: 0 }}
              transition={{ duration: 0.5, ease: "easeInOut" }}
              className="text-xl sm:text-3xl font-light text-slate-300 tracking-wide"
            >
              {personal.rotatingTitles[titleIndex]}
            </motion.h2>
          </AnimatePresence>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 2.2, duration: 0.8 }}
          className="mt-8 flex flex-col sm:flex-row flex-wrap items-center justify-center gap-x-4 gap-y-3 text-slate-400 font-mono text-sm"
        >
          <a href={`mailto:${personal.contact.email}`} className="flex items-center gap-2 hover:text-cyan-300 transition-colors">
            <Mail className="w-4 h-4 text-cyan-500" />
            <span>{personal.contact.email}</span>
          </a>

          <span className="hidden sm:inline text-slate-600">•</span>

          <a href={`tel:${personal.contact.phone}`} className="flex items-center gap-2 hover:text-cyan-300 transition-colors">
            <Phone className="w-4 h-4 text-cyan-500" />
            <span>{personal.contact.phone}</span>
          </a>

          <span className="hidden sm:inline text-slate-600">•</span>

          <a href={`tel:${personal.contact.phoneIndia}`} className="flex items-center gap-2 hover:text-cyan-300 transition-colors">
            <Phone className="w-4 h-4 text-cyan-500" />
            <span>{personal.contact.phoneIndia}</span>
          </a>

          <span className="hidden sm:inline text-slate-600">•</span>

          <a href={`https://${personal.contact.linkedin}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-2 hover:text-cyan-300 transition-colors">
            <Linkedin className="w-4 h-4 text-cyan-500" />
            <span>LinkedIn</span>
          </a>

          <span className="hidden sm:inline text-slate-600">•</span>

          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-purple-400" />
            <span>{personal.contact.location}</span>
            <span className="mx-1 text-slate-600">|</span>
            <span className="text-cyan-400/80">{personal.contact.relocation}</span>
          </div>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 3, duration: 1 }}
          className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs font-mono text-slate-500 uppercase tracking-widest">Scroll</span>
          <motion.div 
            animate={{ y: [0, 10, 0] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
            className="w-[1px] h-12 bg-gradient-to-b from-cyan-500 to-transparent"
          />
        </motion.div>
      </div>
    </section>
  );
}
