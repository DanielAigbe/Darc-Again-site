import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Star, Play, Globe, Package, Shield, Sparkles } from 'lucide-react';
import Navbar from '../components/darc/Navbar';
import Footer from '../components/darc/Footer';
import ProductCard from '../components/darc/ProductCard';
import WaitlistPopup from '../components/darc/WaitlistPopup';
import productsData from '@/data/products.json';
import testimonialsData from '@/data/testimonials.json';

const HERO_SLIDES = [
  {
    image: '/images/hero1.png',
    tag: 'PROWL BAE Collection · 2026',
    title: 'Embodied in\nTimeless Elegance',
    sub: 'You\'ve got to experience the beauty of DARĆ.',
    cta: 'Explore the Collection',
  },
  {
    image: '/images/p1.png',
    tag: 'Rare Edition',
    title: 'The Leopard\nIs Calling',
    sub: 'Rare. Wild. Utterly Iconic. Only a few left.',
    cta: 'Shop Leopard Edition',
  },
  {
    image: '/images/p3.png',
    tag: 'New Arrival',
    title: 'Rich Depth,\nBold Statement',
    sub: 'Burgundy structured luxury — for the woman who commands the room.',
    cta: 'Shop Now',
  },
];

const STATS = [
  { value: '20+', label: 'Countries' },
  { value: '500+', label: 'Happy Customers' },
  { value: '100%', label: 'Quality Checked' },
  { value: '2–7', label: 'Days Delivery' },
];

const FEATURES = [
  { icon: Sparkles, title: 'Premium Faux Leather', desc: 'Crafted to feel and look luxurious — without the luxury price tag.' },
  { icon: Globe, title: 'Ships Worldwide', desc: 'Your PROWL BAE finds you wherever you are. Nigeria to New York and beyond.' },
  { icon: Package, title: 'Luxury Gift Packaging', desc: 'Every order arrives in a sleek gift box — perfect to unbox or gift someone special.' },
  { icon: Shield, title: 'Secure & Trusted', desc: 'Paystack, Flutterwave, Stripe and PayPal accepted. 100% safe checkout.' },
];

/* ─── Hero ─────────────────────────────────────────────── */
function HeroSection() {
  const [current, setCurrent] = useState(0);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    if (!autoplay) return;
    const t = setInterval(() => setCurrent(c => (c + 1) % HERO_SLIDES.length), 6000);
    return () => clearInterval(t);
  }, [autoplay]);

  const prev = () => { setAutoplay(false); setCurrent(c => (c - 1 + HERO_SLIDES.length) % HERO_SLIDES.length); };
  const next = () => { setAutoplay(false); setCurrent(c => (c + 1) % HERO_SLIDES.length); };
  const slide = HERO_SLIDES[current];

  return (
    <section className="relative h-[92vh] min-h-[580px] overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div key={current} initial={{ opacity: 0, scale: 1.04 }} animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0 }} transition={{ duration: 1.2, ease: 'easeInOut' }} className="absolute inset-0">
          <img src={slide.image} alt={slide.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-b from-ink/60 via-ink/30 to-ink/75" />
        </motion.div>
      </AnimatePresence>

      <div className="relative z-10 h-full flex flex-col justify-center items-center text-center px-4">
        <motion.p key={`tag-${current}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}
          className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-5">
          {slide.tag}
        </motion.p>
        <motion.h1 key={`title-${current}`} initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.85, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
          className="font-heading text-5xl sm:text-6xl md:text-[5.5rem] leading-[1.05] text-ivory mb-5 whitespace-pre-line max-w-3xl"
          style={{ textShadow: '0 4px 60px rgba(0,0,0,0.4)' }}>
          {slide.title}
        </motion.h1>
        <motion.p key={`sub-${current}`} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="font-body text-sm md:text-base text-ivory/65 max-w-sm mb-10 leading-relaxed tracking-wide">
          {slide.sub}
        </motion.p>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.45 }} className="flex flex-col sm:flex-row gap-3">
          <Link to="/shop"
            className="inline-block bg-gold text-ink font-body text-[11px] tracking-[0.35em] uppercase px-10 py-4 font-semibold hover:bg-gold-light transition-all duration-300"
            style={{ boxShadow: '0 0 40px rgba(184,150,62,0.35)' }}>
            {slide.cta}
          </Link>
          <Link to="/about"
            className="inline-block border border-ivory/40 text-ivory font-body text-[11px] tracking-[0.3em] uppercase px-8 py-4 hover:border-ivory/80 transition-all duration-300">
            Our Story
          </Link>
        </motion.div>
      </div>

      <button onClick={prev} className="absolute left-4 md:left-8 top-1/2 -translate-y-1/2 z-20 text-ivory/40 hover:text-gold transition-colors p-2">
        <ChevronLeft className="w-6 h-6" />
      </button>
      <button onClick={next} className="absolute right-4 md:right-8 top-1/2 -translate-y-1/2 z-20 text-ivory/40 hover:text-gold transition-colors p-2">
        <ChevronRight className="w-6 h-6" />
      </button>

      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex gap-2 z-20">
        {HERO_SLIDES.map((_, i) => (
          <button key={i} onClick={() => { setAutoplay(false); setCurrent(i); }}
            className={`transition-all duration-400 h-[2px] ${i === current ? 'w-8 bg-gold' : 'w-4 bg-ivory/30'}`} />
        ))}
      </div>
    </section>
  );
}

/* ─── Stats Strip ───────────────────────────────────────── */
function StatsStrip() {
  return (
    <div className="bg-ivory border-b border-taupe/30">
      <div className="max-w-7xl mx-auto px-4 md:px-8 py-6 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-0 divide-y-2 md:divide-y-0 md:divide-x divide-taupe/20">
        {STATS.map((s, i) => (
          <div key={i} className="flex flex-col items-center text-center py-2 md:py-0">
            <span className="font-heading text-3xl text-ink font-medium">{s.value}</span>
            <span className="font-body text-[10px] tracking-[0.3em] uppercase text-ink/40 mt-1">{s.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

/* ─── Trust Badges ──────────────────────────────────────── */
function TrustBadges() {
  const badges = [
    '🌍 Worldwide Delivery',
    '✦ Handcrafted with Care',
    '💎 Fashion Lovers in 20+ Countries',
    '📦 Luxury Gift Packaging',
    '🔒 Secure Checkout',
    '↩️ 7-Day Return Policy',
  ];
  return (
    <div className="bg-ink overflow-hidden py-4 border-b border-ivory/8">
      <div className="animate-ticker flex whitespace-nowrap">
        {[...badges, ...badges].map((b, i) => (
          <span key={i} className="font-body text-[10px] tracking-[0.3em] uppercase text-ivory/50 mx-10 shrink-0">{b}</span>
        ))}
      </div>
    </div>
  );
}

/* ─── Best Sellers ──────────────────────────────────────── */
function BestSellersSection({ products }) {
  const list = products;
  return (
    <section className="bg-ivory py-24 px-4 md:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
          <div>
            <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-3">The Collection</p>
            <h2 className="font-heading text-3xl md:text-5xl text-ink leading-tight">PROWL BAE</h2>
          </div>
          <div className="flex flex-col items-start md:items-end gap-1">
            <p className="font-body text-sm text-ink/50 leading-relaxed max-w-xs">Structured, sophisticated, and unmistakably you.</p>
            <Link to="/shop" className="font-body text-[11px] tracking-[0.2em] uppercase text-gold hover:text-gold-dark transition-colors border-b border-gold/40 pb-0.5 mt-2">
              View All Bags →
            </Link>
          </div>
        </motion.div>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {list.slice(0, 4).map((p, i) => <ProductCard key={p.id} product={p} index={i} />)}
        </div>
      </div>
    </section>
  );
}

/* ─── New Arrivals Banner ───────────────────────────────── */
function NewArrivalsBanner() {
  return (
    <section className="relative h-[55vh] min-h-[380px] overflow-hidden">
      <img src="/images/p5.png"
        alt="New Arrivals" className="w-full h-full object-cover" />
      <div className="absolute inset-0 bg-ink/60" />
      <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}
        className="absolute inset-0 flex flex-col items-center justify-center text-center px-4">
        <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-4">Just Landed</p>
        <h2 className="font-heading text-4xl md:text-6xl text-ivory mb-4 leading-tight">New Arrivals</h2>
        <p className="font-body text-sm text-ivory/60 max-w-xs mb-8 leading-relaxed">Fresh drops, rare textures, and limited editions. Before they're gone.</p>
        <Link to="/shop"
          className="inline-block bg-ivory text-ink font-body text-[11px] tracking-[0.3em] uppercase px-9 py-3.5 font-semibold hover:bg-gold hover:text-ink transition-all duration-300">
          Shop New Arrivals
        </Link>
      </motion.div>
    </section>
  );
}

/* ─── Why DARĆ ──────────────────────────────────────────── */
function WhySection() {
  return (
    <section className="bg-[#FAF8F4] py-24 px-4 md:px-8 border-t border-taupe/20">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}
          className="text-center mb-16">
          <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-4">The Difference</p>
          <h2 className="font-heading text-3xl md:text-5xl text-ink">Why DARĆ AGAIN?</h2>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {FEATURES.map((f, i) => {
            const Icon = f.icon;
            return (
              <motion.div key={i} initial={{ opacity: 0, y: 36 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
                transition={{ duration: 0.7, delay: i * 0.1 }}
                className="flex flex-col items-center text-center p-8 border border-taupe/30 hover:border-gold/40 hover:shadow-sm transition-all duration-400 bg-white">
                <div className="w-11 h-11 flex items-center justify-center border border-gold/30 mb-5">
                  <Icon className="w-5 h-5 text-gold" />
                </div>
                <h3 className="font-heading text-base text-ink mb-3">{f.title}</h3>
                <p className="font-body text-[13px] text-ink/50 leading-relaxed">{f.desc}</p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* ─── Testimonials ──────────────────────────────────────── */
function TestimonialsSection({ testimonials }) {
  const [idx, setIdx] = useState(0);
  const list = testimonials.length > 0 ? testimonials : [
    { name: 'Adaeze O.', handle: '@adaeze_styles', comment: 'PROWL BAE Leopard is everything!!! I got so many compliments at the event. Worth every naira 💛', rating: 5, location: 'Lagos, Nigeria' },
    { name: 'Fatima K.', handle: '@fatimacurated', comment: 'Ordered from the UK — arrived beautifully packaged. The quality is unreal for the price. Obsessed 😍', rating: 5, location: 'London, UK' },
    { name: 'Chisom V.', handle: '@chisomvibes', comment: 'Watched the TikTok and immediately ordered. Ms. Wonu really delivers. The gold hardware is stunning ✨', rating: 5, location: 'Abuja, Nigeria' },
    { name: 'Blessing T.', handle: '@blessingofstyle', comment: 'My Burgundy Reign tote has been my everyday bag for 3 months and still looks brand new. Ordering again!', rating: 5, location: 'Houston, TX' },
  ];

  return (
    <section className="bg-ink py-24 px-4 md:px-8">
      <div className="max-w-2xl mx-auto text-center">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }}>
          <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-4">Real Reviews</p>
          <h2 className="font-heading text-3xl md:text-4xl text-ivory mb-14">What They're Saying</h2>
        </motion.div>
        <AnimatePresence mode="wait">
          <motion.div key={idx} initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45 }}>
            <div className="flex justify-center gap-1 mb-6">
              {[...Array(list[idx]?.rating || 5)].map((_, i) => <Star key={i} className="w-4 h-4 fill-gold text-gold" />)}
            </div>
            <blockquote className="font-heading text-xl md:text-2xl text-ivory/90 italic leading-relaxed mb-8 font-normal">
              "{list[idx]?.comment}"
            </blockquote>
            <p className="font-body text-sm text-ivory font-medium">{list[idx]?.name}</p>
            <p className="font-body text-[11px] text-gold/60 mt-1 tracking-wide">{list[idx]?.handle} · {list[idx]?.location}</p>
          </motion.div>
        </AnimatePresence>
        <div className="flex justify-center gap-3 mt-10">
          <button onClick={() => setIdx(i => (i - 1 + list.length) % list.length)}
            className="w-9 h-9 flex items-center justify-center border border-ivory/15 text-ivory/40 hover:border-gold hover:text-gold transition-colors">
            <ChevronLeft className="w-4 h-4" />
          </button>
          <div className="flex items-center gap-2">
            {list.map((_, i) => (
              <button key={i} onClick={() => setIdx(i)}
                className={`rounded-full transition-all duration-300 ${i === idx ? 'w-5 h-1.5 bg-gold' : 'w-1.5 h-1.5 bg-ivory/20 hover:bg-ivory/40'}`} />
            ))}
          </div>
          <button onClick={() => setIdx(i => (i + 1) % list.length)}
            className="w-9 h-9 flex items-center justify-center border border-ivory/15 text-ivory/40 hover:border-gold hover:text-gold transition-colors">
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </section>
  );
}

/* ─── Brand Story ───────────────────────────────────────── */
function BrandStorySection() {
  return (
    <section className="bg-ivory py-24 px-4 md:px-8 border-t border-taupe/20">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
        <motion.div initial={{ opacity: 0, x: -30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9 }}>
          <div className="relative">
            <div className="aspect-[3/4] overflow-hidden max-w-sm mx-auto md:mx-0">
              <img src="/images/about1.png"
                alt="Ms. Wonu – Founder" className="w-full h-full object-cover" />
            </div>
            <div className="absolute bottom-0 left-0 right-0 max-w-sm mx-auto md:mx-0 bg-gold px-6 py-4">
              <p className="font-heading text-ink text-sm italic">"I wanted women to feel the luxury — without the impossible price."</p>
              <p className="font-body text-[10px] tracking-widest uppercase text-ink/60 mt-2">Ms. Wonu, Founder</p>
            </div>
          </div>
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 30 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.9, delay: 0.1 }}>
          <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-4">Our Story</p>
          <h2 className="font-heading text-3xl md:text-5xl text-ink mb-6 leading-tight">Built with Purpose.<br />Worn with Power.</h2>
          <div className="w-12 h-px bg-gold mb-8" />
          <div className="space-y-5 font-body text-[14px] text-ink/60 leading-relaxed">
            <p>DARĆ AGAIN was born from a refusal to choose between luxury and accessibility. Ms. Wonu set out to create bags that women could hold and feel powerful in — without the fortune usually required.</p>
            <p>The PROWL BAE collection is the heart of the brand. Structured. Bold. Unapologetically feminine. Each bag is sourced for quality, tested for durability, and designed to outlast every trend.</p>
          </div>
          <div className="mt-10 flex flex-wrap gap-4">
            <Link to="/about" className="inline-block bg-ink text-ivory font-body text-[11px] tracking-[0.3em] uppercase px-8 py-3.5 hover:bg-ink/80 transition-colors">
              Read Our Story
            </Link>
            <a href="https://tiktok.com/@darcagain" target="_blank" rel="noopener noreferrer"
              className="inline-block border border-ink/20 text-ink font-body text-[11px] tracking-[0.3em] uppercase px-8 py-3.5 hover:border-gold hover:text-gold transition-all duration-300">
              Follow on TikTok
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── TikTok Social Proof ───────────────────────────────── */
function TikTokSection() {
  const videos = [
    { label: 'Pack an Order With Me 📦', thumb: '/images/video1.png' },
    { label: 'PROWL BAE Unboxing 💎', thumb: '/images/p2.png' },
    { label: 'How I Style My PROWL BAE', thumb: '/images/p3.png' },
  ];

  return (
    <section className="bg-[#F5F2EE] py-24 px-4 md:px-8 border-t border-taupe/20">
      <div className="max-w-7xl mx-auto">
        <motion.div initial={{ opacity: 0 }} whileInView={{ opacity: 1 }} viewport={{ once: true }} className="text-center mb-14">
          <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-3">As Seen On</p>
          <h2 className="font-heading text-3xl md:text-4xl text-ink">@darcagain on TikTok</h2>
          <p className="font-body text-[13px] text-ink/45 mt-3">Watch it styled, unboxed, and loved in real life.</p>
        </motion.div>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-3xl mx-auto">
          {videos.map((v, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              className="relative aspect-[9/16] overflow-hidden bg-charcoal group cursor-pointer">
              <img src={v.thumb} alt={v.label} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
              <div className="absolute inset-0 bg-ink/40 flex flex-col items-center justify-center gap-3">
                <div className="w-12 h-12 rounded-full border border-ivory/60 flex items-center justify-center bg-ink/20 group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                  <Play className="w-5 h-5 text-ivory fill-ivory ml-0.5" />
                </div>
                <p className="font-body text-[10px] tracking-wider uppercase text-ivory/70 text-center px-4">{v.label}</p>
              </div>
              <a href="https://tiktok.com/@darcagain" target="_blank" rel="noopener noreferrer" className="absolute inset-0" aria-label={v.label} />
            </motion.div>
          ))}
        </div>
        <div className="text-center mt-10">
          <a href="https://tiktok.com/@darcagain" target="_blank" rel="noopener noreferrer"
            className="inline-block border border-ink/20 text-ink font-body text-[11px] tracking-[0.3em] uppercase px-9 py-3 hover:border-gold hover:text-gold transition-all duration-300">
            Follow @darcagain
          </a>
        </div>
      </div>
    </section>
  );
}

/* ─── CTA Banner ────────────────────────────────────────── */
function CtaBanner() {
  return (
    <section className="relative overflow-hidden bg-ink py-20 px-4 md:px-8">
      <div className="max-w-2xl mx-auto text-center relative z-10">
        <motion.div initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }}>
          <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-4">Limited Drops</p>
          <h2 className="font-heading text-3xl md:text-5xl text-ivory mb-4 leading-tight">
            Don't Miss the Next<br />PROWL BAE Drop
          </h2>
          <p className="font-body text-sm text-ivory/50 mb-10 leading-relaxed">New editions sell out fast. Be the first to know about exclusive launches, discounts, and behind-the-scenes moments.</p>
          <Link to="/shop"
            className="inline-block bg-gold text-ink font-body text-[11px] tracking-[0.35em] uppercase px-12 py-4 font-semibold hover:bg-gold-light transition-all duration-300">
            Shop the Current Drop
          </Link>
        </motion.div>
      </div>
    </section>
  );
}

/* ─── Main Page ─────────────────────────────────────────── */
export default function DarcHome() {
  const [productsDataState, setProductsDataState] = useState([]);
  
  useEffect(() => {
    const savedProducts = localStorage.getItem("darcProducts");
    if (savedProducts) {
      setProductsDataState(JSON.parse(savedProducts));
    } else {
      setProductsDataState(productsData);
    }
  }, []);

  const products = productsDataState.filter(p => p.is_featured).slice(0, 6);
  const testimonials = testimonialsData.slice(0, 10);

  return (
    <div className="bg-ivory">
      <WaitlistPopup />
      <Navbar />
      <HeroSection />
      <TrustBadges />
      <StatsStrip />
      <BestSellersSection products={products} />
      <NewArrivalsBanner />
      <WhySection />
      <TestimonialsSection testimonials={testimonials} />
      <BrandStorySection />
      <TikTokSection />
      <CtaBanner />
      <Footer />
    </div>
  );
}