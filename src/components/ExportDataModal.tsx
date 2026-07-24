import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { VideoProject, ClientCreator } from '../types';
import { SiteSocials } from './EditSocialsModal';

interface ExportDataModalProps {
  isOpen: boolean;
  onClose: () => void;
  videos: VideoProject[];
  customAvatars: Record<string, string>;
  socials: SiteSocials;
  clients: ClientCreator[];
}

export const ExportDataModal: React.FC<ExportDataModalProps> = ({
  isOpen,
  onClose,
  videos,
  customAvatars,
  socials,
  clients,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const exportPayload = {
    videos,
    customAvatars,
    socials,
    clients,
    exportedAt: new Date().toISOString(),
  };

  const jsonString = JSON.stringify(exportPayload, null, 2);

  const handleCopy = () => {
    navigator.clipboard.writeText(jsonString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleDownload = () => {
    const blob = new Blob([jsonString], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ash_portfolio_backup_${new Date().toISOString().split('T')[0]}.json`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-2xl bg-[#fbf8ee] text-[#331415] border-4 border-[#ad3538] rounded-3xl shadow-2xl overflow-hidden font-fredoka flex flex-col max-h-[85vh]"
        >
          {/* Header */}
          <div className="bg-[#ad3538] text-white p-4 px-6 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <span className="text-2xl">📦</span>
              <div>
                <h2 className="text-lg font-bold leading-none">
                  Backup & Export Portfolio Data
                </h2>
                <p className="text-xs text-white/80 mt-0.5">
                  Save a permanent copy of all your custom videos, thumbnails, PFPs & links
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

          <div className="p-6 space-y-4 overflow-y-auto">
            <p className="text-xs text-[#331415]/80 leading-relaxed">
              <strong>Why export?</strong> Browsers clear local cache over time or in incognito windows. By downloading or copying your portfolio backup, you keep a permanent copy of all your custom YouTube links, creator PFPs, titles, and thumbnails safe forever.
            </p>

            <div className="relative">
              <textarea
                readOnly
                value={jsonString}
                rows={10}
                className="w-full p-3 bg-neutral-900 text-emerald-400 font-mono text-xs rounded-xl border-2 border-[#ad3538]/30 focus:outline-none"
              />
            </div>

            <div className="flex flex-wrap gap-3 items-center justify-between pt-2 border-t border-[#ad3538]/20">
              <button
                type="button"
                onClick={handleCopy}
                className="px-4 py-2.5 bg-[#ad3538] hover:bg-[#872124] text-white font-bold text-xs rounded-xl shadow transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>{copied ? '✅ Copied to Clipboard!' : '📋 Copy JSON Data'}</span>
              </button>

              <button
                type="button"
                onClick={handleDownload}
                className="px-4 py-2.5 bg-emerald-700 hover:bg-emerald-800 text-white font-bold text-xs rounded-xl shadow transition-colors cursor-pointer flex items-center gap-1.5"
              >
                <span>💾 Download Backup JSON</span>
              </button>

              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 bg-neutral-200 hover:bg-neutral-300 text-neutral-800 font-bold text-xs rounded-xl transition-colors cursor-pointer ml-auto"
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
