import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, ChefHat, Heart } from 'lucide-react';

export default function OrderAgainPage() {
  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gold/20 via-ivory to-blush/30" />
        <div className="absolute inset-0 bg-[url('/images/order-again-hero.jpg')] bg-cover bg-center opacity-10" />
        
        <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="flex items-center justify-center gap-2 mb-6">
              <ChefHat className="w-8 h-8 text-gold" />
              <h1 className="font-heading text-5xl md:text-7xl tracking-[0.1em] text-ink">
                ORDER AGAIN
              </h1>
              <Heart className="w-8 h-8 text-gold" />
            </div>
            <p className="font-body text-lg md:text-xl text-ink/80 mb-8 max-w-2xl mx-auto leading-relaxed">
              Brand 2 by Ms. Wonu – Your Online 5-Star Restaurant: Crave-worthy treats, gift experiences, and reasons to order again.
            </p>
            <Link
              to="/shop?brand=order-again"
              className="inline-flex items-center gap-2 bg-gold text-ink px-8 py-4 font-body text-sm tracking-[0.15em] uppercase hover:bg-gold/90 transition-colors"
            >
              Indulge Now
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
              5-Star Indulgence in Every Box
            </h2>
            <p className="font-body text-ink/70 leading-relaxed mb-8">
              ORDER AGAIN brings the luxury of fine dining to your doorstep. Curated bundles of premium chocolates,
              artisanal wafers, and thoughtful gift experiences – each designed to create memorable moments and
              irresistible reasons to come back for more.
            </p>
            <div className="grid md:grid-cols-3 gap-8 mt-12">
              <div className="text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-heading text-xl text-ink mb-2">Premium Curations</h3>
                <p className="font-body text-sm text-ink/60">Hand-selected treats and bundles</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-heading text-xl text-ink mb-2">Repeat Indulgence</h3>
                <p className="font-body text-sm text-ink/60">Crave-worthy experiences you want again</p>
              </div>
              <div className="text-center">
                <div className="w-16 h-16 bg-gold/10 rounded-full flex items-center justify-center mx-auto mb-4">
                  <ChefHat className="w-8 h-8 text-gold" />
                </div>
                <h3 className="font-heading text-xl text-ink mb-2">Restaurant Luxury</h3>
                <p className="font-body text-sm text-ink/60">5-star quality in every delivery</p>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20 px-4 md:px-8 bg-gold/5">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="font-heading text-3xl md:text-4xl text-ink mb-4">
              Featured ORDER AGAIN Bundles
            </h2>
            <p className="font-body text-ink/70 max-w-2xl mx-auto">
              Discover our collection of crave-worthy treats and gift experiences.
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {/* Placeholder products - replace with actual data */}
            {[
              { name: "Chocolate Indulgence Box", price: "₦15,000", desc: "Premium chocolate selection" },
              { name: "Wafer Gift Set", price: "₦12,000", desc: "Artisanal wafer collection" },
              { name: "Luxury Treat Bundle", price: "₦25,000", desc: "Mixed premium sweets" },
              { name: "Repeat Customer Box", price: "₦18,000", desc: "Curated favorites" },
              { name: "Gift Experience", price: "₦35,000", desc: "Complete indulgence set" },
              { name: "Mini Indulgence", price: "₦8,000", desc: "Perfect small treat" }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.1 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="aspect-square bg-gold/10 rounded-lg mb-4 overflow-hidden flex items-center justify-center">
                  <ChefHat className="w-16 h-16 text-gold/50" />
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-body tracking-[0.1em] uppercase bg-gold/10 text-gold px-2 py-1 rounded">
                      ORDER AGAIN
                    </span>
                  </div>
                  <h3 className="font-heading text-lg text-ink group-hover:text-gold transition-colors">
                    {item.name}
                  </h3>
                  <p className="font-body text-ink/60 text-sm">
                    {item.desc}
                  </p>
                  <p className="font-body text-gold font-medium">
                    {item.price}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-12">
            <Link
              to="/shop?brand=order-again"
              className="inline-flex items-center gap-2 bg-ink text-ivory px-8 py-4 font-body text-sm tracking-[0.15em] uppercase hover:bg-charcoal transition-colors"
            >
              View All Bundles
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
              Ready for Your Next Indulgence?
            </h2>
            <p className="font-body text-ink/70 mb-8 max-w-2xl mx-auto">
              Experience 5-star luxury at home. Our bundles are designed to delight and create unforgettable moments.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                to="/shop?brand=order-again"
                className="bg-gold text-ink px-8 py-4 font-body text-sm tracking-[0.15em] uppercase hover:bg-gold/90 transition-colors"
              >
                Shop Bundles
              </Link>
              <a
                href="https://wa.me/1234567890?text=Hi%20Ms.%20Wondu,%20I'm%20interested%20in%20ORDER%20AGAIN%20bundles"
                className="border border-ink text-ink px-8 py-4 font-body text-sm tracking-[0.15em] uppercase hover:bg-ink hover:text-ivory transition-colors"
              >
                DM for Custom Orders
              </a>
            </div>
            <p className="font-body text-sm text-ink/60 mt-6">
              🌍 Worldwide Delivery Available
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}