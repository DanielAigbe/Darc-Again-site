import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

export default function Navigation({ businesses, onBusinessClick }) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 100);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const handleBusinessClick = (business) => {
    setIsOpen(false);
    onBusinessClick?.(business);
  };

  return (
    <>
      <header 
        className={`fixed top-0 left-0 right-0 z-40 transition-all duration-500 ${
          scrolled ? 'py-4' : 'py-6 md:py-8'
        }`}
      >
        <div className="px-4 md:px-8 lg:px-16 flex items-center justify-between">
          <a 
            href="/" 
            className="font-display text-lg md:text-xl text-foreground tracking-tight focus-visible:ring-2 focus-visible:ring-foreground"
          >
            The Group
          </a>
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="p-2 focus-visible:ring-2 focus-visible:ring-foreground relative z-50"
            aria-label={isOpen ? 'Close menu' : 'Open menu'}
          >
            {isOpen ? (
              <X className="w-5 h-5 text-foreground" />
            ) : (
              <Menu className="w-5 h-5 text-foreground" />
            )}
          </button>
        </div>
      </header>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            className="fixed inset-0 z-30 bg-background"
          >
            <div className="h-full flex flex-col justify-center px-4 md:px-8 lg:px-16">
              <nav className="max-w-screen-xl mx-auto w-full">
                <div className="flex items-center gap-4 mb-12">
                  <div className="w-12 h-px bg-foreground/30" />
                  <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
                    Navigate
                  </span>
                </div>

                <div className="space-y-2">
                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.1 }}
                    onClick={() => { setIsOpen(false); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className="block w-full text-left font-display text-4xl md:text-6xl font-light text-foreground hover:text-muted-foreground transition-colors py-3 focus-visible:ring-2 focus-visible:ring-foreground"
                  >
                    Home
                  </motion.button>

                  {businesses.map((business, i) => (
                    <motion.button
                      key={business.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.15 + i * 0.05 }}
                      onClick={() => handleBusinessClick(business)}
                      className="block w-full text-left font-display text-4xl md:text-6xl font-light text-foreground hover:text-muted-foreground transition-colors py-3 focus-visible:ring-2 focus-visible:ring-foreground"
                    >
                      {business.name}
                    </motion.button>
                  ))}

                  <motion.button
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + businesses.length * 0.05 }}
                    onClick={() => {
                      setIsOpen(false);
                      document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="block w-full text-left font-display text-4xl md:text-6xl font-light text-foreground hover:text-muted-foreground transition-colors py-3 focus-visible:ring-2 focus-visible:ring-foreground"
                  >
                    Contact
                  </motion.button>
                </div>
              </nav>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}