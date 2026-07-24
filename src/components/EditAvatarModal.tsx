import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { compressImage } from '../utils/storage';

interface EditAvatarModalProps {
  isOpen: boolean;
  onClose: () => void;
  pillTag: string;
  pillLabel: string;
  currentAvatar: string;
  defaultAvatar: string;
  onSaveAvatar: (tag: string, newAvatarUrl: string) => void;
  onResetAvatar: (tag: string) => void;
}

export const EditAvatarModal: React.FC<EditAvatarModalProps> = ({
  isOpen,
  onClose,
  pillTag,
  pillLabel,
  currentAvatar,
  defaultAvatar,
  onSaveAvatar,
  onResetAvatar,
}) => {
  const [activeTab, setActiveTab] = useState<'upload' | 'youtube' | 'url'>('upload');
  const [ytHandle, setYtHandle] = useState('');
  const [customUrl, setCustomUrl] = useState('');
  const [previewUrl, setPreviewUrl] = useState('');
  const [isFetchingYt, setIsFetchingYt] = useState(false);
  const [statusMsg, setStatusMsg] = useState('');

  useEffect(() => {
    if (isOpen) {
      setPreviewUrl(currentAvatar);
      setCustomUrl(currentAvatar.startsWith('data:') ? '' : currentAvatar);
      setYtHandle(pillTag.replace(/\s+/g, ''));
      setStatusMsg('');
    }
  }, [isOpen, currentAvatar, pillTag]);

  if (!isOpen) return null;

  // Handle local file upload
  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith('image/')) {
      setStatusMsg('⚠️ Please select a valid image file (PNG, JPG, WEBP).');
      return;
    }

    setStatusMsg('⏳ Optimizing photo...');
    try {
      const compressed = await compressImage(file, 120, 120, 0.6);
      setPreviewUrl(compressed);
      setStatusMsg('✅ Photo optimized & loaded!');
    } catch (err) {
      console.error('Failed to compress avatar file:', err);
      setStatusMsg('⚠️ Could not process image file.');
    }
  };

  // Handle YouTube handle avatar generation
  const handleApplyYtHandle = () => {
    let cleanHandle = ytHandle.trim();
    if (!cleanHandle) return;
    if (cleanHandle.startsWith('@')) {
      cleanHandle = cleanHandle.substring(1);
    }
    
    setIsFetchingYt(true);
    setStatusMsg('🌀 Fetching YouTube avatar...');

    const newYtUrl = `https://unavatar.io/youtube/@${cleanHandle}`;
    setPreviewUrl(newYtUrl);
    setIsFetchingYt(false);
    setStatusMsg(`✨ Set avatar to YouTube @${cleanHandle}`);
  };

  // Handle direct URL application
  const handleApplyUrl = () => {
    if (!customUrl.trim()) return;
    setPreviewUrl(customUrl.trim());
    setStatusMsg('✅ Image URL applied!');
  };

  const handleSave = async () => {
    if (!previewUrl) return;
    let finalAvatar = previewUrl;
    if (previewUrl.startsWith('data:')) {
      try {
        finalAvatar = await compressImage(previewUrl, 120, 120, 0.6);
      } catch (err) {
        console.error('Error compressing data url on save:', err);
      }
    }
    onSaveAvatar(pillTag, finalAvatar);
    onClose();
  };

  const handleReset = () => {
    onResetAvatar(pillTag);
    setPreviewUrl(defaultAvatar);
    setStatusMsg('🔄 Reset to default avatar');
  };

  return (
    <AnimatePresence>
      <div 
        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          onClick={(e) => e.stopPropagation()}
          className="relative w-full max-w-lg bg-[#fbf8ee] text-[#331415] border-4 border-[#ad3538] rounded-3xl shadow-2xl overflow-hidden font-fredoka flex flex-col"
        >
          {/* Header */}
          <div className="bg-[#ad3538] text-white p-4 px-6 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="text-2xl">📸</span>
              <div>
                <h2 className="text-lg font-bold leading-none">
                  Replace PFP Avatar
                </h2>
                <p className="text-xs text-white/80 font-medium mt-0.5">
                  Changing avatar photo for <strong>"{pillLabel}"</strong>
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
            {/* Live Circle Preview */}
            <div className="flex flex-col items-center justify-center p-4 bg-[#ad3538]/5 border border-[#ad3538]/20 rounded-2xl text-center">
              <div className="relative group">
                <img
                  src={previewUrl || defaultAvatar}
                  alt={pillLabel}
                  className="w-24 h-24 rounded-full object-cover border-4 border-[#ad3538] shadow-lg bg-neutral-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(pillLabel)}&background=ad3538&color=fff&bold=true`;
                  }}
                />
                <span className="absolute bottom-0 right-0 bg-[#ad3538] text-white text-xs p-1.5 rounded-full border-2 border-white shadow">
                  📸
                </span>
              </div>
              <p className="mt-2 text-xs font-bold text-[#ad3538] uppercase tracking-wide">
                Live Preview: {pillLabel}
              </p>
            </div>

            {/* Tab Selection */}
            <div className="grid grid-cols-3 gap-1 bg-neutral-200/80 p-1 rounded-xl text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveTab('upload')}
                className={`py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  activeTab === 'upload'
                    ? 'bg-[#ad3538] text-white shadow'
                    : 'text-[#331415]/70 hover:text-[#331415]'
                }`}
              >
                <span>📁</span>
                <span>Upload File</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('youtube')}
                className={`py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  activeTab === 'youtube'
                    ? 'bg-[#ad3538] text-white shadow'
                    : 'text-[#331415]/70 hover:text-[#331415]'
                }`}
              >
                <span>▶️</span>
                <span>YouTube @Handle</span>
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('url')}
                className={`py-2 rounded-lg transition-all cursor-pointer flex items-center justify-center gap-1 ${
                  activeTab === 'url'
                    ? 'bg-[#ad3538] text-white shadow'
                    : 'text-[#331415]/70 hover:text-[#331415]'
                }`}
              >
                <span>🔗</span>
                <span>Image Link</span>
              </button>
            </div>

            {/* Tab 1: Upload File */}
            {activeTab === 'upload' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#ad3538] uppercase">
                  Select Photo from Computer
                </label>
                <label className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-[#ad3538]/40 hover:border-[#ad3538] bg-white rounded-2xl cursor-pointer hover:bg-[#ad3538]/5 transition-all text-center">
                  <span className="text-3xl mb-1">🖼️</span>
                  <span className="text-sm font-bold text-[#331415]">Click to choose an image file</span>
                  <span className="text-xs text-[#331415]/60 mt-1">Supports PNG, JPG, WEBP, GIF</span>
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileUpload}
                    className="hidden"
                  />
                </label>
              </div>
            )}

            {/* Tab 2: YouTube Handle */}
            {activeTab === 'youtube' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#ad3538] uppercase">
                  YouTube Channel Handle
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="e.g. @SamayRaina or @MoreSidemen"
                    value={ytHandle}
                    onChange={(e) => setYtHandle(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyYtHandle}
                    disabled={isFetchingYt || !ytHandle.trim()}
                    className="px-4 py-2.5 bg-[#ad3538] hover:bg-[#872124] disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow transition-all cursor-pointer flex-shrink-0"
                  >
                    Fetch Logo
                  </button>
                </div>
              </div>
            )}

            {/* Tab 3: Direct URL */}
            {activeTab === 'url' && (
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#ad3538] uppercase">
                  Image Web Address (URL)
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://..."
                    value={customUrl}
                    onChange={(e) => setCustomUrl(e.target.value)}
                    className="flex-1 px-3.5 py-2.5 bg-white border border-[#ad3538]/30 rounded-xl focus:outline-none focus:border-[#ad3538] text-sm text-[#331415]"
                  />
                  <button
                    type="button"
                    onClick={handleApplyUrl}
                    disabled={!customUrl.trim()}
                    className="px-4 py-2.5 bg-[#ad3538] hover:bg-[#872124] disabled:opacity-50 text-white font-bold text-xs rounded-xl shadow transition-all cursor-pointer flex-shrink-0"
                  >
                    Apply URL
                  </button>
                </div>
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
                onClick={handleReset}
                className="text-xs font-bold text-[#ad3538] hover:underline cursor-pointer flex items-center gap-1"
              >
                <span>🔄 Reset to Original</span>
              </button>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2 rounded-xl bg-neutral-200 hover:bg-neutral-300 font-bold text-xs text-neutral-800 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSave}
                  className="px-5 py-2 rounded-xl bg-[#ad3538] hover:bg-[#872124] text-white font-bold text-xs shadow-md transition-all cursor-pointer flex items-center gap-1.5 hover:scale-105"
                >
                  <span>✨ Save New PFP</span>
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
