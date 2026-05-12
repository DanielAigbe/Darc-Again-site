import React from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import Navbar from "../components/darc/Navbar";
import Footer from "../components/darc/Footer";
import founderImage from "../assets/images/founder.jpg";

export default function AboutPage() {
  return (
    <div className="bg-ivory min-h-screen">
      <Navbar />
      <div className="pt-24 md:pt-32">
        {/* Hero */}
        <div className="relative h-[40vh] overflow-hidden">
          <img
            src="/images/hero1.png"
            alt="DARĆ AGAIN"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-obsidian/70 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.9 }}
              className="text-center"
            >
              <p className="font-body text-[10px] tracking-[0.5em] uppercase text-gold mb-4">
                The Story
              </p>
              <h1 className="font-heading text-4xl md:text-6xl text-white">
                About DARĆ AGAIN
              </h1>
            </motion.div>
          </div>
        </div>

        <div className="max-w-7xl mx-auto px-4 md:px-8 py-24 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9 }}
          >
            <div className="relative">
              <div className="aspect-[3/4] overflow-hidden max-w-sm mx-auto md:mx-0">
                 <img
                   src={founderImage}
                   alt="Ms. Wonu – Founder"
                   className="w-full h-full object-cover"
                 />
              </div>
              <div className="absolute bottom-0 left-0 right-0 max-w-sm mx-auto md:mx-0 bg-gold px-5 py-4">
                <p className="font-body text-[10px] tracking-widest uppercase text-ink/60">
                  Ms. Wonu – Founder & Creative Director
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.9, delay: 0.1 }}
          >
            <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-4">
              Our Mission
            </p>
            <h2 className="font-heading text-3xl md:text-4xl text-ink mb-6">
              Built with Purpose. Worn with Power.
            </h2>
            <div className="w-12 h-px bg-gold mb-8" />
            <div className="space-y-5 font-body text-[14px] text-ink/60 leading-relaxed">
              <p>
                DARĆ AGAIN was born from one woman's refusal to choose between
                luxury and accessibility. Founded by Ms. Wonu, the brand started
                as a dream and a determination to create something real —
                something that women could hold and feel powerful in.
              </p>
              <p>
                The PROWL BAE collection is the heart of the brand. Structured.
                Bold. Unapologetically feminine. Each bag is sourced for
                quality, tested for durability, and designed to outlast every
                trend that comes and goes.
              </p>
              <p>
                We believe that the right bag changes how you walk into a room.
                DARĆ AGAIN exists to give you that power — for every occasion,
                every destination, every version of yourself.
              </p>
              <p className="text-ink/80 italic font-heading text-lg font-normal">
                "I wanted to build something that women would choose on purpose
                — not because it was the cheapest option, but because it was the
                right one."
              </p>
              <p className="text-gold">— Ms. Wonu, Founder</p>
            </div>
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                to="/shop"
                className="bg-ink text-ivory font-body text-[11px] tracking-[0.3em] uppercase px-8 py-3.5 hover:bg-ink/80 transition-colors"
              >
                Shop Now
              </Link>
              <a
                href="https://tiktok.com/@darcagain"
                target="_blank"
                rel="noopener noreferrer"
                className="border border-ink/20 text-ink font-body text-[11px] tracking-[0.3em] uppercase px-8 py-3.5 hover:border-gold hover:text-gold transition-all duration-300"
              >
                Follow on TikTok
              </a>
            </div>
          </motion.div>
        </div>

        {/* Values */}
        <div className="bg-[#F5F2EE] py-24 px-4 md:px-8 border-t border-taupe/20">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-4">
                Our Values
              </p>
              <h2 className="font-heading text-3xl md:text-4xl text-ink">
                What We Stand For
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Craftsmanship",
                  desc: "Every bag passes a strict quality check before it reaches your hands. Premium faux leather, durable stitching, solid gold-finish hardware.",
                },
                {
                  title: "Accessibility",
                  desc: "Luxury shouldn't require a luxury income. DARĆ AGAIN makes premium handbags attainable without compromising on feel or quality.",
                },
                {
                  title: "Community",
                  desc: "We grow with our customers. Every TikTok, every DM, every review shapes what PROWL BAE becomes next. This brand belongs to all of us.",
                },
              ].map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: i * 0.1 }}
                  className="bg-white border border-taupe/30 p-8 hover:border-gold/40 hover:shadow-sm transition-all duration-300"
                >
                  <div className="w-8 h-px bg-gold mb-6" />
                  <h3 className="font-heading text-lg text-ink mb-4">
                    {v.title}
                  </h3>
                  <p className="font-body text-[13px] text-ink/50 leading-relaxed">
                    {v.desc}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
}
