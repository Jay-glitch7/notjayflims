import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ClientCreator } from '../types';

interface AddCreatorModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAddCreator: (creator: ClientCreator) => void;
}

export const AddCreatorModal: React.FC<AddCreatorModalProps> = ({
  isOpen,
  onClose,
  onAddCreator,
}) => {
  const [name, setName] = useState('');
  const [subscribers, setSubscribers] = useState('1M+');
  const [avatar, setAvatar] = useState('');
  const [errorMsg, setErrorMsg] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Please enter a creator / channel name.');
      return;
    }

    const effectiveAvatar = avatar.trim() || `https://ui-avatars.com/api/?name=${encodeURIComponent(name.trim())}&background=ad3538&color=fff&bold=true`;

    const newCreator: ClientCreator = {
      id: `creator-${Date.now()}`,
      name: name.trim(),
      tag: name.trim(),
      subscribers: subscribers.trim() || '1M+',
      avatar: effectiveAvatar,
    };

    onAddCreator(newCreator);
    onClose();

    // Reset fields
    setName('');
    setSubscribers('1M+');
    setAvatar('');
    setErrorMsg('');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm overflow-y-auto">
      <motion.div
        initial={{ opacity: 0, scale: 0.9, y: 20 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.9, y: 20 }}
        className="relative w-full max-w-lg bg-[#fbf8ee] border-2 border-[#ad3538] rounded-3xl p-6 sm:p-8 shadow-2xl text-left"
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white border border-[#ad3538]/30 hover:border-[#ad3538] text-[#ad3538] font-bold text-lg flex items-center justify-center shadow-sm transition-colors cursor-pointer"
        >
          ✕
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6">
          <div className="w-11 h-11 rounded-2xl bg-[#ad3538] text-white flex items-center justify-center font-bold text-xl shadow-md">
            👤
          </div>
          <div>
            <h3 className="font-fredoka text-2xl font-bold text-[#ad3538]">
              Add New Creator
            </h3>
            <p className="font-fredoka text-xs text-[#331415]/70">
              Create a new channel filter pill to categorize videos in your portfolio.
            </p>
          </div>
        </div>

        {errorMsg && (
          <div className="mb-4 p-3 bg-red-100 border border-red-400 text-red-700 rounded-xl text-xs font-semibold">
            {errorMsg}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4 font-fredoka text-sm">
          {/* Creator Name */}
          <div>
            <label className="block text-xs font-bold text-[#331415] mb-1">
              Creator / Channel Name *
            </label>
            <input
              type="text"
              placeholder="e.g. Samay Raina, Sidemen, MrBeast..."
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white border border-[#ad3538]/30 focus:border-[#ad3538] rounded-xl px-3.5 py-2.5 font-medium text-[#331415] outline-none transition-colors"
            />
          </div>

          {/* Subscribers Count */}
          <div>
            <label className="block text-xs font-bold text-[#331415] mb-1">
              Subscribers Count
            </label>
            <input
              type="text"
              placeholder="e.g. 5.2M+, 100K+, 2.5M subscribers"
              value={subscribers}
              onChange={(e) => setSubscribers(e.target.value)}
              className="w-full bg-white border border-[#ad3538]/30 focus:border-[#ad3538] rounded-xl px-3.5 py-2.5 font-medium text-[#331415] outline-none transition-colors"
            />
          </div>

          {/* Avatar Photo URL */}
          <div>
            <label className="block text-xs font-bold text-[#331415] mb-1">
              Profile Photo (PFP) Image URL
            </label>
            <input
              type="url"
              placeholder="https://... (leave blank to auto-generate colorful initials)"
              value={avatar}
              onChange={(e) => setAvatar(e.target.value)}
              className="w-full bg-white border border-[#ad3538]/30 focus:border-[#ad3538] rounded-xl px-3.5 py-2.5 font-medium text-[#331415] outline-none transition-colors"
            />
          </div>

          {/* Avatar Preview */}
          <div className="flex items-center gap-3 p-3 bg-white border border-[#ad3538]/20 rounded-2xl">
            <img
              src={avatar.trim() || `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'Creator')}&background=ad3538&color=fff&bold=true`}
              alt="Preview"
              className="w-12 h-12 rounded-full object-cover border-2 border-[#ad3538]"
              onError={(e) => {
                (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(name || 'Creator')}&background=ad3538&color=fff&bold=true`;
              }}
            />
            <div>
              <p className="font-bold text-xs text-[#ad3538]">
                {name || 'New Creator'}
              </p>
              <p className="text-[11px] text-[#331415]/70">
                {subscribers || '1M+'} subscribers
              </p>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="pt-3 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl border border-[#ad3538]/30 font-bold text-[#331415] hover:bg-neutral-100 transition-colors cursor-pointer"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="px-6 py-2.5 rounded-xl bg-[#ad3538] hover:bg-[#872124] text-white font-bold shadow-md transition-colors cursor-pointer"
            >
              Add Creator Pill
            </button>
          </div>
        </form>
      </motion.div>
    </div>
  );
};
