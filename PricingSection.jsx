"use client";
import React, { useRef } from 'react';

const pricingMatrix = {
  baseRates: { tier1: 999, tier2: 2499, tier3: 4999 }, // Base INR rates
  tariffs: {
    INR: { symbol: '₹', multiplier: 1 },
    USD: { symbol: '$', multiplier: 0.012 },
    EUR: { symbol: '€', multiplier: 0.011 }
  },
  annualDiscount: 0.8 // 20% off
};

export default function PricingSection() {
  const priceNodes = {
    tier1: useRef(null),
    tier2: useRef(null),
    tier3: useRef(null),
  };
  
  const currencySelectRef = useRef(null);
  const billingToggleRef = useRef(null);

  const updatePrices = () => {
    const currency = currencySelectRef.current.value;
    const isAnnual = billingToggleRef.current.checked;
    const { symbol, multiplier } = pricingMatrix.tariffs[currency];

    Object.keys(priceNodes).forEach((tier) => {
      if (priceNodes[tier].current) {
        let rawPrice = pricingMatrix.baseRates[tier] * multiplier;
        if (isAnnual) rawPrice *= pricingMatrix.annualDiscount;
        
        // Localized DOM mutation. No React state update.
        priceNodes[tier].current.textContent = `${symbol}${rawPrice.toFixed(2)}`;
      }
    });
  };

  return (
    <section className="py-20 flex flex-col items-center">
      {/* Controls: Kept outside React State */}
      <div className="flex gap-4 mb-10">
        <select ref={currencySelectRef} onChange={updatePrices} className="p-2 border rounded font-medium">
          <option value="INR">INR</option>
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
        </select>
        <label className="flex items-center gap-2 font-medium cursor-pointer">
          <input type="checkbox" ref={billingToggleRef} onChange={updatePrices} className="w-4 h-4" />
          Annual Billing (20% Off)
        </label>
      </div>

      {/* Pricing Matrix */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto px-4">
        {Object.keys(pricingMatrix.baseRates).map((tier, index) => (
          <div key={tier} className="p-8 border border-gray-200 rounded-2xl shadow-sm bg-white transition-shadow hover:shadow-md">
            <h3 className="text-xl font-bold mb-4 text-gray-800">Tier {index + 1}</h3>
            {/* Target Nodes for direct injection */}
            <h4 className="text-4xl font-extrabold text-gray-900" ref={priceNodes[tier]}>
              ₹{pricingMatrix.baseRates[tier].toFixed(2)}
            </h4>
            <p className="text-sm mt-2 text-gray-500">per user / month</p>
          </div>
        ))}
      </div>
    </section>
  );
}