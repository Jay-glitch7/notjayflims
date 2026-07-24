import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface VideoSource {
  type: 'youtube' | 'local' | 'interactive';
  url: string;
  youtubeId?: string;
  title: string;
}

interface ReplaceVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentVideo: VideoSource;
  onSelectVideo: (source: VideoSource) => void;
  onResetToDefault: () => void;
}

const PRESET_VIDEOS: { title: string; desc: string; type: 'youtube' | 'interactive'; id: string; url: string; badge: string; thumbnail: string }[] = [
  {
    title: "She's Over It — Kinetic Anime Edit",
    desc: "Custom animated 20s kinetic typography reel",
    type: "interactive",
    id: "shes-over-it",
    url: "",
    badge: "✨ Interactive 4K",
    thumbnail: "https://images.unsplash.com/photo-1578632767115-351597cf2477?auto=format&fit=crop&q=80&w=400",
  },
  {
    title: "Featured Showreel",
    desc: "Main Hero Camera Video Edit",
    type: "youtube",
    id: "cRONaomNPH4",
    url: "https://www.youtube-nocookie.com/embed/cRONaomNPH4?autoplay=1&mute=1&loop=1&playlist=cRONaomNPH4",
    badge: "🔥 Featured Showreel",
    thumbnail: "https://img.youtube.com/vi/cRONaomNPH4/hqdefault.jpg",
  },
  {
    title: "Samay Raina - STILL ALIVE (Full Special)",
    desc: "Comedy special & high-energy stage editing (69.6M Views)",
    type: "youtube",
    id: "LhpZJwUboeI",
    url: "https://www.youtube-nocookie.com/embed/LhpZJwUboeI?autoplay=1&mute=1&loop=1&playlist=LhpZJwUboeI",
    badge: "🔥 Samay Raina",
    thumbnail: "https://img.youtube.com/vi/LhpZJwUboeI/hqdefault.jpg",
  },
  {
    title: "Lofi Beats - Chill & Study Edit",
    desc: "Aesthetic atmospheric editing showcase",
    type: "youtube",
    id: "jfKfPfyJRdk",
    url: "https://www.youtube-nocookie.com/embed/jfKfPfyJRdk?autoplay=1&mute=1&loop=1&playlist=jfKfPfyJRdk",
    badge: "🎧 Aesthetic",
    thumbnail: "https://images.unsplash.com/photo-1518709268805-4e9042af9f23?auto=format&fit=crop&q=80&w=400",
  },
];

export const ReplaceVideoModal: React.FC<ReplaceVideoModalProps> = ({
  isOpen,
  onClose,
  currentVideo,
  onSelectVideo,
  onResetToDefault,
}) => {
  const [activeTab, setActiveTab] = useState<'preset' | 'youtube' | 'upload'>('preset');
  const [ytInput, setYtInput] = useState('');
  const [localVideoUrl, setLocalVideoUrl] = useState<string | null>(null);
  const [localVideoName, setLocalVideoName] = useState('');
  const [statusMsg, setStatusMsg] = useState('');

  if (!isOpen) return null;

  // Extract YouTube ID from various URL formats
  const extractYtId = (urlOrId: string): string | null => {
    const trimmed = urlOrId.trim();
    if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
      return trimmed;
    }
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|\&v=)([^#\&\?]*).*/;
    const match = trimmed.match(regExp);
    return (match && match[2].length === 11) ? match[2] : null;
  };

  const handleApplyYt = () => {
    const ytId = extractYtId(ytInput);
    if (!ytId) {
      setStatusMsg('⚠️ Invalid YouTube link or Video ID. Please enter a valid URL.');
      return;
    }

    const embedUrl = `https://www.youtube-nocookie.com/embed/${ytId}?autoplay=1&mute=1&loop=1&playlist=${ytId}`;
    onSelectVideo({
      type: 'youtube',
      url: embedUrl,
      youtubeId: ytId,
      title: `Custom YouTube Video (${ytId})`,
    });
    setStatusMsg(`✅ Loaded YouTube Video ID: ${ytId}`);
    setTimeout(() => onClose(), 300);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('video/')) {
      setStatusMsg('⚠️ Please upload a valid video file (.mp4, .webm, .mov).');
      return;
    }

    const objectUrl = URL.createObjectURL(file);
    setLocalVideoUrl(objectUrl);
    setLocalVideoName(file.name);

    onSelectVideo({
      type: 'local',
      url: objectUrl,
      title: file.name,
    });
    setStatusMsg(`🎉 Successfully loaded local video: ${file.name}`);
    setTimeout(() => onClose(), 500);
  };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-fadeIn"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-xl bg-[#fbf8ee] text-[#331415] border-4 border-[#ad3538] rounded-3xl shadow-2xl overflow-hidden font-fredoka flex flex-col"
        >
          {/* Header */}
          <div className="bg-[#ad3538] text-white p-4 px-6 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <span className="text-2xl">📹</span>
              <div>
                <h2 className="text-lg font-bold leading-none">
                  Replace Hero Camera Video
                </h2>
                <p className="text-xs text-white/80 font-medium mt-0.5">
                  Change the showreel video inside the Nikon DSLR camera screen
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white font-bold flex items-center justify-center transition-colors cursor-pointer text-xl"
            >
              ×
            </button>
          </div>

          <div className="p-6 space-y-5">
            {/* Tabs */}
            <div className="grid grid-cols-3 gap-1 bg-neutral-200/80 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveTab('preset')}
                className={`py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === 'preset'
                    ? 'bg-[#ad3538] text-white shadow'
                    : 'text-[#331415]/70 hover:text-[#331415]'
                }`}
              >
                <span>🎬</span>
                <span>Preset Reels</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('youtube')}
                className={`py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === 'youtube'
                    ? 'bg-[#ad3538] text-white shadow'
                    : 'text-[#331415]/70 hover:text-[#331415]'
                }`}
              >
                <span>▶️</span>
                <span>YouTube Link</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('upload')}
                className={`py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                  activeTab === 'upload'
                    ? 'bg-[#ad3538] text-white shadow'
                    : 'text-[#331415]/70 hover:text-[#331415]'
                }`}
              >
                <span>📁</span>
                <span>Upload File</span>
              </button>
            </div>

            {/* TAB 1: Preset Videos */}
            {activeTab === 'preset' && (
              <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
                <p className="text-xs font-bold text-[#ad3538] uppercase tracking-wider">
                  Select a featured showreel edit:
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {PRESET_VIDEOS.map((preset) => {
                    const isSelected = 
                      (preset.type === 'interactive' && currentVideo.type === 'interactive') ||
                      (preset.id === currentVideo.youtubeId);

                    return (
                      <button
                        key={preset.title}
                        type="button"
                        onClick={() => {
                          if (preset.type === 'interactive') {
                            onSelectVideo({
                              type: 'interactive',
                              url: '',
                              title: preset.title,
                            });
                          } else {
                            onSelectVideo({
                              type: 'youtube',
                              url: preset.url,
                              youtubeId: preset.id,
                              title: preset.title,
                            });
                          }
                          onClose();
                        }}
                        className={`text-left p-3 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between group ${
                          isSelected
                            ? 'bg-[#ad3538]/10 border-[#ad3538] shadow-md'
                            : 'bg-white border-[#ad3538]/20 hover:border-[#ad3538] hover:shadow'
                        }`}
                      >
                        <div className="relative aspect-video rounded-xl overflow-hidden mb-2 bg-neutral-900 border border-neutral-200">
                          <img
                            src={preset.thumbnail}
                            alt={preset.title}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          <span className="absolute top-2 left-2 bg-black/70 text-yellow-300 text-[10px] px-2 py-0.5 rounded font-pixel font-bold">
                            {preset.badge}
                          </span>
                        </div>
                        <div>
                          <h4 className="font-bold text-xs text-[#331415] line-clamp-1 group-hover:text-[#ad3538]">
                            {preset.title}
                          </h4>
                          <p className="text-[10px] text-[#331415]/70 line-clamp-1">
                            {preset.desc}
                          </p>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}

            {/* TAB 2: YouTube Link */}
            {activeTab === 'youtube' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-[#ad3538] uppercase">
                  Paste YouTube URL or Video ID
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                    value={ytInput}
                    onChange={(e) => setYtInput(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyYt}
                    disabled={!ytInput.trim()}
                    className="px-4 py-2.5 bg-[#ad3538] hover:bg-[#872124] disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow transition-all cursor-pointer flex-shrink-0"
                  >
                    Load Video
                  </button>
                </div>
                <p className="text-[11px] text-[#331415]/60 italic">
                  Tip: Supports full URLs, short links (youtu.be), or raw 11-character YouTube video IDs.
                </p>
              </div>
            )}

            {/* TAB 3: Local File Upload */}
            {activeTab === 'upload' && (
              <div className="space-y-3">
                <label className="block text-xs font-bold text-[#ad3538] uppercase">
                  Upload MP4 / WebM Video from Computer
                </label>
                <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#ad3538]/40 hover:border-[#ad3538] bg-white rounded-2xl cursor-pointer hover:bg-[#ad3538]/5 transition-all text-center">
                  <span className="text-3xl mb-1">🎬</span>
                  <span className="text-sm font-bold text-[#331415]">Click to choose a video file</span>
                  <span className="text-xs text-[#331415]/60 mt-1">Supports MP4, WEBM, MOV (Plays directly in camera viewfinder)</span>
                  <input
                    type="file"
                    accept="video/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
                {localVideoName && (
                  <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 p-2 rounded-xl">
                    📁 Selected: {localVideoName}
                  </p>
                )}
              </div>
            )}

            {/* Status Message */}
            {statusMsg && (
              <p className="text-xs font-bold text-emerald-800 bg-emerald-50 border border-emerald-200 px-3 py-2 rounded-xl">
                {statusMsg}
              </p>
            )}

            {/* Footer Actions */}
            <div className="pt-3 border-t border-[#ad3538]/20 flex items-center justify-between gap-3">
              <button
                type="button"
                onClick={() => {
                  onResetToDefault();
                  onClose();
                }}
                className="text-xs font-bold text-[#ad3538] hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>🔄 Reset to Original Video</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-5 py-2 rounded-xl bg-neutral-200 hover:bg-neutral-300 font-bold text-xs text-neutral-800 transition-colors cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
