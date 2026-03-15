import { motion, useScroll, useSpring } from 'motion/react';
import { useState, useEffect } from 'react';
import { Menu, X, Download } from 'lucide-react';

const sections = [
  { id: 'hero', label: 'Home' },
  { id: 'education', label: 'Education' },
  { id: 'experience', label: 'Experience' },
  { id: 'competencies', label: 'Skills' },
  { id: 'awards', label: 'Awards' },
  { id: 'extracurricular', label: 'Extracurricular' },
  { id: 'posts', label: 'Posts' },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    restDelta: 0.001
  });

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const sectionElements = sections.map(s => document.getElementById(s.id));
      
      let current = 'hero';
      sectionElements.forEach((el) => {
        if (el && currentScrollY >= el.offsetTop - 200) {
          current = el.id;
        }
      });
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      window.scrollTo({
        top: el.offsetTop - 80,
        behavior: 'smooth'
      });
    }
    setIsOpen(false);
  };

  return (
    <>
      <motion.div
        className="fixed top-0 left-0 right-0 h-1 bg-gradient-to-r from-cyan-400 to-purple-500 origin-left z-50"
        style={{ scaleX }}
      />
      
      <nav className="fixed top-0 left-0 right-0 z-40 px-4 sm:px-6 lg:px-8 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="group flex items-center cursor-pointer font-harrington text-[22px] tracking-wide"
            onClick={() => scrollTo('hero')}
          >
            <span className="text-white">P</span>
            <span className="text-white max-w-0 overflow-hidden opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 transition-all duration-500 ease-in-out whitespace-nowrap">
              rajwal&nbsp;
            </span>
            <span className="text-cyan-400">K</span>
            <span className="text-cyan-400 max-w-0 overflow-hidden opacity-0 group-hover:max-w-[100px] group-hover:opacity-100 transition-all duration-500 ease-in-out whitespace-nowrap">
              umar
            </span>
          </motion.div>

          {/* Desktop Nav */}
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="hidden md:flex items-center gap-1 bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-full px-2 py-1"
          >
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={`px-4 py-2 rounded-full text-sm font-medium transition-colors ${
                  activeSection === section.id 
                    ? 'bg-white/10 text-cyan-300' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {section.label}
              </button>
            ))}
            <a
              href="/Prajwal's CV-Mar'26.pdf"
              download="Prajwal_CV.pdf"
              className="ml-2 px-4 py-2 rounded-full text-sm font-medium bg-gradient-to-r from-cyan-500 to-purple-600 text-white hover:from-cyan-400 hover:to-purple-500 transition-all flex items-center gap-2 shadow-lg shadow-cyan-500/20"
            >
              <Download className="w-4 h-4" />
              Resume
            </a>
          </motion.div>

          {/* Mobile Menu Toggle */}
          <div className="md:hidden">
            <button 
              onClick={() => setIsOpen(!isOpen)}
              className="p-2 text-slate-300 hover:text-white bg-slate-900/50 backdrop-blur-md border border-white/10 rounded-full"
            >
              {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Nav */}
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="md:hidden absolute top-full left-4 right-4 mt-2 bg-slate-900/95 backdrop-blur-xl border border-white/10 rounded-2xl p-4 flex flex-col gap-2 shadow-2xl"
          >
            {sections.map((section) => (
              <button
                key={section.id}
                onClick={() => scrollTo(section.id)}
                className={`px-4 py-3 rounded-xl text-left font-medium transition-colors ${
                  activeSection === section.id 
                    ? 'bg-white/10 text-cyan-300' 
                    : 'text-slate-400 hover:text-white hover:bg-white/5'
                }`}
              >
                {section.label}
              </button>
            ))}
            <a
              href="/Prajwal's CV-Mar'26.pdf"
              download="Prajwal_CV.pdf"
              className="mt-2 px-4 py-3 rounded-xl font-medium bg-gradient-to-r from-cyan-500 to-purple-600 text-white flex items-center justify-center gap-2 shadow-lg shadow-cyan-500/20"
              onClick={() => setIsOpen(false)}
            >
              <Download className="w-5 h-5" />
              Download Resume
            </a>
          </motion.div>
        )}
      </nav>
    </>
  );
}
