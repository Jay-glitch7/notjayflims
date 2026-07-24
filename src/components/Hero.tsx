import React from 'react';
import { motion } from 'motion/react';
import { HeroCamera } from './HeroCamera';
import { EditableText } from './EditableText';
import { CLIENTS_DATA } from '../data/portfolioData';
import { ClientCreator } from '../types';

interface HeroProps {
  onOpenContact: () => void;
  onSelectClient: (clientTag: string) => void;
  customAvatars?: Record<string, string>;
  isOwnerMode?: boolean;
  onOpenPinModal?: () => void;
  clients?: ClientCreator[];
}

export const Hero: React.FC<HeroProps> = ({
  onOpenContact,
  onSelectClient,
  customAvatars = {},
  isOwnerMode = false,
  onOpenPinModal,
  clients = CLIENTS_DATA,
}) => {
  return (
    <section id="hero" className="pt-10 pb-16 px-4 relative overflow-hidden bg-grid-notebook">
      <div className="max-w-6xl mx-auto text-center">
        
        {/* Main Title ashtonsfilms */}
        <motion.h1 
          initial={{ opacity: 0, y: -30, scale: 0.95 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="font-fredoka text-5xl sm:text-7xl md:text-8xl lg:text-[100px] font-bold text-[#ad3538] tracking-tight leading-none mb-4 drop-shadow-sm"
        >
          <EditableText
            id="hero_main_title"
            defaultText="jayfilms"
            isOwnerMode={isOwnerMode}
          />
        </motion.h1>

        {/* Subtitles */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="space-y-1 mb-8"
        >
          <p className="font-fredoka text-xl md:text-2xl text-[#ad3538] font-medium">
            <EditableText
              id="hero_subtitle_1"
              defaultText="Video Editor for Content Creators."
              isOwnerMode={isOwnerMode}
            />
          </p>
          <p className="font-fredoka text-lg md:text-xl text-[#ad3538]/90 font-medium">
            <EditableText
              id="hero_subtitle_2"
              defaultText="Currently at Samay Raina!"
              isOwnerMode={isOwnerMode}
            />
          </p>
        </motion.div>

        {/* Red Contact Button */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10"
        >
          <button
            onClick={onOpenContact}
            className="font-fredoka text-xl font-bold bg-[#ad3538] hover:bg-[#872124] text-white px-10 py-3.5 rounded-2xl shadow-lg hover:shadow-xl hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer inline-flex items-center gap-2"
          >
            Contact
          </button>
        </motion.div>

        {/* Interactive Retro Camera Player */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroCamera onOpenContact={onOpenContact} isOwnerMode={isOwnerMode} onOpenPinModal={onOpenPinModal} />
        </motion.div>

        {/* Worked with 15+ clients */}
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8 }}
          className="mt-16 pt-8 border-t border-[#ad3538]/15"
        >
          <h2 className="font-fredoka text-xl md:text-2xl font-bold text-[#ad3538] mb-8">
            worked with 15+ clients
          </h2>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-8 max-w-5xl mx-auto px-2">
            {clients.slice(0, 4).map((client, idx) => (
              <motion.div
                key={client.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                whileHover={{ scale: 1.05, y: -2 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => onSelectClient(client.tag)}
                className="flex items-center gap-3 bg-white/80 hover:bg-white border border-[#ad3538]/20 hover:border-[#ad3538] px-4 py-2.5 rounded-2xl shadow-sm hover:shadow-md transition-all cursor-pointer group"
              >
                <img
                  src={customAvatars[client.tag] || customAvatars[client.tag.toLowerCase()] || client.avatar}
                  alt={client.name}
                  className="w-12 h-12 rounded-full object-cover border-2 border-[#ad3538] group-hover:scale-110 transition-transform bg-neutral-200"
                  onError={(e) => {
                    (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(client.name)}&background=ad3538&color=fff&bold=true`;
                  }}
                />
                <div className="text-left">
                  <h3 className="font-fredoka font-bold text-[#ad3538] text-base leading-tight group-hover:text-[#872124]">
                    {client.name}
                  </h3>
                  <p className="font-fredoka text-sm text-[#ad3538]/80 font-medium">
                    {client.subscribers} subscribers
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
};

