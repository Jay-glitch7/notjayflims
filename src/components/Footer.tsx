import React, { useState } from 'react';
import { EditSocialsModal, SiteSocials } from './EditSocialsModal';

interface FooterProps {
  onOpenContact: () => void;
  isOwnerMode?: boolean;
  socials?: SiteSocials;
  onSaveSocials?: (updated: SiteSocials) => void;
}

export const Footer: React.FC<FooterProps> = ({
  onOpenContact,
  isOwnerMode = false,
  socials,
  onSaveSocials,
}) => {
  const [isEditSocialsOpen, setIsEditSocialsOpen] = useState(false);

  const currentSocials: SiteSocials = socials || {
    youtubeUrl: 'https://www.youtube.com/@NOTOGJAY',
    youtubeHandle: 'YouTube (@NOTOGJAY)',
    instagramUrl: 'https://www.instagram.com/notog.jay',
    instagramHandle: 'Instagram (@notog.jay)',
    email: 'workwithogjack@gmail.com',
  };

  return (
    <footer className="bg-[#fbf8ee] border-t border-[#ad3538]/20 py-12 px-6 text-center text-[#ad3538]">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-7 bg-[#ad3538] text-white rounded-md flex items-center justify-center p-1">
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 image-pixelated">
              <path d="M4 4h3l2-2h6l2 2h3a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2zm8 3a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2a3 3 0 1 1 0 6 3 3 0 0 1 0-6z" />
            </svg>
          </div>
          <span className="font-fredoka text-xl font-bold tracking-tight">
            jayfilms
          </span>
        </div>

        {/* Socials & Links */}
        <div className="flex flex-wrap items-center justify-center gap-6 font-fredoka font-medium text-sm">
          <a
            href={currentSocials.youtubeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline hover:text-[#872124] transition-colors flex items-center gap-1.5"
          >
            <span>▶</span> {currentSocials.youtubeHandle || 'YouTube (@NOTOGJAY)'}
          </a>
          <a
            href={currentSocials.instagramUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:underline hover:text-[#872124] transition-colors flex items-center gap-1.5"
          >
            <span>📸</span> {currentSocials.instagramHandle || 'Instagram (@notog.jay)'}
          </a>
          <button
            onClick={onOpenContact}
            className="hover:underline hover:text-[#872124] transition-colors cursor-pointer font-bold"
          >
            {currentSocials.email || 'workwithogjack@gmail.com'}
          </button>

          {/* Owner Mode Edit Socials Button */}
          {isOwnerMode && (
            <button
              onClick={() => setIsEditSocialsOpen(true)}
              className="bg-[#ad3538] text-white text-xs font-bold px-3 py-1 rounded-lg hover:bg-[#872124] transition-colors cursor-pointer flex items-center gap-1 shadow-sm"
            >
              <span>✏️</span> Edit Links
            </button>
          )}
        </div>

        {/* Copyright & Attribution */}
        <div className="flex flex-col md:flex-row items-center gap-2 text-xs font-fredoka text-[#ad3538]/80">
          <p>© {new Date().getFullYear()} Jay. All rights reserved.</p>
          <span className="hidden md:inline">•</span>
          <p>
            Portfolio design heavily inspired by{' '}
            <a
              href="https://www.instagram.com/ashtonsfilms/?utm_source=ig_web_button_share_sheet"
              target="_blank"
              rel="noopener noreferrer"
              className="underline font-bold text-[#ad3538] hover:text-[#872124] transition-colors"
            >
              AshtonsFilms
            </a>
          </p>
        </div>

      </div>

      {/* Edit Socials Modal */}
      {onSaveSocials && (
        <EditSocialsModal
          isOpen={isEditSocialsOpen}
          onClose={() => setIsEditSocialsOpen(false)}
          socials={currentSocials}
          onSave={onSaveSocials}
        />
      )}
    </footer>
  );
};

