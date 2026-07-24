import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VideoProject } from '../types';
import { compressImage } from '../utils/storage';

interface EditVideoModalProps {
  video: VideoProject | null;
  isOpen: boolean;
  onClose: () => void;
  onSave: (updatedVideo: VideoProject) => void;
}

export const EditVideoModal: React.FC<EditVideoModalProps> = ({
  video,
  isOpen,
  onClose,
  onSave,
}) => {
  const [title, setTitle] = useState('');
  const [youtubeLink, setYoutubeLink] = useState('');
  const [thumbnailUrl, setThumbnailUrl] = useState('');
  const [clientName, setClientName] = useState('');
  const [clientTag, setClientTag] = useState('');
  const [views, setViews] = useState('');
  const [category, setCategory] = useState<'Top Videos' | 'Long Form' | 'Short Form' | 'IRL' | 'Gaming' | 'Reaction'>('Long Form');
  const [duration, setDuration] = useState('');
  const [releaseYear, setReleaseYear] = useState('2024');
  const [description, setDescription] = useState('');

  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (video) {
      setTitle(video.title || '');
      setYoutubeLink(video.youtubeId ? `https://www.youtube.com/watch?v=${video.youtubeId}` : '');
      setThumbnailUrl(video.thumbnail || '');
      setClientName(video.clientName || '');
      setClientTag(video.clientTag || '');
      setViews(video.views || '');
      setCategory(video.category || 'Long Form');
      setDuration(video.duration || '');
      setReleaseYear(video.releaseYear || '2024');
      setDescription(video.description || '');
    }
  }, [video]);

  if (!isOpen || !video) return null;

  // Extract YouTube ID from link or input
  const extractYoutubeId = (urlOrId: string): string => {
    const clean = urlOrId.trim();
    if (!clean) return video.youtubeId;
    if (clean.includes('youtube.com/watch?v=')) {
      return clean.split('v=')[1]?.split('&')[0] || clean;
    }
    if (clean.includes('youtu.be/')) {
      return clean.split('youtu.be/')[1]?.split('?')[0] || clean;
    }
    if (clean.includes('youtube.com/embed/')) {
      return clean.split('embed/')[1]?.split('?')[0] || clean;
    }
    return clean;
  };

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      try {
        const compressed = await compressImage(file, 640, 360, 0.7);
        setThumbnailUrl(compressed);
      } catch (err) {
        console.error('Failed to compress thumbnail file:', err);
      }
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const finalYoutubeId = extractYoutubeId(youtubeLink);
    
    // Auto fallback for thumbnail if blank
    const finalThumbnail = thumbnailUrl.trim() || `https://img.youtube.com/vi/${finalYoutubeId}/hqdefault.jpg`;

    const updatedVideo: VideoProject = {
      ...video,
      title: title.trim() || video.title,
      youtubeId: finalYoutubeId,
      thumbnail: finalThumbnail,
      clientName: clientName.trim() || video.clientName,
      clientTag: clientTag.trim() || video.clientTag || clientName.trim(),
      views: views.trim() || video.views,
      category: category,
      duration: duration.trim() || video.duration,
      releaseYear: releaseYear.trim() || video.releaseYear,
      description: description.trim() || video.description,
    };

    onSave(updatedVideo);
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
        <motion.div
          initial={{ opacity: 0, scale: 0.95, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 20 }}
          className="bg-[#fbf8ee] border-4 border-[#ad3538] rounded-3xl p-6 sm:p-8 max-w-xl w-full shadow-2xl relative font-fredoka text-[#331415] my-8"
        >
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#ad3538]/10 hover:bg-[#ad3538]/20 text-[#ad3538] flex items-center justify-center font-bold text-lg transition-colors cursor-pointer"
          >
            ✕
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#ad3538] text-white rounded-2xl flex items-center justify-center text-2xl shadow-md">
              ✏️
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#ad3538]">Edit Video & YouTube Link</h3>
              <p className="text-xs text-[#331415]/70">Owner Mode: Update YouTube URL, Thumbnail PNG, and details</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Title */}
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Video Title
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                required
                className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl font-bold text-[#331415] focus:outline-none focus:border-[#ad3538]"
              />
            </div>

            {/* YouTube Link */}
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                YouTube URL or Video ID
              </label>
              <input
                type="text"
                value={youtubeLink}
                onChange={(e) => setYoutubeLink(e.target.value)}
                placeholder="https://www.youtube.com/watch?v=..."
                required
                className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl font-mono text-sm text-[#331415] focus:outline-none focus:border-[#ad3538]"
              />
              <p className="text-[11px] text-[#331415]/60 mt-1">
                Paste YouTube video link or ID (e.g. https://youtu.be/dQw4w9WgXcQ)
              </p>
            </div>

            {/* Thumbnail Image / PNG */}
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Thumbnail Image (PNG / JPG / URL)
              </label>
              <div className="flex gap-2 items-center">
                <input
                  type="text"
                  value={thumbnailUrl}
                  onChange={(e) => setThumbnailUrl(e.target.value)}
                  placeholder="Paste image URL or upload file..."
                  className="flex-1 px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl font-mono text-xs text-[#331415] focus:outline-none focus:border-[#ad3538]"
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="px-3 py-2 bg-[#ad3538] text-white rounded-xl text-xs font-bold hover:bg-[#872124] transition-colors cursor-pointer whitespace-nowrap"
                >
                  📁 Upload PNG
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  onChange={handleFileUpload}
                  className="hidden"
                />
              </div>

              {/* Thumbnail Preview */}
              {thumbnailUrl && (
                <div className="mt-2 relative aspect-video rounded-xl overflow-hidden border-2 border-[#ad3538]/20 max-w-[200px]">
                  <img src={thumbnailUrl} alt="Thumbnail Preview" className="w-full h-full object-cover" />
                </div>
              )}
            </div>

            {/* Client Name & Tag */}
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                  Client / Creator Name
                </label>
                <input
                  type="text"
                  value={clientName}
                  onChange={(e) => setClientName(e.target.value)}
                  className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl font-bold text-sm text-[#331415] focus:outline-none focus:border-[#ad3538]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                  Views
                </label>
                <input
                  type="text"
                  value={views}
                  onChange={(e) => setViews(e.target.value)}
                  placeholder="e.g. 1.2M views"
                  className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl font-bold text-sm text-[#331415] focus:outline-none focus:border-[#ad3538]"
                />
              </div>
            </div>

            {/* Category, Duration, Year */}
            <div className="grid grid-cols-3 gap-3">
              <div>
                <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                  Category
                </label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value as any)}
                  className="w-full px-2 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl font-bold text-xs text-[#331415] focus:outline-none focus:border-[#ad3538]"
                >
                  <option value="Top Videos">Top Videos</option>
                  <option value="Long Form">Long Form</option>
                  <option value="Short Form">Short Form</option>
                  <option value="IRL">IRL</option>
                  <option value="Gaming">Gaming</option>
                  <option value="Reaction">Reaction</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                  Duration
                </label>
                <input
                  type="text"
                  value={duration}
                  onChange={(e) => setDuration(e.target.value)}
                  placeholder="12:45"
                  className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl font-bold text-sm text-[#331415] focus:outline-none focus:border-[#ad3538]"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                  Year
                </label>
                <input
                  type="text"
                  value={releaseYear}
                  onChange={(e) => setReleaseYear(e.target.value)}
                  placeholder="2024"
                  className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl font-bold text-sm text-[#331415] focus:outline-none focus:border-[#ad3538]"
                />
              </div>
            </div>

            {/* Description */}
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Video Description / Notes
              </label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={2}
                className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl text-xs text-[#331415] focus:outline-none focus:border-[#ad3538]"
              />
            </div>

            {/* Submit & Cancel */}
            <div className="flex gap-3 pt-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-2.5 px-4 rounded-xl border-2 border-[#ad3538]/30 font-bold text-sm hover:bg-[#ad3538]/10 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 px-4 rounded-xl bg-[#ad3538] hover:bg-[#872124] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
              >
                💾 Save Changes
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
