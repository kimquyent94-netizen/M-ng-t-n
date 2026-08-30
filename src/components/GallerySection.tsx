import React, { useState } from 'react';
import { Heart, Maximize2, Plus, Trash2, Edit3, Image as ImageIcon, Sparkles, X } from 'lucide-react';
import { GalleryItem } from '../types';
import { playHeartPop } from '../utils/audio';

interface GallerySectionProps {
  gallery: GalleryItem[];
  onLikeGalleryItem: (id: string) => void;
  likedGalleryIds: string[];
  soundEnabled: boolean;
  isCreatorMode: boolean;
  onAddNewGalleryItem: () => void;
  onDeleteGalleryItem: (id: string) => void;
}

export const GallerySection: React.FC<GallerySectionProps> = ({
  gallery,
  onLikeGalleryItem,
  likedGalleryIds,
  soundEnabled,
  isCreatorMode,
  onAddNewGalleryItem,
  onDeleteGalleryItem,
}) => {
  const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);

  const handleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onLikeGalleryItem(id);
    playHeartPop(soundEnabled);
  };

  return (
    <section id="section-gallery" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-[rgba(204,0,0,0.25)] pb-4">
        <div>
          <div className="flex items-center gap-2 text-red-500 font-serif-dream text-xs tracking-widest uppercase">
            <span>✦ VISUAL ARTWORK & TYPOGRAPHY</span>
            <span>·</span>
            <span>GALLERY</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-dream font-black text-[#cc0000] text-glow mt-1 flex items-center gap-3">
            <span>Khu Kho Ảnh & Poster</span>
            <span className="font-chinese text-2xl text-red-600">「 图像画廊 」</span>
          </h2>
          <p className="text-xs sm:text-sm text-red-300/70 mt-1 max-w-xl">
            Nơi trưng bày các ấn phẩm typography gothic, poster nhân vật và concept art thế giới mộng cảnh được Mộng Tàn thiết kế.
          </p>
        </div>

        {isCreatorMode && (
          <button
            onClick={onAddNewGalleryItem}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer transition-all hover:scale-105"
          >
            <Plus className="w-4 h-4" />
            <span>+ Đăng Ảnh Mới</span>
          </button>
        )}
      </div>

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {gallery.map((item) => {
          const isLiked = likedGalleryIds.includes(item.id);

          return (
            <div
              key={item.id}
              onClick={() => setSelectedItem(item)}
              className="group relative rounded-2xl bg-[#0a0305] border border-[rgba(204,0,0,0.35)] hover:border-[#cc0000] p-3.5 flex flex-col justify-between transition-all duration-400 hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(204,0,0,0.35)] cursor-pointer overflow-hidden backdrop-blur-sm"
            >
              <div>
                {/* Image Frame with zoom bounce */}
                <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-black border border-[rgba(204,0,0,0.2)] group-hover:border-[rgba(204,0,0,0.6)] transition-colors">
                  <img
                    src={item.image}
                    alt={item.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    onError={(e) => {
                      (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop';
                    }}
                  />

                  {/* Gradient */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-70 group-hover:opacity-40 transition-opacity" />

                  {/* Category Pill */}
                  <div className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded bg-black/80 backdrop-blur-md border border-[rgba(204,0,0,0.5)] text-[10px] font-bold text-red-300">
                    {item.category}
                  </div>

                  {/* Heart button */}
                  <button
                    onClick={(e) => handleLike(e, item.id)}
                    className={`absolute top-2.5 right-2.5 p-2 rounded-full backdrop-blur-md border transition-all duration-300 cursor-pointer ${
                      isLiked
                        ? 'bg-[#cc0000] border-red-400 text-white shadow-[0_0_12px_#cc0000] scale-110'
                        : 'bg-black/60 border-[rgba(204,0,0,0.4)] text-red-300 hover:text-white hover:bg-red-950/80 hover:scale-110'
                    }`}
                  >
                    <Heart className={`w-3.5 h-3.5 ${isLiked ? 'fill-white' : ''}`} />
                  </button>

                  {/* Quick Expand Icon */}
                  <div className="absolute bottom-2.5 right-2.5 p-1.5 rounded-full bg-black/60 border border-[rgba(204,0,0,0.35)] text-red-300 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Maximize2 className="w-3.5 h-3.5" />
                  </div>
                </div>

                {/* Info Text */}
                <div className="mt-3 text-left">
                  <h3 className="font-serif-dream text-base font-bold text-red-300 group-hover:text-red-200 text-glow line-clamp-1">
                    {item.title}
                  </h3>
                  <p className="text-xs text-red-200/70 font-sans line-clamp-2 mt-1 leading-relaxed">
                    {item.content}
                  </p>
                </div>
              </div>

              {/* Footer */}
              <div className="mt-3 pt-2.5 border-t border-[rgba(204,0,0,0.25)] flex items-center justify-between text-xs">
                <span className="text-[10px] text-red-400/60 font-mono">{item.createdAt}</span>

                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-1 text-red-400">
                    <Heart className={`w-3 h-3 ${isLiked ? 'fill-[#cc0000] text-[#cc0000]' : ''}`} />
                    <span>{item.likes}</span>
                  </div>

                  {isCreatorMode && (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        onDeleteGalleryItem(item.id);
                      }}
                      className="p-1 rounded bg-red-950/60 hover:bg-red-900 text-red-400 border border-red-900 text-xs"
                      title="Xóa ảnh này"
                    >
                      <Trash2 className="w-3 h-3" />
                    </button>
                  )}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* High-res Lightbox Modal */}
      {selectedItem && (
        <div 
          onClick={() => setSelectedItem(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-fadeIn"
        >
          <div 
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl bg-[#0a0305] border border-[rgba(204,0,0,0.5)] rounded-2xl overflow-hidden shadow-[0_0_50px_rgba(204,0,0,0.4)] max-h-[90vh] flex flex-col"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-4 border-b border-[rgba(204,0,0,0.25)] bg-black/40">
              <div>
                <span className="text-[10px] font-mono text-red-400 uppercase tracking-widest">{selectedItem.category}</span>
                <h3 className="font-serif-dream text-lg font-bold text-red-200">{selectedItem.title}</h3>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-1.5 rounded-full bg-[#180407] text-red-300 hover:text-white border border-[rgba(204,0,0,0.4)]"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Image display */}
            <div className="flex-1 bg-black flex items-center justify-center p-2 overflow-auto max-h-[60vh]">
              <img
                src={selectedItem.image}
                alt={selectedItem.title}
                className="max-h-full max-w-full object-contain rounded-lg shadow-2xl"
              />
            </div>

            {/* Description & Footer */}
            <div className="p-4 bg-[#070204] border-t border-[rgba(204,0,0,0.25)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
              <p className="text-xs text-red-100/90 font-serif leading-relaxed flex-1">
                {selectedItem.content}
              </p>

              <button
                onClick={(e) => handleLike(e, selectedItem.id)}
                className="px-3.5 py-1.5 rounded-full bg-[#200508] border border-[rgba(204,0,0,0.5)] text-red-200 text-xs font-semibold flex items-center gap-1.5 hover:bg-red-900 transition-colors cursor-pointer"
              >
                <Heart className={`w-3.5 h-3.5 ${likedGalleryIds.includes(selectedItem.id) ? 'fill-[#cc0000] text-[#cc0000]' : ''}`} />
                <span>Thả Tim ({selectedItem.likes})</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  );
};
