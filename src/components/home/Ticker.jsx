import React from 'react';

export default function Ticker({ businesses }) {
  const items = businesses.length > 0 
    ? businesses.map(b => b.name) 
    : ['Finance', 'Real Estate', 'Technology', 'Consulting'];

  const repeated = [...items, ...items, ...items, ...items];

  return (
    <div className="w-full overflow-hidden border-t border-b border-foreground/10 py-4">
      <div className="animate-ticker flex whitespace-nowrap">
        {repeated.map((name, i) => (
          <span key={i} className="font-mono text-xs md:text-sm tracking-widest uppercase text-muted-foreground mx-8 md:mx-16 shrink-0">
            {name}
            <span className="ml-8 md:ml-16 text-foreground/20">◆</span>
          </span>
        ))}
      </div>
    </div>
  );
}