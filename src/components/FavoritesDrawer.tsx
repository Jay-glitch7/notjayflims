import React from 'react';
import { X, Heart, Play, Trash2, ArrowRight, Sparkles } from 'lucide-react';
import { FilmItem } from '../types/film';

interface FavoritesDrawerProps {
  isOpen: boolean;
  favorites: string[];
  allFilms: FilmItem[];
  onClose: () => void;
  onRemoveFavorite: (filmId: string) => void;
  onSelectFilm: (film: FilmItem) => void;
  onInquireWithShortlist: (films: FilmItem[]) => void;
}

export const FavoritesDrawer: React.FC<FavoritesDrawerProps> = ({
  isOpen,
  favorites,
  allFilms,
  onClose,
  onRemoveFavorite,
  onSelectFilm,
  onInquireWithShortlist
}) => {
  if (!isOpen) return null;

  const favoriteFilms = allFilms.filter((f) => favorites.includes(f.id));

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/80 backdrop-blur-md animate-in fade-in duration-300">
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-md bg-[#0e0e12] border-l border-zinc-800 h-full flex flex-col justify-between shadow-2xl p-6 overflow-y-auto">
        <div>
          {/* Header */}
          <div className="flex items-center justify-between pb-4 border-b border-zinc-800 mb-6">
            <div className="flex items-center gap-2">
              <Heart className="w-5 h-5 text-[#d4af37] fill-[#d4af37]" />
              <h3 className="font-serif-display text-2xl text-white">Your Saved Films Shortlist</h3>
            </div>
            <button
              onClick={onClose}
              className="p-1.5 rounded-full bg-zinc-800 text-zinc-300 hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* List items */}
          {favoriteFilms.length === 0 ? (
            <div className="text-center py-16 text-zinc-500 text-xs">
              <Heart className="w-10 h-10 mx-auto text-zinc-700 mb-3" />
              <p className="font-serif-display text-base text-zinc-400 mb-1">No favorite films saved yet.</p>
              <p className="font-light">Click the heart icon on any film card in the gallery to create your personal moodboard reel.</p>
            </div>
          ) : (
            <div className="space-y-4">
              {favoriteFilms.map((film) => (
                <div
                  key={film.id}
                  className="p-3 rounded bg-[#141418] border border-zinc-800/80 flex items-center gap-3 hover:border-zinc-700 transition-colors"
                >
                  <img
                    src={film.coverImage}
                    alt={film.title}
                    className="w-16 h-12 object-cover rounded shrink-0 cursor-pointer"
                    onClick={() => {
                      onClose();
                      onSelectFilm(film);
                    }}
                  />

                  <div className="flex-1 min-w-0">
                    <h4
                      onClick={() => {
                        onClose();
                        onSelectFilm(film);
                      }}
                      className="font-serif-display text-lg text-white truncate cursor-pointer hover:text-[#d4af37]"
                    >
                      {film.title}
                    </h4>
                    <p className="text-[11px] text-zinc-400 truncate">{film.couples} — {film.location}</p>
                  </div>

                  <button
                    onClick={() => onRemoveFavorite(film.id)}
                    className="p-1.5 text-zinc-500 hover:text-red-400 transition-colors"
                    title="Remove from shortlist"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Footer Actions */}
        {favoriteFilms.length > 0 && (
          <div className="pt-6 border-t border-zinc-800 space-y-3 mt-6">
            <div className="text-xs text-zinc-400 flex items-center justify-between">
              <span>Saved Films Count:</span>
              <span className="text-white font-bold">{favoriteFilms.length} Films</span>
            </div>

            <button
              onClick={() => {
                onClose();
                onInquireWithShortlist(favoriteFilms);
              }}
              className="w-full py-3.5 rounded bg-[#d4af37] hover:bg-[#e2c275] text-black text-xs font-bold uppercase tracking-widest transition-all flex items-center justify-center gap-2 cursor-pointer shadow-lg"
            >
              <span>Inquire With Shortlist Vibe</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
