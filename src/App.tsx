import { useState } from 'react';
import AnimatedBackground from './components/AnimatedBackground';
import IntroSplash from './components/IntroSplash';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Competencies from './components/Competencies';
import Experience from './components/Experience';
import Education from './components/Education';
import Awards from './components/Awards';
import Extracurricular from './components/Extracurricular';
import Posts from './components/Posts';
import { motion } from 'motion/react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);

  return (
    <div className="min-h-screen bg-[#020617] text-slate-300 font-sans selection:bg-cyan-500/30 selection:text-cyan-200 overflow-x-hidden">
      {showSplash && <IntroSplash onComplete={() => setShowSplash(false)} />}
      
      {!showSplash && (
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, ease: "easeOut" }}
          className="relative z-10"
        >
          <AnimatedBackground />
          <Navbar />
          
          <main className="flex flex-col gap-12 sm:gap-24 pb-24">
            <Hero />
            <Education />
            <Experience />
            <Competencies />
            <Awards />
            <Extracurricular />
            <Posts />
          </main>
          
          <footer className="py-8 text-center text-slate-500 text-sm border-t border-white/5 relative z-10 bg-slate-950/50 backdrop-blur-md">
            <p>© {new Date().getFullYear()} Prajwal Kumar KV. All rights reserved.</p>
          </footer>
        </motion.div>
      )}
    </div>
  );
}
