import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, ExternalLink } from 'lucide-react';

export default function BusinessDetail({ business, onClose }) {
  if (!business) return null;

  const accentColor = business.accent_color || '#0A0A0A';

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.4 }}
        className="fixed inset-0 z-50 bg-background/95 backdrop-blur-sm overflow-y-auto"
      >
        <div className="min-h-screen px-4 md:px-8 lg:px-16 py-8">
          <div className="max-w-screen-xl mx-auto">
            {/* Header */}
            <div className="flex items-center justify-between mb-12 md:mb-20">
              <span className="font-mono text-xs tracking-[0.3em] uppercase text-muted-foreground">
                {business.sector}
              </span>
              <button
                onClick={onClose}
                className="p-2 hover:bg-muted transition-colors focus-visible:ring-2 focus-visible:ring-foreground"
                aria-label="Close detail view"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Title */}
            <motion.h2
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-display text-5xl md:text-8xl font-light text-foreground leading-[0.9] mb-12"
            >
              {business.name}
            </motion.h2>

            <div 
              className="w-full h-px mb-12" 
              style={{ backgroundColor: accentColor }} 
            />

            {/* Content Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8 md:gap-12">
              {/* Spec Sheet */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.2 }}
                className="md:col-span-1 space-y-6"
              >
                {business.founded_year && (
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">Founded</p>
                    <p className="font-mono text-sm text-foreground">{business.founded_year}</p>
                  </div>
                )}
                <div>
                  <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">Sector</p>
                  <p className="font-mono text-sm text-foreground">{business.sector}</p>
                </div>
                {business.key_metric && (
                  <div>
                    <p className="font-mono text-[10px] tracking-[0.3em] uppercase text-muted-foreground mb-1">Key Metric</p>
                    <p className="font-mono text-sm text-foreground">{business.key_metric}</p>
                  </div>
                )}
                {business.website_url && (
                  <a
                    href={business.website_url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 font-mono text-xs tracking-wider uppercase text-foreground hover:text-muted-foreground transition-colors focus-visible:ring-2 focus-visible:ring-foreground"
                  >
                    Visit Website <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </motion.div>

              {/* Main Content */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="md:col-span-3"
              >
                {business.image_url && (
                  <div className="aspect-[3/2] overflow-hidden mb-12">
                    <img
                      src={business.image_url}
                      alt={business.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <p className="font-display text-xl md:text-2xl font-light text-foreground leading-relaxed mb-8">
                  {business.description}
                </p>
                {business.long_description && (
                  <p className="font-mono text-sm text-muted-foreground leading-[1.8] max-w-2xl">
                    {business.long_description}
                  </p>
                )}
              </motion.div>
            </div>
          </div>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}