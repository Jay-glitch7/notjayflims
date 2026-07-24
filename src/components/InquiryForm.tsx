import React, { useState, useEffect } from 'react';
import { Calendar, Send, Sparkles, CheckCircle2, Film, Mail, Phone, MapPin, DollarSign, Clock } from 'lucide-react';
import { PackageOption, FilmBlueprintResult } from '../types/film';

interface InquiryFormProps {
  initialPackage?: PackageOption | null;
  initialAddons?: string[];
  initialEstimate?: number | null;
  initialBlueprint?: FilmBlueprintResult | null;
  prefillFilmVibe?: string | null;
}

export const InquiryForm: React.FC<InquiryFormProps> = ({
  initialPackage,
  initialAddons,
  initialEstimate,
  initialBlueprint,
  prefillFilmVibe
}) => {
  const [partner1, setPartner1] = useState('');
  const [partner2, setPartner2] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [eventDate, setEventDate] = useState('');
  const [location, setLocation] = useState('');
  const [guestCount, setGuestCount] = useState('100 - 150 Guests');
  const [budgetRange, setBudgetRange] = useState('$6,000 - $9,000');
  const [selectedPackageName, setSelectedPackageName] = useState(initialPackage ? initialPackage.name : 'The Feature Cinema');
  const [message, setMessage] = useState('');

  const [submitted, setSubmitted] = useState(false);
  const [ticketId, setTicketId] = useState('');

  useEffect(() => {
    if (initialPackage) {
      setSelectedPackageName(initialPackage.name);
    }
    if (prefillFilmVibe) {
      setMessage((prev) => prev ? `${prev}\n[Inquiring about film vibe: ${prefillFilmVibe}]` : `Hi Ashton, we love the film style of "${prefillFilmVibe}" and would love to check availability for our date!`);
    }
  }, [initialPackage, prefillFilmVibe]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomTicket = 'AF-' + Math.floor(100000 + Math.random() * 900000);
    setTicketId(randomTicket);
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-24 bg-[#0b0b0e] relative border-t border-zinc-900">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af37] mb-3">
            <Calendar className="w-3.5 h-3.5" />
            <span>Check Availability</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] font-normal leading-tight mb-4">
            Inquire For Your Date
          </h2>
          <p className="text-zinc-400 text-sm font-light leading-relaxed">
            We limit coverage to 18 weddings per calendar year to preserve our high artistic standard. Tell us about your story and vision.
          </p>
        </div>

        {submitted ? (
          /* Confirmation Success Card */
          <div className="bg-[#121218] border-2 border-[#d4af37] rounded-lg p-8 md:p-12 text-center max-w-2xl mx-auto space-y-6 shadow-[0_0_35px_rgba(212,175,55,0.2)] animate-in zoom-in-95 duration-500">
            <div className="w-16 h-16 rounded-full bg-[#d4af37]/20 border border-[#d4af37] flex items-center justify-center text-[#d4af37] mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>

            <div>
              <span className="text-[10px] font-mono uppercase tracking-widest text-zinc-400">
                Inquiry Ticket #{ticketId}
              </span>
              <h3 className="font-serif-display text-3xl text-white mt-1">
                Thank You, {partner1} {partner2 ? `& ${partner2}` : ''}!
              </h3>
              <p className="text-xs text-zinc-300 font-light mt-2 max-w-md mx-auto leading-relaxed">
                Your inquiry has been sent directly to Director Ashton. We will review your wedding date ({eventDate || 'TBD'}) and venue details and respond within 24 hours.
              </p>
            </div>

            <div className="p-4 rounded bg-[#181822] border border-zinc-800 text-left text-xs space-y-2">
              <div className="text-[#d4af37] font-semibold uppercase tracking-wider text-[10px]">
                Inquiry Summary:
              </div>
              <div className="text-zinc-300">Package Selected: <span className="text-white font-medium">{selectedPackageName}</span></div>
              {initialEstimate && (
                <div className="text-zinc-300">Estimated Investment Quote: <span className="text-[#d4af37] font-bold">${initialEstimate.toLocaleString()} USD</span></div>
              )}
              {initialBlueprint && (
                <div className="text-[#e2c275] flex items-center gap-1 text-[11px] font-medium pt-1">
                  <Sparkles className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>AI Film Blueprint Attached: "{initialBlueprint.filmTitle}"</span>
                </div>
              )}
            </div>

            <button
              onClick={() => setSubmitted(false)}
              className="px-6 py-2.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-200 text-xs font-semibold uppercase tracking-wider cursor-pointer transition-colors"
            >
              Submit Another Request
            </button>
          </div>
        ) : (
          /* Main Inquiry Form */
          <div className="bg-[#121216] border border-zinc-800 rounded-lg p-6 sm:p-10 shadow-xl">
            {/* Sync Badges */}
            {(initialEstimate || initialBlueprint) && (
              <div className="mb-8 p-4 rounded bg-[#181822] border border-[#d4af37]/40 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-[#d4af37] shrink-0" />
                  <span className="text-zinc-200">
                    {initialBlueprint ? `Blueprint "${initialBlueprint.filmTitle}" Attached` : `Custom Quote Estimate attached`}
                  </span>
                </div>
                {initialEstimate && (
                  <span className="font-serif-display text-lg font-bold text-[#d4af37]">
                    ${initialEstimate.toLocaleString()} USD
                  </span>
                )}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Your Name (Partner 1) *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sophia"
                    value={partner1}
                    onChange={(e) => setPartner1(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Partner's Name (Partner 2)
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. Julian"
                    value={partner2}
                    onChange={(e) => setPartner2(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. sophia@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    placeholder="e.g. +1 (555) 019-2834"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Wedding Date *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. October 14, 2026"
                    value={eventDate}
                    onChange={(e) => setEventDate(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Venue & Location / City *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Villa Balbianello, Lake Como, Italy"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Collection Interest
                  </label>
                  <select
                    value={selectedPackageName}
                    onChange={(e) => setSelectedPackageName(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors"
                  >
                    <option value="The Keepsake Film">The Keepsake Film ($4,800)</option>
                    <option value="The Feature Cinema">The Feature Cinema ($7,200)</option>
                    <option value="The Legacy Collection">The Legacy Collection ($10,500)</option>
                    <option value="Custom Elopement / Bespoke">Custom Bespoke Collection</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Estimated Budget Range
                  </label>
                  <select
                    value={budgetRange}
                    onChange={(e) => setBudgetRange(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors"
                  >
                    <option value="$4,500 - $6,000">$4,500 - $6,000</option>
                    <option value="$6,000 - $9,000">$6,000 - $9,000</option>
                    <option value="$9,000 - $15,000">$9,000 - $15,000</option>
                    <option value="$15,000+">$15,000+</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-2">
                    Tell Us About Your Story & Vision *
                  </label>
                  <textarea
                    required
                    rows={4}
                    placeholder="How did you two meet? What are you most excited about for your wedding day? What drew you to Ashton's Films?"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#181820] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3.5 rounded focus:outline-none transition-colors leading-relaxed"
                  />
                </div>
              </div>

              <div className="pt-4 text-center">
                <button
                  type="submit"
                  className="w-full sm:w-auto px-10 py-4 rounded bg-[#d4af37] hover:bg-[#e2c275] text-black text-xs font-bold uppercase tracking-[0.2em] transition-all shadow-[0_0_25px_rgba(212,175,55,0.3)] transform hover:-translate-y-0.5 cursor-pointer flex items-center justify-center gap-2 mx-auto"
                >
                  <Send className="w-4 h-4" />
                  <span>Send Inquiry To Ashton</span>
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </section>
  );
};
