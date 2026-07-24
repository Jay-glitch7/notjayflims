import React, { useState, useEffect } from 'react';
import { ReplaceVideoModal, VideoSource } from './ReplaceVideoModal';
import { ShesOverItVideoPlayer } from './ShesOverItVideoPlayer';
import { safeSetItem, idbGet } from '../utils/storage';

interface HeroCameraProps {
  onOpenContact: () => void;
  isOwnerMode?: boolean;
  onOpenPinModal?: () => void;
}

const DEFAULT_VIDEO: VideoSource = {
  type: 'youtube',
  url: "https://www.youtube-nocookie.com/embed/cRONaomNPH4?autoplay=1&mute=1&loop=1&playlist=cRONaomNPH4",
  youtubeId: 'cRONaomNPH4',
  title: "Featured Showreel",
};

export const HeroCamera: React.FC<HeroCameraProps> = ({ onOpenContact, isOwnerMode = false, onOpenPinModal }) => {
  // Default to true so YouTube video is playing immediately on page load / refresh
  const [isPlaying, setIsPlaying] = useState(true);
  const [isMuted, setIsMuted] = useState(true);
  const [activeFilter, setActiveFilter] = useState<'normal' | 'retro' | 'vibrant' | 'sepia'>('normal');
  const [isReplaceModalOpen, setIsReplaceModalOpen] = useState(false);

  const [currentVideo, setCurrentVideo] = useState<VideoSource>(() => {
    try {
      const saved = localStorage.getItem('ash_hero_camera_video');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && (parsed.url || parsed.type)) {
          return parsed;
        }
      }
    } catch (e) {
      console.error('Failed to load hero camera video:', e);
    }
    return DEFAULT_VIDEO;
  });

  // Async hydration from IndexedDB so custom video is preserved permanently across refreshes
  useEffect(() => {
    idbGet('ash_hero_camera_video').then((saved) => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && (parsed.url || parsed.type)) {
            setCurrentVideo(parsed);
          }
        } catch (e) {}
      }
    });
  }, []);

  const handleSelectVideo = (source: VideoSource) => {
    setCurrentVideo(source);
    setIsPlaying(true);
    safeSetItem('ash_hero_camera_video', JSON.stringify(source));
  };

  const handleResetToDefault = () => {
    setCurrentVideo(DEFAULT_VIDEO);
    setIsPlaying(true);
    try {
      localStorage.removeItem('ash_hero_camera_video');
    } catch (e) {
      console.error('Failed to reset hero camera video:', e);
    }
  };

  return (
    <div className="relative max-w-5xl mx-auto my-8 px-2 sm:px-4 select-none">
      
      {/* Floating 3D Pixel After Effects (Ae) Badges Orbiting the Camera (Matching Image 2) */}
      <div className="absolute -left-2 sm:-left-8 md:-left-12 top-2 sm:top-6 z-20 animate-float-ae transform -rotate-12">
        <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[#7a121c] border-2 sm:border-4 border-white/95 rounded-xl sm:rounded-2xl shadow-2xl flex flex-col items-center justify-center p-1 group hover:scale-110 transition-transform cursor-pointer">
          <span className="font-pixel font-extrabold text-white text-lg sm:text-2xl md:text-3xl tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
            Ae
          </span>
        </div>
      </div>

      <div className="absolute left-6 sm:left-12 md:left-24 -top-8 sm:-top-10 z-20 transform -rotate-6">
        <div className="w-10 h-10 sm:w-14 sm:h-14 bg-[#7a121c] border-2 sm:border-3 border-white/95 rounded-lg sm:rounded-xl shadow-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
          <span className="font-pixel font-bold text-white text-sm sm:text-xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
            Ae
          </span>
        </div>
      </div>

      <div className="absolute right-8 sm:right-20 md:right-32 -top-10 sm:-top-12 z-20 transform rotate-12">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#7a121c] border-2 sm:border-4 border-white/95 rounded-xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
          <span className="font-pixel font-extrabold text-white text-lg sm:text-2xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
            Ae
          </span>
        </div>
      </div>

      <div className="absolute -right-2 sm:-right-8 md:-right-12 top-10 sm:top-20 z-20 animate-float-pr transform rotate-22">
        <div className="w-12 h-12 sm:w-16 sm:h-16 md:w-20 md:h-20 bg-[#7a121c] border-2 sm:border-4 border-white/95 rounded-xl sm:rounded-2xl shadow-2xl flex flex-col items-center justify-center p-1 group hover:scale-110 transition-transform cursor-pointer">
          <span className="font-pixel font-extrabold text-white text-lg sm:text-2xl md:text-3xl tracking-tight drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
            Ae
          </span>
        </div>
      </div>

      <div className="absolute -left-4 sm:-left-10 bottom-2 sm:bottom-8 z-20 transform -rotate-18">
        <div className="w-10 h-10 sm:w-14 sm:h-14 bg-[#7a121c] border-2 sm:border-3 border-white/95 rounded-xl shadow-xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
          <span className="font-pixel font-bold text-white text-sm sm:text-xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
            Ae
          </span>
        </div>
      </div>

      <div className="absolute -right-4 sm:-right-10 bottom-0 sm:bottom-4 z-20 transform rotate-15">
        <div className="w-12 h-12 sm:w-16 sm:h-16 bg-[#7a121c] border-2 sm:border-4 border-white/95 rounded-xl sm:rounded-2xl shadow-2xl flex items-center justify-center hover:scale-110 transition-transform cursor-pointer">
          <span className="font-pixel font-extrabold text-white text-lg sm:text-2xl drop-shadow-[0_2px_2px_rgba(0,0,0,0.9)]">
            Ae
          </span>
        </div>
      </div>


      {/* Retro Pixel-Art Compact Nikon Camera Body (Exact Match to Image 2) */}
      <div className="relative bg-[#a81c26] border-4 sm:border-8 border-[#1a0608] rounded-2xl sm:rounded-3xl p-3 sm:p-6 md:p-8 shadow-[0_12px_32px_rgba(0,0,0,0.6)] text-white">
        
        {/* Top Shutter Button Notch (Protruding Silver Button on Top Right) */}
        <div className="absolute -top-3 sm:-top-4 right-12 sm:right-20 md:right-28 w-12 sm:w-16 h-3 sm:h-4 bg-gradient-to-b from-neutral-200 via-neutral-300 to-neutral-400 border-2 sm:border-3 border-[#1a0608] rounded-t-md shadow-md"></div>
        
        {/* Top Center Status Bar Notch */}
        <div className="absolute -top-2.5 left-1/2 -translate-x-1/2 w-24 sm:w-36 h-2.5 bg-gradient-to-b from-neutral-300 to-neutral-500 border-2 border-[#1a0608] rounded-t-sm flex items-center justify-center">
          <div className="w-6 sm:w-8 h-1 bg-cyan-400/80 rounded-full"></div>
        </div>

        {/* Right Side Metallic Strap Loop Attachment */}
        <div className="absolute -right-3.5 sm:-right-4.5 top-1/2 -translate-y-1/2 w-3.5 sm:w-4.5 h-10 sm:h-14 bg-gradient-to-r from-neutral-200 via-neutral-300 to-neutral-500 border-2 sm:border-3 border-[#1a0608] rounded-r-lg shadow-md flex items-center justify-center">
          <div className="w-1.5 h-6 bg-[#1a0608] rounded-full"></div>
        </div>

        {/* Top Camera OSD Bar (Matching Image 2: Green Camera Icon + / * / SCENE) */}
        <div className="flex items-center justify-between text-[10px] sm:text-xs font-pixel px-2 mb-2 sm:mb-3">
          <div className="flex items-center gap-2 text-green-400">
            <span className="text-base sm:text-lg">📷</span>
            <span className="font-bold tracking-wider">/ * / SCENE</span>
            {isOwnerMode ? (
              <button
                onClick={() => setIsReplaceModalOpen(true)}
                className="bg-[#ad3538] hover:bg-[#872124] text-white px-2 py-0.5 rounded font-pixel text-[9px] border border-white/40 shadow transition-transform active:scale-95 cursor-pointer flex items-center gap-1 ml-2"
                title="Click to replace this video"
              >
                <span>📹</span>
                <span>REPLACE VIDEO</span>
              </button>
            ) : (
              <button
                onClick={() => onOpenPinModal?.()}
                className="bg-[#ad3538]/70 hover:bg-[#ad3538] text-white px-2 py-0.5 rounded font-pixel text-[9px] border border-white/40 shadow transition-transform active:scale-95 cursor-pointer flex items-center gap-1 ml-2 opacity-80 hover:opacity-100"
                title="Unlock Owner Mode with PIN to replace video"
              >
                <span>🔒</span>
                <span>REPLACE VIDEO</span>
              </button>
            )}
          </div>
          <div className="flex items-center gap-2">
            <span className="bg-cyan-900/80 text-cyan-300 px-1.5 py-0.5 rounded text-[9px] border border-cyan-500/30">
              ▶ REEL
            </span>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 items-center">
          
          {/* Main LCD Viewport Box (Left 9 cols) */}
          <div className="lg:col-span-8 md:col-span-7 bg-[#1c080b] border-4 sm:border-6 border-[#2b0c10] rounded-xl sm:rounded-2xl p-2 sm:p-3 shadow-inner relative flex flex-col">
            
            {/* Viewport Frame */}
            <div className={`relative aspect-video rounded-lg overflow-hidden bg-black border-2 border-neutral-900 ${
              activeFilter === 'retro' ? 'sepia hue-rotate-15 contrast-125' :
              activeFilter === 'vibrant' ? 'saturate-150 contrast-110' :
              activeFilter === 'sepia' ? 'sepia contrast-120' : ''
            }`}>
              {isPlaying ? (
                currentVideo.type === 'interactive' ? (
                  <ShesOverItVideoPlayer autoPlay={true} />
                ) : currentVideo.type === 'local' ? (
                  <video
                    src={currentVideo.url}
                    autoPlay
                    loop
                    controls
                    className="w-full h-full object-contain bg-black"
                  />
                ) : (
                  <iframe
                    src={currentVideo.url}
                    title={currentVideo.title}
                    className="w-full h-full border-0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                  ></iframe>
                )
              ) : (
                <div className="relative w-full h-full group cursor-pointer" onClick={() => setIsPlaying(true)}>
                  <img
                    src="https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=1200"
                    alt={currentVideo.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-black/50 group-hover:bg-black/30 transition-colors flex flex-col items-center justify-center p-4 text-center">
                    <div className="w-14 h-14 sm:w-16 sm:h-16 bg-[#ad3538] text-white rounded-full flex items-center justify-center shadow-2xl border-2 border-white group-hover:scale-110 transition-transform mb-2">
                      <svg viewBox="0 0 24 24" fill="currentColor" className="w-8 h-8 translate-x-0.5">
                        <path d="M8 5v14l11-7z" />
                      </svg>
                    </div>
                    <p className="font-fredoka text-base sm:text-lg font-bold text-white tracking-wide drop-shadow-md">
                      CLICK TO PLAY SHOWREEL
                    </p>
                  </div>
                </div>
              )}

              {/* Viewport Crosshair Lines */}
              <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-white/60 pointer-events-none"></div>
              <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-white/60 pointer-events-none"></div>
              <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-white/60 pointer-events-none"></div>
              <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-white/60 pointer-events-none"></div>
            </div>

            {/* Bottom LCD Controls */}
            <div className="mt-2 flex items-center justify-between px-1">
              <span className="font-pixel text-[10px] sm:text-xs text-yellow-300 truncate max-w-[180px]">
                {currentVideo.title}
              </span>

              <div className="flex items-center gap-1.5 sm:gap-2">
                <button
                  onClick={() => setIsPlaying(!isPlaying)}
                  className="font-pixel text-[9px] sm:text-[10px] px-2 py-0.5 bg-neutral-800 hover:bg-neutral-700 text-white rounded border border-neutral-600 transition-colors cursor-pointer"
                >
                  {isPlaying ? 'PAUSE' : 'PLAY'}
                </button>
                <button
                  onClick={() => {
                    const filters: ('normal' | 'retro' | 'vibrant' | 'sepia')[] = ['normal', 'vibrant', 'retro', 'sepia'];
                    const next = filters[(filters.indexOf(activeFilter) + 1) % filters.length];
                    setActiveFilter(next);
                  }}
                  className="font-pixel text-[9px] sm:text-[10px] px-2 py-0.5 bg-neutral-800 hover:bg-neutral-700 text-yellow-300 rounded border border-neutral-600 transition-colors cursor-pointer"
                >
                  FX: {activeFilter.toUpperCase()}
                </button>
              </div>
            </div>

            {/* White Nikon Pixel Logo Centered Below LCD Screen (Matching Image 2) */}
            <div className="text-center pt-2.5 pb-1">
              <span className="font-pixel text-2xl sm:text-3xl md:text-4xl text-white font-extrabold tracking-widest uppercase drop-shadow-[0_2px_4px_rgba(0,0,0,0.9)]">
                Nikon
              </span>
            </div>

          </div>

          {/* Right Controls Panel (Right 4-5 cols) - Pixel Art Metallic Buttons */}
          <div className="lg:col-span-4 md:col-span-5 flex flex-col items-center justify-center gap-3.5 sm:gap-4 py-2">
            
            {/* W / T Zoom Toggle Rocker Button (Matching Image 2 Top Right) */}
            <div className="w-full max-w-[200px] bg-gradient-to-b from-neutral-100 via-neutral-250 to-neutral-400 border-2 sm:border-3 border-[#1a0608] rounded-md px-3 py-1.5 flex items-center justify-between text-[#1a0608] font-pixel text-xs sm:text-sm font-extrabold shadow-md">
              <button
                type="button"
                onClick={() => setActiveFilter('normal')}
                className="hover:text-red-700 active:scale-95 transition-transform cursor-pointer px-1"
                title="Wide Zoom"
              >
                W
              </button>
              {/* Pixel Dot Matrix Grid in Center */}
              <div className="grid grid-cols-4 gap-0.5 opacity-60">
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
              </div>
              <button
                type="button"
                onClick={() => setActiveFilter('vibrant')}
                className="hover:text-red-700 active:scale-95 transition-transform cursor-pointer px-1"
                title="Tele Zoom"
              >
                T
              </button>
            </div>

            {/* Sub-Icons Row (Blue Grid & Q? Search Icons) */}
            <div className="flex items-center justify-between w-full max-w-[180px] px-2 text-cyan-400 font-pixel text-xs sm:text-sm">
              <div className="flex items-center gap-1 text-cyan-400 font-bold">
                <span className="text-base sm:text-lg">⸬</span>
              </div>
              <div className="flex items-center gap-1 text-cyan-400 font-bold">
                <span>Q</span>
                <span>?</span>
              </div>
            </div>

            {/* Flash & Indicator Row */}
            <div className="flex items-center justify-between w-full max-w-[180px] px-2">
              {/* Flash Symbol */}
              <div className="flex items-center gap-1.5">
                <span className="text-yellow-300 text-sm sm:text-base">⚡</span>
                {/* Red LED Indicator Light */}
                <div className="w-2.5 h-2.5 rounded-full bg-red-500 shadow-[0_0_8px_#f00] border border-red-300"></div>
              </div>
              {/* Speaker ventilation grid */}
              <div className="grid grid-cols-3 gap-1">
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
                <div className="w-1 h-1 bg-[#1a0608] rounded-full"></div>
              </div>
            </div>

            {/* MENU Button (Matching Image 2) */}
            <button
              onClick={onOpenContact}
              className="w-12 h-8 sm:w-14 sm:h-9 rounded-md bg-gradient-to-b from-neutral-100 via-neutral-200 to-neutral-400 border-2 border-[#1a0608] text-[#1a0608] font-pixel text-[10px] sm:text-xs font-bold shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer flex items-center justify-center"
            >
              MENU
            </button>

            {/* Main Circular D-Pad Metallic Control Dial (Exact Match to Image 2) */}
            <div className="w-28 h-28 sm:w-36 sm:h-36 rounded-full bg-gradient-to-b from-neutral-100 via-neutral-250 to-neutral-400 border-4 border-[#1a0608] shadow-2xl relative flex items-center justify-center p-2">
              
              {/* Center Round OK Button */}
              <button
                onClick={() => setIsPlaying(!isPlaying)}
                className="w-10 h-10 sm:w-13 sm:h-13 rounded-full bg-gradient-to-b from-neutral-100 to-neutral-300 border-2 border-[#1a0608] text-[#1a0608] font-pixel text-xs sm:text-sm font-extrabold flex items-center justify-center z-10 cursor-pointer shadow-md active:scale-95 transition-transform hover:bg-neutral-200"
              >
                OK
              </button>

              {/* D-Pad Pixel Directional Icons */}
              {/* Top: Flash ⚡ */}
              <button 
                onClick={() => setIsPlaying(true)}
                className="absolute top-1 text-[#1a0608] hover:text-red-700 text-xs sm:text-sm font-pixel font-bold p-1 cursor-pointer"
                title="Flash / Play"
              >
                ⚡
              </button>
              {/* Right: Zoom Q Z */}
              <button 
                onClick={onOpenContact}
                className="absolute right-1 text-[#1a0608] hover:text-red-700 text-[10px] sm:text-xs font-pixel font-bold p-1 cursor-pointer"
                title="Zoom / Contact"
              >
                Q Z
              </button>
              {/* Bottom: Macro / Down 🌷 */}
              <button 
                onClick={() => {
                  const filters: ('normal' | 'retro' | 'vibrant' | 'sepia')[] = ['normal', 'vibrant', 'retro', 'sepia'];
                  const next = filters[(filters.indexOf(activeFilter) + 1) % filters.length];
                  setActiveFilter(next);
                }}
                className="absolute bottom-1 text-[#1a0608] hover:text-red-700 text-xs sm:text-sm font-pixel font-bold p-1 cursor-pointer"
                title="Macro / Filter"
              >
                🌷
              </button>
              {/* Left: Timer ⏱️ */}
              <button 
                onClick={() => setIsMuted(!isMuted)}
                className="absolute left-1 text-[#1a0608] hover:text-red-700 text-xs sm:text-sm font-pixel font-bold p-1 cursor-pointer"
                title="Timer / Mute"
              >
                ⏱️
              </button>
            </div>

            {/* Trash Can Button at Bottom (Matching Image 2) */}
            <button
              onClick={() => {
                if (isOwnerMode) {
                  setIsReplaceModalOpen(true);
                } else if (onOpenPinModal) {
                  onOpenPinModal();
                }
              }}
              title={isOwnerMode ? "Replace or Reset Camera Reel" : "Unlock Owner Mode with PIN to change video"}
              className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-gradient-to-b from-neutral-100 via-neutral-200 to-neutral-400 border-2 border-[#1a0608] text-[#1a0608] font-pixel text-sm sm:text-base flex items-center justify-center shadow-md hover:scale-105 active:scale-95 transition-transform cursor-pointer"
            >
              🗑️
            </button>

          </div>

        </div>
      </div>

      {/* Interactive Video Replacement Modal */}
      <ReplaceVideoModal
        isOpen={isReplaceModalOpen}
        onClose={() => setIsReplaceModalOpen(false)}
        currentVideo={currentVideo}
        onSelectVideo={handleSelectVideo}
        onResetToDefault={handleResetToDefault}
      />
    </div>
  );
};
