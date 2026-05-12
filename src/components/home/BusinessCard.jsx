import React, { useState } from 'react';
import { motion } from 'framer-motion';

export default function BusinessCard({ business, index, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  const accentColor = business.accent_color || '#0A0A0A';

  return (
    <motion.div
      initial={{ opacity: 0, y: 60 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-100px" }}
      transition={{ duration: 0.8, delay: index * 0.15, ease: [0.22, 1, 0.36, 1] }}
      className="group cursor-pointer"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onClick?.(business)}
    >
      <div className="relative overflow-hidden aspect-[3/2] mb-6">
        {business.image_url ? (
          <img
            src={business.image_url}
            alt={`${business.name} — ${business.sector}`}
            className="w-full h-full object-cover transition-all duration-700 ease-out"
            style={{
              filter: isHovered ? 'grayscale(0%) blur(0px)' : 'grayscale(100%) blur(1px)',
              transform: isHovered ? 'scale(1.03)' : 'scale(1)',
            }}
          />
        ) : (
          <div className="w-full h-full bg-muted" />
        )}
        <div 
          className="absolute bottom-0 left-0 h-[2px] transition-all duration-500 ease-out"
          style={{ 
            backgroundColor: accentColor,
            width: isHovered ? '100%' : '0%'
          }}
        />
      </div>

      <div className="flex items-start justify-between gap-4">
        <div>
          <h3 className="font-display text-2xl md:text-3xl font-light text-foreground leading-tight">
            {business.name}
          </h3>
          <p className="font-mono text-xs tracking-[0.2em] uppercase text-muted-foreground mt-2">
            {business.sector}
          </p>
        </div>
        <div className="font-mono text-xs text-muted-foreground shrink-0 mt-2">
          {business.founded_year && `Est. ${business.founded_year}`}
        </div>
      </div>

      {business.description && (
        <p className="font-mono text-sm text-muted-foreground mt-4 leading-relaxed max-w-md">
          {business.description}
        </p>
      )}
    </motion.div>
  );
}