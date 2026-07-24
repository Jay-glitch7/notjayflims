import React, { useState } from 'react';

interface ContactModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ContactModal: React.FC<ContactModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);
  const [formData, setFormData] = useState({
    creatorName: '',
    email: '',
    channelLink: '',
    projectType: 'Long Form YouTube',
    message: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('workwithogjack@gmail.com');
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-xl bg-[#fbf8ee] border-4 border-[#ad3538] rounded-3xl shadow-2xl p-6 sm:p-8 max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#ad3538]/10 hover:bg-[#ad3538] text-[#ad3538] hover:text-white font-bold flex items-center justify-center transition-colors text-xl cursor-pointer"
        >
          ×
        </button>

        <div className="text-center mb-6">
          <span className="font-pixel text-xs text-[#ad3538] uppercase bg-[#ad3538]/10 px-3 py-1 rounded border border-[#ad3538]/20">
            CONTACT
          </span>
          <h2 className="font-fredoka text-3xl sm:text-4xl font-bold text-[#ad3538] mt-2">
            Let's create together!
          </h2>
          <p className="font-fredoka text-sm text-[#ad3538]/80 mt-1">
            Accepting select long-form and short-form editing projects.
          </p>
        </div>

        {/* Quick Email Copy Box */}
        <div className="bg-white border-2 border-[#ad3538]/30 rounded-2xl p-4 mb-6 flex flex-col sm:flex-row items-center justify-between gap-3 shadow-sm">
          <div className="text-left">
            <p className="font-fredoka text-xs text-[#ad3538]/70 font-semibold uppercase">Direct Email</p>
            <p className="font-fredoka font-bold text-[#331415] text-base">workwithogjack@gmail.com</p>
          </div>
          <button
            onClick={handleCopyEmail}
            className="font-fredoka text-xs font-bold bg-[#ad3538] hover:bg-[#872124] text-white px-4 py-2 rounded-xl transition-colors cursor-pointer w-full sm:w-auto"
          >
            {copied ? '✓ Email Copied!' : 'Copy Email'}
          </button>
        </div>

        {submitted ? (
          <div className="bg-white border-2 border-[#ad3538] rounded-2xl p-6 text-center space-y-3">
            <div className="w-12 h-12 rounded-full bg-emerald-100 text-emerald-600 text-2xl flex items-center justify-center mx-auto font-bold">
              ✓
            </div>
            <h3 className="font-fredoka text-xl font-bold text-[#ad3538]">Inquiry Sent!</h3>
            <p className="font-fredoka text-sm text-[#331415]">
              Thanks for reaching out. Jay will review your channel and respond within 24-48 hours.
            </p>
            <button
              onClick={() => {
                setSubmitted(false);
                onClose();
              }}
              className="font-fredoka text-sm font-bold bg-[#ad3538] text-white px-6 py-2 rounded-xl mt-2 cursor-pointer"
            >
              Done
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block font-fredoka text-xs font-bold text-[#ad3538] uppercase mb-1">
                Your Name / Creator Handle *
              </label>
              <input
                type="text"
                required
                value={formData.creatorName}
                onChange={(e) => setFormData({ ...formData, creatorName: e.target.value })}
                placeholder="e.g. Samay / Mack / Sidemen"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-[#ad3538]/30 focus:border-[#ad3538] outline-none font-fredoka text-sm bg-white"
              />
            </div>

            <div>
              <label className="block font-fredoka text-xs font-bold text-[#ad3538] uppercase mb-1">
                Your Email *
              </label>
              <input
                type="email"
                required
                value={formData.email}
                onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                placeholder="you@youtube.com"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-[#ad3538]/30 focus:border-[#ad3538] outline-none font-fredoka text-sm bg-white"
              />
            </div>

            <div>
              <label className="block font-fredoka text-xs font-bold text-[#ad3538] uppercase mb-1">
                YouTube Channel / Twitch Link
              </label>
              <input
                type="url"
                value={formData.channelLink}
                onChange={(e) => setFormData({ ...formData, channelLink: e.target.value })}
                placeholder="https://youtube.com/@yourchannel"
                className="w-full px-4 py-2.5 rounded-xl border-2 border-[#ad3538]/30 focus:border-[#ad3538] outline-none font-fredoka text-sm bg-white"
              />
            </div>

            <div>
              <label className="block font-fredoka text-xs font-bold text-[#ad3538] uppercase mb-1">
                Project Type
              </label>
              <select
                value={formData.projectType}
                onChange={(e) => setFormData({ ...formData, projectType: e.target.value })}
                className="w-full px-4 py-2.5 rounded-xl border-2 border-[#ad3538]/30 focus:border-[#ad3538] outline-none font-fredoka text-sm bg-white cursor-pointer"
              >
                <option value="Long Form YouTube">Long Form YouTube Video</option>
                <option value="Short Form Shorts/Reels">Shorts / TikToks / Reels</option>
                <option value="Stream Highlights">Stream Highlights Edit</option>
                <option value="Full Time Editor Contract">Full Time / Ongoing Contract</option>
              </select>
            </div>

            <div>
              <label className="block font-fredoka text-xs font-bold text-[#ad3538] uppercase mb-1">
                Project Details / Timeline
              </label>
              <textarea
                rows={3}
                value={formData.message}
                onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                placeholder="Tell me about your video idea, footage length, or edit style preferences..."
                className="w-full px-4 py-2.5 rounded-xl border-2 border-[#ad3538]/30 focus:border-[#ad3538] outline-none font-fredoka text-sm bg-white resize-none"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full py-3.5 bg-[#ad3538] hover:bg-[#872124] text-white font-fredoka font-bold text-base rounded-2xl shadow-lg transition-all cursor-pointer"
            >
              Send Inquiry
            </button>
          </form>
        )}

      </div>
    </div>
  );
};
