import React, { useState, useEffect, useRef } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsBanner } from './components/StatsBanner';
import { PortfolioWork } from './components/PortfolioWork';
import { AboutSection } from './components/AboutSection';
import { ContactModal } from './components/ContactModal';
import { VideoModal } from './components/VideoModal';
import { Footer } from './components/Footer';
import { OwnerPinModal } from './components/OwnerPinModal';
import { ExportDataModal } from './components/ExportDataModal';
import { SiteSocials } from './components/EditSocialsModal';
import { VideoProject, ClientCreator } from './types';
import { VIDEOS_DATA, CLIENTS_DATA } from './data/portfolioData';
import { safeSetItem, idbGet, idbRemove } from './utils/storage';

const BANNED_CREATOR_KEYWORDS = ['quackity', 'sapnap', 'jack manifold', 'karl', 'purpled'];
const isBannedCreator = (str: string) => {
  if (!str) return false;
  const s = str.toLowerCase().trim();
  if (s === 'jack') return true;
  return BANNED_CREATOR_KEYWORDS.some(banned => s === banned || s.includes(banned));
};

const BANNED_VIDEO_IDS = ['v-aishkhar-1', 'v-dontscareclaire-1'];
const BANNED_VIDEO_YT_IDS = ['cRONaomNPH4'];

const isBannedVideo = (v: VideoProject) => {
  if (!v) return true;
  if (BANNED_VIDEO_IDS.includes(v.id)) return true;
  if (BANNED_VIDEO_YT_IDS.includes(v.youtubeId)) return true;
  if (v.id === 'v-aishkhar-1' || (v.clientTag?.toLowerCase() === 'aishkhar' && v.youtubeId === 'xUWFOdrWl0E')) return true;
  if (v.title === 'MOTION GRAPHIC' && v.duration === '0:21') return true;
  return isBannedCreator(v.clientTag) || isBannedCreator(v.clientName);
};

export default function App() {
  const [selectedTag, setSelectedTag] = useState<string>('Top Videos');

  useEffect(() => {
    if (selectedTag.toLowerCase() === 'dorisxchi' || isBannedCreator(selectedTag)) {
      setSelectedTag('Top Videos');
    }
  }, [selectedTag]);
  const [contactModalOpen, setContactModalOpen] = useState(false);
  const [selectedVideoModal, setSelectedVideoModal] = useState<VideoProject | null>(null);

  // Owner Mode State
  const [isOwnerMode, setIsOwnerMode] = useState<boolean>(() => {
    return localStorage.getItem('ash_owner_mode') === 'true';
  });

  // Deleted Creators State with LocalStorage Persistence
  const [deletedCreators, setDeletedCreators] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('ash_deleted_creators');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load deleted creators:', e);
    }
    return [];
  });

  // Added Creators State with LocalStorage Persistence
  const [addedCreators, setAddedCreators] = useState<ClientCreator[]>(() => {
    try {
      const saved = localStorage.getItem('ash_added_creators');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load added creators:', e);
    }
    return [];
  });

  // Active Clients/Creators list with deduplication by tag
  const rawClients = [
    ...CLIENTS_DATA,
    ...addedCreators.map(c => {
      if (c.name.toLowerCase() === 'dorisxchi' || c.tag.toLowerCase() === 'dorisxchi') {
        return { ...c, name: 'Jack Pembrook', tag: 'Jack Pembrook' };
      }
      return c;
    })
  ].filter(c => 
    !deletedCreators.includes(c.tag) && 
    c.tag.toLowerCase() !== 'dorisxchi' &&
    !isBannedCreator(c.tag) &&
    !isBannedCreator(c.name)
  );

  const seenTags = new Set<string>();
  const activeClients: ClientCreator[] = [];
  for (const client of rawClients) {
    const normalizedTag = client.tag.toLowerCase().trim();
    if (!seenTags.has(normalizedTag)) {
      seenTags.add(normalizedTag);
      activeClients.push(client);
    }
  }

  const handleDeleteCreator = (tag: string) => {
    const updated = [...deletedCreators, tag];
    setDeletedCreators(updated);
    safeSetItem('ash_deleted_creators', JSON.stringify(updated));
    if (selectedTag.toLowerCase() === tag.toLowerCase()) {
      setSelectedTag('Top Videos');
    }
  };

  const handleAddCreator = (newCreator: ClientCreator) => {
    const updated = [...addedCreators, newCreator];
    setAddedCreators(updated);
    safeSetItem('ash_added_creators', JSON.stringify(updated));
  };

  const handleResetCreators = () => {
    setDeletedCreators([]);
    setAddedCreators([]);
    localStorage.removeItem('ash_deleted_creators');
    localStorage.removeItem('ash_added_creators');
    idbRemove('ash_deleted_creators');
    idbRemove('ash_added_creators');
  };

  // Videos State with LocalStorage Persistence
  const filterBannedVideos = (list: VideoProject[]) => {
    return list.filter(v => !isBannedVideo(v));
  };

  const mergeWithDefaults = (savedList?: VideoProject[]) => {
    const defaults = filterBannedVideos(VIDEOS_DATA);
    if (!savedList || !Array.isArray(savedList) || savedList.length === 0) return defaults;
    const filteredSaved = filterBannedVideos(savedList);
    const defaultIds = new Set(defaults.map(d => d.id));
    const defaultYtIds = new Set(defaults.map(d => d.youtubeId).filter(Boolean));
    const customUserVideos = filteredSaved.filter(v => !defaultIds.has(v.id) && !defaultYtIds.has(v.youtubeId));
    return [...defaults, ...customUserVideos];
  };

  const [videos, setVideos] = useState<VideoProject[]>(() => {
    try {
      const saved = localStorage.getItem('ash_custom_videos_v6');
      if (saved) {
        const parsed = JSON.parse(saved);
        return mergeWithDefaults(parsed);
      }
    } catch (e) {
      console.error('Failed to load custom videos:', e);
    }
    return mergeWithDefaults();
  });

  // Custom Avatars State with LocalStorage Persistence
  const [customAvatars, setCustomAvatars] = useState<Record<string, string>>(() => {
    try {
      const saved = localStorage.getItem('ash_custom_avatars');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load custom avatars:', e);
    }
    return {};
  });

  const handleSaveAvatar = (tag: string, newUrl: string) => {
    const cleanTag = tag.trim();
    const updated = {
      ...customAvatars,
      [cleanTag]: newUrl,
      [cleanTag.toLowerCase()]: newUrl,
    };
    setCustomAvatars(updated);
    safeSetItem('ash_custom_avatars', JSON.stringify(updated));
  };

  const handleResetAvatar = (tag: string) => {
    const cleanTag = tag.trim();
    const updated = { ...customAvatars };
    delete updated[cleanTag];
    delete updated[cleanTag.toLowerCase()];
    setCustomAvatars(updated);
    safeSetItem('ash_custom_avatars', JSON.stringify(updated));
  };

  const lenisRef = useRef<Lenis | null>(null);

  // Hydrate state asynchronously from IndexedDB on mount so custom PFPs and data are retained
  useEffect(() => {
    idbGet('ash_custom_avatars').then((saved) => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (parsed && typeof parsed === 'object') {
            setCustomAvatars((prev) => ({ ...prev, ...parsed }));
          }
        } catch (e) {}
      }
    });

    idbGet('ash_added_creators').then((saved) => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setAddedCreators(parsed.filter((c: ClientCreator) => !isBannedCreator(c.tag) && !isBannedCreator(c.name)));
          }
        } catch (e) {}
      }
    });

    idbGet('ash_custom_videos_v6').then((saved) => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setVideos(mergeWithDefaults(parsed));
          }
        } catch (e) {}
      }
    });

    idbGet('ash_deleted_creators').then((saved) => {
      if (saved) {
        try {
          const parsed = JSON.parse(saved);
          if (Array.isArray(parsed)) {
            setDeletedCreators(parsed);
          }
        } catch (e) {}
      }
    });
  }, []);

  useEffect(() => {
    // Initialize Lenis smooth physics scrolling
    const lenis = new Lenis({
      duration: 1.2,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
      touchMultiplier: 2,
    });

    lenisRef.current = lenis;

    function raf(time: number) {
      lenis.raf(time);
      requestAnimationFrame(raf);
    }

    requestAnimationFrame(raf);

    return () => {
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  const scrollToSection = (id: string) => {
    if (lenisRef.current) {
      lenisRef.current.scrollTo(`#${id}`, { offset: -60, duration: 1.2 });
    } else {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const handleNavigate = (sectionId: string) => {
    if (sectionId === 'contact') {
      setContactModalOpen(true);
    } else {
      scrollToSection(sectionId);
    }
  };

  const handleSelectClientOrTag = (tag: string) => {
    setSelectedTag(tag);
    scrollToSection('work');
  };

  const [isPinModalOpen, setIsPinModalOpen] = useState(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState(false);

  // Site Socials State with LocalStorage Persistence
  const [socials, setSocials] = useState<SiteSocials>(() => {
    try {
      const saved = localStorage.getItem('ash_site_socials');
      if (saved) return JSON.parse(saved);
    } catch (e) {
      console.error('Failed to load socials:', e);
    }
    return {
      youtubeUrl: 'https://www.youtube.com/@NOTOGJAY',
      youtubeHandle: 'YouTube (@NOTOGJAY)',
      instagramUrl: 'https://www.instagram.com/notog.jay',
      instagramHandle: 'Instagram (@notog.jay)',
      email: 'workwithogjack@gmail.com',
    };
  });

  const handleSaveSocials = (updated: SiteSocials) => {
    setSocials(updated);
    safeSetItem('ash_site_socials', JSON.stringify(updated));
  };

  const handleToggleOwnerMode = () => {
    if (isOwnerMode) {
      setIsOwnerMode(false);
      safeSetItem('ash_owner_mode', 'false');
    } else {
      setIsPinModalOpen(true);
    }
  };

  const handleUnlockOwnerModeSuccess = () => {
    setIsOwnerMode(true);
    safeSetItem('ash_owner_mode', 'true');
  };

  const handleAddVideo = (newVideo: VideoProject) => {
    const updated = [newVideo, ...videos];
    setVideos(updated);
    safeSetItem('ash_custom_videos_v6', JSON.stringify(updated));
  };

  const handleUpdateVideo = (updatedVideo: VideoProject) => {
    const updated = videos.map((v) => (v.id === updatedVideo.id ? updatedVideo : v));
    setVideos(updated);
    safeSetItem('ash_custom_videos_v6', JSON.stringify(updated));
  };

  const handleDeleteVideo = (id: string) => {
    const updated = videos.filter((v) => v.id !== id);
    setVideos(updated);
    safeSetItem('ash_custom_videos_v6', JSON.stringify(updated));
  };

  const handleResetVideos = () => {
    setVideos(filterBannedVideos(VIDEOS_DATA));
    localStorage.removeItem('ash_custom_videos_v6');
    idbRemove('ash_custom_videos');
  };

  return (
    <div className="min-h-screen bg-[#fbf8ee] text-[#331415] selection:bg-[#ad3538] selection:text-white font-fredoka overflow-x-hidden pb-12">
      {/* Sticky Header Navbar */}
      <Navbar
        onNavigate={handleNavigate}
        onOpenContact={() => setContactModalOpen(true)}
        isOwnerMode={isOwnerMode}
        onToggleOwnerMode={handleToggleOwnerMode}
        onOpenPinModal={() => setIsPinModalOpen(true)}
      />

      {/* Main Hero with Retro Nikon Camera & Creators Row */}
      <Hero
        onOpenContact={() => setContactModalOpen(true)}
        onSelectClient={handleSelectClientOrTag}
        customAvatars={customAvatars}
        isOwnerMode={isOwnerMode}
        onOpenPinModal={() => setIsPinModalOpen(true)}
        clients={activeClients}
      />

      {/* Red Stats Banner Section */}
      <StatsBanner isOwnerMode={isOwnerMode} />

      {/* My Portfolio & Client Filter Pills Grid */}
      <PortfolioWork
        selectedTag={selectedTag}
        onSelectTag={setSelectedTag}
        onOpenVideoModal={(video) => setSelectedVideoModal(video)}
        videos={videos}
        isOwnerMode={isOwnerMode}
        onAddVideo={handleAddVideo}
        onUpdateVideo={handleUpdateVideo}
        onDeleteVideo={handleDeleteVideo}
        onResetVideos={handleResetVideos}
        onToggleOwnerMode={handleToggleOwnerMode}
        customAvatars={customAvatars}
        onSaveAvatar={handleSaveAvatar}
        onResetAvatar={handleResetAvatar}
        clients={activeClients}
        onDeleteCreator={handleDeleteCreator}
        onAddCreator={handleAddCreator}
        onResetCreators={handleResetCreators}
      />

      {/* About Ash Oliver Section */}
      <AboutSection onOpenContact={() => setContactModalOpen(true)} isOwnerMode={isOwnerMode} />

      {/* Footer */}
      <Footer
        onOpenContact={() => setContactModalOpen(true)}
        isOwnerMode={isOwnerMode}
        socials={socials}
        onSaveSocials={handleSaveSocials}
      />

      {/* Playable Video Lightbox Modal */}
      <VideoModal
        video={selectedVideoModal}
        onClose={() => setSelectedVideoModal(null)}
        onOpenContact={() => setContactModalOpen(true)}
      />

      {/* Booking / Contact Inquiry Modal */}
      <ContactModal
        isOpen={contactModalOpen}
        onClose={() => setContactModalOpen(false)}
      />

      {/* Owner PIN Unlock Modal */}
      <OwnerPinModal
        isOpen={isPinModalOpen}
        onClose={() => setIsPinModalOpen(false)}
        onSuccess={handleUnlockOwnerModeSuccess}
      />

      {/* Export & Backup Data Modal */}
      <ExportDataModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        videos={videos}
        customAvatars={customAvatars}
        socials={socials}
        clients={activeClients}
      />

      {/* Sticky Owner Mode Floating Bar */}
      {isOwnerMode && (
        <div className="fixed bottom-4 left-1/2 -translate-x-1/2 z-40 bg-[#ad3538] text-white px-5 py-2.5 rounded-2xl shadow-2xl border-2 border-yellow-400 flex items-center gap-3 sm:gap-4 font-fredoka text-xs sm:text-sm max-w-[95vw] sm:max-w-max">
          <div className="flex items-center gap-1.5 font-bold text-yellow-300 whitespace-nowrap">
            <span>🔑 Owner Mode Active</span>
          </div>
          <span className="hidden md:inline text-white/80">• Click ✏️ or 📸 to edit YouTube links & PNG images</span>
          <button
            onClick={() => setIsExportModalOpen(true)}
            className="bg-yellow-400 hover:bg-yellow-300 text-[#ad3538] px-3 py-1 rounded-xl font-bold transition-colors cursor-pointer text-xs whitespace-nowrap shadow-sm border border-yellow-200 flex items-center gap-1"
          >
            <span>📦</span>
            <span>Export Backup</span>
          </button>
          <button
            onClick={handleToggleOwnerMode}
            className="bg-white/20 hover:bg-white/30 text-white px-3 py-1 rounded-xl font-bold transition-colors cursor-pointer text-xs whitespace-nowrap border border-white/30"
          >
            🔒 Exit Owner Mode
          </button>
        </div>
      )}
    </div>
  );
}
