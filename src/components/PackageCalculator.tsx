import React, { useState } from 'react';
import { CheckCircle2, DollarSign, Clock, Sparkles, ChevronDown, ChevronUp, Plus, ShieldAlert } from 'lucide-react';
import { PACKAGES_DATA, ADDONS_DATA, FAQS_DATA } from '../data/packagesData';
import { PackageOption } from '../types/film';

interface PackageCalculatorProps {
  onSelectPackageWithAddons: (pkg: PackageOption, selectedAddonIds: string[], totalEstimate: number) => void;
}

export const PackageCalculator: React.FC<PackageCalculatorProps> = ({
  onSelectPackageWithAddons
}) => {
  const [selectedPackageId, setSelectedPackageId] = useState<string>('feature');
  const [selectedAddonIds, setSelectedAddonIds] = useState<string[]>(['super8_reel']);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  const selectedPackage = PACKAGES_DATA.find((p) => p.id === selectedPackageId) || PACKAGES_DATA[1];

  const addonsTotal = selectedAddonIds.reduce((sum, addonId) => {
    const addon = ADDONS_DATA.find((a) => a.id === addonId);
    return sum + (addon ? addon.price : 0);
  }, 0);

  const grandTotal = selectedPackage.price + addonsTotal;

  const toggleAddon = (id: string) => {
    if (selectedAddonIds.includes(id)) {
      setSelectedAddonIds(selectedAddonIds.filter((item) => item !== id));
    } else {
      setSelectedAddonIds([...selectedAddonIds, id]);
    }
  };

  return (
    <section id="investment" className="py-24 bg-[#0b0b0e] relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af37] mb-3">
            <DollarSign className="w-3.5 h-3.5" />
            <span>Investment & Pricing</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] font-normal leading-tight mb-4">
            Transparent Collections
          </h2>
          <p className="text-zinc-400 text-sm font-light leading-relaxed">
            All collections include Ashton as lead director, 4K digital cinema master files, high-fidelity audio engineering, and private online cinema streaming.
          </p>
        </div>

        {/* 3 Packages Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-20">
          {PACKAGES_DATA.map((pkg) => {
            const isSelected = selectedPackageId === pkg.id;

            return (
              <div
                key={pkg.id}
                onClick={() => setSelectedPackageId(pkg.id)}
                className={`relative rounded-md p-8 flex flex-col justify-between transition-all duration-300 cursor-pointer ${
                  pkg.featured
                    ? 'bg-[#16161f] border-2 border-[#d4af37] shadow-[0_0_30px_rgba(212,175,55,0.2)] transform lg:-translate-y-2'
                    : 'bg-[#121216] border border-zinc-800 hover:border-zinc-700'
                }`}
              >
                {pkg.featured && (
                  <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full bg-[#d4af37] text-black text-[10px] font-bold uppercase tracking-widest shadow-md">
                    Most Popular Choice
                  </div>
                )}

                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold">
                      {pkg.coverageHours}
                    </span>
                    <input
                      type="radio"
                      name="package"
                      checked={isSelected}
                      onChange={() => setSelectedPackageId(pkg.id)}
                      className="accent-[#d4af37] w-4 h-4 cursor-pointer"
                    />
                  </div>

                  <h3 className="font-serif-display text-3xl text-white font-normal mb-2">
                    {pkg.name}
                  </h3>

                  <p className="text-xs text-zinc-400 font-light mb-6">
                    {pkg.tagline}
                  </p>

                  <div className="mb-6 pb-6 border-b border-zinc-800">
                    <span className="font-serif-display text-4xl font-bold text-white">
                      ${pkg.price.toLocaleString()}
                    </span>
                    <span className="text-xs text-zinc-500 font-light ml-2">USD</span>
                  </div>

                  <p className="text-[11px] text-zinc-400 italic mb-4">
                    Ideal for: {pkg.idealFor}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {pkg.features.map((feat, idx) => (
                      <li key={idx} className="flex items-start gap-2.5 text-xs text-zinc-300">
                        <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0 mt-0.5" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedPackageId(pkg.id);
                  }}
                  className={`w-full py-3 rounded text-xs font-bold uppercase tracking-widest transition-all cursor-pointer ${
                    isSelected
                      ? 'bg-[#d4af37] text-black shadow-md'
                      : 'bg-zinc-800 hover:bg-zinc-700 text-zinc-200'
                  }`}
                >
                  {isSelected ? 'Selected Package' : 'Choose Package'}
                </button>
              </div>
            );
          })}
        </div>

        {/* Custom Add-On Calculator Box */}
        <div className="bg-[#121218] border border-zinc-800 rounded-md p-6 sm:p-10 mb-20">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-zinc-800 gap-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs text-[#d4af37] font-semibold uppercase tracking-wider mb-1">
                <Sparkles className="w-4 h-4" />
                <span>Custom Investment Estimator</span>
              </div>
              <h3 className="font-serif-display text-3xl text-white font-normal">
                Tailor Your Film Add-Ons
              </h3>
            </div>

            {/* Price Total Summary Badge */}
            <div className="bg-[#1a1a22] border border-[#d4af37]/40 px-6 py-3 rounded text-right">
              <div className="text-[10px] uppercase tracking-widest text-zinc-400 font-semibold">
                Estimated Total Investment
              </div>
              <div className="font-serif-display text-3xl font-bold text-[#d4af37]">
                ${grandTotal.toLocaleString()} <span className="text-xs text-zinc-400 font-light">USD</span>
              </div>
            </div>
          </div>

          {/* Addons List */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-8">
            {ADDONS_DATA.map((addon) => {
              const isChecked = selectedAddonIds.includes(addon.id);

              return (
                <div
                  key={addon.id}
                  onClick={() => toggleAddon(addon.id)}
                  className={`p-4 rounded border transition-all cursor-pointer flex items-start justify-between gap-4 ${
                    isChecked
                      ? 'bg-[#1a1a24] border-[#d4af37] shadow-sm'
                      : 'bg-[#141418] border-zinc-800 hover:border-zinc-700'
                  }`}
                >
                  <div className="flex items-start gap-3">
                    <input
                      type="checkbox"
                      checked={isChecked}
                      onChange={() => toggleAddon(addon.id)}
                      className="accent-[#d4af37] w-4 h-4 mt-0.5 cursor-pointer"
                    />
                    <div>
                      <div className="text-xs font-semibold text-white mb-0.5">{addon.name}</div>
                      <div className="text-[11px] text-zinc-400 font-light leading-snug">
                        {addon.description}
                      </div>
                    </div>
                  </div>
                  <span className="text-xs font-bold text-[#d4af37] shrink-0 font-mono">
                    +${addon.price}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-zinc-800">
            <div className="text-xs text-zinc-400">
              Selected Package: <span className="text-white font-bold">{selectedPackage.name}</span> (${selectedPackage.price.toLocaleString()}) + {selectedAddonIds.length} add-on(s)
            </div>

            <button
              onClick={() => onSelectPackageWithAddons(selectedPackage, selectedAddonIds, grandTotal)}
              className="w-full sm:w-auto px-8 py-3.5 rounded bg-[#d4af37] hover:bg-[#e2c275] text-black text-xs font-bold uppercase tracking-widest transition-all cursor-pointer shadow-lg"
            >
              Book Selected Package with Quote
            </button>
          </div>
        </div>

        {/* FAQ Section */}
        <div id="faq" className="max-w-4xl mx-auto pt-8">
          <div className="text-center mb-10">
            <h3 className="font-serif-display text-3xl text-white font-normal mb-2">
              Frequently Asked Questions
            </h3>
            <p className="text-xs text-zinc-400">
              Everything you need to know about Ashton’s booking process, coverage, and delivery.
            </p>
          </div>

          <div className="space-y-4">
            {FAQS_DATA.map((faq, index) => {
              const isOpen = openFaqIndex === index;

              return (
                <div
                  key={index}
                  className="bg-[#121216] border border-zinc-800 rounded overflow-hidden"
                >
                  <button
                    onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif-display text-xl text-white hover:text-[#d4af37] transition-colors cursor-pointer"
                  >
                    <span>{faq.q}</span>
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 text-[#d4af37] shrink-0" />
                    ) : (
                      <ChevronDown className="w-5 h-5 text-zinc-500 shrink-0" />
                    )}
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 text-xs text-zinc-300 font-light leading-relaxed border-t border-zinc-800/60 pt-3">
                      {faq.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
