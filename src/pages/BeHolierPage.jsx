import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';

export default function BeHolierPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-charcoal via-ink to-charcoal opacity-90" />
        <div className="absolute inset-0 bg-[url('/images/be-holier-hero.jpg')] bg-cover bg-center opacity-20" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-8 h-8 text-gold" />
              <h1 className="font-heading text-5xl md:text-7xl tracking-[0.1em] text-ivory">
                BE HOLIER
              </h1>
              <Sparkles className="w-8 h-8 text-gold" />
            </div>
            <p className="font-body text-lg md:text-xl text-ivory/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              An extension of DARĆ AGAIN's vision: pieces that inspire you to rise higher, with refined details and aspirational energy.
            </p>
            <Link
              to="/shop?brand=be-holier"
              className="inline-flex items-center gap-2 bg-gold text-ink px-8 py-4 font-body text-sm tracking-[0.15em] uppercase hover:bg-gold/90 transition-colors"
            >
              Shop BE HOLIER
              <ArrowRight className="w-4 h-4" />
            </Link>
          </motion.div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-ink mb-8">
              Embrace Timeless Elevation
            </h2>
            <p className="font-body text-ink/70 leading-relaxed mb-8">
              BE HOLIER represents the aspirational side of DARĆ AGAIN. These pieces are crafted with elevated craftsmanship,
              featuring premium materials, crystal accents, and designs that encourage personal growth and refined elegance.
              Each item serves as a reminder to rise to your highest self.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-heading text-xl text-ink mb-2">Refined Craftsmanship</h3>
                <p className="font-body text-sm text-ink/60">Premium materials and attention to detail</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-heading text-xl text-ink mb-2">Aspirational Energy</h3>
                <p className="font-body text-sm text-ink/60">Pieces that inspire personal elevation</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Sparkles className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-heading text-xl text-ink mb-2">Statement Design</h3>
                <p className="font-body text-sm text-ink/60">Bold, elegant pieces for the discerning</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 md:px-8 bg-taupe/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-ink mb-4">
              Featured BE HOLIER Pieces
            </h2>
            <p className="font-body text-ink/70 max-w-2xl mx-auto">
              Discover our collection of elevated accessories designed to inspire and elevate.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder products - replace with actual data */}
            {[1, 2, 3].map((item) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: item * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-square bg-taupe/20 rounded-lg mb-4 overflow-hidden">
                  <div className="w-full h-full bg-gradient-to-br from-gold/20 to-ink/20 flex items-center justify-center">
                    <Sparkles className="w-12 h-12 text-gold/50" />
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-body tracking-[0.1em] uppercase bg-gold/10 text-gold px-2 py-1 rounded">
                      BE HOLIER
                    </span>
                  </div>
                  <h3 className="font-heading text-lg text-ink group-hover:text-gold transition-colors">
                    Elevated Clutch #{item}
                  </h3>
                  <p className="font-body text-ink/60 text-sm">
                    Crystal-accented design with premium hardware
                  </p>
                  <p className="font-body text-gold font-medium">
                    ₦75,000
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop?brand=be-holier"
              className="inline-flex items-center gap-2 bg-ink text-ivory px-8 py-4 font-body text-sm tracking-[0.15em] uppercase hover:bg-charcoal transition-colors"
            >
              View All BE HOLIER
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 md:px-8">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-3xl md:text-4xl text-ink mb-6">
              Experience the Elevation
            </h2>
            <p className="font-body text-ink/70 mb-8 max-w-2xl mx-auto">
              Ready to embrace your highest self? Explore our BE HOLIER collection and discover pieces that elevate your everyday.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop?brand=be-holier"
                className="bg-gold text-ink px-8 py-4 font-body text-sm tracking-[0.15em] uppercase hover:bg-gold/90 transition-colors"
              >
                Shop Now
              </Link>
              <a
                href="https://wa.me/1234567890?text=Hi%20Ms.%20Wondu,%20I'm%20interested%20in%20BE%20HOLIER%20pieces"
                className="border border-ink text-ink px-8 py-4 font-body text-sm tracking-[0.15em] uppercase hover:bg-ink hover:text-ivory transition-colors"
              >
                DM to Inquire
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}