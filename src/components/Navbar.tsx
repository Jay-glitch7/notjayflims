import React from 'react';

interface NavbarProps {
  onNavigate: (sectionId: string) => void;
  onOpenContact: () => void;
  isOwnerMode?: boolean;
  onToggleOwnerMode?: () => void;
  onOpenPinModal?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  onNavigate,
  onOpenContact,
  isOwnerMode = false,
  onToggleOwnerMode,
  onOpenPinModal,
}) => {
  return (
    <header className="sticky top-0 z-40 bg-[#fbf8ee]/90 backdrop-blur-md border-b border-[#ad3538]/10 py-4 px-6 md:px-12 transition-all">
      <div className="max-w-7xl mx-auto flex items-center justify-between">
        {/* Logo Left */}
        <button 
          onClick={() => onNavigate('hero')}
          className="flex items-center gap-2.5 group text-left cursor-pointer focus:outline-none"
        >
          {/* Pixel Camera Icon */}
          <div className="w-8 h-7 bg-[#ad3538] rounded-md flex items-center justify-center text-white p-1 relative shadow-sm group-hover:scale-105 transition-transform">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 image-pixelated">
              <path d="M4 4h3l2-2h6l2 2h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
            </svg>
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-yellow-400 rounded-full animate-ping opacity-75"></span>
          </div>
          <span className="font-fredoka text-xl md:text-2xl font-bold text-[#ad3538] tracking-tight group-hover:text-[#872124] transition-colors">
            jay
          </span>
        </button>

        {/* Links Right */}
        <nav className="flex items-center gap-4 sm:gap-8">
          <button
            onClick={() => onNavigate('work')}
            className="font-fredoka text-base sm:text-lg text-[#ad3538] hover:text-[#872124] font-medium tracking-wide transition-colors cursor-pointer"
          >
            work
          </button>
          <button
            onClick={() => onNavigate('about')}
            className="font-fredoka text-base sm:text-lg text-[#ad3538] hover:text-[#872124] font-medium tracking-wide transition-colors cursor-pointer"
          >
            about
          </button>
          <button
            onClick={onOpenContact}
            className="font-fredoka text-base sm:text-lg text-[#ad3538] hover:text-[#872124] font-medium tracking-wide transition-colors cursor-pointer"
          >
            contact
          </button>

          {/* Owner Mode Indicator in Navbar */}
          {isOwnerMode ? (
            <button
              onClick={onToggleOwnerMode}
              title="Owner Mode Active! Click to lock."
              className="font-pixel text-[10px] bg-[#ad3538] text-yellow-300 px-2.5 py-1 rounded border border-yellow-400/60 uppercase cursor-pointer hover:bg-[#872124] transition-colors flex items-center gap-1 shadow-sm"
            >
              🔑 Owner ON
            </button>
          ) : (
            <button
              onClick={() => {
                if (onOpenPinModal) onOpenPinModal();
                else if (onToggleOwnerMode) onToggleOwnerMode();
              }}
              title="Unlock Owner Mode"
              className="font-pixel text-[10px] bg-white text-[#ad3538] border border-[#ad3538]/30 px-2 py-1 rounded uppercase cursor-pointer hover:bg-[#ad3538]/10 transition-colors flex items-center gap-1 opacity-80 hover:opacity-100"
            >
              🔑 Owner
            </button>
          )}
        </nav>
      </div>
    </header>
  );
};
