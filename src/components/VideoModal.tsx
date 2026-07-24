import React from 'react';
import { VideoProject } from '../types';
import { ShesOverItVideoPlayer } from './ShesOverItVideoPlayer';

interface VideoModalProps {
  video: VideoProject | null;
  onClose: () => void;
  onOpenContact: () => void;
}

export const VideoModal: React.FC<VideoModalProps> = ({ video, onClose, onOpenContact }) => {
  if (!video) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm animate-fade-in">
      <div 
        className="relative w-full max-w-4xl bg-[#fbf8ee] border-4 border-[#ad3538] rounded-3xl shadow-2xl overflow-hidden max-h-[90vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-[#ad3538] text-white p-4 px-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="font-pixel text-xs bg-[#872124] px-2.5 py-1 rounded text-yellow-300 border border-yellow-400/30">
              {video.category.toUpperCase()}
            </span>
            <span className="font-fredoka text-sm font-bold text-white/90">
              Client: {video.clientName}
            </span>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-black/20 hover:bg-black/40 text-white font-bold flex items-center justify-center transition-colors cursor-pointer text-xl"
          >
            ×
          </button>
        </div>

        {/* Video Player */}
        <div className="relative aspect-video bg-black w-full">
          {video.isCustomInteractive ? (
            <ShesOverItVideoPlayer autoPlay={true} />
          ) : (
            <iframe
              src={`https://www.youtube-nocookie.com/embed/${video.youtubeId}?autoplay=1`}
              title={video.title}
              className="w-full h-full border-0"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            ></iframe>
          )}
        </div>

        {/* Video Details */}
        <div className="p-6 overflow-y-auto space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#ad3538]/15 pb-3">
            <h2 className="font-fredoka text-2xl font-bold text-[#ad3538]">
              {video.title}
            </h2>
            <div className="flex items-center gap-3">
              <span className="font-fredoka text-sm font-bold bg-[#ad3538] text-white px-3 py-1 rounded-full shadow-sm">
                🔥 {video.views}
              </span>
              <span className="font-mono text-sm bg-neutral-200 text-neutral-800 px-2.5 py-1 rounded font-bold">
                {video.duration}
              </span>
            </div>
          </div>

          <div className="space-y-3">
            <div>
              <h3 className="font-fredoka text-sm font-bold text-[#ad3538] uppercase">Project Overview</h3>
              <p className="font-fredoka text-base text-[#331415]/90 leading-relaxed">
                {video.description}
              </p>
            </div>

            {video.editorNotes && (
              <div className="bg-[#ad3538]/5 border-l-4 border-[#ad3538] p-3.5 rounded-r-xl">
                <h4 className="font-pixel text-xs text-[#ad3538] uppercase mb-1">Editor Notes (Ash Oliver):</h4>
                <p className="font-fredoka text-sm text-[#331415] italic">
                  "{video.editorNotes}"
                </p>
              </div>
            )}
          </div>

          <div className="pt-4 flex items-center justify-between border-t border-[#ad3538]/15">
            <span className="font-fredoka text-xs text-[#ad3538]/70">
              Need edits for your YouTube channel?
            </span>
            <button
              onClick={() => {
                onClose();
                onOpenContact();
              }}
              className="font-fredoka text-sm font-bold bg-[#ad3538] hover:bg-[#872124] text-white px-5 py-2 rounded-xl transition-colors cursor-pointer"
            >
              Book Editing Slot →
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
