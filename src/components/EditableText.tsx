import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { safeSetItem } from '../utils/storage';

interface EditableTextProps {
  id: string; // Unique storage key
  defaultText: string;
  isOwnerMode?: boolean;
  className?: string;
  tag?: 'h1' | 'h2' | 'h3' | 'h4' | 'p' | 'span' | 'div';
  multiline?: boolean;
  placeholder?: string;
}

export const EditableText: React.FC<EditableTextProps> = ({
  id,
  defaultText,
  isOwnerMode = false,
  className = '',
  tag: Tag = 'span',
  multiline = false,
  placeholder = 'Type custom text...',
}) => {
  const [text, setText] = useState<string>(() => {
    try {
      const saved = localStorage.getItem(`ash_text_${id}`);
      if (saved !== null) return saved;
    } catch (e) {
      console.error(`Error loading text for ${id}`, e);
    }
    return defaultText;
  });

  const [isEditing, setIsEditing] = useState(false);
  const [tempText, setTempText] = useState(text);

  useEffect(() => {
    // Listen for global reset events or external text updates
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === `ash_text_${id}`) {
        setText(e.newValue !== null ? e.newValue : defaultText);
      }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, [id, defaultText]);

  // Sync if defaultText changes and no custom text saved
  useEffect(() => {
    const saved = localStorage.getItem(`ash_text_${id}`);
    if (saved === null) {
      setText(defaultText);
    }
  }, [defaultText, id]);

  const handleSave = () => {
    const trimmed = tempText.trim();
    const valToSave = trimmed.length > 0 ? trimmed : defaultText;
    setText(valToSave);
    safeSetItem(`ash_text_${id}`, valToSave);
    setIsEditing(false);
  };

  const handleReset = () => {
    setText(defaultText);
    setTempText(defaultText);
    try {
      localStorage.removeItem(`ash_text_${id}`);
    } catch (e) {
      console.error(`Error clearing text for ${id}`, e);
    }
    setIsEditing(false);
  };

  if (!isOwnerMode) {
    return <Tag className={className}>{text}</Tag>;
  }

  return (
    <>
      <Tag
        onClick={(e) => {
          e.stopPropagation();
          setTempText(text);
          setIsEditing(true);
        }}
        title="Owner Mode Active: Click to edit text"
        className={`relative group/editable cursor-pointer transition-all duration-200 inline-block hover:outline-2 hover:outline-dashed hover:outline-[#ad3538] hover:bg-[#ad3538]/5 rounded px-1 -mx-1 ${className}`}
      >
        {text}
        {/* Floating Edit Icon Badge in Owner Mode */}
        <span className="opacity-0 group-hover/editable:opacity-100 transition-opacity ml-1.5 inline-flex items-center justify-center text-[11px] font-fredoka bg-[#ad3538] text-white px-1.5 py-0.5 rounded-md shadow-sm align-middle pointer-events-none">
          ✏️ Edit
        </span>
      </Tag>

      {/* Interactive Text Replacement Modal / Popup */}
      <AnimatePresence>
        {isEditing && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/70 backdrop-blur-sm animate-fadeIn"
            onClick={(e) => {
              e.stopPropagation();
              setIsEditing(false);
            }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 15 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 15 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-lg bg-[#fbf8ee] text-[#331415] border-4 border-[#ad3538] rounded-3xl shadow-2xl overflow-hidden font-fredoka p-6 space-y-4"
            >
              {/* Modal Header */}
              <div className="flex items-center justify-between border-b border-[#ad3538]/20 pb-3">
                <div className="flex items-center gap-2">
                  <span className="text-2xl">✍️</span>
                  <h3 className="font-bold text-lg text-[#ad3538]">
                    Edit Text (Owner Mode)
                  </h3>
                </div>
                <button
                  onClick={() => setIsEditing(false)}
                  className="w-8 h-8 rounded-full bg-[#ad3538]/10 hover:bg-[#ad3538]/20 text-[#ad3538] font-bold flex items-center justify-center transition-colors cursor-pointer"
                >
                  ✕
                </button>
              </div>

              {/* Text Input area */}
              <div className="space-y-2">
                <label className="block text-xs font-bold text-[#ad3538] uppercase tracking-wider">
                  Custom Replacement Text:
                </label>
                {multiline ? (
                  <textarea
                    rows={4}
                    value={tempText}
                    onChange={(e) => setTempText(e.target.value)}
                    placeholder={placeholder}
                    className="w-full p-3 bg-white border-2 border-[#ad3538]/30 rounded-2xl focus:outline-none focus:border-[#ad3538] text-base text-[#331415] resize-y"
                    autoFocus
                  />
                ) : (
                  <input
                    type="text"
                    value={tempText}
                    onChange={(e) => setTempText(e.target.value)}
                    placeholder={placeholder}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') handleSave();
                    }}
                    className="w-full p-3 bg-white border-2 border-[#ad3538]/30 rounded-2xl focus:outline-none focus:border-[#ad3538] text-base text-[#331415]"
                    autoFocus
                  />
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between pt-2">
                <button
                  type="button"
                  onClick={handleReset}
                  className="text-xs font-bold text-[#ad3538] hover:underline cursor-pointer flex items-center gap-1"
                >
                  🔄 Reset to Default
                </button>

                <div className="flex gap-2">
                  <button
                    type="button"
                    onClick={() => setIsEditing(false)}
                    className="px-4 py-2 rounded-xl bg-neutral-200 hover:bg-neutral-300 font-bold text-xs text-neutral-800 transition-colors cursor-pointer"
                  >
                    Cancel
                  </button>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="px-5 py-2 rounded-xl bg-[#ad3538] hover:bg-[#872124] text-white font-bold text-xs shadow hover:scale-105 active:scale-95 transition-all cursor-pointer"
                  >
                    💾 Save Changes
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};
