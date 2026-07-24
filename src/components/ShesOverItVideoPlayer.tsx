import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface ShesOverItVideoPlayerProps {
  autoPlay?: boolean;
}

export const ShesOverItVideoPlayer: React.FC<ShesOverItVideoPlayerProps> = ({ autoPlay = true }) => {
  const [isPlaying, setIsPlaying] = useState(autoPlay);
  const [currentTime, setCurrentTime] = useState(0);
  const [isMuted, setIsMuted] = useState(false);
  const duration = 20; // 20 seconds duration
  const animFrameRef = useRef<number | null>(null);
  const lastTimeRef = useRef<number>(performance.now());
  const audioCtxRef = useRef<AudioContext | null>(null);

  // Synthesize a retro beat rhythm matching the edit
  const playBeatSound = (time: number) => {
    if (isMuted) return;
    try {
      if (!audioCtxRef.current) {
        const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
        audioCtxRef.current = new AudioCtx();
      }
      const ctx = audioCtxRef.current;
      if (ctx.state === 'suspended') {
        ctx.resume();
      }

      // Simple rhythmic pop beat every 0.5s when playing
      if (Math.floor(time * 2) !== Math.floor((time - 0.05) * 2)) {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(180, ctx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(40, ctx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.15, ctx.currentTime);
        gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + 0.1);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start();
        osc.stop(ctx.currentTime + 0.1);
      }
    } catch (e) {
      // Audio fallback
    }
  };

  useEffect(() => {
    if (isPlaying) {
      lastTimeRef.current = performance.now();
      const update = () => {
        const now = performance.now();
        const delta = (now - lastTimeRef.current) / 1000;
        lastTimeRef.current = now;

        setCurrentTime((prev) => {
          const next = prev + delta;
          playBeatSound(next);
          if (next >= duration) {
            return 0; // Loop back
          }
          return next;
        });

        animFrameRef.current = requestAnimationFrame(update);
      };
      animFrameRef.current = requestAnimationFrame(update);
    } else {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    }

    return () => {
      if (animFrameRef.current) cancelAnimationFrame(animFrameRef.current);
    };
  }, [isPlaying, isMuted]);

  const togglePlay = () => setIsPlaying(!isPlaying);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    const ms = Math.floor((seconds % 1) * 100);
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}:${ms.toString().padStart(2, '0')}`;
  };

  return (
    <div className="relative w-full aspect-video bg-[#0a0a0f] rounded-2xl overflow-hidden shadow-2xl border-2 border-[#ad3538] flex flex-col justify-between font-fredoka select-none group">
      
      {/* Top Overlay Banner */}
      <div className="absolute top-0 left-0 right-0 z-30 p-3 bg-gradient-to-b from-black/80 to-transparent flex items-center justify-between text-white text-xs">
        <div className="flex items-center gap-2">
          <span className="w-2.5 h-2.5 bg-red-500 rounded-full animate-ping"></span>
          <span className="font-pixel text-[10px] text-red-400">ANIMATED KINETIC EDIT</span>
          <span className="bg-white/20 px-2 py-0.5 rounded text-[10px] font-bold">20s Reel</span>
        </div>
        <div className="font-mono text-yellow-300 text-xs font-bold">
          {formatTime(currentTime)} / 00:20:00
        </div>
      </div>

      {/* MAIN ANIMATED CANVAS AREA - 5 SCENES */}
      <div className="relative w-full h-full flex items-center justify-center overflow-hidden bg-[#0d0914]">
        
        {/* Grain & Noise Overlay */}
        <div className="absolute inset-0 pointer-events-none opacity-20 bg-[radial-gradient(#fff_1px,transparent_1px)] [background-size:16px_16px] z-20"></div>

        {/* SCENE 1: Train Platform (0s - 3.5s) */}
        {currentTime < 3.5 && (
          <motion.div 
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#161224] flex items-center justify-center overflow-hidden"
          >
            {/* Dark Subway Station Background */}
            <div className="absolute inset-0 bg-gradient-to-r from-blue-950 via-indigo-950 to-purple-950 opacity-90"></div>
            
            {/* Train Track Platform Silhouette */}
            <div className="absolute bottom-0 w-full h-1/3 bg-[#0a0612] border-t-4 border-[#ad3538]"></div>

            {/* Characters Silhouette Mock */}
            <div className="relative z-10 flex items-center justify-between w-4/5 max-w-xl h-48">
              {/* Boy in Red Jacket with Flowers */}
              <div className="flex flex-col items-center">
                <div className="w-16 h-28 bg-[#ad3538] rounded-t-full relative border-2 border-white shadow-lg">
                  <div className="w-8 h-8 bg-[#331415] rounded-full -mt-10 mx-auto border-2 border-white"></div>
                  <div className="absolute -right-4 top-10 text-2xl animate-bounce">💐</div>
                </div>
              </div>

              {/* Girl Reaching Out */}
              <div className="flex flex-col items-center">
                <div className="w-14 h-28 bg-neutral-100 rounded-t-full relative border-2 border-[#331415] shadow-lg">
                  <div className="w-8 h-8 bg-[#331415] rounded-full -mt-10 mx-auto border-2 border-white"></div>
                </div>
              </div>
            </div>

            {/* Kinetic Typography: "She's Over It" */}
            <motion.div 
              initial={{ x: -200, opacity: 0, rotate: -6 }}
              animate={{ x: 0, opacity: 1, rotate: -4 }}
              transition={{ type: "spring", damping: 12 }}
              className="absolute z-20 font-serif italic text-4xl sm:text-6xl md:text-7xl font-extrabold text-white drop-shadow-[0_8px_16px_rgba(173,53,56,0.8)] tracking-tight pointer-events-none"
            >
              <span className="text-[#facc15]">She's</span> Over It
            </motion.div>
          </motion.div>
        )}

        {/* SCENE 2: Train Window & Phone Crying (3.5s - 7.5s) */}
        {currentTime >= 3.5 && currentTime < 7.5 && (
          <motion.div 
            initial={{ opacity: 0, x: 100 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#0f172a] flex items-center justify-center overflow-hidden"
          >
            {/* Moving Train Window Frame */}
            <div className="absolute inset-4 border-8 border-slate-800 rounded-3xl bg-slate-900 overflow-hidden shadow-2xl flex items-center justify-center">
              
              {/* Blurred Lights Speed Passing */}
              <div className="absolute inset-0 bg-gradient-to-r from-cyan-900/40 via-blue-900/30 to-yellow-600/20 animate-pulse"></div>

              {/* Guy Crying on Phone */}
              <div className="relative z-10 flex flex-col items-center">
                <div className="w-20 h-32 bg-[#ad3538] rounded-2xl border-2 border-white flex flex-col items-center p-2 relative shadow-2xl">
                  <div className="w-10 h-10 bg-[#331415] rounded-full -mt-6 border-2 border-white"></div>
                  <div className="w-8 h-12 bg-cyan-400 rounded-lg mt-2 border border-white animate-pulse flex items-center justify-center text-xs">
                    📱
                  </div>
                </div>
              </div>

              {/* Kinetic Typography: "DONT CALL Crying on the phone again" */}
              <motion.div 
                initial={{ scale: 0.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="absolute z-20 text-center space-y-1"
              >
                <div className="bg-[#ad3538] text-white px-4 py-1.5 rounded-xl font-black text-2xl sm:text-4xl shadow-2xl transform -rotate-2 border-2 border-white">
                  DON'T CALL
                </div>
                <div className="bg-cyan-500 text-black px-4 py-1.5 rounded-xl font-bold text-xl sm:text-3xl shadow-xl transform rotate-1 border-2 border-white">
                  Crying on the phone again
                </div>
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* SCENE 3: Brooklyn Bridge Phone Throw (7.5s - 11.5s) */}
        {currentTime >= 7.5 && currentTime < 11.5 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-gradient-to-b from-amber-600 via-orange-500 to-amber-900 flex items-center justify-center overflow-hidden"
          >
            {/* Sunset Brooklyn Bridge Cables */}
            <div className="absolute inset-0 opacity-40">
              <div className="w-full h-full border-t-[12px] border-amber-950 rounded-b-full"></div>
            </div>

            {/* Flying Phone Animation */}
            <motion.div 
              animate={{ 
                x: [-100, 150, 300], 
                y: [50, -80, 200], 
                rotate: [0, 360, 720] 
              }}
              transition={{ duration: 3, repeat: Infinity }}
              className="absolute z-20 text-4xl"
            >
              📱
            </motion.div>

            {/* Kinetic Typography: "SHE MIGHT TAKE THAT PERSONAL / THEY ARE OVER" */}
            <div className="relative z-30 text-center space-y-2 max-w-lg px-4">
              <motion.div 
                initial={{ y: 30, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                className="font-extrabold text-3xl sm:text-5xl text-yellow-200 tracking-wider uppercase drop-shadow-[0_4px_12px_rgba(0,0,0,0.8)]"
              >
                SHE MIGHT TAKE THAT PERSONAL
              </motion.div>
              <motion.div 
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4 }}
                className="bg-[#ad3538] text-white px-4 py-2 rounded-2xl font-black text-2xl sm:text-4xl border-2 border-yellow-300 shadow-2xl"
              >
                THEY ARE OVER ALL OVER AGAIN
              </motion.div>
            </div>
          </motion.div>
        )}

        {/* SCENE 4: Escalator & Night City (11.5s - 16.5s) */}
        {currentTime >= 11.5 && currentTime < 16.5 && (
          <motion.div 
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-[#090d16] flex items-center justify-center overflow-hidden"
          >
            {/* Diagonal Escalator Line */}
            <div className="absolute w-[150%] h-2 bg-indigo-500/50 transform -rotate-25 shadow-[0_0_15px_#6366f1]"></div>

            <div className="relative z-20 text-center space-y-2">
              <motion.div 
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
                className="font-serif italic text-4xl sm:text-6xl text-pink-400 font-extrabold drop-shadow-[0_0_20px_rgba(244,114,182,0.8)]"
              >
                She's Paranoid
              </motion.div>

              <div className="bg-white/90 text-[#331415] px-5 py-2 rounded-2xl font-black text-xl sm:text-3xl border-2 border-[#ad3538] shadow-2xl tracking-wide">
                Every other week in the sheets
              </div>

              <div className="text-cyan-300 font-black text-2xl sm:text-4xl tracking-widest uppercase">
                THEY CAN'T AVOID IT
              </div>
            </div>
          </motion.div>
        )}

        {/* SCENE 5: Split Room Bedroom Ending (16.5s - 20s) */}
        {currentTime >= 16.5 && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="absolute inset-0 flex overflow-hidden"
          >
            {/* Left Room: Warm Green/Amber */}
            <div className="w-1/2 h-full bg-[#1b2a1a] border-r-4 border-[#ad3538] flex flex-col items-center justify-center p-4">
              <div className="w-16 h-20 bg-neutral-200 rounded-t-xl border border-white"></div>
            </div>

            {/* Right Room: Red/Dark */}
            <div className="w-1/2 h-full bg-[#3d0d0f] flex flex-col items-center justify-center p-4">
              <div className="w-16 h-20 bg-[#ad3538] rounded-t-xl border border-white"></div>
            </div>

            {/* Overlaid Big Vertical Kinetic Typography */}
            <div className="absolute inset-0 z-30 flex items-center justify-center pointer-events-none">
              <motion.div 
                initial={{ scale: 1.5, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                className="bg-[#ad3538] text-white px-6 py-3 rounded-3xl font-black text-3xl sm:text-5xl border-4 border-white shadow-2xl text-center leading-none"
              >
                THEY'RE OVER<br/>ALL OVER AGAIN
              </motion.div>
            </div>
          </motion.div>
        )}
      </div>

      {/* Bottom Video Controls Bar */}
      <div className="relative z-30 p-3 bg-gradient-to-t from-black via-black/80 to-transparent flex flex-col gap-2">
        {/* Interactive Progress Bar Slider */}
        <div 
          onClick={(e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const pos = (e.clientX - rect.left) / rect.width;
            setCurrentTime(pos * duration);
          }}
          className="w-full h-2.5 bg-neutral-800 rounded-full overflow-hidden cursor-pointer relative border border-white/20 hover:h-3 transition-all"
        >
          <div 
            className="h-full bg-gradient-to-r from-red-600 to-yellow-400 rounded-full transition-all duration-75"
            style={{ width: `${(currentTime / duration) * 100}%` }}
          ></div>
        </div>

        {/* Buttons Row */}
        <div className="flex items-center justify-between text-white text-xs">
          <div className="flex items-center gap-3">
            <button
              onClick={togglePlay}
              className="px-3.5 py-1.5 bg-[#ad3538] hover:bg-[#872124] text-white font-bold rounded-lg shadow transition-transform active:scale-95 flex items-center gap-1.5 cursor-pointer"
            >
              <span>{isPlaying ? '⏸ PAUSE' : '▶ PLAY'}</span>
            </button>

            <button
              onClick={() => setCurrentTime(0)}
              className="px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg border border-neutral-600 transition-colors cursor-pointer text-xs"
            >
              🔄 REPLAY
            </button>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setIsMuted(!isMuted)}
              className="px-2.5 py-1.5 bg-neutral-800 hover:bg-neutral-700 rounded-lg border border-neutral-600 text-xs transition-colors cursor-pointer"
            >
              {isMuted ? '🔇 Muted' : '🔊 Beat Sound On'}
            </button>
            <span className="font-pixel text-[10px] text-yellow-300">4K 60FPS</span>
          </div>
        </div>
      </div>

    </div>
  );
};
