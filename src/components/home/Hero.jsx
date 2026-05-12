import React from 'react';
import { motion } from 'framer-motion';
import Ticker from './Ticker';

export default function Hero({ businesses }) {
  return (
    <section className="min-h-screen flex flex-col justify-center items-center relative px-4">
      <div className="flex-1 flex flex-col justify-center items-center w-full max-w-screen-2xl">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1] }}
          className="text-center"
        >
          <p className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground mb-6 md:mb-8">
            Portfolio of Ventures
          </p>
          <h1 
            className="font-display font-300 leading-[0.85] tracking-tight text-foreground"
            style={{ fontSize: 'clamp(3.5rem, 15vw, 14rem)' }}
          >
            The Group
          </h1>
          <p className="font-mono text-xs md:text-sm tracking-[0.2em] uppercase text-muted-foreground mt-6 md:mt-10 max-w-xl mx-auto leading-relaxed">
            A sovereign portfolio of distinct ventures united by a singular vision for excellence
          </p>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 0.8 }}
        className="w-full mt-auto"
      >
        <Ticker businesses={businesses} />
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1, delay: 1.2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <div className="flex flex-col items-center gap-2">
          <span className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground">
            Scroll
          </span>
          <div className="w-px h-8 bg-foreground/20" />
        </div>
      </motion.div>
    </section>
  );
}