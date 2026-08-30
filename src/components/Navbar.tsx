import React, { useState } from 'react';
import { Sparkles, Volume2, VolumeX, ShieldCheck, Feather, Heart, Menu, X, ExternalLink } from 'lucide-react';
import { playSparkleChime } from '../utils/audio';

interface NavbarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  soundEnabled: boolean;
  setSoundEnabled: (enabled: boolean) => void;
  sparklesActive: boolean;
  setSparklesActive: (active: boolean) => void;
  isCreatorMode: boolean;
  setIsCreatorMode: (mode: boolean) => void;
  totalLikes: number;
  isSyncing?: boolean;
}

export const Navbar: React.FC<NavbarProps> = ({
  activeTab,
  setActiveTab,
  soundEnabled,
  setSoundEnabled,
  sparklesActive,
  setSparklesActive,
  isCreatorMode,
  setIsCreatorMode,
  totalLikes,
  isSyncing = false
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [pinModalOpen, setPinModalOpen] = useState(false);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');

  const navItems = [
    { id: 'home', label: 'Trang Chủ', icon: '✦' },
    { id: 'passport', label: 'Passport', icon: '🧭' },
    { id: 'goosegame', label: 'Khu Trò Chơi & Ngỗng Quán', icon: '🎮' },
    { id: 'characters', label: 'Characters', icon: '🥀' },
    { id: 'openworlds', label: 'Open World', icon: '🌌' },
    { id: 'feedbacks', label: 'Comment • Feedback', icon: '💬' },
    { id: 'gallery', label: 'Khu Ảnh', icon: '🖼️' },
    { id: 'projects', label: 'Kho Dự Án', icon: '📜' },
    { id: 'commission', label: 'Donate & Comms', icon: '🍵' },
  ];


  const handleNavClick = (tabId: string) => {
    setActiveTab(tabId);
    setMobileMenuOpen(false);

    if (tabId === 'home') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const targetElement =
      document.getElementById(`section-${tabId}`) ||
      document.getElementById(`${tabId}-section`) ||
      document.getElementById(tabId);

    if (targetElement) {
      const yOffset = -70; // 70px offset so content is not blocked by sticky navbar
      const y = targetElement.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  const handleCreatorToggle = () => {
    if (isCreatorMode) {
      setIsCreatorMode(false);
    } else {
      setPinModalOpen(true);
      setPinInput('');
      setPinError('');
    }
  };

  const handleVerifyPin = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanPin = pinInput.trim();
    // Authorized PINs for Creator Mộng Tàn: 1304, 2708, mongtan
    if (cleanPin === '1304' || cleanPin === '2708' || cleanPin === 'mongtan') {
      setIsCreatorMode(true);
      setPinModalOpen(false);
      setPinInput('');
      setPinError('');
      if (soundEnabled) playSparkleChime(true);
    } else {
      setPinError('Mã PIN không chính xác. Vui lòng nhập mật khẩu tác giả Mộng Tàn.');
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#050505]/92 backdrop-blur-md border-b border-[rgba(204,0,0,0.25)] shadow-lg shadow-black/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          
          {/* Logo & Title */}
          <button
            id="nav-logo-btn"
            onClick={() => {
              setActiveTab('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus:outline-none"
          >
            <div className="relative flex items-center justify-center w-10 h-10 rounded-lg bg-gradient-to-br from-[#2a0404] to-[#0a0202] border border-[rgba(204,0,0,0.5)] group-hover:border-[#cc0000] transition-all duration-300 shadow-[0_0_15px_rgba(204,0,0,0.4)]">
              <span className="font-chinese text-[#cc0000] text-lg font-black group-hover:scale-110 transition-transform">残</span>
              <span className="absolute -bottom-1 -right-1 text-[10px] text-red-300">✦</span>
            </div>
            <div className="flex flex-col">
              <div className="flex items-center gap-1.5">
                <span className="font-serif-dream text-xl font-bold tracking-wider text-[#cc0000] text-glow group-hover:text-red-400 transition-colors">
                  MỘNG TÀN
                </span>
                <span className="text-xs text-red-600/80 font-chinese">「 残梦 」</span>
              </div>
              <span className="text-[10px] font-sans text-red-400/70 tracking-widest uppercase">
                Residues of a Dream
              </span>
            </div>
          </button>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1">
            {navItems.map((item) => {
              const isActive = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  id={`nav-tab-${item.id}`}
                  onClick={() => handleNavClick(item.id)}
                  className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all duration-200 flex items-center gap-1.5 cursor-pointer ${
                    isActive
                      ? 'bg-red-950/70 text-red-200 border border-[rgba(204,0,0,0.6)] shadow-[0_0_14px_rgba(204,0,0,0.4)]'
                      : 'text-red-300/70 hover:text-red-100 hover:bg-red-950/40 border border-transparent'
                  }`}
                >
                  <span className="text-sm">{item.icon}</span>
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>

          {/* Right Action Tools */}
          <div className="flex items-center gap-2">
            {/* Live sync indicator */}
            <div
              className="hidden md:flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#120406] border border-[rgba(204,0,0,0.3)] text-[10px] text-red-300/80"
              title="Dữ liệu tự động đồng bộ thời gian thực cho tất cả người xem trên mọi link và thiết bị"
            >
              <span className={`w-1.5 h-1.5 rounded-full ${isSyncing ? 'bg-amber-400 animate-ping' : 'bg-emerald-500 animate-pulse'}`} />
              <span className="font-mono">{isSyncing ? 'Đang đồng bộ...' : 'Trực Tuyến ✦'}</span>
            </div>

            {/* Total likes heart badge */}
            <div className="hidden sm:flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#120507] border border-[rgba(204,0,0,0.3)] text-red-400 text-xs">
              <Heart className="w-3.5 h-3.5 fill-[#cc0000] text-[#cc0000] animate-pulse" />
              <span className="font-semibold text-red-300">{totalLikes}</span>
            </div>

            {/* Sparkle effect toggle */}
            <button
              id="btn-toggle-sparkles"
              onClick={() => {
                setSparklesActive(!sparklesActive);
                if (!sparklesActive) playSparkleChime(soundEnabled);
              }}
              title={sparklesActive ? "Tắt hiệu ứng bling bling" : "Bật hiệu ứng bling bling"}
              className={`p-2 rounded-full border transition-all duration-200 cursor-pointer ${
                sparklesActive
                  ? 'bg-red-950/70 border-[rgba(204,0,0,0.6)] text-amber-300 shadow-[0_0_12px_rgba(245,158,11,0.4)]'
                  : 'bg-black/60 border-[rgba(204,0,0,0.2)] text-red-400/50 hover:text-red-300'
              }`}
            >
              <Sparkles className="w-4 h-4" />
            </button>

            {/* Sound Quạt Quạt toggle */}
            <button
              id="btn-toggle-sound"
              onClick={() => setSoundEnabled(!soundEnabled)}
              title={soundEnabled ? "Tắt âm thanh ngỗng kêu quạt quạt" : "Bật âm thanh ngỗng kêu quạt quạt"}
              className={`p-2 rounded-full border transition-all duration-200 cursor-pointer ${
                soundEnabled
                  ? 'bg-red-950/70 border-[rgba(204,0,0,0.6)] text-red-200 shadow-[0_0_10px_rgba(204,0,0,0.3)]'
                  : 'bg-black/60 border-[rgba(204,0,0,0.2)] text-red-400/40 hover:text-red-300'
              }`}
            >
              {soundEnabled ? <Volume2 className="w-4 h-4 text-red-400" /> : <VolumeX className="w-4 h-4" />}
            </button>

            {/* Creator Mode switch */}
            <button
              id="btn-creator-mode"
              onClick={handleCreatorToggle}
              className={`px-2.5 py-1.5 rounded-lg text-xs font-medium border flex items-center gap-1.5 transition-all cursor-pointer ${
                isCreatorMode
                  ? 'bg-emerald-950/80 border-emerald-500 text-emerald-300 shadow-[0_0_12px_rgba(16,185,129,0.35)]'
                  : 'bg-[#140507] border-[rgba(204,0,0,0.35)] text-red-300/85 hover:border-[rgba(204,0,0,0.7)] hover:text-red-100 hover:shadow-[0_0_10px_rgba(204,0,0,0.25)]'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span className="hidden md:inline">
                {isCreatorMode ? 'Chế Độ Tác Giả: BẬT' : 'Quản Lý Nội Dung'}
              </span>
              <span className="md:hidden">
                {isCreatorMode ? 'Tác Giả' : 'Sửa'}
              </span>
            </button>

            {/* Mobile menu toggle */}
            <button
              id="btn-mobile-menu"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-lg bg-[#140507] border border-[rgba(204,0,0,0.35)] text-red-300"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile menu dropdown */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#080204] border-b border-[rgba(204,0,0,0.35)] px-4 py-3 space-y-1 animate-fadeIn">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.id)}
                className={`w-full flex items-center gap-2.5 px-3 py-2 rounded-lg text-sm font-medium cursor-pointer ${
                  activeTab === item.id
                    ? 'bg-red-950/60 text-red-100 border border-[rgba(204,0,0,0.5)]'
                    : 'text-red-300/80 hover:bg-red-950/30'
                }`}
              >
                <span>{item.icon}</span>
                <span>{item.label}</span>
              </button>
            ))}
          </div>
        )}
      </header>

      {/* Creator Unlock PIN Modal */}
      {pinModalOpen && (
        <div className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-in fade-in duration-200">
          <div className="w-full max-w-sm bg-[#0e080b] border border-rose-800/80 rounded-2xl p-6 shadow-[0_0_50px_rgba(225,29,72,0.4)]">
            <div className="flex justify-between items-center mb-4">
              <div className="flex items-center gap-2 text-rose-400">
                <Feather className="w-5 h-5 text-rose-500" />
                <h3 className="font-serif-dream text-lg font-bold text-rose-300">
                  Mở Khóa Chế Độ Tác Giả
                </h3>
              </div>
              <button
                onClick={() => setPinModalOpen(false)}
                className="p-1.5 rounded-full bg-rose-950/80 text-rose-300 hover:text-white border border-rose-800/60 cursor-pointer"
                title="Đóng"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <p className="text-xs text-rose-300/70 mb-4 leading-relaxed">
              Chào Mộng Tàn! Vui lòng nhập mã PIN tác giả để kích hoạt quyền quản trị thêm, sửa, xóa Character, Open World, Passport, Dự Án và Kho Ảnh.
            </p>

            <form onSubmit={handleVerifyPin} className="space-y-4">
              <div>
                <input
                  type="password"
                  placeholder="Nhập mã PIN tác giả..."
                  value={pinInput}
                  onChange={(e) => setPinInput(e.target.value)}
                  className="w-full px-3 py-2.5 rounded-lg bg-black/80 border border-rose-900 text-rose-100 placeholder-rose-700 text-sm focus:outline-none focus:border-rose-500 focus:ring-1 focus:ring-rose-500"
                  autoFocus
                />
                {pinError && (
                  <p className="text-xs text-rose-400 mt-1.5">{pinError}</p>
                )}
              </div>

              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => {
                    setPinModalOpen(false);
                    setPinInput('');
                    setPinError('');
                  }}
                  className="flex-1 py-2 rounded-lg bg-rose-950/40 text-rose-300 text-xs font-medium hover:bg-rose-950 border border-rose-900/60 cursor-pointer"
                >
                  Hủy
                </button>
                <button
                  type="submit"
                  className="flex-1 py-2 rounded-lg bg-gradient-to-r from-rose-700 to-red-600 text-white text-xs font-semibold hover:from-rose-600 hover:to-red-500 shadow-md shadow-rose-950 cursor-pointer"
                >
                  Xác Nhận PIN ✦
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
