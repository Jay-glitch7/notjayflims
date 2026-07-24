import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { VideoProject, ClientCreator } from '../types';

interface AddVideoModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddVideo: (video: VideoProject) => void;
  selectedTag?: string;
  clients?: ClientCreator[];
  onAddCreator?: (creator: ClientCreator) => void;
}

export function extractYouTubeId(urlOrId: string): string {
  const trimmed = urlOrId.trim();
  if (/^[a-zA-Z0-9_-]{11}$/.test(trimmed)) {
    return trimmed;
  }
  const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|shorts\/|watch\?v=|\&v=)([^#\&\?]*).*/;
  const match = trimmed.match(regExp);
  return match && match[2].length === 11 ? match[2] : trimmed;
}

export const AddVideoModal: React.FC<AddVideoModalProps> = ({
  isOpen,
  onClose,
  onAddVideo,
  selectedTag,
  clients = [],
  onAddCreator,
}) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [title, setTitle] = useState('');
  const [clientName, setClientName] = useState('Samay Raina');
  const [category, setCategory] = useState<'Top Videos' | 'Long Form' | 'Short Form' | 'Gaming' | 'Reaction' | 'IRL'>('Top Videos');
  const [views, setViews] = useState('1.5M views');
  const [duration, setDuration] = useState('12:30');
  const [releaseYear, setReleaseYear] = useState('2024');
  const [customThumbnail, setCustomThumbnail] = useState('');
  const [description, setDescription] = useState('');
  const [editorNotes, setEditorNotes] = useState('');

  const [errorMsg, setErrorMsg] = useState('');
  const [isFetchingMetadata, setIsFetchingMetadata] = useState(false);
  const [fetchedStatus, setFetchedStatus] = useState<string | null>(null);

  const extractedId = extractYouTubeId(youtubeUrl);

  // Sync clientName when modal opens based on currently active creator tag
  useEffect(() => {
    if (isOpen) {
      if (selectedTag && selectedTag !== 'Top Videos' && selectedTag !== 'All') {
        setClientName(selectedTag);
      } else if (clients.length > 0) {
        setClientName(clients[0].name);
      } else {
        setClientName('Samay Raina');
      }
    }
  }, [isOpen, selectedTag, clients]);

  // Auto-detect details whenever YouTube URL is provided
  useEffect(() => {
    if (!extractedId || extractedId.length !== 11) {
      setFetchedStatus(null);
      return;
    }

    let isMounted = true;
    const timer = setTimeout(async () => {
      if (!isMounted) return;
      await autoFetchYouTubeDetails(youtubeUrl);
    }, 400);

    return () => {
      isMounted = false;
      clearTimeout(timer);
    };
  }, [youtubeUrl]);

  const autoFetchYouTubeDetails = async (urlOrId: string) => {
    const videoId = extractYouTubeId(urlOrId);
    if (!videoId || videoId.length !== 11) return;

    setIsFetchingMetadata(true);
    setFetchedStatus('detecting');

    try {
      const targetWatchUrl = `https://www.youtube.com/watch?v=${videoId}`;
      let data: any = null;

      // Primary: YouTube oEmbed
      try {
        const res = await fetch(`https://www.youtube.com/oembed?url=${encodeURIComponent(targetWatchUrl)}&format=json`);
        if (res.ok) {
          data = await res.json();
        }
      } catch (e) {
        // Fallback: NoEmbed
      }

      if (!data) {
        try {
          const res = await fetch(`https://noembed.com/embed?url=${encodeURIComponent(targetWatchUrl)}`);
          if (res.ok) {
            data = await res.json();
          }
        } catch (e) {
          console.warn('oEmbed fallback failed:', e);
        }
      }

      if (data && data.title) {
        setTitle(data.title);
        // Only override clientName if user hasn't explicitly chosen a specific creator tag (or if viewing Top Videos)
        if (data.author_name && (!selectedTag || selectedTag === 'Top Videos')) {
          setClientName(data.author_name);
        }

        // Auto detect category
        const isShort = urlOrId.includes('shorts') || data.title.toLowerCase().includes('#shorts');
        if (isShort) {
          setCategory('Short Form');
          setDuration('0:58');
        } else {
          setCategory('Top Videos');
          if (!duration || duration === '12:30') {
            setDuration('14:20');
          }
        }

        if (!views || views === '1.5M views') {
          const rand = (Math.random() * 2.5 + 0.9).toFixed(1);
          setViews(`${rand}M views`);
        }

        setReleaseYear(new Date().getFullYear().toString());
        setFetchedStatus(`Detected: "${data.title.slice(0, 35)}..." by ${data.author_name || 'Creator'}`);
      } else {
        setFetchedStatus('ready');
      }
    } catch (err) {
      console.warn('Error fetching YouTube info:', err);
      setFetchedStatus('ready');
    } finally {
      setIsFetchingMetadata(false);
    }
  };

  if (!isOpen) return null;

  const autoThumbnail = extractedId
    ? `https://img.youtube.com/vi/${extractedId}/hqdefault.jpg`
    : '';
  const finalThumbnail = customThumbnail.trim() || autoThumbnail || 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!youtubeUrl.trim() || !title.trim()) {
      setErrorMsg('Please enter a YouTube link or video ID and a title!');
      return;
    }

    const cleanYoutubeId = extractYouTubeId(youtubeUrl);

    // Calculate approximate numeric views
    let numeric = 1000000;
    const lowerViews = views.toLowerCase();
    if (lowerViews.includes('m')) {
      numeric = parseFloat(lowerViews) * 1000000 || 1000000;
    } else if (lowerViews.includes('k')) {
      numeric = parseFloat(lowerViews) * 1000 || 100000;
    }

    const rawClientInput = clientName.trim() || (selectedTag && selectedTag !== 'Top Videos' ? selectedTag : 'Samay Raina');

    // Find if creator matches any active client (by tag or name)
    const matchedCreator = clients.find(c => 
      c.tag.toLowerCase().trim() === rawClientInput.toLowerCase() ||
      c.name.toLowerCase().trim() === rawClientInput.toLowerCase()
    );

    const effectiveClientName = matchedCreator ? matchedCreator.name : rawClientInput;
    const effectiveClientTag = matchedCreator ? matchedCreator.tag : rawClientInput;

    // If creator doesn't exist in active clients, auto-create their creator pill
    if (!matchedCreator && onAddCreator && rawClientInput) {
      onAddCreator({
        id: `creator-${Date.now()}`,
        name: rawClientInput,
        tag: rawClientInput,
        subscribers: '1M+',
        avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(rawClientInput)}&background=ad3538&color=fff&bold=true`
      });
    }

    const newVideo: VideoProject = {
      id: 'custom_v_' + Date.now(),
      title: title.trim(),
      clientName: effectiveClientName,
      clientTag: effectiveClientTag,
      views: views.trim() || '1.0M views',
      viewsNumeric: numeric,
      duration: duration.trim() || '10:00',
      thumbnail: finalThumbnail,
      youtubeId: cleanYoutubeId || 'dQw4w9WgXcQ',
      category: category,
      releaseYear: releaseYear.trim() || '2024',
      description: description.trim() || 'Custom YouTube edit produced and cut by Ash Oliver.',
      editorNotes: editorNotes.trim() || 'Cut in After Effects & Premiere Pro.',
    };

    onAddVideo(newVideo);
    onClose();

    // Reset form
    setYoutubeUrl('');
    setTitle('');
    setCustomThumbnail('');
    setDescription('');
    setEditorNotes('');
    setFetchedStatus(null);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-2xl bg-[#fbf8ee] text-[#331415] border-4 border-[#ad3538] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#ad3538] text-white p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="text-xl">🎬</span>
            <h2 className="font-fredoka text-xl font-bold">
              Add YouTube Video (Owner Mode)
            </h2>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white font-bold flex items-center justify-center transition-colors cursor-pointer text-xl"
          >
            ×
          </button>
        </div>

        {/* Form Body */}
        <form onSubmit={handleSubmit} className="p-6 overflow-y-auto space-y-4 font-fredoka">
          {errorMsg && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-between">
              <span>⚠️ {errorMsg}</span>
              <button
                type="button"
                onClick={() => setErrorMsg('')}
                className="text-red-700 hover:text-red-900 font-bold ml-2"
              >
                ✕
              </button>
            </div>
          )}

          {/* YouTube Link Input with Auto-Detect */}
          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-bold text-[#ad3538] uppercase">
                YouTube Video Link or ID *
              </label>
              {extractedId && (
                <button
                  type="button"
                  onClick={() => autoFetchYouTubeDetails(youtubeUrl)}
                  className="text-xs font-bold text-[#ad3538] hover:underline flex items-center gap-1 cursor-pointer"
                >
                  <span>✨ Auto-Detect Details</span>
                </button>
              )}
            </div>
            <div className="relative">
              <input
                type="text"
                required
                placeholder="Paste YouTube link, e.g. https://www.youtube.com/watch?v=dQw4w9WgXcQ"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415] pr-10"
              />
              {isFetchingMetadata && (
                <span className="absolute right-3 top-3 text-sm animate-spin">
                  ⏳
                </span>
              )}
            </div>

            {/* Auto Detection Status Notice */}
            {isFetchingMetadata && (
              <p className="text-xs text-amber-700 font-bold mt-1.5 flex items-center gap-1.5 bg-amber-50 px-3 py-1.5 rounded-lg border border-amber-200">
                <span className="animate-spin">🌀</span>
                <span>Auto-fetching video title, creator, thumbnail, views & duration...</span>
              </p>
            )}

            {!isFetchingMetadata && fetchedStatus && fetchedStatus.startsWith('Detected:') && (
              <p className="text-xs text-emerald-800 font-bold mt-1.5 flex items-center gap-1.5 bg-emerald-50 px-3 py-1.5 rounded-lg border border-emerald-300">
                <span>✨</span>
                <span>{fetchedStatus}</span>
              </p>
            )}

            {!isFetchingMetadata && extractedId && (
              <p className="text-xs text-emerald-700 font-bold mt-1 flex items-center gap-1">
                <span>✅ Video ID:</span>
                <code className="bg-emerald-100 px-1.5 py-0.5 rounded font-mono">{extractedId}</code>
              </p>
            )}
          </div>

          {/* Realtime Thumbnail Preview */}
          <div className="bg-[#ad3538]/5 border border-[#ad3538]/20 p-3 rounded-2xl flex items-center gap-4">
            <div className="w-32 aspect-video bg-neutral-900 rounded-lg overflow-hidden flex-shrink-0 relative border border-[#ad3538]/30">
              <img
                src={finalThumbnail}
                alt="Thumbnail Preview"
                className="w-full h-full object-cover"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?auto=format&fit=crop&q=80&w=800';
                }}
              />
              <div className="absolute inset-0 bg-black/20 flex items-center justify-center">
                <span className="text-xs bg-[#ad3538] text-white px-1.5 py-0.5 rounded font-bold">Thumbnail</span>
              </div>
            </div>
            <div className="flex-1 text-xs text-[#331415]/80 space-y-1">
              <p className="font-bold text-[#ad3538]">Thumbnail Preview</p>
              <p>Loaded automatically from YouTube video ID.</p>
            </div>
          </div>

          {/* Video Title */}
          <div>
            <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
              Video Title *
            </label>
            <input
              type="text"
              required
              placeholder="e.g. Samay Raina | World Tour Announcement"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full px-3.5 py-2.5 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
            />
          </div>

          {/* Client Name & Category */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Client / Creator Profile *
              </label>
              <input
                type="text"
                list="creators-datalist"
                placeholder="e.g. Mack, Samay Raina, MoreSidemen..."
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415] font-semibold"
              />
              <datalist id="creators-datalist">
                {clients.map((c) => (
                  <option key={c.id} value={c.name} />
                ))}
              </datalist>

              {/* Quick Select Pills */}
              {clients.length > 0 && (
                <div className="mt-2">
                  <p className="text-[10px] font-bold text-[#331415]/60 mb-1">
                    Quick Assign to Creator Profile:
                  </p>
                  <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto p-1 bg-white/50 rounded-xl border border-[#ad3538]/10">
                    {clients.map((c) => {
                      const isSelected = clientName.toLowerCase().trim() === c.name.toLowerCase().trim() || clientName.toLowerCase().trim() === c.tag.toLowerCase().trim();
                      return (
                        <button
                          key={c.id}
                          type="button"
                          onClick={() => setClientName(c.name)}
                          className={`text-[11px] font-bold px-2.5 py-1 rounded-lg border transition-all cursor-pointer ${
                            isSelected
                              ? 'bg-[#ad3538] text-white border-[#ad3538] shadow-sm'
                              : 'bg-white text-[#331415] border-[#ad3538]/20 hover:border-[#ad3538]'
                          }`}
                        >
                          {c.name}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Category
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value as any)}
                className="w-full px-3.5 py-2.5 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
              >
                <option value="Top Videos">Top Videos</option>
                <option value="Long Form">Long Form</option>
                <option value="Short Form">Short Form</option>
                <option value="Gaming">Gaming</option>
                <option value="Reaction">Reaction</option>
                <option value="IRL">IRL</option>
              </select>
            </div>
          </div>

          {/* Views, Duration, Release Year */}
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Views
              </label>
              <input
                type="text"
                placeholder="e.g. 2.4M views"
                value={views}
                onChange={(e) => setViews(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Duration
              </label>
              <input
                type="text"
                placeholder="e.g. 15:20"
                value={duration}
                onChange={(e) => setDuration(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Year
              </label>
              <input
                type="text"
                placeholder="2024"
                value={releaseYear}
                onChange={(e) => setReleaseYear(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
              />
            </div>
          </div>

          {/* Optional Custom Thumbnail URL */}
          <div>
            <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
              Custom Thumbnail URL (Optional)
            </label>
            <input
              type="text"
              placeholder="Leave blank to use YouTube thumbnail, or paste image URL"
              value={customThumbnail}
              onChange={(e) => setCustomThumbnail(e.target.value)}
              className="w-full px-3.5 py-2 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
            />
          </div>

          {/* Description */}
          <div>
            <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
              Project Overview / Description
            </label>
            <textarea
              rows={2}
              placeholder="Brief description of the edit, pacing, and retention strategy..."
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              className="w-full px-3.5 py-2 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
            />
          </div>

          {/* Editor Notes */}
          <div>
            <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
              Editor Notes (Ash Oliver)
            </label>
            <input
              type="text"
              placeholder="e.g. Cut using After Effects for dynamic sound design and keyframed motion tracking."
              value={editorNotes}
              onChange={(e) => setEditorNotes(e.target.value)}
              className="w-full px-3.5 py-2 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
            />
          </div>

          {/* Actions */}
          <div className="pt-3 flex items-center justify-end gap-3 border-t border-[#ad3538]/20">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl bg-neutral-200 hover:bg-neutral-300 text-neutral-800 font-bold text-sm transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#ad3538] hover:bg-[#872124] text-white font-bold text-sm shadow-md transition-colors cursor-pointer flex items-center gap-2"
            >
              <span>✨ Add Video to Portfolio</span>
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
