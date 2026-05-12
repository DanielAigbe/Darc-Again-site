import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import Navbar from '../components/darc/Navbar';
import Footer from '../components/darc/Footer';
import ProductCard from '../components/darc/ProductCard';
import productsData from '@/data/products.json';

export default function ShopPage() {
  const [searchParams] = useSearchParams();
  const [filterStyle, setFilterStyle] = useState('All');
  const [filterCollection, setFilterCollection] = useState('All');
  const [filterBrand, setFilterBrand] = useState(searchParams.get('brand') || 'All');
  const [sortBy, setSortBy] = useState('new');
  const [showFilters, setShowFilters] = useState(false);
  const [products, setProducts] = useState([]);

  useEffect(() => {
    const savedProducts = localStorage.getItem("darcProducts");
    if (savedProducts) {
      setProducts(JSON.parse(savedProducts));
    } else {
      setProducts(productsData);
    }
  }, []);

  const filtered = useMemo(() => {
    let list = [...products];
    if (filterStyle !== 'All') list = list.filter(p => p.style === filterStyle);
    if (filterCollection !== 'All') list = list.filter(p => p.collection === filterCollection);
    if (filterBrand !== 'All') list = list.filter(p => p.brand === filterBrand);
    if (sortBy === 'price-asc') list.sort((a, b) => a.price_ngn - b.price_ngn);
    if (sortBy === 'price-desc') list.sort((a, b) => b.price_ngn - a.price_ngn);
    if (sortBy === 'new') list.sort((a, b) => (b.is_new ? 1 : 0) - (a.is_new ? 1 : 0));
    return list;
  }, [products, filterStyle, filterCollection, filterBrand, sortBy]);

  const styles = ['All', 'Shoulder', 'Crossbody', 'Tote', 'Clutch', 'Bundle'];
  const collections = ['All', 'PROWL BAE', 'Classic', 'Limited Edition', 'BE HOLIER', 'ORDER AGAIN'];
  const brands = ['All', 'darc-again', 'be-holier', 'order-again'];

  return (
    <div className="bg-ivory min-h-screen">
      <Navbar />
      <div className="pt-16 md:pt-20 px-4 md:px-8 pb-24 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="mb-12 pt-12 border-b border-taupe/30 pb-10"
        >
          <p className="font-body text-[9px] tracking-[0.55em] uppercase text-gold mb-3">The Edit</p>
          <h1 className="font-heading text-4xl md:text-6xl text-ink">
            {filterBrand === 'darc-again' ? 'PROWL BAE' : filterBrand === 'be-holier' ? 'BE HOLIER' : filterBrand === 'order-again' ? 'ORDER AGAIN' : 'Shop All Bags'}
          </h1>
        </motion.div>

        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-2 flex-wrap">
            <button
              onClick={() => setShowFilters(!showFilters)}
              className="flex items-center gap-2 border border-ink/20 text-ink/50 font-body text-xs tracking-wider uppercase px-4 py-2 hover:border-gold hover:text-gold transition-colors"
            >
              <SlidersHorizontal className="w-3 h-3" /> Filter
            </button>
            <span className="font-body text-xs text-ink/30">{filtered.length} bags</span>
          </div>
          <select
            value={sortBy}
            onChange={e => setSortBy(e.target.value)}
            className="bg-ivory border border-ink/20 text-ink/60 font-body text-xs tracking-wider uppercase px-4 py-2 focus:outline-none focus:border-gold appearance-none cursor-pointer"
          >
            <option value="new">Newest First</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>

        {showFilters && (
          <div className="mb-8 p-6 border border-taupe/30 bg-white grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Style</p>
              <div className="flex flex-wrap gap-2">
                {styles.map(s => (
                  <button
                    key={s}
                    onClick={() => setFilterStyle(s)}
                    className={`font-body text-xs tracking-wider uppercase px-4 py-2 border transition-colors ${filterStyle === s ? 'border-gold bg-gold text-ink' : 'border-ink/20 text-ink/50 hover:border-gold'}`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Collection</p>
              <div className="flex flex-wrap gap-2">
                {collections.map(c => (
                  <button
                    key={c}
                    onClick={() => setFilterCollection(c)}
                    className={`font-body text-xs tracking-wider uppercase px-4 py-2 border transition-colors ${filterCollection === c ? 'border-gold bg-gold text-ink' : 'border-ink/20 text-ink/50 hover:border-gold'}`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
            <div>
              <p className="font-body text-[10px] tracking-[0.3em] uppercase text-gold mb-3">Brand</p>
              <div className="flex flex-wrap gap-2">
                {brands.map(b => (
                  <button
                    key={b}
                    onClick={() => setFilterBrand(b)}
                    className={`font-body text-xs tracking-wider uppercase px-4 py-2 border transition-colors ${filterBrand === b ? 'border-gold bg-gold text-ink' : 'border-ink/20 text-ink/50 hover:border-gold'}`}
                  >
                    {b === 'darc-again' ? 'PROWL BAE' : b === 'be-holier' ? 'BE HOLIER' : b === 'order-again' ? 'ORDER AGAIN' : b}
                  </button>
                ))}
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 md:gap-8">
          {filtered.map((p, i) => (
            <ProductCard key={p.id} product={p} index={i} />
          ))}
        </div>
      </div>
      <Footer />
    </div>
  );
}