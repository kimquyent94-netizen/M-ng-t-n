import React, { useState } from 'react';
import { MessageSquare, Heart, ExternalLink, Copy, Check, Send, Plus, Trash2, Edit3, Sparkles, Star } from 'lucide-react';
import { FeedbackItem, CharacterItem, OpenWorldItem } from '../types';
import { playHeartPop, playSparkleChime } from '../utils/audio';

interface FeedbackSectionProps {
  feedbacks: FeedbackItem[];
  feedbackMainUrl: string;
  characters: CharacterItem[];
  openWorlds: OpenWorldItem[];
  onLikeFeedback: (id: string) => void;
  likedFeedbackIds: string[];
  soundEnabled: boolean;
  isCreatorMode: boolean;
  onAddFeedback: (feedback: Omit<FeedbackItem, 'id' | 'likes' | 'createdAt'>) => void;
  onDeleteFeedback: (id: string) => void;
  onUpdateFeedbackUrl: (url: string) => void;
}

export const FeedbackSection: React.FC<FeedbackSectionProps> = ({
  feedbacks,
  feedbackMainUrl,
  characters,
  openWorlds,
  onLikeFeedback,
  likedFeedbackIds,
  soundEnabled,
  isCreatorMode,
  onAddFeedback,
  onDeleteFeedback,
  onUpdateFeedbackUrl,
}) => {
  const [copiedLink, setCopiedLink] = useState(false);
  const [editingUrl, setEditingUrl] = useState(false);
  const [urlInput, setUrlInput] = useState(feedbackMainUrl);

  React.useEffect(() => {
    setUrlInput(feedbackMainUrl);
  }, [feedbackMainUrl]);

  // New feedback form state
  const [showSubmitModal, setShowSubmitModal] = useState(false);
  const [userName, setUserName] = useState('');
  const [targetName, setTargetName] = useState('');
  const [avatarIcon, setAvatarIcon] = useState('🦊');
  const [content, setContent] = useState('');
  const [userLink, setUserLink] = useState('');
  const [rating, setRating] = useState(5);

  const cuteAvatars = ['🦊', '🌸', '🦆', '🍷', '🌙', '🪶', '🗡️', '🍵', '🍓', '🐈', '👑', '🕊️'];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(feedbackMainUrl || window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handleSaveUrl = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdateFeedbackUrl(urlInput.trim());
    setEditingUrl(false);
  };

  const handleLike = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    onLikeFeedback(id);
    playHeartPop(soundEnabled);
  };

  const handleSubmitNewFeedback = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !content.trim()) return;

    onAddFeedback({
      userName: userName.trim(),
      targetName: targetName.trim() || 'Vũ trụ Mộng Tàn',
      avatarIcon,
      content: content.trim(),
      rating,
      userLink: userLink.trim() || undefined,
    });

    playSparkleChime(soundEnabled);
    setShowSubmitModal(false);
    setUserName('');
    setContent('');
    setUserLink('');
  };

  return (
    <section id="section-feedbacks" className="relative w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 border-b border-[rgba(204,0,0,0.25)] pb-4">
        <div>
          <div className="flex items-center gap-2 text-red-500 font-serif-dream text-xs tracking-widest uppercase">
            <span>✦ READER OPINIONS & REVIEWS</span>
            <span>·</span>
            <span>FEEDBACK</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-serif-dream font-black text-[#cc0000] text-glow mt-1 flex items-center gap-3">
            <span>Comment • Feedback</span>
            <span className="font-chinese text-2xl text-red-600">「 评价反馈 」</span>
          </h2>
          <p className="text-xs sm:text-sm text-red-300/70 mt-1 max-w-xl">
            Cảm nhận và đóng góp của các bạn độc giả / roleplayer sau khi trải nghiệm nhân vật và thế giới của Mộng Tàn.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={() => setShowSubmitModal(true)}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer transition-transform hover:scale-105"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Viết Feedback Ngay</span>
          </button>
        </div>
      </div>

      {/* Pinned Top Feedback Link Banner (As explicitly requested by user) */}
      <div className="mb-8 rounded-2xl bg-gradient-to-r from-[#180407] via-[#080204] to-[#180407] border border-[rgba(204,0,0,0.4)] p-4 sm:p-5 shadow-[0_0_25px_rgba(204,0,0,0.25)]">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-left">
            <div className="p-2.5 rounded-xl bg-[#200508] border border-[rgba(204,0,0,0.6)] text-red-200">
              <MessageSquare className="w-5 h-5 text-[#cc0000] animate-pulse" />
            </div>
            <div>
              <span className="text-[10px] text-red-400 font-mono uppercase tracking-wider block">
                ✦ LINK GÓP Ý & ĐÓNG GÓP CHÍNH THỨC
              </span>
              <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow">
                Biểu Mẫu Gửi Feedback / Yêu Cầu Char Mới
              </h3>
              <p className="text-xs text-red-300/70 line-clamp-1">
                {feedbackMainUrl || 'https://docs.google.com/forms/mongtan-feedback'}
              </p>
            </div>
          </div>

          {/* Buttons to Open / Copy / Edit Link */}
          <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
            <a
              href={feedbackMainUrl || '#'}
              target="_blank"
              rel="noopener noreferrer"
              className="px-3 py-1.5 rounded-lg bg-[#cc0000] hover:bg-red-700 border border-red-500 text-white text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer shadow-sm"
            >
              <span>Mở Biểu Mẫu</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>

            <button
              onClick={handleCopyLink}
              className="px-3 py-1.5 rounded-lg bg-black/60 hover:bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-300 text-xs font-medium flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              {copiedLink ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedLink ? 'Đã chép' : 'Sao chép link'}</span>
            </button>

            {isCreatorMode && (
              <button
                onClick={() => {
                  setUrlInput(feedbackMainUrl);
                  setEditingUrl(!editingUrl);
                }}
                className="p-1.5 rounded-lg bg-[#180407] border border-[rgba(204,0,0,0.4)] text-red-300 text-xs hover:bg-red-950"
                title="Thay đổi link feedback"
              >
                <Edit3 className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Creator Edit URL Input Inline */}
        {editingUrl && isCreatorMode && (
          <form onSubmit={handleSaveUrl} className="mt-4 pt-3 border-t border-[rgba(204,0,0,0.3)] flex gap-2">
            <input
              type="url"
              placeholder="Dán link Google Forms hoặc link khảo sát mới..."
              value={urlInput}
              onChange={(e) => setUrlInput(e.target.value)}
              className="flex-1 px-3 py-1.5 rounded-lg bg-black border border-[rgba(204,0,0,0.4)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
            />
            <button
              type="submit"
              className="px-3 py-1.5 rounded-lg bg-[#cc0000] hover:bg-red-700 text-white text-xs font-semibold cursor-pointer"
            >
              Lưu Link
            </button>
          </form>
        )}
      </div>

      {/* Feedback Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {feedbacks.map((fb) => {
          const isLiked = likedFeedbackIds.includes(fb.id);

          return (
            <div
              key={fb.id}
              className="group relative rounded-2xl bg-[#0a0305] border border-[rgba(204,0,0,0.35)] hover:border-[#cc0000] p-4 sm:p-5 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 hover:shadow-[0_8px_25px_rgba(204,0,0,0.35)] backdrop-blur-sm"
            >
              <div>
                {/* User Header */}
                <div className="flex items-start justify-between gap-3 mb-3">
                  <div className="flex items-center gap-3">
                    {/* Cute Avatar Icon */}
                    <div className="w-10 h-10 rounded-full bg-[#180407] border border-[rgba(204,0,0,0.5)] flex items-center justify-center text-xl shadow-inner group-hover:scale-110 transition-transform">
                      <span>{fb.avatarIcon || '🦊'}</span>
                    </div>

                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-serif-dream text-sm font-bold text-red-200 group-hover:text-red-300">
                          {fb.userName}
                        </h4>
                        {fb.userLink && (
                          <a
                            href={fb.userLink}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-blue-950/80 border border-blue-600/60 text-blue-300 hover:text-white hover:bg-blue-900 text-[10px] font-mono transition-colors"
                            title="Mở link Facebook / Profile cá nhân"
                          >
                            <span>FB / Trang cá nhân</span>
                            <ExternalLink className="w-2.5 h-2.5" />
                          </a>
                        )}
                      </div>
                      <span className="text-[11px] px-2 py-0.5 rounded-full bg-black/60 border border-[rgba(204,0,0,0.3)] text-red-400 font-mono block mt-0.5 max-w-[160px] truncate">
                        @{fb.targetName}
                      </span>
                    </div>
                  </div>

                  {/* Rating Stars */}
                  <div className="flex items-center gap-0.5 text-amber-400">
                    {Array.from({ length: fb.rating || 5 }).map((_, i) => (
                      <Star key={i} className="w-3 h-3 fill-amber-400" />
                    ))}
                  </div>
                </div>

                {/* Content Box */}
                <div className="p-3 rounded-xl bg-[#060103]/80 border border-[rgba(204,0,0,0.25)] text-xs text-red-100/90 font-serif leading-relaxed italic">
                  “{fb.content}”
                </div>
              </div>

              {/* Card Footer: Date + Hearts */}
              <div className="mt-4 pt-3 border-t border-[rgba(204,0,0,0.25)] flex items-center justify-between text-xs">
                <span className="text-[10px] text-red-400/60 font-mono">{fb.createdAt}</span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={(e) => handleLike(e, fb.id)}
                    className={`flex items-center gap-1 px-2 py-1 rounded-full border text-xs transition-all cursor-pointer ${
                      isLiked
                        ? 'bg-[#cc0000] border-red-400 text-white shadow-[0_0_8px_#cc0000]'
                        : 'bg-black/50 border-[rgba(204,0,0,0.35)] text-red-400 hover:border-[#cc0000]'
                    }`}
                  >
                    <Heart className={`w-3 h-3 ${isLiked ? 'fill-white text-white' : ''}`} />
                    <span>{fb.likes}</span>
                  </button>

                  {isCreatorMode && (
                    <button
                      onClick={() => onDeleteFeedback(fb.id)}
                      className="p-1 rounded bg-red-950/60 hover:bg-red-900 text-red-400 border border-red-900 text-xs"
                      title="Xóa feedback này"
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

      {/* Submit New Feedback Modal */}
      {showSubmitModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm p-4">
          <div className="w-full max-w-md bg-[#0a0305] border border-[rgba(204,0,0,0.5)] rounded-2xl p-6 shadow-[0_0_40px_rgba(204,0,0,0.4)]">
            <div className="flex justify-between items-center mb-4">
              <h3 className="font-serif-dream text-lg font-bold text-red-300 flex items-center gap-2">
                <MessageSquare className="w-5 h-5 text-[#cc0000]" />
                <span>Gửi Cảm Nhận / Feedback</span>
              </h3>
              <button
                onClick={() => setShowSubmitModal(false)}
                className="text-red-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSubmitNewFeedback} className="space-y-4">
              <div>
                <label className="block text-xs text-red-300 font-medium mb-1">Tên của bạn / Biệt danh</label>
                <input
                  type="text"
                  required
                  placeholder="Ví dụ: Tiểu Mộng Du..."
                  value={userName}
                  onChange={(e) => setUserName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black border border-[rgba(204,0,0,0.4)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                />
              </div>

              <div>
                <label className="block text-xs text-red-300 font-medium mb-1">Dành cho Char hoặc Open World nào?</label>
                <input
                  type="text"
                  placeholder="Ví dụ: Dạ Quân Vô Ngân, Tàn Mộng Chi Cảnh, Tổng thể..."
                  value={targetName}
                  onChange={(e) => setTargetName(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black border border-[rgba(204,0,0,0.4)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                />
              </div>

              <div>
                <label className="block text-xs text-red-300 font-medium mb-1.5">Chọn Avatar icon đáng yêu</label>
                <div className="flex flex-wrap gap-2">
                  {cuteAvatars.map((icon) => (
                    <button
                      key={icon}
                      type="button"
                      onClick={() => setAvatarIcon(icon)}
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-base border transition-transform cursor-pointer ${
                        avatarIcon === icon
                          ? 'bg-[#cc0000] border-red-400 text-white scale-110 shadow-[0_0_10px_#cc0000]'
                          : 'bg-black border-[rgba(204,0,0,0.3)] hover:border-[rgba(204,0,0,0.6)]'
                      }`}
                    >
                      {icon}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs text-red-300 font-medium mb-1">
                  Link Facebook / Trang cá nhân của bạn <span className="text-red-400/60 font-normal">(Tùy chọn)</span>
                </label>
                <input
                  type="url"
                  placeholder="https://facebook.com/your.profile"
                  value={userLink}
                  onChange={(e) => setUserLink(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black border border-[rgba(204,0,0,0.4)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                />
              </div>

              <div>
                <label className="block text-xs text-red-300 font-medium mb-1">Nội dung cảm nhận / Góp ý</label>
                <textarea
                  required
                  rows={3}
                  placeholder="Chia sẻ trải nghiệm tương tác với bot của Mộng Tàn..."
                  value={content}
                  onChange={(e) => setContent(e.target.value)}
                  className="w-full px-3 py-2 rounded-lg bg-black border border-[rgba(204,0,0,0.4)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowSubmitModal(false)}
                  className="px-3.5 py-2 rounded-lg bg-[#180407] text-red-300 text-xs hover:bg-red-950 border border-[rgba(204,0,0,0.4)]"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 text-white text-xs font-semibold shadow-md cursor-pointer"
                >
                  Gửi Feedback ✦
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </section>
  );
};
