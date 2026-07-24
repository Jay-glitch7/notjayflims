import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { EditableText } from './EditableText';

interface AboutSectionProps {
  onOpenContact: () => void;
  isOwnerMode?: boolean;
}

interface PolaroidData {
  id: string;
  title: string;
  sticker: string;
  stickerBg: string;
  stickerPos: string;
  widthClass: string;
  transformClass: string;
  positionClass: string;
  zIndexClass: string;
  aspectClass: string;
  defaultSrc: string;
  alt: string;
}

const POLAROIDS: PolaroidData[] = [
  {
    id: 'me',
    title: 'me:)',
    sticker: '🍒',
    stickerBg: 'bg-red-500',
    stickerPos: '-top-3 -right-3',
    widthClass: 'w-60 sm:w-64',
    transformClass: 'md:-rotate-6',
    positionClass: 'top-0 left-0 lg:left-4',
    zIndexClass: 'z-20',
    aspectClass: 'aspect-[4/5]',
    defaultSrc: 'https://cdn.phototourl.com/free/2026-07-24-88434dab-b130-4925-9910-64a8965a88a2.jpg',
    alt: 'Musician playing electric guitar live on stage',
  },
  {
    id: 'partner',
    title: 'my creative partner',
    sticker: '❤️',
    stickerBg: 'bg-pink-500',
    stickerPos: '-top-3 -left-3',
    widthClass: 'w-60 sm:w-64',
    transformClass: 'md:rotate-6',
    positionClass: 'top-4 right-0 lg:right-4',
    zIndexClass: 'z-20',
    aspectClass: 'aspect-[4/5]',
    defaultSrc: 'https://cdn.phototourl.com/member/2026-07-24-d8e56b37-bd11-42cc-8d27-e26f924591ed.png',
    alt: "Ash's sleeping calico cat",
  },
  {
    id: 'brighton',
    title: 'Greenville, NC',
    sticker: '🌹',
    stickerBg: 'bg-red-600',
    stickerPos: '-top-3 -left-2',
    widthClass: 'w-52 sm:w-56',
    transformClass: 'md:-rotate-3',
    positionClass: 'top-[220px] left-6 lg:left-24',
    zIndexClass: 'z-20',
    aspectClass: 'aspect-square',
    defaultSrc: 'https://cdn.phototourl.com/free/2026-07-24-4cb42c87-b2ea-4a15-bd2f-1ca940933f9a.png',
    alt: 'Greenville, NC downtown street',
  },
  {
    id: 'film_student',
    title: 'a film student',
    sticker: '🎓',
    stickerBg: 'bg-neutral-800',
    stickerPos: '-top-3 -right-2',
    widthClass: 'w-56 sm:w-60',
    transformClass: 'md:rotate-4',
    positionClass: 'top-[160px] right-12 lg:right-32',
    zIndexClass: 'z-30',
    aspectClass: 'aspect-[4/5]',
    defaultSrc: 'https://cdn.phototourl.com/free/2026-07-24-11332e97-e2ae-441a-b961-c17a89001c36.jpg',
    alt: 'Film Student Ash with glasses',
  },
  {
    id: 'journey',
    title: 'my journey',
    sticker: '📼',
    stickerBg: 'bg-red-700',
    stickerPos: '-bottom-3 -right-2',
    widthClass: 'w-56 sm:w-60',
    transformClass: 'md:rotate-2',
    positionClass: 'bottom-4 left-2 lg:left-8',
    zIndexClass: 'z-20',
    aspectClass: 'aspect-[4/5]',
    defaultSrc: 'https://cdn.phototourl.com/free/2026-07-24-0500cf35-1244-466f-b2c6-f48bba441b1e.png',
    alt: 'Ash walking down historic street at night',
  },
  {
    id: 'dream',
    title: 'my dream',
    sticker: '🎬',
    stickerBg: 'bg-red-600',
    stickerPos: '-top-3 -left-2',
    widthClass: 'w-56 sm:w-60',
    transformClass: 'md:-rotate-4',
    positionClass: 'bottom-0 right-4 lg:right-16',
    zIndexClass: 'z-20',
    aspectClass: 'aspect-[4/5]',
    defaultSrc: 'https://cdn.phototourl.com/free/2026-07-24-245d5e4c-c4c8-4f67-b28c-69cda884e5da.png',
    alt: 'Ash in pinstripe vest',
  },
];

const INITIAL_PHOTOS: Record<string, string> = POLAROIDS.reduce((acc, p) => {
  acc[p.id] = p.defaultSrc;
  return acc;
}, {} as Record<string, string>);
INITIAL_PHOTOS['claire_avatar'] = 'https://cdn.phototourl.com/free/2026-07-24-1be2197e-88b2-4d30-a505-428ff40dc42b.jpg';
INITIAL_PHOTOS['zach_avatar'] = 'https://cdn.phototourl.com/free/2026-07-24-afd11d27-b8d0-4f70-a896-fdf6075bf3dd.jpg';

export const AboutSection: React.FC<AboutSectionProps> = ({ onOpenContact, isOwnerMode: propIsOwnerMode = false }) => {
  const [likeCounts, setLikeCounts] = useState<{ [key: string]: number }>({
    claire: 3,
    zach: 2,
  });

  const [photos, setPhotos] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('ash_about_photos_v3');
      if (saved) {
        return { ...INITIAL_PHOTOS, ...JSON.parse(saved) };
      }
      const oldMe = localStorage.getItem('ash_me_photo');
      if (oldMe) {
        return { ...INITIAL_PHOTOS, me: oldMe };
      }
    } catch (e) {
      console.error(e);
    }
    return INITIAL_PHOTOS;
  });

  // Owner Edit Mode state - default OFF for standard view, toggleable via passcode modal
  const [isOwnerMode, setIsOwnerMode] = useState<boolean>(() => {
    return localStorage.getItem('ash_owner_mode') === 'true';
  });

  const isOwnerActive = propIsOwnerMode || isOwnerMode;
  const [showPasscodeModal, setShowPasscodeModal] = useState(false);
  const [passcodeInput, setPasscodeInput] = useState('');
  const [passcodeError, setPasscodeError] = useState(false);

  const [activeModal, setActiveModal] = useState<{ id: string; title: string } | null>(null);
  const [urlInput, setUrlInput] = useState('');
  const fileInputRef = useRef<HTMLInputElement>(null);

  const savePhotos = (updated: Record<string, string>) => {
    setPhotos(updated);
    try {
      localStorage.setItem('ash_about_photos_v3', JSON.stringify(updated));
    } catch (e) {
      console.warn('Could not save to localStorage', e);
    }
  };

  const handleToggleOwnerMode = () => {
    if (isOwnerMode) {
      setIsOwnerMode(false);
      localStorage.setItem('ash_owner_mode', 'false');
    } else {
      setShowPasscodeModal(true);
      setPasscodeInput('');
      setPasscodeError(false);
    }
  };

  const handleUnlockOwnerMode = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const inputClean = passcodeInput.trim().toLowerCase();
    if (inputClean === 'ashh') {
      setIsOwnerMode(true);
      localStorage.setItem('ash_owner_mode', 'true');
      setShowPasscodeModal(false);
      setPasscodeInput('');
      setPasscodeError(false);
    } else {
      setPasscodeError(true);
    }
  };

  const handleLike = (key: string) => {
    setLikeCounts(prev => ({
      ...prev,
      [key]: prev[key] + 1
    }));
  };

  const handleUpdatePhoto = (id: string, newSrc: string) => {
    savePhotos({ ...photos, [id]: newSrc });
    setActiveModal(null);
    setUrlInput('');
  };

  const handleResetPhoto = (id: string) => {
    const defaultSrc = INITIAL_PHOTOS[id] || '';
    savePhotos({ ...photos, [id]: defaultSrc });
    setActiveModal(null);
    setUrlInput('');
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file && activeModal) {
      const reader = new FileReader();
      reader.onload = (event) => {
        if (event.target?.result) {
          handleUpdatePhoto(activeModal.id, event.target.result as string);
        }
      };
      reader.readAsDataURL(file);
    }
    if (e.target) {
      e.target.value = '';
    }
  };

  const handleResetAll = () => {
    if (window.confirm('Reset all Polaroid photos to default images?')) {
      savePhotos(INITIAL_PHOTOS);
    }
  };

  // Cursor follow hover card state
  const [cursorPos, setCursorPos] = useState<{ x: number; y: number }>({ x: -1000, y: -1000 });
  const [isCursorInside, setIsCursorInside] = useState<boolean>(false);
  const [hoverTarget, setHoverTarget] = useState<string | null>(null);

  const handleSectionMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    setCursorPos({ x: e.clientX, y: e.clientY });
    if (!isCursorInside) setIsCursorInside(true);
  };

  const handleSectionMouseLeave = () => {
    setIsCursorInside(false);
    setHoverTarget(null);
  };

  const getHoverCardContent = () => {
    if (hoverTarget === 'me') {
      return {
        emoji: '🍒',
        title: 'Jay',
        subtitle: isOwnerMode ? '📸 Click to replace photo' : 'Film Student & Lead Video Editor',
        badge: 'India 🇮🇳',
      };
    }
    if (hoverTarget === 'partner') {
      return {
        emoji: '🤝',
        title: 'Creative Partner',
        subtitle: isOwnerMode ? '📸 Click to replace photo' : 'Co-collaborating on top creator edits',
        badge: 'Team Showcase',
      };
    }
    if (hoverTarget === 'workspace') {
      return {
        emoji: '🖥️',
        title: 'Editing Studio',
        subtitle: isOwnerMode ? '📸 Click to replace photo' : 'Ae & Pr Editing Suite Rig',
        badge: 'Greenville, NC HQ',
      };
    }
    if (hoverTarget === 'filming') {
      return {
        emoji: '🎥',
        title: 'Film Projects',
        subtitle: isOwnerMode ? '📸 Click to replace photo' : 'Cinematography & Directing',
        badge: 'Film Student',
      };
    }
    if (hoverTarget === 'claire') {
      return {
        emoji: '🐱',
        title: "Don't Scare Claire",
        subtitle: isOwnerMode ? '📸 Click to replace avatar' : 'Official editing mascot & assistant',
        badge: 'Mascot',
      };
    }
    if (hoverTarget === 'ae') {
      return {
        emoji: '⚡',
        title: 'Adobe After Effects',
        subtitle: '4+ Years Motion Graphics & VFX',
        badge: 'Expert Tool',
      };
    }
    if (hoverTarget === 'pr') {
      return {
        emoji: '✂️',
        title: 'Adobe Premiere Pro',
        subtitle: '5+ Years Professional Editing',
        badge: 'Expert Tool',
      };
    }
    if (hoverTarget === 'ps') {
      return {
        emoji: '🎨',
        title: 'Adobe Photoshop',
        subtitle: '3+ Years Thumbnail & Graphic Design',
        badge: 'Expert Tool',
      };
    }
    if (hoverTarget === 'lr') {
      return {
        emoji: '📸',
        title: 'Adobe Lightroom',
        subtitle: '1+ Years Color Grading & Photography',
        badge: 'Expert Tool',
      };
    }
    return {
      emoji: '🎬',
      title: 'jayfilms',
      subtitle: 'Video Editor @ Samay Raina',
      badge: 'Available for Work',
    };
  };

  const currentHoverCard = getHoverCardContent();

  return (
    <div
      id="about"
      className="relative"
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
    >
      {/* Floating Cursor-Following Hover Card */}
      <AnimatePresence>
        {isCursorInside && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{
              opacity: 1,
              scale: 1,
              x: cursorPos.x + 18,
              y: cursorPos.y + 18,
            }}
            exit={{ opacity: 0, scale: 0.8 }}
            transition={{
              x: { type: 'spring', damping: 28, stiffness: 350, mass: 0.15 },
              y: { type: 'spring', damping: 28, stiffness: 350, mass: 0.15 },
              opacity: { duration: 0.15 },
              scale: { duration: 0.15 },
            }}
            className="fixed top-0 left-0 pointer-events-none z-50 hidden md:flex items-center gap-3 bg-[#200507]/95 text-white px-4 py-2.5 rounded-2xl border-2 border-amber-400/90 shadow-[0_10px_35px_rgba(0,0,0,0.6)] backdrop-blur-md"
          >
            <div className="w-9 h-9 rounded-xl bg-[#ad3538] flex items-center justify-center text-lg shadow border border-white/30 flex-shrink-0">
              {currentHoverCard.emoji}
            </div>
            <div className="flex flex-col text-left pr-1">
              <div className="flex items-center gap-2">
                <span className="font-fredoka font-bold text-amber-300 text-sm leading-tight">
                  {currentHoverCard.title}
                </span>
                <span className="font-pixel text-[9px] bg-amber-400/20 text-amber-200 border border-amber-400/30 px-1.5 py-0.5 rounded uppercase">
                  {currentHoverCard.badge}
                </span>
              </div>
              <span className="font-fredoka text-white/80 text-[11px] leading-snug mt-0.5">
                {currentHoverCard.subtitle}
              </span>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Hidden File Input */}
      <input
        type="file"
        ref={fileInputRef}
        onChange={handleFileUpload}
        accept="image/*"
        className="hidden"
      />

      {/* 1. Main About Section - Red Grid Canvas */}
      <section className="bg-grid-red text-white py-20 md:py-28 px-4 relative overflow-hidden">
        
        {/* Background Overlay Glows */}
        <div className="max-w-6xl mx-auto relative z-10 text-center">
          
          {/* Pixel Header ABOUT & Owner Controls */}
          <div className="mb-4 flex flex-wrap items-center justify-center gap-2 sm:gap-3">
            <span className="font-pixel text-xs md:text-sm tracking-[0.3em] text-white/90 uppercase bg-black/20 px-4 py-1.5 rounded border border-white/20 inline-block">
              ABOUT
            </span>

            {/* Owner Edit Mode Toggle Button */}
            <button
              onClick={handleToggleOwnerMode}
              title={isOwnerMode ? "Click to lock Owner Edit Mode" : "Owner? Click to enable photo replacement"}
              className={`font-fredoka text-xs px-3 py-1 rounded border transition-all cursor-pointer flex items-center gap-1.5 ${
                isOwnerMode
                  ? 'bg-amber-400 text-neutral-900 font-bold border-amber-300 shadow-lg shadow-amber-500/20 animate-pulse'
                  : 'bg-black/20 hover:bg-black/40 text-white/80 hover:text-white border-white/20'
              }`}
            >
              {isOwnerMode ? (
                <>
                  <span>✏️ Owner Mode: ON</span>
                  <span className="text-[10px] bg-neutral-900/80 text-amber-300 px-1.5 py-0.5 rounded ml-1">Lock</span>
                </>
              ) : (
                <>
                  <span>🔑 Owner Edit Mode</span>
                </>
              )}
            </button>

            {/* Reset Photos button - visible when in Owner Mode or if photos were customized */}
            {isOwnerMode && (
              <button
                onClick={handleResetAll}
                title="Reset all photos to default"
                className="font-fredoka text-xs text-white/80 hover:text-white bg-black/20 hover:bg-black/40 px-3 py-1 rounded border border-white/20 transition-all cursor-pointer flex items-center gap-1"
              >
                🔄 Reset Photos
              </button>
            )}
          </div>

          {/* Owner Mode Active Banner Notice */}
          {isOwnerActive && (
            <div className="inline-flex items-center gap-2 bg-amber-400/20 border border-amber-400/40 text-amber-200 text-xs font-fredoka px-4 py-1.5 rounded-full mb-4 animate-fadeIn">
              <span>✨ Owner Edit Mode active: Click on text or Polaroid cards to edit them.</span>
            </div>
          )}

          {/* Main Title */}
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="font-fredoka text-5xl sm:text-7xl font-bold text-white tracking-tight mb-6 drop-shadow-sm"
          >
            <EditableText
              id="about_main_heading"
              defaultText="hi, I'm jay!"
              isOwnerMode={isOwnerActive}
            />
          </motion.h2>

          {/* Paragraph */}
          <motion.p 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.15 }}
            className="font-fredoka text-lg sm:text-xl md:text-2xl text-white/95 max-w-3xl mx-auto font-medium leading-relaxed drop-shadow-sm mb-16 px-4"
          >
            <EditableText
              id="about_bio_paragraph"
              defaultText="A video editor and film student based in India with 4 years of editing experience—helping YouTube creators and clients worldwide. From gaming to reactions, short form to long form, I turn raw footage into videos people actually love."
              isOwnerMode={isOwnerActive}
              multiline={true}
            />
          </motion.p>

          {/* AshtonsFilms Credit Badge */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="-mt-10 mb-12 flex justify-center"
          >
            <a
              href="https://www.instagram.com/ashtonsfilms/?utm_source=ig_web_button_share_sheet"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-black/30 hover:bg-black/50 text-white/95 hover:text-white px-4 py-2 rounded-full border border-white/20 text-xs sm:text-sm font-fredoka transition-all hover:scale-105 shadow-md group"
            >
              <span>✨ Portfolio design heavily inspired by</span>
              <span className="font-bold underline text-amber-300 group-hover:text-amber-200">AshtonsFilms (@ashtonsfilms)</span>
            </a>
          </motion.div>

          {/* Polaroid Photos Grid & Floating Showcase */}
          <div className="relative mt-8 min-h-[600px] md:min-h-[720px] max-w-5xl mx-auto">
            
            {POLAROIDS.map((polaroid, idx) => {
              const currentSrc = photos[polaroid.id] || polaroid.defaultSrc;
              return (
                <motion.div
                  key={polaroid.id}
                  initial={{ opacity: 0, y: 40, scale: 0.9, rotate: 0 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.7, delay: idx * 0.12 }}
                  whileHover={{ scale: 1.08, zIndex: 40, rotate: 0 }}
                  onMouseEnter={() => setHoverTarget(polaroid.id)}
                  onMouseLeave={() => setHoverTarget(null)}
                  className={`md:absolute ${polaroid.positionClass} ${polaroid.zIndexClass} mb-8 md:mb-0 transform ${polaroid.transformClass} transition-all duration-300`}
                >
                  <div
                    onClick={() => {
                      if (isOwnerMode) {
                        setActiveModal({ id: polaroid.id, title: polaroid.title });
                      }
                    }}
                    title={isOwnerMode ? `Click to replace "${polaroid.title}" photo` : polaroid.title}
                    className={`bg-[#fbf8ee] text-[#331415] p-3 pt-3 pb-4 rounded-xl shadow-2xl border-2 border-white/80 ${polaroid.widthClass} mx-auto relative group ${
                      isOwnerMode ? 'cursor-pointer hover:border-amber-400 ring-2 ring-amber-400/30' : ''
                    }`}
                  >
                    {/* Pixel sticker */}
                    <div className={`absolute ${polaroid.stickerPos} w-8 h-8 ${polaroid.stickerBg} rounded-full flex items-center justify-center text-white text-xs font-pixel shadow border border-white z-10`}>
                      {polaroid.sticker}
                    </div>

                    {/* Image Container with Hover Overlay in Owner Mode */}
                    <div className={`${polaroid.aspectClass} overflow-hidden rounded-lg bg-neutral-200 relative`}>
                      <img
                        src={currentSrc}
                        alt={polaroid.alt}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      />
                      {/* Hover Overlay - Only in Owner Mode */}
                      {isOwnerMode && (
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center text-white gap-1.5 p-2 text-center">
                          <span className="text-2xl">📸</span>
                          <span className="font-fredoka text-xs font-bold bg-amber-400 text-neutral-900 px-2.5 py-1 rounded-md border border-white/50 shadow-md">
                            Replace Photo
                          </span>
                        </div>
                      )}
                    </div>

                    <div className="flex items-center justify-center gap-1.5 mt-3">
                      <p className="font-fredoka text-center font-bold text-[#872124] text-xs sm:text-sm">
                        {polaroid.title}
                      </p>
                      {isOwnerMode && (
                        <span className="text-xs text-amber-600 font-bold group-hover:text-amber-800 transition-colors">
                          ✏️
                        </span>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })}

            {/* Floating Testimonial Card 1 (Bottom Left Area) */}
            <div className="md:absolute bottom-16 left-12 lg:left-[280px] z-30 max-w-sm mb-6 md:mb-0 text-left">
              <div className="bg-[#fbf8ee] text-[#331415] rounded-2xl p-5 shadow-2xl border-2 border-white/90 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    onClick={() => {
                      if (isOwnerMode) {
                        setActiveModal({ id: 'claire_avatar', title: "Samay Raina Avatar" });
                      }
                    }}
                    className={`relative group ${isOwnerMode ? 'cursor-pointer' : ''}`}
                    title={isOwnerMode ? "Click to replace avatar" : "Samay Raina"}
                  >
                    <img
                      src={photos.claire_avatar || INITIAL_PHOTOS.claire_avatar}
                      alt="Samay Raina"
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-[#ad3538]"
                    />
                    {isOwnerMode && (
                      <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px] text-white transition-opacity">
                        ✏️
                      </div>
                    )}
                  </div>
                  <h4 className="font-fredoka font-bold text-[#331415] text-sm">
                    <EditableText
                      id="testimonial_1_title_v2"
                      defaultText="Samay Raina"
                      isOwnerMode={isOwnerActive}
                    />
                  </h4>
                </div>
                <div className="font-fredoka text-xs sm:text-sm text-[#331415]/90 italic leading-snug mb-3">
                  <EditableText
                    id="testimonial_1_quote_v2"
                    defaultText="“So lovely to work with, and understood the vibe I was going for with my videos. Thank you so much Jay!“"
                    isOwnerMode={isOwnerActive}
                    multiline={true}
                  />
                </div>
                <button
                  onClick={() => handleLike('claire')}
                  className="inline-flex items-center gap-1.5 bg-[#fbf8ee] border border-[#ad3538]/30 hover:border-[#ad3538] px-3 py-1 rounded-full text-xs font-bold text-[#ad3538] transition-colors cursor-pointer"
                >
                  <span className="text-red-500">❤️</span> {likeCounts.claire}
                </button>
              </div>
            </div>

            {/* Floating Testimonial Card 2 (Middle Right) */}
            <div className="md:absolute top-[340px] right-8 lg:right-[260px] z-30 max-w-sm mb-6 md:mb-0 text-left">
              <div className="bg-[#fbf8ee] text-[#331415] rounded-2xl p-5 shadow-2xl border-2 border-white/90 backdrop-blur-md">
                <div className="flex items-center gap-3 mb-2">
                  <div
                    onClick={() => {
                      if (isOwnerActive) {
                        setActiveModal({ id: 'zach_avatar', title: "Mack Avatar" });
                      }
                    }}
                    className={`relative group ${isOwnerActive ? 'cursor-pointer' : ''}`}
                    title={isOwnerActive ? "Click to replace Mack's avatar" : "Mack"}
                  >
                    <img
                      src={photos.zach_avatar || INITIAL_PHOTOS.zach_avatar}
                      alt="Mack"
                      referrerPolicy="no-referrer"
                      className="w-10 h-10 rounded-full object-cover border border-[#ad3538]"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = 'https://ui-avatars.com/api/?name=Mack&background=ad3538&color=fff&bold=true';
                      }}
                    />
                    {isOwnerActive && (
                      <div className="absolute inset-0 bg-black/40 rounded-full opacity-0 group-hover:opacity-100 flex items-center justify-center text-[10px] text-white transition-opacity">
                        ✏️
                      </div>
                    )}
                  </div>
                  <div>
                    <h4 className="font-fredoka font-bold text-[#331415] text-xs sm:text-sm leading-tight">
                      <EditableText
                        id="testimonial_2_name_v2"
                        defaultText="Mack"
                        isOwnerMode={isOwnerActive}
                      />
                    </h4>
                  </div>
                </div>
                <div className="font-fredoka text-xs sm:text-sm text-[#331415]/90 italic leading-snug mb-3">
                  <EditableText
                    id="testimonial_2_quote_v2"
                    defaultText="“We love working with Jay on XPLR Club content, great creativity, very responsive, highly recommended!”"
                    isOwnerMode={isOwnerActive}
                    multiline={true}
                  />
                </div>
                <button
                  onClick={() => handleLike('zach')}
                  className="inline-flex items-center gap-1.5 bg-[#fbf8ee] border border-[#ad3538]/30 hover:border-[#ad3538] px-3 py-1 rounded-full text-xs font-bold text-[#ad3538] transition-colors cursor-pointer"
                >
                  <span className="text-red-500">❤️</span> {likeCounts.zach}
                </button>
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* Interactive Replacement Modal */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/75 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#fbf8ee] text-[#331415] rounded-2xl max-w-md w-full p-6 shadow-2xl border-2 border-white/90 relative">
            <button
              onClick={() => { setActiveModal(null); setUrlInput(''); }}
              className="absolute top-4 right-4 text-neutral-500 hover:text-black font-bold text-xl cursor-pointer w-8 h-8 rounded-full bg-black/5 flex items-center justify-center"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 mb-1">
              <span className="text-xl">📷</span>
              <h3 className="font-fredoka text-xl font-bold text-[#872124]">
                Replace Photo
              </h3>
            </div>
            <p className="font-fredoka text-sm text-neutral-600 mb-4">
              Updating image for Polaroid card: <span className="font-bold text-[#331415]">{activeModal.title}</span>
            </p>

            {/* Current Preview */}
            <div className="w-full aspect-[4/3] rounded-xl overflow-hidden bg-neutral-200 mb-5 border border-neutral-300 relative shadow-inner">
              <img
                src={photos[activeModal.id] || INITIAL_PHOTOS[activeModal.id]}
                alt={activeModal.title}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="space-y-4">
              {/* Option 1: File Upload */}
              <div>
                <label className="block font-fredoka text-xs font-bold text-[#872124] uppercase tracking-wider mb-1.5">
                  1. Upload Photo from Device
                </label>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full flex items-center justify-center gap-2 bg-[#872124] hover:bg-[#6b191c] text-white font-fredoka font-bold py-2.5 px-4 rounded-xl shadow transition-all cursor-pointer text-sm"
                >
                  📁 Choose Image File
                </button>
              </div>

              {/* Option 2: Image URL */}
              <div>
                <label className="block font-fredoka text-xs font-bold text-[#872124] uppercase tracking-wider mb-1.5">
                  2. Or Paste Image Web URL
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="https://example.com/my-photo.jpg"
                    value={urlInput}
                    onChange={(e) => setUrlInput(e.target.value)}
                    onKeyDown={(e) => {
                      if (e.key === 'Enter' && urlInput.trim()) {
                        handleUpdatePhoto(activeModal.id, urlInput.trim());
                      }
                    }}
                    className="flex-1 px-3 py-2 text-xs sm:text-sm bg-white border border-neutral-300 rounded-xl focus:outline-none focus:border-[#872124] font-mono text-neutral-800"
                  />
                  <button
                    onClick={() => {
                      if (urlInput.trim()) {
                        handleUpdatePhoto(activeModal.id, urlInput.trim());
                      }
                    }}
                    disabled={!urlInput.trim()}
                    className="bg-[#ad3538] disabled:opacity-40 hover:bg-[#872124] text-white font-fredoka font-bold text-xs px-3.5 py-2 rounded-xl transition-all cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
              </div>

              {/* Reset & Close */}
              <div className="flex items-center justify-between pt-3 border-t border-neutral-300/60 mt-4">
                <button
                  onClick={() => handleResetPhoto(activeModal.id)}
                  className="text-xs font-fredoka font-semibold text-neutral-600 hover:text-[#872124] underline cursor-pointer flex items-center gap-1"
                >
                  🔄 Reset to Default
                </button>
                <button
                  onClick={() => { setActiveModal(null); setUrlInput(''); }}
                  className="text-xs font-fredoka font-bold bg-neutral-200 hover:bg-neutral-300 text-neutral-800 px-4 py-1.5 rounded-lg cursor-pointer transition-colors"
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Owner Unlock Passcode Modal */}
      {showPasscodeModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fadeIn">
          <div className="bg-[#fbf8ee] text-[#331415] rounded-2xl max-w-sm w-full p-6 shadow-2xl border-2 border-amber-400 relative">
            <button
              onClick={() => setShowPasscodeModal(false)}
              className="absolute top-4 right-4 text-neutral-500 hover:text-black font-bold text-xl cursor-pointer w-8 h-8 rounded-full bg-black/5 flex items-center justify-center"
            >
              ✕
            </button>

            <div className="flex items-center gap-2 mb-2">
              <span className="text-2xl">🔑</span>
              <h3 className="font-fredoka text-xl font-bold text-[#872124]">
                Owner Mode Access
              </h3>
            </div>
            <p className="font-fredoka text-xs sm:text-sm text-neutral-600 mb-4">
              Enable owner edit mode to upload or replace photos across all Polaroid cards on this page.
            </p>

            <form onSubmit={handleUnlockOwnerMode} className="space-y-4">
              <div>
                <label className="block font-fredoka text-xs font-bold text-[#872124] uppercase tracking-wider mb-1">
                  Owner Passcode
                </label>
                <input
                  type="password"
                  placeholder="Enter passcode..."
                  value={passcodeInput}
                  onChange={(e) => setPasscodeInput(e.target.value)}
                  autoFocus
                  className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-xl focus:outline-none focus:border-[#872124] font-mono"
                />
                {passcodeError && (
                  <p className="text-xs font-fredoka font-bold text-red-600 mt-1">
                    ⚠️ Incorrect passcode. Access denied.
                  </p>
                )}
              </div>

              <div className="flex gap-2 pt-2">
                <button
                  type="submit"
                  className="flex-1 bg-amber-500 hover:bg-amber-600 text-neutral-900 font-fredoka font-bold py-2.5 px-4 rounded-xl shadow transition-all cursor-pointer text-sm flex items-center justify-center gap-1.5"
                >
                  🔓 Unlock Owner Mode
                </button>
                <button
                  type="button"
                  onClick={() => setShowPasscodeModal(false)}
                  className="bg-neutral-200 hover:bg-neutral-300 text-neutral-800 font-fredoka font-bold py-2.5 px-3 rounded-xl text-xs cursor-pointer"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* 2. Experience Section - Dark Burgundy/Red Banner */}
      <section className="bg-[#6b191c] text-white py-16 px-4 relative border-t-2 border-[#872124]">
        <div className="max-w-4xl mx-auto text-center">
          
          {/* Header EXPERIENCE */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.8 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="mb-10"
          >
            <span className="font-pixel text-xs sm:text-sm tracking-[0.3em] text-yellow-300 bg-[#420f11] px-5 py-1.5 rounded border border-yellow-400/20 inline-block uppercase shadow-inner">
              EXPERIENCE
            </span>
          </motion.div>

          {/* 4 Software Pixel Icons with Years of Experience */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 sm:gap-10 max-w-2xl mx-auto">
            
            {/* After Effects (Ae) */}
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              whileHover={{ scale: 1.1, y: -4 }}
              onMouseEnter={() => setHoverTarget('ae')}
              onMouseLeave={() => setHoverTarget(null)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#1e032b] border-4 border-[#ad3538] rounded-2xl shadow-xl flex flex-col items-center justify-center mb-3">
                <span className="text-pink-400 font-bold text-3xl sm:text-4xl font-mono tracking-tighter">
                  Ae
                </span>
              </div>
              <span className="font-fredoka font-bold text-white text-base sm:text-lg">
                4 yrs+
              </span>
            </motion.div>

            {/* Premiere Pro (Pr) */}
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              whileHover={{ scale: 1.1, y: -4 }}
              onMouseEnter={() => setHoverTarget('pr')}
              onMouseLeave={() => setHoverTarget(null)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#02182b] border-4 border-[#ad3538] rounded-2xl shadow-xl flex flex-col items-center justify-center mb-3">
                <span className="text-purple-400 font-bold text-3xl sm:text-4xl font-mono tracking-tighter">
                  Pr
                </span>
              </div>
              <span className="font-fredoka font-bold text-white text-base sm:text-lg">
                5 yrs+
              </span>
            </motion.div>

            {/* Photoshop (Ps) */}
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              whileHover={{ scale: 1.1, y: -4 }}
              onMouseEnter={() => setHoverTarget('ps')}
              onMouseLeave={() => setHoverTarget(null)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#001d3d] border-4 border-[#ad3538] rounded-2xl shadow-xl flex flex-col items-center justify-center mb-3">
                <span className="text-cyan-400 font-bold text-3xl sm:text-4xl font-mono tracking-tighter">
                  Ps
                </span>
              </div>
              <span className="font-fredoka font-bold text-white text-base sm:text-lg">
                3 yrs+
              </span>
            </motion.div>

            {/* Lightroom (Lr) */}
            <motion.div 
              initial={{ opacity: 0, y: 30, scale: 0.9 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.4 }}
              whileHover={{ scale: 1.1, y: -4 }}
              onMouseEnter={() => setHoverTarget('lr')}
              onMouseLeave={() => setHoverTarget(null)}
              className="flex flex-col items-center group cursor-pointer"
            >
              <div className="w-20 h-20 sm:w-24 sm:h-24 bg-[#00281b] border-4 border-[#ad3538] rounded-2xl shadow-xl flex flex-col items-center justify-center mb-3">
                <span className="text-emerald-400 font-bold text-3xl sm:text-4xl font-mono tracking-tighter">
                  Lr
                </span>
              </div>
              <span className="font-fredoka font-bold text-white text-base sm:text-lg">
                1 yrs+
              </span>
            </motion.div>

          </div>

        </div>
      </section>
    </div>
  );
};
