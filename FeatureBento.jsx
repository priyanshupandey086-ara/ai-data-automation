"use client";
import React, { useRef, useEffect } from 'react';
import './features.css'; 

const features = [
  { 
    id: 1, 
    title: 'Neural Automation', 
    desc: 'Self-healing data pipelines.',
    // Mendix Icon with fixed size
    icon: <svg style={{width: '32px', height: '32px', marginBottom: '16px', color: '#f97316'}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>
  },
  { 
    id: 2, 
    title: 'Synthetic Schema', 
    desc: 'On-the-fly database routing.',
    // Hardware Icon with fixed size
    icon: <svg style={{width: '32px', height: '32px', marginBottom: '16px', color: '#f97316'}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><rect x="4" y="4" width="16" height="16" rx="2" ry="2"></rect><rect x="9" y="9" width="6" height="6"></rect><line x1="9" y1="1" x2="9" y2="4"></line><line x1="15" y1="1" x2="15" y2="4"></line><line x1="9" y1="20" x2="9" y2="23"></line><line x1="15" y1="20" x2="15" y2="23"></line><line x1="20" y1="9" x2="23" y2="9"></line><line x1="20" y1="14" x2="23" y2="14"></line><line x1="1" y1="9" x2="4" y2="9"></line><line x1="1" y1="14" x2="4" y2="14"></line></svg>
  },
  { 
    id: 3, 
    title: 'Predictive Caching', 
    desc: 'Zero-latency edge delivery.',
    // Speed Icon with fixed size
    icon: <svg style={{width: '32px', height: '32px', marginBottom: '16px', color: '#f97316'}} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><circle cx="12" cy="12" r="10"></circle><polyline points="12 6 12 12 16 14"></polyline></svg>
  },
];

export default function FeatureBento() {
  const wrapperRef = useRef(null);

  useEffect(() => {
    const nodes = wrapperRef.current.querySelectorAll('.feature-node');
    
    const handleInteraction = (e) => {
      nodes.forEach(n => n.setAttribute('data-active', 'false'));
      e.currentTarget.setAttribute('data-active', 'true');
    };

    nodes.forEach(node => {
      node.addEventListener('mouseenter', handleInteraction);
      node.addEventListener('touchstart', handleInteraction, { passive: true });
    });

    return () => {
      nodes.forEach(node => {
        node.removeEventListener('mouseenter', handleInteraction);
        node.removeEventListener('touchstart', handleInteraction);
      });
    };
  }, []);

  return (
    <section className="py-20 max-w-6xl mx-auto px-4" ref={wrapperRef}>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 feature-wrapper" style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '24px'}}>
        {features.map((feature, i) => (
          <div 
            key={feature.id} 
            className="feature-node border border-gray-200 p-8 rounded-2xl bg-white shadow-sm cursor-pointer"
            data-active={i === 0 ? "true" : "false"} 
            style={{border: '1px solid #e5e7eb', padding: '32px', borderRadius: '16px', backgroundColor: 'white'}}
          >
            {feature.icon}
            <h3 style={{fontSize: '20px', fontWeight: 'bold', marginBottom: '8px'}}>{feature.title}</h3>
            
            <div className="accordion-content mt-2 md:grid-rows-[1fr]">
              <div className="text-gray-600">
                <p style={{paddingTop: '12px', color: '#4b5563'}}>{feature.desc}</p>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}