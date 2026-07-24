import React, { useRef, useState, useEffect } from 'react';
import { X, Play, Pause, Volume2, VolumeX, Maximize, Heart, Camera, Music, MapPin, Calendar, Sparkles, ChevronLeft, ChevronRight, CheckCircle2 } from 'lucide-react';
import { FilmItem } from '../types/film';

interface FilmModalProps {
  film: FilmItem | null;
  allFilms: FilmItem[];
  favorites: string[];
  onClose: () => void;
  onToggleFavorite: (filmId: string) => void;
  onSelectFilm: (film: FilmItem) => void;
  onBookFilmStyle: (film: FilmItem) => void;
}

export const FilmModal: React.FC<FilmModalProps> = ({
  film,
  allFilms,
  favorites,
  onClose,
  onToggleFavorite,
  onSelectFilm,
  onBookFilmStyle
}) => {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (film && videoRef.current) {
      videoRef.current.currentTime = 0;
      videoRef.current.play().then(() => setIsPlaying(true)).catch(() => setIsPlaying(false));
    }
  }, [film]);

  if (!film) return null;

  const isFav = favorites.includes(film.id);
  const currentIndex = allFilms.findIndex((f) => f.id === film.id);
  const prevFilm = allFilms[(currentIndex - 1 + allFilms.length) % allFilms.length];
  const nextFilm = allFilms[(currentIndex + 1) % allFilms.length];

  const handlePlayPause = () => {
    if (videoRef.current) {
      if (isPlaying) {
        videoRef.current.pause();
        setIsPlaying(false);
      } else {
        videoRef.current.play();
        setIsPlaying(true);
      }
    }
  };

  const handleMuteToggle = () => {
    if (videoRef.current) {
      videoRef.current.muted = !isMuted;
      setIsMuted(!isMuted);
    }
  };

  const handleTimeUpdate = () => {
    if (videoRef.current) {
      const current = videoRef.current.currentTime;
      const duration = videoRef.current.duration;
      if (duration > 0) {
        setProgress((current / duration) * 100);
      }
    }
  };

  const handleSeek = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (videoRef.current) {
      const seekTime = (parseFloat(e.target.value) / 100) * videoRef.current.duration;
      videoRef.current.currentTime = seekTime;
      setProgress(parseFloat(e.target.value));
    }
  };

  const handleFullscreen = () => {
    if (videoRef.current) {
      if (videoRef.current.requestFullscreen) {
        videoRef.current.requestFullscreen();
      }
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 md:p-6 bg-black/95 backdrop-blur-xl overflow-y-auto animate-in fade-in duration-300">
      {/* Background click to close */}
      <div className="fixed inset-0" onClick={onClose} />

      <div className="relative z-10 w-full max-w-6xl bg-[#0e0e12] border border-zinc-800 rounded-lg overflow-hidden shadow-2xl flex flex-col max-h-[92vh]">
        {/* Top Header Controls Bar */}
        <div className="flex items-center justify-between px-6 py-4 bg-[#141418] border-b border-zinc-800">
          <div className="flex items-center gap-3">
            <span className="px-2.5 py-0.5 rounded bg-[#d4af37]/20 text-[#d4af37] text-[10px] font-bold uppercase tracking-wider border border-[#d4af37]/30">
              Cinema Player
            </span>
            <h3 className="font-serif-display text-xl text-white truncate max-w-xs sm:max-w-md">
              {film.title}
            </h3>
          </div>

          <div className="flex items-center space-x-3">
            {/* Prev / Next navigation */}
            <button
              onClick={() => onSelectFilm(prevFilm)}
              className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              title="Previous Film"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={() => onSelectFilm(nextFilm)}
              className="p-1.5 rounded bg-zinc-800 hover:bg-zinc-700 text-zinc-300 hover:text-white transition-colors"
              title="Next Film"
            >
              <ChevronRight className="w-4 h-4" />
            </button>

            {/* Favorite toggle */}
            <button
              onClick={() => onToggleFavorite(film.id)}
              className={`p-2 rounded-full border transition-all ${
                isFav
                  ? 'bg-[#d4af37] border-[#d4af37] text-black'
                  : 'bg-zinc-800 border-zinc-700 text-zinc-300 hover:text-white'
              }`}
              title="Save to favorites"
            >
              <Heart className={`w-4 h-4 ${isFav ? 'fill-black' : ''}`} />
            </button>

            {/* Close button */}
            <button
              onClick={onClose}
              className="p-2 rounded-full bg-zinc-800 hover:bg-red-900/40 text-zinc-300 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Modal Main Content (Video + Info Column) */}
        <div className="flex-1 overflow-y-auto grid grid-cols-1 lg:grid-cols-3">
          {/* Main Cinema Video Screen Area (2 columns on large) */}
          <div className="lg:col-span-2 bg-black flex flex-col justify-center relative group min-h-[300px] sm:min-h-[400px]">
            <video
              ref={videoRef}
              src={film.videoUrl}
              poster={film.coverImage}
              onTimeUpdate={handleTimeUpdate}
              onClick={handlePlayPause}
              playsInline
              className="w-full h-full object-contain max-h-[60vh] cursor-pointer"
            />

            {/* Play/Pause center overlay indicator */}
            {!isPlaying && (
              <div
                onClick={handlePlayPause}
                className="absolute inset-0 flex items-center justify-center bg-black/40 cursor-pointer"
              >
                <div className="w-20 h-20 rounded-full bg-[#d4af37] text-black flex items-center justify-center shadow-[0_0_35px_rgba(212,175,55,0.8)] transform hover:scale-110 transition-transform">
                  <Play className="w-8 h-8 fill-black translate-x-1" />
                </div>
              </div>
            )}

            {/* Custom Video Control Bar */}
            <div className="bg-[#121216] px-4 py-3 border-t border-zinc-800 flex items-center gap-4">
              <button
                onClick={handlePlayPause}
                className="text-[#d4af37] hover:text-white p-1"
              >
                {isPlaying ? <Pause className="w-5 h-5" /> : <Play className="w-5 h-5 fill-current" />}
              </button>

              <input
                type="range"
                min="0"
                max="100"
                value={progress}
                onChange={handleSeek}
                className="flex-1 accent-[#d4af37] h-1.5 bg-zinc-800 rounded-lg cursor-pointer"
              />

              <button
                onClick={handleMuteToggle}
                className="text-zinc-400 hover:text-white p-1"
              >
                {isMuted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
              </button>

              <button
                onClick={handleFullscreen}
                className="text-zinc-400 hover:text-white p-1"
                title="Fullscreen"
              >
                <Maximize className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Film Context Sidebar */}
          <div className="p-6 bg-[#0e0e12] flex flex-col justify-between border-t lg:border-t-0 lg:border-l border-zinc-800 space-y-6">
            <div className="space-y-5">
              <div>
                <h2 className="font-serif-display text-3xl text-white mb-1">{film.title}</h2>
                <div className="flex flex-wrap items-center gap-3 text-xs text-zinc-400">
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#d4af37]" />
                    {film.location}
                  </span>
                  <span className="flex items-center gap-1">
                    <Calendar className="w-3.5 h-3.5 text-zinc-500" />
                    {film.date}
                  </span>
                </div>
              </div>

              {/* Story summary */}
              <div>
                <h4 className="text-xs uppercase tracking-widest text-[#d4af37] font-semibold mb-2">Director's Story Notes</h4>
                <p className="text-xs text-zinc-300 leading-relaxed font-light">
                  {film.fullStory}
                </p>
              </div>

              {/* Music score */}
              <div className="p-3 rounded bg-[#16161c] border border-zinc-800/80">
                <div className="flex items-center gap-2 text-xs font-semibold text-white mb-1">
                  <Music className="w-4 h-4 text-[#d4af37]" />
                  <span>Featured Music Score</span>
                </div>
                <p className="text-xs text-zinc-400 italic">{film.featuredScore}</p>
              </div>

              {/* Camera gear list */}
              <div>
                <div className="flex items-center gap-2 text-xs uppercase tracking-widest text-zinc-400 font-semibold mb-2">
                  <Camera className="w-3.5 h-3.5 text-[#d4af37]" />
                  <span>Cinematography Gear & Stock</span>
                </div>
                <ul className="space-y-1.5">
                  {film.shotWith.map((item, idx) => (
                    <li key={idx} className="flex items-center gap-2 text-[11px] text-zinc-300">
                      <CheckCircle2 className="w-3 h-3 text-[#d4af37] shrink-0" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Direct Action CTA */}
            <div className="pt-4 border-t border-zinc-800">
              <button
                onClick={() => {
                  onClose();
                  onBookFilmStyle(film);
                }}
                className="w-full py-3 px-4 rounded bg-[#d4af37] hover:bg-[#e2c275] text-black text-xs font-bold uppercase tracking-widest transition-all shadow-lg flex items-center justify-center gap-2 cursor-pointer"
              >
                <Sparkles className="w-4 h-4" />
                <span>Inquire About This Film Vibe</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
