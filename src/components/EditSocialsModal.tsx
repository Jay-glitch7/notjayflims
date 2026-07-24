import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

export interface SiteSocials {
  youtubeUrl: string;
  youtubeHandle: string;
  instagramUrl: string;
  instagramHandle: string;
  email: string;
}

interface EditSocialsModalProps {
  isOpen: boolean;
  onClose: () => void;
  socials: SiteSocials;
  onSave: (updated: SiteSocials) => void;
}

export const EditSocialsModal: React.FC<EditSocialsModalProps> = ({
  isOpen,
  onClose,
  socials,
  onSave,
}) => {
  const [youtubeUrl, setYoutubeUrl] = useState('');
  const [youtubeHandle, setYoutubeHandle] = useState('');
  const [instagramUrl, setInstagramUrl] = useState('');
  const [instagramHandle, setInstagramHandle] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    if (socials) {
      setYoutubeUrl(socials.youtubeUrl || 'https://www.youtube.com/@NOTOGJAY');
      setYoutubeHandle(socials.youtubeHandle || 'YouTube (@NOTOGJAY)');
      setInstagramUrl(socials.instagramUrl || 'https://www.instagram.com/notog.jay');
      setInstagramHandle(socials.instagramHandle || 'Instagram (@notog.jay)');
      setEmail(socials.email || 'workwithogjack@gmail.com');
    }
  }, [socials, isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      youtubeUrl: youtubeUrl.trim(),
      youtubeHandle: youtubeHandle.trim(),
      instagramUrl: instagramUrl.trim(),
      instagramHandle: instagramHandle.trim(),
      email: email.trim(),
    });
    onClose();
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="bg-[#fbf8ee] border-4 border-[#ad3538] rounded-3xl p-6 sm:p-8 max-w-md w-full shadow-2xl relative font-fredoka text-[#331415]"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#ad3538]/10 hover:bg-[#ad3538]/20 text-[#ad3538] flex items-center justify-center font-bold text-lg transition-colors cursor-pointer"
          >
            ✕
          </button>

          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 bg-[#ad3538] text-white rounded-2xl flex items-center justify-center text-2xl shadow-md">
              🔗
            </div>
            <div>
              <h3 className="text-2xl font-bold text-[#ad3538]">Edit Social Links</h3>
              <p className="text-xs text-[#331415]/70">Owner Mode: Update YouTube, Instagram & Email</p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            {/* YouTube */}
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                YouTube URL
              </label>
              <input
                type="text"
                value={youtubeUrl}
                onChange={(e) => setYoutubeUrl(e.target.value)}
                placeholder="https://www.youtube.com/@NOTOGJAY"
                className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl text-xs font-mono text-[#331415] focus:outline-none focus:border-[#ad3538]"
              />
              <label className="block text-[11px] font-bold text-[#ad3538]/70 uppercase mt-2 mb-1">
                YouTube Label
              </label>
              <input
                type="text"
                value={youtubeHandle}
                onChange={(e) => setYoutubeHandle(e.target.value)}
                placeholder="YouTube (@NOTOGJAY)"
                className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl text-xs font-bold text-[#331415] focus:outline-none focus:border-[#ad3538]"
              />
            </div>

            {/* Instagram */}
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Instagram URL
              </label>
              <input
                type="text"
                value={instagramUrl}
                onChange={(e) => setInstagramUrl(e.target.value)}
                placeholder="https://www.instagram.com/notog.jay"
                className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl text-xs font-mono text-[#331415] focus:outline-none focus:border-[#ad3538]"
              />
              <label className="block text-[11px] font-bold text-[#ad3538]/70 uppercase mt-2 mb-1">
                Instagram Label
              </label>
              <input
                type="text"
                value={instagramHandle}
                onChange={(e) => setInstagramHandle(e.target.value)}
                placeholder="Instagram (@notog.jay)"
                className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl text-xs font-bold text-[#331415] focus:outline-none focus:border-[#ad3538]"
              />
            </div>

            {/* Email */}
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase mb-1">
                Direct Email Address
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="workwithogjack@gmail.com"
                className="w-full px-3 py-2 bg-white border-2 border-[#ad3538]/30 rounded-xl text-xs font-bold text-[#331415] focus:outline-none focus:border-[#ad3538]"
              />
            </div>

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
                💾 Save Links
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
