import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';

interface OwnerPinModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSuccess: () => void;
}

export const OwnerPinModal: React.FC<OwnerPinModalProps> = ({
  isOpen,
  onClose,
  onSuccess,
}) => {
  const [pin, setPin] = useState('');
  const [error, setError] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pin.trim().toLowerCase();
    // PIN requirement: strictly "ashh"
    if (cleanPin === 'ashh') {
      setError(false);
      setPin('');
      onSuccess();
      onClose();
    } else {
      setError(true);
    }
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
          {/* Close Button */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#ad3538]/10 hover:bg-[#ad3538]/20 text-[#ad3538] flex items-center justify-center font-bold text-lg transition-colors cursor-pointer"
          >
            ✕
          </button>

          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-[#ad3538] text-yellow-300 rounded-2xl flex items-center justify-center text-3xl mx-auto mb-3 shadow-md border-2 border-yellow-400">
              🔑
            </div>
            <h3 className="text-2xl font-bold text-[#ad3538]">Unlock Owner Mode</h3>
            <p className="text-sm text-[#331415]/70 mt-1">
              Enter your owner PIN to edit YouTube links, images (PNGs), text, and creator profiles.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-[#ad3538] uppercase tracking-wider mb-2">
                Owner PIN
              </label>
              <input
                type="password"
                value={pin}
                onChange={(e) => {
                  setPin(e.target.value);
                  setError(false);
                }}
                placeholder="Enter PIN..."
                autoFocus
                className="w-full px-4 py-3 bg-white border-2 border-[#ad3538]/30 rounded-xl text-center text-lg font-bold tracking-widest text-[#331415] focus:outline-none focus:border-[#ad3538] transition-colors"
              />
              {error && (
                <p className="text-xs font-bold text-red-600 mt-2 text-center">
                  ⚠️ Incorrect PIN. Access denied.
                </p>
              )}
            </div>

            <div className="flex gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 py-3 px-4 rounded-xl border-2 border-[#ad3538]/30 font-bold text-sm text-[#331415] hover:bg-[#ad3538]/10 transition-colors cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-3 px-4 rounded-xl bg-[#ad3538] hover:bg-[#872124] text-white font-bold text-sm shadow-md transition-colors cursor-pointer"
              >
                🔓 Unlock Owner Mode
              </button>
            </div>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
