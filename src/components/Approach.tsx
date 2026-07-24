import React, { useState } from 'react';
import { Film, Disc, Eye, Mic, Award, CheckCircle2, Sliders } from 'lucide-react';

export const Approach: React.FC = () => {
  const [activeGearTab, setActiveGearTab] = useState<'cameras' | 'lenses' | 'analog' | 'audio'>('cameras');

  const pillars = [
    {
      icon: Film,
      title: 'Nostalgic Color & Grain',
      desc: 'We grade each film with warm golden hour tones, soft highlight compression, and natural shadow roll-off inspired by 35mm motion picture print stock.'
    },
    {
      icon: Eye,
      title: 'Unobtrusive Observational Style',
      desc: 'No forced acting or rigid poses. We quietly document real glances, tearful laughters, and unscripted joy so you remain 100% present in your moment.'
    },
    {
      icon: Disc,
      title: '100% Kodak Super 8mm Film',
      desc: 'Genuine analog Super 8mm and 16mm film loaded into vintage cameras, scanned in 4K LOG to infuse tactile warmth and light leaks into your film.'
    },
    {
      icon: Mic,
      title: 'Precision Spatial Audio',
      desc: 'Clear, wind-muffled lapel microphones and ambient stereo field recorders capture the tremor in your voice and the rustle of wedding vows.'
    }
  ];

  const gearData = {
    cameras: [
      { name: 'RED V-Raptor 8K VV Cinema Camera', detail: '17+ stops of dynamic range for hyper-realistic highlight retention in bright outdoor ceremonies.' },
      { name: 'Sony FX6 Cinema Line (Dual Rig)', detail: 'Full-frame dual ISO sensor allowing clean low-light capture during candlelit receptions.' }
    ],
    lenses: [
      { name: 'Leica R Vintage Primes (1978)', detail: 'Hand-picked vintage glass providing creamy bokeh, organic flare character, and gentle skin glow.' },
      { name: 'Cooke Speed Panchro Re-housed Lenses', detail: 'The legendary "Cooke Look" with cinematic warmth and dimensional depth rendering.' }
    ],
    analog: [
      { name: 'Canon 814 Electronic Super 8mm', detail: 'Precision Japanese Super 8mm camera shooting 24fps motion on fresh Kodak Vision3 stock.' },
      { name: 'Beaumiller 16mm Reflex Camera', detail: 'Ultra-rare 16mm mechanical cinema camera for high-density analog textures.' }
    ],
    audio: [
      { name: 'Sennheiser MKH416 Shotgun Microphone', detail: 'Hollywood industry standard directional audio capture for speeches and toasts.' },
      { name: 'Rode Wireless PRO 32-bit Float Recorders', detail: 'Clipping-proof 32-bit float audio ensuring whisper-quiet vows and loud cheers are saved flawlessly.' }
    ]
  };

  return (
    <section id="craft" className="py-24 bg-[#0e0e12] relative border-t border-zinc-900">
      <div className="max-[#7xl] max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af37] mb-3">
            <Award className="w-3.5 h-3.5" />
            <span>The Filmmaking Philosophy</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] font-normal leading-tight mb-4">
            How We Tell Your Story
          </h2>
          <p className="text-zinc-400 text-sm font-light leading-relaxed">
            A wedding film should not feel like a music video with fast cuts. It should feel like an heirloom motion picture that becomes more valuable with every passing decade.
          </p>
        </div>

        {/* 4 Pillars Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-20">
          {pillars.map((item, index) => {
            const Icon = item.icon;
            return (
              <div
                key={index}
                className="p-6 rounded bg-[#14141a] border border-zinc-800/80 hover:border-[#d4af37]/50 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-12 h-12 rounded bg-[#1f1f28] border border-zinc-700 flex items-center justify-center text-[#d4af37] mb-6 group-hover:border-[#d4af37] group-hover:scale-105 transition-all">
                    <Icon className="w-6 h-6" />
                  </div>
                  <h3 className="font-serif-display text-2xl text-white font-medium mb-3">
                    {item.title}
                  </h3>
                  <p className="text-xs text-zinc-400 font-light leading-relaxed">
                    {item.desc}
                  </p>
                </div>
                <div className="mt-6 pt-4 border-t border-zinc-800 text-[10px] uppercase tracking-widest text-zinc-500 font-mono">
                  Pillar 0{index + 1}
                </div>
              </div>
            );
          })}
        </div>

        {/* Behind the Lens Gear Inspector */}
        <div className="bg-[#121216] rounded-md border border-zinc-800 p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-center justify-between mb-8 pb-6 border-b border-zinc-800 gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs text-[#d4af37] font-mono uppercase tracking-wider mb-1">
                <Sliders className="w-4 h-4" />
                <span>Technical Craftsmanship</span>
              </div>
              <h3 className="font-serif-display text-3xl text-white font-normal">
                Behind The Lens: Cinema Arsenal
              </h3>
            </div>

            {/* Gear category tabs */}
            <div className="flex flex-wrap gap-2">
              {(['cameras', 'lenses', 'analog', 'audio'] as const).map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveGearTab(tab)}
                  className={`px-4 py-2 rounded text-xs font-semibold uppercase tracking-wider transition-all cursor-pointer ${
                    activeGearTab === tab
                      ? 'bg-[#d4af37] text-black shadow-md'
                      : 'bg-zinc-900 border border-zinc-800 text-zinc-400 hover:text-white'
                  }`}
                >
                  {tab}
                </button>
              ))}
            </div>
          </div>

          {/* Active gear details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {gearData[activeGearTab].map((item, idx) => (
              <div key={idx} className="p-4 rounded bg-[#181820] border border-zinc-800/80">
                <div className="flex items-center gap-2 font-serif-display text-xl text-[#f5f2eb] mb-1">
                  <CheckCircle2 className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span>{item.name}</span>
                </div>
                <p className="text-xs text-zinc-400 font-light leading-relaxed pl-6">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
