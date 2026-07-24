import React, { useState } from 'react';
import { Star, Quote, Play, ChevronLeft, ChevronRight, Heart } from 'lucide-react';
import { TESTIMONIALS_DATA } from '../data/testimonialsData';
import { FILMS_DATA } from '../data/filmsData';
import { FilmItem } from '../types/film';

interface TestimonialsProps {
  onSelectFilm: (film: FilmItem) => void;
}

export const Testimonials: React.FC<TestimonialsProps> = ({ onSelectFilm }) => {
  const [currentIndex, setCurrentIndex] = useState(0);

  const activeTestimonial = TESTIMONIALS_DATA[currentIndex];
  const matchedFilm = FILMS_DATA.find((f) => f.id === activeTestimonial.filmId) || FILMS_DATA[0];

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS_DATA.length);
  };

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS_DATA.length) % TESTIMONIALS_DATA.length);
  };

  return (
    <section id="testimonials" className="py-24 bg-[#0e0e12] relative border-t border-zinc-900">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af37] mb-3">
            <Heart className="w-3.5 h-3.5 fill-[#d4af37]" />
            <span>Love Stories & Words</span>
          </div>
          <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] font-normal leading-tight">
            Client Words
          </h2>
        </div>

        {/* Featured Testimonial Card */}
        <div className="bg-[#14141a] border border-zinc-800 rounded-lg p-8 md:p-12 relative shadow-2xl">
          <Quote className="w-16 h-16 text-[#d4af37]/15 absolute top-6 right-8 pointer-events-none" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center">
            {/* Left Couple Image & Info */}
            <div className="flex flex-col items-center text-center md:items-start md:text-left space-y-3">
              <img
                src={activeTestimonial.avatar}
                alt={activeTestimonial.couple}
                className="w-24 h-24 rounded-full object-cover border-2 border-[#d4af37] p-1"
              />
              <div>
                <h3 className="font-serif-display text-2xl text-white font-medium">
                  {activeTestimonial.couple}
                </h3>
                <p className="text-xs text-zinc-400 font-light">
                  {activeTestimonial.location}
                </p>
                <div className="flex items-center justify-center md:justify-start gap-1 mt-1 text-[#d4af37]">
                  {[...Array(activeTestimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-3.5 h-3.5 fill-[#d4af37]" />
                  ))}
                </div>
              </div>
            </div>

            {/* Middle Quote */}
            <div className="md:col-span-2 space-y-6">
              <p className="font-serif-display text-xl sm:text-2xl text-zinc-200 italic font-light leading-relaxed">
                "{activeTestimonial.quote}"
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pt-4 border-t border-zinc-800">
                <button
                  onClick={() => onSelectFilm(matchedFilm)}
                  className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] font-semibold hover:underline cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-[#d4af37]" />
                  <span>Watch {activeTestimonial.couple}'s Film ({matchedFilm.title})</span>
                </button>

                {/* Next / Prev Controls */}
                <div className="flex items-center space-x-2">
                  <button
                    onClick={handlePrev}
                    className="p-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <span className="text-xs text-zinc-500 font-mono">
                    0{currentIndex + 1} / 0{TESTIMONIALS_DATA.length}
                  </span>
                  <button
                    onClick={handleNext}
                    className="p-2 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
