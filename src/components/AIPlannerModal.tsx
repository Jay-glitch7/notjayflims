import React, { useState } from 'react';
import { X, Sparkles, Film, Music, Palette, CheckCircle2, RefreshCw, Send, ArrowRight, BookOpen } from 'lucide-react';
import { FilmBlueprintResult } from '../types/film';

interface AIPlannerModalProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyBlueprint: (blueprint: FilmBlueprintResult) => void;
}

export const AIPlannerModal: React.FC<AIPlannerModalProps> = ({
  isOpen,
  onClose,
  onApplyBlueprint
}) => {
  const [coupleNames, setCoupleNames] = useState('');
  const [weddingDate, setWeddingDate] = useState('');
  const [venueLocation, setVenueLocation] = useState('');
  const [aesthetic, setAesthetic] = useState('Earthy Nostalgic & Editorial');
  const [musicVibe, setMusicVibe] = useState('Cinematic Orchestral & Soft Acoustic');
  const [notes, setNotes] = useState('');

  const [loading, setLoading] = useState(false);
  const [blueprint, setBlueprint] = useState<FilmBlueprintResult | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleGenerateBlueprint = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg(null);

    try {
      const response = await fetch('/api/film-blueprint', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          coupleNames,
          weddingDate,
          venueLocation,
          aesthetic,
          musicVibe,
          notes
        })
      });

      if (!response.ok) {
        const errData = await response.json();
        throw new Error(errData.error || 'Failed to generate blueprint');
      }

      const data: FilmBlueprintResult = await response.json();
      setBlueprint(data);
    } catch (err: any) {
      console.error('Error in AI blueprint:', err);
      setErrorMsg(err.message || 'Something went wrong generating your film blueprint.');
    } finally {
      setLoading(false);
    }
  };

  const handleSyncToInquiry = () => {
    if (blueprint) {
      onApplyBlueprint(blueprint);
      onClose();
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/95 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-300">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-4xl bg-[#0e0e12] border border-[#d4af37]/40 rounded-lg overflow-hidden shadow-2xl my-auto">
        {/* Header Bar */}
        <div className="px-6 py-4 bg-[#14141a] border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#d4af37]">
            <Sparkles className="w-5 h-5 animate-pulse" />
            <span className="font-serif-display text-xl text-white font-medium">
              AI Wedding Film Concept & Blueprint Planner
            </span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-full bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-6 max-h-[82vh] overflow-y-auto">
          {!blueprint ? (
            /* Input Form */
            <form onSubmit={handleGenerateBlueprint} className="space-y-6">
              <div className="text-center max-w-xl mx-auto mb-6">
                <p className="text-xs text-zinc-300 font-light leading-relaxed">
                  Describe your dream wedding vision below. Ashton’s Gemini AI Director engine will analyze your location, music taste, and aesthetic to craft a customized film storyboard, color grading palette, and soundscape strategy.
                </p>
              </div>

              {errorMsg && (
                <div className="p-3 rounded bg-red-950/60 border border-red-800 text-red-200 text-xs text-center">
                  {errorMsg}
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Couple Names
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Sophia & Julian"
                    value={coupleNames}
                    onChange={(e) => setCoupleNames(e.target.value)}
                    className="w-full bg-[#16161c] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3 rounded focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Wedding Date / Season
                  </label>
                  <input
                    type="text"
                    placeholder="e.g. October 2026 or Spring 2027"
                    value={weddingDate}
                    onChange={(e) => setWeddingDate(e.target.value)}
                    className="w-full bg-[#16161c] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3 rounded focus:outline-none"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Venue / Destination Location
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Villa Balbianello, Lake Como or Big Sur Coastline"
                    value={venueLocation}
                    onChange={(e) => setVenueLocation(e.target.value)}
                    className="w-full bg-[#16161c] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3 rounded focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Desired Vibe / Film Aesthetic
                  </label>
                  <select
                    value={aesthetic}
                    onChange={(e) => setAesthetic(e.target.value)}
                    className="w-full bg-[#16161c] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3 rounded focus:outline-none"
                  >
                    <option value="Earthy Nostalgic & Editorial">Earthy Nostalgic & Editorial</option>
                    <option value="Moody Film Noir & Candlelit">Moody Film Noir & Candlelit</option>
                    <option value="Bright Pastel & European Romance">Bright Pastel & European Romance</option>
                    <option value="Wilderness Coastal & Super 8mm">Wilderness Coastal & Super 8mm</option>
                    <option value="Modern High-Fashion Black Tie">Modern High-Fashion Black Tie</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Music & Audio Preference
                  </label>
                  <select
                    value={musicVibe}
                    onChange={(e) => setMusicVibe(e.target.value)}
                    className="w-full bg-[#16161c] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3 rounded focus:outline-none"
                  >
                    <option value="Cinematic Orchestral & Soft Acoustic">Cinematic Orchestral & Soft Acoustic</option>
                    <option value="Indie Folk & Ambient Piano Swells">Indie Folk & Ambient Piano Swells</option>
                    <option value="Classic Soul & Vintage Vinyl Vibes">Classic Soul & Vintage Vinyl Vibes</option>
                    <option value="Instrumental Post-Rock & Dynamic Swells">Instrumental Post-Rock & Dynamic Swells</option>
                  </select>
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs uppercase tracking-wider text-zinc-400 font-semibold mb-1.5">
                    Special Story Details or Wishes (Optional)
                  </label>
                  <textarea
                    rows={3}
                    placeholder="e.g. We met in Italy, want handwritten letter readings over morning prep footage, and focus on golden hour light..."
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    className="w-full bg-[#16161c] border border-zinc-800 focus:border-[#d4af37] text-xs text-white p-3 rounded focus:outline-none"
                  />
                </div>
              </div>

              <div className="pt-4 flex justify-end">
                <button
                  type="submit"
                  disabled={loading}
                  className="w-full sm:w-auto px-8 py-3.5 rounded bg-[#d4af37] hover:bg-[#e2c275] text-black text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_20px_rgba(212,175,55,0.4)] disabled:opacity-50"
                >
                  {loading ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin text-black" />
                      <span>Generating Blueprint...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Generate Film Blueprint</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          ) : (
            /* Results View */
            <div className="space-y-8 animate-in fade-in duration-500">
              {/* Header Box */}
              <div className="p-6 rounded bg-[#16161e] border border-[#d4af37]/40 text-center relative overflow-hidden">
                <div className="absolute top-0 right-0 p-4 opacity-10">
                  <Film className="w-32 h-32 text-[#d4af37]" />
                </div>
                <span className="px-3 py-1 rounded-full bg-[#d4af37]/20 text-[#d4af37] text-[10px] font-bold uppercase tracking-widest border border-[#d4af37]/30 inline-block mb-3">
                  Custom Film Concept Created
                </span>
                <h2 className="font-serif-display text-3xl sm:text-4xl text-white mb-2">
                  "{blueprint.filmTitle}"
                </h2>
                <p className="text-xs text-[#e2c275] italic font-serif-display text-lg">
                  "{blueprint.tagline}"
                </p>
              </div>

              {/* Grid 2 Columns: Grading & Audio */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {/* Color Grading Palette */}
                <div className="p-5 rounded bg-[#14141a] border border-zinc-800">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#d4af37] mb-2">
                    <Palette className="w-4 h-4" />
                    <span>Color Grading Palette</span>
                  </div>
                  <h4 className="font-serif-display text-xl text-white mb-1">
                    {blueprint.colorGradingPalette.name}
                  </h4>
                  <p className="text-xs text-zinc-300 font-light leading-relaxed">
                    {blueprint.colorGradingPalette.description}
                  </p>
                </div>

                {/* Soundscape Strategy */}
                <div className="p-5 rounded bg-[#14141a] border border-zinc-800">
                  <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#d4af37] mb-2">
                    <Music className="w-4 h-4" />
                    <span>Soundscape & Scoring</span>
                  </div>
                  <h4 className="font-serif-display text-xl text-white mb-2">
                    {blueprint.soundscapeStrategy.musicGenre}
                  </h4>
                  <ul className="space-y-1">
                    {blueprint.soundscapeStrategy.audioHighlights.map((item, idx) => (
                      <li key={idx} className="flex items-center gap-2 text-xs text-zinc-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#d4af37] shrink-0" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Storyboard Phase Timeline */}
              <div>
                <h3 className="font-serif-display text-2xl text-white mb-4 flex items-center gap-2">
                  <Film className="w-5 h-5 text-[#d4af37]" />
                  <span>Cinematic Storyboard Highlights</span>
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {blueprint.storyboardHighlights.map((phase, idx) => (
                    <div key={idx} className="p-4 rounded bg-[#14141a] border border-zinc-800/80">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-xs font-bold text-[#d4af37] uppercase tracking-wider">
                          Phase 0{idx + 1}: {phase.phase}
                        </span>
                        <span className="text-[10px] px-2 py-0.5 rounded bg-zinc-800 text-zinc-400">
                          {phase.vibe}
                        </span>
                      </div>
                      <p className="text-xs text-zinc-300 leading-relaxed font-light">
                        {phase.shotIdea}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Personal Note from Director Ashton */}
              <div className="p-5 rounded bg-[#1a1a22] border-l-4 border-[#d4af37]">
                <div className="flex items-center gap-2 text-xs font-bold text-[#d4af37] uppercase tracking-widest mb-1">
                  <BookOpen className="w-4 h-4" />
                  <span>Director Ashton's Note</span>
                </div>
                <p className="text-xs text-zinc-200 italic leading-relaxed font-serif-display text-base">
                  "{blueprint.ashtonPersonalNote}"
                </p>
                <div className="mt-2 text-[11px] text-zinc-400 font-semibold">
                  Recommended Package Match: <span className="text-[#d4af37]">{blueprint.recommendedPackage}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-4 border-t border-zinc-800">
                <button
                  onClick={() => setBlueprint(null)}
                  className="px-4 py-2.5 rounded bg-zinc-800 hover:bg-zinc-700 text-xs text-zinc-300 transition-colors flex items-center gap-2 cursor-pointer"
                >
                  <RefreshCw className="w-3.5 h-3.5" />
                  <span>Regenerate Vision</span>
                </button>

                <button
                  onClick={handleSyncToInquiry}
                  className="w-full sm:w-auto px-8 py-3.5 rounded bg-[#d4af37] hover:bg-[#e2c275] text-black text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 shadow-[0_0_20px_rgba(212,175,55,0.4)] cursor-pointer"
                >
                  <span>Apply Blueprint to Booking Inquiry</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
