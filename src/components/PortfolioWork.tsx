import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CLIENTS_DATA } from '../data/portfolioData';
import { VideoProject, ClientCreator } from '../types';
import { AddVideoModal } from './AddVideoModal';
import { AddCreatorModal } from './AddCreatorModal';
import { EditAvatarModal } from './EditAvatarModal';
import { EditVideoModal } from './EditVideoModal';
import { EditableText } from './EditableText';

interface PortfolioWorkProps {
  selectedTag: string;
  onSelectTag: (tag: string) => void;
  onOpenVideoModal: (video: VideoProject) => void;
  videos: VideoProject[];
  isOwnerMode?: boolean;
  onAddVideo?: (video: VideoProject) => void;
  onUpdateVideo?: (video: VideoProject) => void;
  onDeleteVideo?: (id: string) => void;
  onResetVideos?: () => void;
  onToggleOwnerMode?: () => void;
  customAvatars?: Record<string, string>;
  onSaveAvatar?: (tag: string, newUrl: string) => void;
  onResetAvatar?: (tag: string) => void;
  clients?: ClientCreator[];
  onDeleteCreator?: (tag: string) => void;
  onAddCreator?: (creator: ClientCreator) => void;
  onResetCreators?: () => void;
}

export const PortfolioWork: React.FC<PortfolioWorkProps> = ({
  selectedTag,
  onSelectTag,
  onOpenVideoModal,
  videos,
  isOwnerMode = false,
  onAddVideo,
  onUpdateVideo,
  onDeleteVideo,
  onResetVideos,
  onToggleOwnerMode,
  customAvatars = {},
  onSaveAvatar,
  onResetAvatar,
  clients,
  onDeleteCreator,
  onAddCreator,
  onResetCreators,
}) => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isAddCreatorModalOpen, setIsAddCreatorModalOpen] = useState(false);
  const [deletingVideo, setDeletingVideo] = useState<VideoProject | null>(null);
  const [editingVideoModal, setEditingVideoModal] = useState<VideoProject | null>(null);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [editingPill, setEditingPill] = useState<{
    tag: string;
    label: string;
    currentAvatar: string;
    defaultAvatar: string;
  } | null>(null);

  // Filter pills list matching creator avatars
  const activeClients = clients || CLIENTS_DATA;
  const defaultPills = [
    { label: 'Top Videos', tag: 'Top Videos', name: 'Top Videos', avatar: 'https://cdn.phototourl.com/member/2026-07-24-d8e56b37-bd11-42cc-8d27-e26f924591ed.png' },
    ...activeClients.map(c => ({
      label: c.name || c.tag,
      tag: c.tag,
      name: c.name || c.tag,
      avatar: c.avatar
    }))
  ];

  const filterPills = defaultPills.map(pill => ({
    ...pill,
    effectiveAvatar: customAvatars[pill.tag] || customAvatars[pill.tag.toLowerCase()] || pill.avatar
  }));

  // Filtered videos based on selectedTag
  const filteredVideos = videos.filter(video => {
    if (!selectedTag || selectedTag === 'Top Videos' || selectedTag === 'All') {
      return true;
    }
    const cleanSelected = selectedTag.toLowerCase().trim();
    const cleanClientTag = (video.clientTag || '').toLowerCase().trim();
    const cleanClientName = (video.clientName || '').toLowerCase().trim();
    const cleanCategory = (video.category || '').toLowerCase().trim();

    // Direct exact matches
    if (cleanClientTag === cleanSelected || cleanClientName === cleanSelected) {
      return true;
    }

    // Substring matches between clientTag/clientName and selected tag
    if (cleanClientTag && (cleanClientTag.includes(cleanSelected) || cleanSelected.includes(cleanClientTag))) {
      return true;
    }
    if (cleanClientName && (cleanClientName.includes(cleanSelected) || cleanSelected.includes(cleanClientName))) {
      return true;
    }

    return cleanCategory === cleanSelected;
  });

  const handleSaveVideo = (newVideo: VideoProject) => {
    if (onAddVideo) {
      onAddVideo(newVideo);
    }
  };

  const confirmDelete = () => {
    if (deletingVideo && onDeleteVideo) {
      onDeleteVideo(deletingVideo.id);
      setDeletingVideo(null);
    }
  };

  const confirmReset = () => {
    if (onResetVideos) {
      onResetVideos();
    }
    if (onResetCreators) {
      onResetCreators();
    }
    setShowResetConfirm(false);
  };

  return (
    <section id="work" className="py-16 md:py-24 px-4 bg-grid-notebook overflow-hidden">
      <div className="max-w-7xl mx-auto text-center">
        
        {/* Pixel Header WORK */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-4"
        >
          <span className="font-pixel text-xs md:text-sm tracking-[0.3em] text-[#ad3538] uppercase bg-[#ad3538]/10 px-4 py-1.5 rounded border border-[#ad3538]/20 inline-block">
            WORK
          </span>
        </motion.div>

        {/* Title */}
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="font-fredoka text-4xl sm:text-6xl md:text-7xl font-bold text-[#ad3538] tracking-tight mb-2"
        >
          <EditableText
            id="portfolio_main_title"
            defaultText="my portfolio"
            isOwnerMode={isOwnerMode}
          />
        </motion.h2>

        {/* Subtitle */}
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-fredoka text-lg md:text-xl text-[#ad3538]/90 max-w-3xl mx-auto mb-8 font-medium"
        >
          <EditableText
            id="portfolio_subtitle"
            defaultText="i've spent the past five years working professionally from gaming to reactions, both short form and long form!"
            isOwnerMode={isOwnerMode}
            multiline={true}
          />
        </motion.p>

        {/* OWNER MODE CONTROLS / BANNER */}
        {isOwnerMode ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-wrap items-center justify-between gap-4 bg-[#ad3538]/10 border-2 border-[#ad3538] rounded-2xl p-4 mb-10 max-w-5xl mx-auto shadow-sm text-left"
          >
            <div className="flex items-center gap-3">
              <span className="font-pixel text-xs bg-[#ad3538] text-yellow-300 px-3 py-1.5 rounded uppercase tracking-wider shadow-inner flex-shrink-0">
                🔑 Owner Mode Active
              </span>
              <p className="font-fredoka text-sm text-[#331415] font-semibold hidden sm:block">
                Delete any selective video or creator pill (✕), or click 📸 to change PFPs.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5">
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="font-fredoka text-sm font-bold bg-[#ad3538] hover:bg-[#872124] text-white px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5 hover:scale-105"
              >
                <span>🎬</span>
                <span>+ Add Video</span>
              </button>
              <button
                onClick={() => setIsAddCreatorModalOpen(true)}
                className="font-fredoka text-sm font-bold bg-[#ad3538] hover:bg-[#872124] text-white px-4 py-2.5 rounded-xl shadow-md transition-all cursor-pointer flex items-center gap-1.5 hover:scale-105"
              >
                <span>👤</span>
                <span>+ Add Creator</span>
              </button>
              {(onResetVideos || onResetCreators) && (
                <button
                  onClick={() => setShowResetConfirm(true)}
                  title="Reset to default video & creator lists"
                  className="font-fredoka text-xs font-semibold bg-white hover:bg-neutral-100 text-[#331415] border border-[#ad3538]/30 px-3 py-2.5 rounded-xl transition-colors cursor-pointer"
                >
                  🔄 Reset All
                </button>
              )}
            </div>
          </motion.div>
        ) : (
          <div className="mb-6 flex justify-center">
            <button
              onClick={onToggleOwnerMode}
              className="font-fredoka text-xs font-bold text-[#ad3538]/70 hover:text-[#ad3538] bg-white/80 hover:bg-white border border-[#ad3538]/20 px-3.5 py-1.5 rounded-full shadow-sm transition-all cursor-pointer flex items-center gap-1.5"
            >
              <span>🔑</span>
              <span>Enable Owner Mode (Add / Delete Selective Items)</span>
            </button>
          </div>
        )}

        {/* Filter Pills with Creator Avatars & Interactive PFP Replacement */}
        <div className="mb-12 space-y-2">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex flex-wrap items-center justify-center gap-2.5 sm:gap-3 max-w-6xl mx-auto"
          >
            {filterPills.map((pill) => {
              const cleanSelected = selectedTag.toLowerCase().trim();
              const isTagMatch = pill.tag.toLowerCase().trim() === cleanSelected;
              const isNameMatch = (pill.name || '').toLowerCase().trim() === cleanSelected;
              const isActive = isTagMatch || isNameMatch;

              return (
                <div key={pill.tag} className="relative group/pill flex items-center">
                  <motion.button
                    type="button"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 pl-2 ${
                      isOwnerMode && pill.tag !== 'Top Videos' ? 'pr-2' : 'pr-4'
                    } py-2 rounded-full border transition-all cursor-pointer font-fredoka text-sm md:text-base font-semibold ${
                      isActive
                        ? 'bg-[#ad3538] text-white border-[#ad3538] shadow-md scale-105'
                        : 'bg-white/80 hover:bg-white text-[#ad3538] border-[#ad3538]/30 hover:border-[#ad3538]'
                    }`}
                    onClick={() => onSelectTag(pill.tag)}
                  >
                    {/* Interactive PFP Circle */}
                    <div
                      onClick={(e) => {
                        if (isOwnerMode) {
                          e.stopPropagation();
                          setEditingPill({
                            tag: pill.tag,
                            label: pill.label,
                            currentAvatar: pill.effectiveAvatar,
                            defaultAvatar: pill.avatar,
                          });
                        }
                      }}
                      title={isOwnerMode ? `Click to replace ${pill.label}'s PFP photo (Owner Mode)` : pill.label}
                      className={`relative w-7 h-7 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#ad3538]/40 shadow-inner bg-neutral-200 transition-transform ${
                        isOwnerMode ? 'cursor-pointer hover:border-[#ad3538] hover:scale-110 group/avatar' : ''
                      }`}
                    >
                      <img
                        src={pill.effectiveAvatar}
                        alt={pill.label}
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${encodeURIComponent(pill.label)}&background=ad3538&color=fff&bold=true`;
                        }}
                      />
                      {/* Hover Camera Icon Overlay - Only in Owner Mode */}
                      {isOwnerMode && (
                        <div className="absolute inset-0 bg-black/50 opacity-0 group-hover/avatar:opacity-100 flex items-center justify-center text-[10px] text-white font-bold transition-opacity">
                          📸
                        </div>
                      )}
                    </div>

                    {/* Creator Label */}
                    <span className="truncate max-w-[160px] select-none">
                      {pill.label}
                    </span>

                    {/* Edit PFP/Name Icon in Owner Mode */}
                    {isOwnerMode && (
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingPill({
                            tag: pill.tag,
                            label: pill.label,
                            currentAvatar: pill.effectiveAvatar,
                            defaultAvatar: pill.avatar,
                          });
                        }}
                        title={`Edit ${pill.label} PFP`}
                        className="text-xs opacity-70 hover:opacity-100 transition-opacity p-0.5 hover:bg-black/10 rounded"
                      >
                        ✏️
                      </span>
                    )}

                    {/* Delete Creator Button in Owner Mode */}
                    {isOwnerMode && pill.tag !== 'Top Videos' && (
                      <span
                        onClick={(e) => {
                          e.stopPropagation();
                          if (onDeleteCreator) {
                            onDeleteCreator(pill.tag);
                          }
                        }}
                        title={`Delete ${pill.label} filter pill`}
                        className="ml-1 w-5 h-5 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center font-bold text-[10px] shadow transition-transform hover:scale-110 cursor-pointer border border-white flex-shrink-0"
                      >
                        ✕
                      </span>
                    )}
                  </motion.button>
                </div>
              );
            })}
          </motion.div>
          {isOwnerMode ? (
            <p className="text-[11px] font-bold text-[#ad3538]/70 font-fredoka flex items-center justify-center gap-1">
              <span>🔒 Owner Mode Active:</span>
              <span>Click ✕ on any creator pill or video card to delete it selective. Click 📸 to change PFPs.</span>
            </p>
          ) : (
            <p className="text-[11px] font-bold text-[#331415]/50 font-fredoka flex items-center justify-center gap-1">
              <span>🔒 PFPs & List locked</span>
            </p>
          )}
        </div>

        {/* Video Projects Grid with AnimatePresence */}
        {filteredVideos.length === 0 ? (
          <div className="py-12 px-6 bg-white/90 border-2 border-dashed border-[#ad3538]/30 rounded-3xl text-center max-w-md mx-auto shadow-sm">
            <div className="text-4xl mb-3">🎬</div>
            <h3 className="font-fredoka text-xl font-bold text-[#ad3538] mb-1">
              No videos listed for {selectedTag}
            </h3>
            <p className="font-fredoka text-sm text-[#331415]/70 mb-5">
              Explore featured videos or add a custom video for this creator using Owner Mode!
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                onClick={() => onSelectTag('Top Videos')}
                className="font-fredoka text-xs font-bold bg-[#ad3538] text-white px-4 py-2 rounded-xl shadow hover:bg-[#872124] transition-colors cursor-pointer"
              >
                View Top Videos
              </button>
              <button
                onClick={() => setIsAddModalOpen(true)}
                className="font-fredoka text-xs font-bold bg-white text-[#ad3538] border border-[#ad3538] px-4 py-2 rounded-xl hover:bg-neutral-50 transition-colors cursor-pointer"
              >
                + Add Video
              </button>
            </div>
          </div>
        ) : (
          <motion.div layout className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 text-left">
            <AnimatePresence mode="popLayout">
              {filteredVideos.map((video, idx) => (
                <motion.div
                  key={video.id}
                  layout
                  initial={{ opacity: 0, y: 30, scale: 0.95 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.85, transition: { duration: 0.2 } }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  whileHover={{ y: -6 }}
                  onClick={() => onOpenVideoModal(video)}
                  className="group relative bg-white rounded-2xl border border-[#ad3538]/20 hover:border-[#ad3538] overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col"
                >
                  {/* Owner Mode Video Controls (Edit & Delete) */}
                  {isOwnerMode && (
                    <div className="absolute top-3 right-3 flex items-center gap-1.5 z-30">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          setEditingVideoModal(video);
                        }}
                        title="Edit Video Link & Thumbnail PNG"
                        className="w-9 h-9 rounded-full bg-[#ad3538] hover:bg-[#872124] text-white flex items-center justify-center font-bold text-xs shadow-xl transition-transform hover:scale-110 cursor-pointer border-2 border-white"
                      >
                        ✏️
                      </button>
                      {onDeleteVideo && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            setDeletingVideo(video);
                          }}
                          title="Delete Video"
                          className="w-9 h-9 rounded-full bg-red-600 hover:bg-red-700 text-white flex items-center justify-center font-bold text-xs shadow-xl transition-transform hover:scale-110 cursor-pointer border-2 border-white"
                        >
                          🗑️
                        </button>
                      )}
                    </div>
                  )}

                  {/* Thumbnail Container */}
                  <div className="relative aspect-video overflow-hidden bg-neutral-900">
                    <img
                      src={video.thumbnail}
                      alt={video.title}
                      className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500 ease-out"
                      onError={(e) => {
                        (e.target as HTMLImageElement).src = `https://img.youtube.com/vi/${video.youtubeId}/hqdefault.jpg`;
                      }}
                    />
                    <div className="absolute inset-0 bg-black/30 group-hover:bg-black/10 transition-colors flex items-center justify-center">
                      <motion.div 
                        whileHover={{ scale: 1.15 }}
                        className="w-12 h-12 rounded-full bg-[#ad3538] text-white flex items-center justify-center shadow-lg transition-transform"
                      >
                        <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6 translate-x-0.5">
                          <path d="M8 5v14l11-7z" />
                        </svg>
                      </motion.div>
                    </div>

                    {/* View count tag top left */}
                    <div className="absolute top-3 left-3 bg-[#ad3538] text-white font-fredoka text-xs font-bold px-3 py-1 rounded-full shadow-md">
                      🔥 {video.views}
                    </div>

                    {/* Duration bottom right */}
                    <div className="absolute bottom-3 right-3 bg-black/80 text-white font-mono text-xs px-2 py-1 rounded border border-white/20">
                      {video.duration}
                    </div>
                  </div>

                  {/* Card Body */}
                  <div className="p-5 flex flex-col justify-between flex-1 bg-white">
                    <div>
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-fredoka text-xs font-bold text-[#ad3538] bg-[#ad3538]/10 px-2.5 py-1 rounded-lg">
                          {video.clientName}
                        </span>
                        <span className="font-pixel text-[10px] text-[#ad3538]/70">
                          {video.category}
                        </span>
                      </div>

                      <h3 className="font-fredoka text-lg font-bold text-[#331415] group-hover:text-[#ad3538] line-clamp-2 leading-snug transition-colors">
                        {video.title}
                      </h3>
                    </div>

                    <div className="mt-4 pt-3 border-t border-gray-100 flex items-center justify-between text-xs text-[#ad3538]/80 font-fredoka">
                      <span>Released {video.releaseYear}</span>
                      <span className="font-bold underline text-[#ad3538] group-hover:translate-x-1 transition-transform inline-block">Watch Edit →</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}

      </div>

      {/* Add Video Modal */}
      <AddVideoModal
        isOpen={isAddModalOpen}
        onClose={() => setIsAddModalOpen(false)}
        onAddVideo={handleSaveVideo}
        selectedTag={selectedTag}
        clients={activeClients}
        onAddCreator={onAddCreator}
      />

      {/* Add Creator Modal */}
      <AddCreatorModal
        isOpen={isAddCreatorModalOpen}
        onClose={() => setIsAddCreatorModalOpen(false)}
        onAddCreator={(creator) => {
          if (onAddCreator) {
            onAddCreator(creator);
          }
        }}
      />

      {/* Delete Confirmation Modal */}
      <AnimatePresence>
        {deletingVideo && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setDeletingVideo(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#fbf8ee] text-[#331415] border-4 border-[#ad3538] rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 font-fredoka"
            >
              <div className="flex items-center gap-3 text-[#ad3538]">
                <span className="text-3xl">🗑️</span>
                <h3 className="text-xl font-bold">Delete Video Project?</h3>
              </div>
              <p className="text-sm text-[#331415]/90 leading-relaxed">
                Are you sure you want to delete <strong>"{deletingVideo.title}"</strong> from your portfolio? This item will be permanently removed.
              </p>
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#ad3538]/20">
                <button
                  onClick={() => setDeletingVideo(null)}
                  className="px-4 py-2 rounded-xl bg-neutral-200 hover:bg-neutral-300 font-bold text-sm text-neutral-800 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmDelete}
                  className="px-5 py-2 rounded-xl bg-red-600 hover:bg-red-700 font-bold text-sm text-white shadow-md transition-colors cursor-pointer"
                >
                  Yes, Delete Video
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Reset Confirmation Modal */}
      <AnimatePresence>
        {showResetConfirm && (
          <div
            className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
            onClick={() => setShowResetConfirm(false)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 10 }}
              onClick={(e) => e.stopPropagation()}
              className="bg-[#fbf8ee] text-[#331415] border-4 border-[#ad3538] rounded-3xl p-6 max-w-md w-full shadow-2xl space-y-4 font-fredoka"
            >
              <div className="flex items-center gap-3 text-[#ad3538]">
                <span className="text-3xl">🔄</span>
                <h3 className="text-xl font-bold">Reset Portfolio Videos?</h3>
              </div>
              <p className="text-sm text-[#331415]/90 leading-relaxed">
                This will reset your video list back to the original default projects.
              </p>
              <div className="flex items-center justify-end gap-3 pt-3 border-t border-[#ad3538]/20">
                <button
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 rounded-xl bg-neutral-200 hover:bg-neutral-300 font-bold text-sm text-neutral-800 transition-colors cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  onClick={confirmReset}
                  className="px-5 py-2 rounded-xl bg-[#ad3538] hover:bg-[#872124] font-bold text-sm text-white shadow-md transition-colors cursor-pointer"
                >
                  Reset List
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Edit Creator PFP Avatar Modal */}
      {editingPill && (
        <EditAvatarModal
          isOpen={!!editingPill}
          onClose={() => setEditingPill(null)}
          pillTag={editingPill.tag}
          pillLabel={editingPill.label}
          currentAvatar={editingPill.currentAvatar}
          defaultAvatar={editingPill.defaultAvatar}
          onSaveAvatar={(tag, newUrl) => {
            if (onSaveAvatar) onSaveAvatar(tag, newUrl);
            setEditingPill(null);
          }}
          onResetAvatar={(tag) => {
            if (onResetAvatar) onResetAvatar(tag);
            setEditingPill(null);
          }}
        />
      )}

      {/* Edit Video Modal for Owner Mode */}
      {editingVideoModal && (
        <EditVideoModal
          isOpen={!!editingVideoModal}
          onClose={() => setEditingVideoModal(null)}
          video={editingVideoModal}
          onSave={(updatedVideo) => {
            if (onUpdateVideo) onUpdateVideo(updatedVideo);
            setEditingVideoModal(null);
          }}
        />
      )}
    </section>
  );
};
