import React, { useState } from 'react';
import Navigation from '../components/home/Navigation';
import Hero from '../components/home/Hero';
import PortfolioGrid from '../components/home/PortfolioGrid';
import BusinessDetail from '../components/home/BusinessDetail';
import ContactTerminal from '../components/home/ContactTerminal';
import businessesData from '@/data/businesses.json';

export default function Home() {
  const [selectedBusiness, setSelectedBusiness] = useState(null);

  const businesses = businessesData;

  return (
    <div className="bg-background min-h-screen">
      <Navigation 
        businesses={businesses} 
        onBusinessClick={setSelectedBusiness} 
      />
      <Hero businesses={businesses} />
      <PortfolioGrid 
        businesses={businesses} 
        onBusinessClick={setSelectedBusiness} 
      />
      <div id="contact">
        <ContactTerminal businesses={businesses} />
      </div>

      {selectedBusiness && (
        <BusinessDetail
          business={selectedBusiness}
          onClose={() => setSelectedBusiness(null)}
        />
      )}
    </div>
  );
}