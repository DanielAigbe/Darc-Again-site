import React from 'react';
import { motion } from 'framer-motion';
import BusinessCard from './BusinessCard';

export default function PortfolioGrid({ businesses, onBusinessClick }) {
  return (
    <section className="px-4 md:px-8 lg:px-16 py-24 md:py-40">
      <div className="max-w-screen-2xl mx-auto">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="mb-16 md:mb-24"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-12 h-px bg-foreground/30" />
            <span className="font-mono text-[10px] tracking-[0.4em] uppercase text-muted-foreground">
              The Portfolio
            </span>
          </div>
          <h2 className="font-display text-4xl md:text-6xl font-light text-foreground leading-tight max-w-2xl">
            Distinct entities, unified vision
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 md:gap-12 lg:gap-16">
          {businesses.map((business, index) => (
            <BusinessCard
              key={business.id}
              business={business}
              index={index}
              onClick={onBusinessClick}
            />
          ))}
        </div>
      </div>
    </section>
  );
}