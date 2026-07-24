import React, { useState, useMemo } from 'react';
import { Play, Heart, Search, Sparkles, Music, MapPin, Clock, Tag } from 'lucide-react';
import { FilmItem, FilmCategory } from '../types/film';

interface FilmGalleryProps {
  films: FilmItem[];
  favorites: string[];
  onToggleFavorite: (filmId: string) => void;
  onSelectFilm: (film: FilmItem) => void;
}

export const FilmGallery: React.FC<FilmGalleryProps> = ({
  films,
  favorites,
  onToggleFavorite,
  onSelectFilm
}) => {
  const [selectedCategory, setSelectedCategory] = useState<FilmCategory>('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories: { key: FilmCategory; label: string }[] = [
    { key: 'all', label: 'All Films' },
    { key: 'highlights', label: 'Cinematic Highlights' },
    { key: 'destination', label: 'Destination Weddings' },
    { key: 'super8', label: 'Super 8mm Vintage' },
    { key: 'elopement', label: 'Intimate Elopements' },
    { key: 'documentary', label: 'Documentary Cuts' }
  ];

  const filteredFilms = useMemo(() => {
    return films.filter((film) => {
      const matchesCategory = selectedCategory === 'all' || film.category === selectedCategory;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        film.title.toLowerCase().includes(query) ||
        film.couples.toLowerCase().includes(query) ||
        film.location.toLowerCase().includes(query) ||
        film.vibe.some((v) => v.toLowerCase().includes(query));
      return matchesCategory && matchesSearch;
    });
  }, [films, selectedCategory, searchQuery]);

  return (
    <section id="gallery" className="py-24 bg-[#0b0b0e] relative border-t border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.25em] text-[#d4af37] mb-3">
              <Sparkles className="w-3.5 h-3.5" />
              <span>Selected Works</span>
            </div>
            <h2 className="font-serif-display text-4xl sm:text-5xl md:text-6xl text-[#f5f2eb] font-normal leading-tight">
              The Film Portfolio
            </h2>
          </div>
          <p className="text-zinc-400 text-sm max-w-md font-light">
            Every film is individually scored, color-graded, and edited by Ashton to honor the unique rhythm and emotion of your celebration.
          </p>
        </div>

        {/* Filters & Search Toolbar */}
        <div className="flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4 mb-10 pb-6 border-b border-zinc-800/80">
          {/* Category Tabs */}
          <div className="flex items-center space-x-2 overflow-x-auto pb-2 lg:pb-0 scrollbar-none">
            {categories.map((cat) => (
              <button
                key={cat.key}
                onClick={() => setSelectedCategory(cat.key)}
                className={`px-4 py-2 rounded-full text-xs font-medium uppercase tracking-wider transition-all whitespace-nowrap cursor-pointer ${
                  selectedCategory === cat.key
                    ? 'bg-[#d4af37] text-black font-bold shadow-[0_0_15px_rgba(212,175,55,0.25)]'
                    : 'bg-[#141418] border border-zinc-800 text-zinc-400 hover:text-white hover:border-zinc-700'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>

          {/* Search Input */}
          <div className="relative min-w-[260px]">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-zinc-500" />
            <input
              type="text"
              placeholder="Search couples, venues, vibes..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full bg-[#141418] border border-zinc-800 focus:border-[#d4af37] text-xs text-white placeholder-zinc-500 pl-10 pr-4 py-2.5 rounded-md focus:outline-none transition-colors"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-xs text-zinc-400 hover:text-white"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* Film Cards Grid */}
        {filteredFilms.length === 0 ? (
          <div className="text-center py-20 bg-[#121216] rounded-lg border border-zinc-800">
            <p className="text-zinc-400 text-base font-serif-display mb-2">No films found matching your search.</p>
            <button
              onClick={() => {
                setSelectedCategory('all');
                setSearchQuery('');
              }}
              className="text-xs uppercase tracking-widest text-[#d4af37] hover:underline"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredFilms.map((film) => {
              const isFav = favorites.includes(film.id);

              return (
                <div
                  key={film.id}
                  className="group relative bg-[#121216] rounded-md overflow-hidden border border-zinc-800 hover:border-[#d4af37]/60 transition-all duration-500 flex flex-col shadow-lg hover:shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                >
                  {/* Poster Thumbnail Container */}
                  <div
                    onClick={() => onSelectFilm(film)}
                    className="relative aspect-[16/10] overflow-hidden cursor-pointer"
                  >
                    <img
                      src={film.coverImage}
                      alt={film.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 filter contrast-[1.05]"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#121216] via-transparent to-black/30 opacity-80 group-hover:opacity-60 transition-opacity" />

                    {/* Top Badges */}
                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between z-10 pointer-events-none">
                      <span className="px-2.5 py-1 rounded bg-black/60 backdrop-blur-md text-[10px] uppercase tracking-wider text-[#d4af37] border border-white/10 font-semibold">
                        {film.category}
                      </span>
                      <span className="px-2 py-0.5 rounded bg-black/60 backdrop-blur-md text-[10px] text-zinc-300 font-mono flex items-center gap-1 border border-white/10">
                        <Clock className="w-3 h-3 text-zinc-400" />
                        {film.duration}
                      </span>
                    </div>

                    {/* Center Hover Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center z-10 opacity-0 group-hover:opacity-100 transition-all duration-300 transform scale-90 group-hover:scale-100">
                      <div className="w-14 h-14 rounded-full bg-[#d4af37] text-black flex items-center justify-center shadow-[0_0_30px_rgba(212,175,55,0.6)]">
                        <Play className="w-6 h-6 fill-black translate-x-0.5" />
                      </div>
                    </div>

                    {/* Favorite Heart Toggle */}
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onToggleFavorite(film.id);
                      }}
                      className={`absolute bottom-3 right-3 z-20 p-2 rounded-full backdrop-blur-md border transition-all cursor-pointer ${
                        isFav
                          ? 'bg-[#d4af37] border-[#d4af37] text-black'
                          : 'bg-black/60 border-white/20 text-zinc-300 hover:text-white hover:border-[#d4af37]'
                      }`}
                      title={isFav ? 'Remove from favorites' : 'Save to favorites'}
                    >
                      <Heart className={`w-4 h-4 ${isFav ? 'fill-black' : ''}`} />
                    </button>
                  </div>

                  {/* Film Details Info */}
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <div className="flex items-center gap-1.5 text-xs text-[#d4af37] font-medium mb-1">
                        <MapPin className="w-3.5 h-3.5 shrink-0" />
                        <span className="truncate">{film.location}</span>
                      </div>

                      <h3
                        onClick={() => onSelectFilm(film)}
                        className="font-serif-display text-2xl text-white font-medium hover:text-[#d4af37] transition-colors cursor-pointer mb-1"
                      >
                        {film.title}
                      </h3>

                      <p className="text-xs text-zinc-400 font-light mb-3">
                        {film.couples} — {film.date}
                      </p>

                      <p className="text-xs text-zinc-300 line-clamp-2 leading-relaxed mb-4">
                        {film.synopsis}
                      </p>
                    </div>

                    {/* Tags & Music Score Footbar */}
                    <div className="pt-3 border-t border-zinc-800/80 space-y-2">
                      <div className="flex items-center gap-2 text-[11px] text-zinc-400 truncate">
                        <Music className="w-3 h-3 text-[#d4af37] shrink-0" />
                        <span className="truncate italic">{film.featuredScore}</span>
                      </div>

                      <div className="flex flex-wrap gap-1.5">
                        {film.vibe.map((v) => (
                          <span
                            key={v}
                            className="text-[10px] px-2 py-0.5 rounded bg-zinc-900 border border-zinc-800 text-zinc-400"
                          >
                            #{v}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
