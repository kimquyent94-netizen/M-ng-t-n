import React, { useState, useEffect, useRef } from 'react';
import { AppData, CharacterItem, OpenWorldItem, GalleryItem, ProjectItem, FeedbackItem, CharacterPassport } from './types';
import { INITIAL_DATA } from './data/initialData';
import { Navbar } from './components/Navbar';
import { GooseParade } from './components/GooseParade';
import { ProfileSection } from './components/ProfileSection';
import { PassportSection } from './components/Passport/PassportSection';
import { ArcadeHub } from './components/Arcade/ArcadeHub';
import { CharacterSection } from './components/CharacterSection';
import { OpenWorldSection } from './components/OpenWorldSection';
import { FeedbackSection } from './components/FeedbackSection';
import { GallerySection } from './components/GallerySection';
import { ProjectVaultSection } from './components/ProjectVaultSection';
import { CommissionDonateSection } from './components/CommissionDonateSection';

import { DetailModal } from './components/DetailModal';
import { CreatorEditorModal } from './components/CreatorEditorModal';
import { CharacterAIChatModal } from './components/AI/CharacterAIChatModal';
import { Heart, Sparkles, Feather, ArrowUp, Trash2, AlertTriangle, RefreshCw, CheckCircle2 } from 'lucide-react';
import confetti from 'canvas-confetti';
import { playHeartPop } from './utils/audio';

import { mergeAppData } from './utils/dataMerge';

const STORAGE_KEY = 'mong_tan_residues_data_v1';
const STORAGE_TIME_KEY = 'mong_tan_residues_data_timestamp_v1';
const LIKES_KEY = 'mong_tan_user_likes_v1';

const getStoredTimestamp = (): number => {
  try {
    const t = localStorage.getItem(STORAGE_TIME_KEY);
    if (t) return Number(t) || 1;
  } catch {}
  return 1;
};

export default function App() {
  // App Data with local storage persistence & smart schema merging
  const [appData, setAppData] = useState<AppData>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (parsed && typeof parsed === 'object') {
          return mergeAppData(parsed, INITIAL_DATA);
        }
      }
    } catch {
      // Fallback
    }
    return INITIAL_DATA;
  });

  const appDataRef = useRef<AppData>(appData);
  appDataRef.current = appData;

  const lastModifiedRef = useRef<number>(getStoredTimestamp());

  // User likes tracking
  const [userLikes, setUserLikes] = useState<{
    chars: string[];
    ows: string[];
    feedbacks: string[];
    gallery: string[];
    author?: boolean;
  }>(() => {
    try {
      const saved = localStorage.getItem(LIKES_KEY);
      if (saved) return JSON.parse(saved);
    } catch {}
    return { chars: [], ows: [], feedbacks: [], gallery: [], author: false };
  });

  // Save to localStorage whenever data changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch {}
  }, [appData]);

  useEffect(() => {
    try {
      localStorage.setItem(LIKES_KEY, JSON.stringify(userLikes));
    } catch {}
  }, [userLikes]);

  // App UI states
  const [activeTab, setActiveTab] = useState('home');
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [sparklesActive, setSparklesActive] = useState(true);
  const [isCreatorMode, setIsCreatorMode] = useState(false);
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [isSyncing, setIsSyncing] = useState(false);
  const [lastSyncStatus, setLastSyncStatus] = useState<'synced' | 'saving' | 'error'>('synced');

  // Modals
  const [detailItem, setDetailItem] = useState<{
    item: CharacterItem | OpenWorldItem | null;
    type: 'char' | 'ow' | null;
  }>({ item: null, type: null });

  const [creatorModalOpen, setCreatorModalOpen] = useState(false);
  const [creatorInitialSection, setCreatorInitialSection] = useState<'char' | 'ow' | 'gallery' | 'project' | 'profile' | 'commission' | 'backup'>('char');
  const [editTargetItem, setEditTargetItem] = useState<{
    type: 'char' | 'ow' | 'gallery' | 'project';
    item: any;
  } | null>(null);

  // Character AI Chat & Divination Modal State
  const [aiChatModal, setAiChatModal] = useState<{
    isOpen: boolean;
    character: CharacterItem | null;
    mode?: 'chat' | 'commentary' | 'divination';
  }>({
    isOpen: false,
    character: null,
    mode: 'chat',
  });

  const handleOpenAIChat = (character: CharacterItem, mode: 'chat' | 'commentary' | 'divination' = 'chat') => {
    setAiChatModal({
      isOpen: true,
      character,
      mode,
    });
  };

  // Helper to update React state, localStorage cache, and sync across all devices via Server
  const updateAndSyncAppData = (updater: AppData | ((prev: AppData) => AppData)) => {
    const newTimestamp = Date.now();
    lastModifiedRef.current = newTimestamp;

    setAppData((prev) => {
      const nextData = typeof updater === 'function' ? updater(prev) : updater;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
        localStorage.setItem(STORAGE_TIME_KEY, String(newTimestamp));
      } catch {}

      setIsSyncing(true);
      setLastSyncStatus('saving');

      fetch('/api/data', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data: nextData, clientLastModified: newTimestamp }),
      })
        .then((res) => res.json())
        .then((json) => {
          setIsSyncing(false);
          if (json.success) {
            setLastSyncStatus('synced');
            if (json.lastModified) lastModifiedRef.current = Number(json.lastModified);
          } else {
            setLastSyncStatus('error');
          }
        })
        .catch((err) => {
          console.warn('Lỗi đồng bộ lên máy chủ:', err);
          setIsSyncing(false);
          setLastSyncStatus('error');
        });

      return nextData;
    });
  };

  // Live intelligent synchronization with server
  useEffect(() => {
    let isMounted = true;

    const performSync = async () => {
      if (creatorModalOpen) return;
      try {
        const clientTime = lastModifiedRef.current || Date.now();
        const res = await fetch('/api/sync', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            clientData: appDataRef.current,
            clientLastModified: clientTime,
          }),
        });

        if (res.ok) {
          const json = await res.json();
          if (json.success && isMounted) {
            if (json.action === 'client_updated' && json.data) {
              const merged = mergeAppData(json.data, appDataRef.current);
              setAppData(merged);
              lastModifiedRef.current = Number(json.lastModified) || Date.now();
              try {
                localStorage.setItem(STORAGE_KEY, JSON.stringify(merged));
                localStorage.setItem(STORAGE_TIME_KEY, String(lastModifiedRef.current));
              } catch {}
            } else if (json.action === 'server_updated' || json.action === 'in_sync') {
              if (json.lastModified) {
                lastModifiedRef.current = Number(json.lastModified);
                try {
                  localStorage.setItem(STORAGE_TIME_KEY, String(lastModifiedRef.current));
                } catch {}
              }
            }
            setLastSyncStatus('synced');
          }
        }
      } catch (err) {
        // Offline or restarting server
      }
    };

    // Initial sync on mount
    performSync();

    // Periodic heartbeat sync every 3 seconds to keep all open tabs and devices aligned in real time
    const interval = setInterval(() => {
      performSync();
    }, 3000);

    const handleFocus = () => {
      performSync();
    };

    window.addEventListener('focus', handleFocus);
    document.addEventListener('visibilitychange', handleFocus);

    return () => {
      isMounted = false;
      clearInterval(interval);
      window.removeEventListener('focus', handleFocus);
      document.removeEventListener('visibilitychange', handleFocus);
    };
  }, [creatorModalOpen]);

  // Scroll listener for back to top
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 400) {
        setShowScrollTop(true);
      } else {
        setShowScrollTop(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Calculate total likes across the whole site
  const totalLikes = 
    (Number(appData.profile?.authorLikes) || 520) +
    appData.characters.reduce((acc, c) => acc + (Number(c.likes) || 0), 0) +
    appData.openWorlds.reduce((acc, w) => acc + (Number(w.likes) || 0), 0) +
    appData.gallery.reduce((acc, g) => acc + (Number(g.likes) || 0), 0) +
    appData.feedbacks.reduce((acc, f) => acc + (Number(f.likes) || 0), 0);

  // Atomic Real-Time Like Trigger across all devices & users
  const triggerLike = async (
    type: 'char' | 'ow' | 'gallery' | 'feedback' | 'author',
    id?: string
  ) => {
    let isAlreadyLiked = false;
    if (type === 'char' && id) isAlreadyLiked = userLikes.chars.includes(id);
    else if (type === 'ow' && id) isAlreadyLiked = userLikes.ows.includes(id);
    else if (type === 'gallery' && id) isAlreadyLiked = userLikes.gallery.includes(id);
    else if (type === 'feedback' && id) isAlreadyLiked = userLikes.feedbacks.includes(id);
    else if (type === 'author') isAlreadyLiked = !!userLikes.author;

    const delta = isAlreadyLiked ? -1 : 1;

    // 1. Optimistic update for userLikes
    const newUserLikes = { ...userLikes };
    if (type === 'char' && id) {
      newUserLikes.chars = isAlreadyLiked
        ? userLikes.chars.filter((item) => item !== id)
        : [...userLikes.chars, id];
    } else if (type === 'ow' && id) {
      newUserLikes.ows = isAlreadyLiked
        ? userLikes.ows.filter((item) => item !== id)
        : [...userLikes.ows, id];
    } else if (type === 'gallery' && id) {
      newUserLikes.gallery = isAlreadyLiked
        ? userLikes.gallery.filter((item) => item !== id)
        : [...userLikes.gallery, id];
    } else if (type === 'feedback' && id) {
      newUserLikes.feedbacks = isAlreadyLiked
        ? userLikes.feedbacks.filter((item) => item !== id)
        : [...userLikes.feedbacks, id];
    } else if (type === 'author') {
      newUserLikes.author = !isAlreadyLiked;
    }
    setUserLikes(newUserLikes);
    try {
      localStorage.setItem(LIKES_KEY, JSON.stringify(newUserLikes));
    } catch {}

    // 2. Optimistic update for appData
    setAppData((prev) => {
      let nextData = { ...prev };
      if (type === 'char' && id) {
        nextData.characters = prev.characters.map((c) =>
          c.id === id ? { ...c, likes: Math.max(0, (Number(c.likes) || 0) + delta) } : c
        );
      } else if (type === 'ow' && id) {
        nextData.openWorlds = prev.openWorlds.map((w) =>
          w.id === id ? { ...w, likes: Math.max(0, (Number(w.likes) || 0) + delta) } : w
        );
      } else if (type === 'gallery' && id) {
        nextData.gallery = prev.gallery.map((g) =>
          g.id === id ? { ...g, likes: Math.max(0, (Number(g.likes) || 0) + delta) } : g
        );
      } else if (type === 'feedback' && id) {
        nextData.feedbacks = prev.feedbacks.map((f) =>
          f.id === id ? { ...f, likes: Math.max(0, (Number(f.likes) || 0) + delta) } : f
        );
      } else if (type === 'author') {
        nextData.profile = {
          ...prev.profile,
          authorLikes: Math.max(0, (Number(prev.profile?.authorLikes) || 520) + delta),
        };
      }
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(nextData));
      } catch {}
      return nextData;
    });

    // 3. Send atomic like request to server
    try {
      const res = await fetch('/api/like', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ type, id, delta }),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (json.lastModified) {
            lastModifiedRef.current = Number(json.lastModified);
            try {
              localStorage.setItem(STORAGE_TIME_KEY, String(lastModifiedRef.current));
            } catch {}
          }
          setAppData(json.data);
        }
      }
    } catch (err) {
      console.warn('Lỗi đồng bộ like lên server:', err);
    }
  };

  // Specific Like Handlers
  const handleLikeChar = (id: string) => triggerLike('char', id);
  const handleLikeOW = (id: string) => triggerLike('ow', id);
  const handleLikeGallery = (id: string) => triggerLike('gallery', id);
  const handleLikeFeedback = (id: string) => triggerLike('feedback', id);
  const handleLikeAuthor = () => triggerLike('author');
  const handleLikePassportComment = (id: string) => triggerLike('passport-comment' as any, id);

  // Passport Handlers
  const handleUpdatePassport = (charId: string, updatedPassport: CharacterPassport) => {
    updateAndSyncAppData((prev) => ({
      ...prev,
      passports: {
        ...(prev.passports || {}),
        [charId]: updatedPassport,
      },
    }));
  };

  const handleAddPassportComment = async (
    characterId: string,
    userName: string,
    avatarIcon: string,
    content: string
  ) => {
    const newComment = {
      id: `p-comment-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      characterId,
      userName,
      avatarIcon,
      content,
      createdAt: new Date().toISOString().split('T')[0],
      likes: 1,
    };

    updateAndSyncAppData((prev) => {
      const passports = { ...(prev.passports || {}) };
      const currentPassport = passports[characterId] || {
        characterId,
        passportNumber: `MT-PASS-${characterId.toUpperCase()}`,
        waypoints: [],
        stamps: [],
        comments: [],
      };
      passports[characterId] = {
        ...currentPassport,
        comments: [newComment, ...(currentPassport.comments || [])],
      };
      return { ...prev, passports };
    });

    try {
      await fetch('/api/passport-comment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ characterId, userName, avatarIcon, content }),
      });
    } catch (err) {
      console.warn('Lỗi lưu passport comment:', err);
    }
  };

  const handleJumpToCharacter = (charId: string) => {
    const char = appData.characters.find((c) => c.id === charId);
    if (char) {
      setDetailItem({ item: char, type: 'char' });
    }
  };

  const [targetPassportCharId, setTargetPassportCharId] = useState<string | null>(null);
  const [shouldOpenPassportBooklet, setShouldOpenPassportBooklet] = useState<boolean>(false);

  const handleOpenPassportForChar = (charId: string) => {
    setTargetPassportCharId(charId);
    setShouldOpenPassportBooklet(true);
    setActiveTab('passport');
    const el = document.getElementById('section-passport') || document.getElementById('passport-section');
    if (el) {
      const yOffset = -70;
      const y = el.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };


  // Delete Confirmation State
  const [deleteConfirmTarget, setDeleteConfirmTarget] = useState<{
    type: 'char' | 'ow' | 'gallery' | 'project' | 'feedback';
    id: string;
    name: string;
  } | null>(null);

  const handleToggleParadeChar = (id: string) => {
    updateAndSyncAppData((prev) => ({
      ...prev,
      characters: prev.characters.map((c) =>
        c.id === id ? { ...c, featuredInParade: !c.featuredInParade } : c
      ),
    }));
  };

  const handleDeleteChar = (id: string) => {
    const char = appData.characters.find((c) => c.id === id);
    setDeleteConfirmTarget({
      type: 'char',
      id,
      name: char ? char.name : 'Nhân vật này',
    });
  };

  const handleToggleParadeOW = (id: string) => {
    updateAndSyncAppData((prev) => ({
      ...prev,
      openWorlds: prev.openWorlds.map((w) =>
        w.id === id ? { ...w, featuredInParade: !w.featuredInParade } : w
      ),
    }));
  };

  const handleDeleteOW = (id: string) => {
    const ow = appData.openWorlds.find((w) => w.id === id);
    setDeleteConfirmTarget({
      type: 'ow',
      id,
      name: ow ? ow.name : 'Thế giới này',
    });
  };

  const handleAddFeedback = async (newFb: Omit<FeedbackItem, 'id' | 'likes' | 'createdAt'>) => {
    try {
      const res = await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newFb),
      });
      if (res.ok) {
        const json = await res.json();
        if (json.success && json.data) {
          if (json.lastModified) {
            lastModifiedRef.current = Number(json.lastModified);
            try {
              localStorage.setItem(STORAGE_TIME_KEY, String(lastModifiedRef.current));
            } catch {}
          }
          setAppData(json.data);
          return;
        }
      }
    } catch (err) {
      console.warn('Lỗi thêm feedback qua /api/feedback:', err);
    }

    const feedbackItem: FeedbackItem = {
      ...newFb,
      id: `fb-${Date.now()}`,
      likes: 1,
      createdAt: new Date().toISOString().split('T')[0],
    };

    updateAndSyncAppData((prev) => ({
      ...prev,
      feedbacks: [feedbackItem, ...prev.feedbacks],
    }));
  };

  const handleDeleteFeedback = (id: string) => {
    const fb = appData.feedbacks.find((f) => f.id === id);
    setDeleteConfirmTarget({
      type: 'feedback',
      id,
      name: fb ? `Lời nhắn của ${fb.userName}` : 'Lời nhắn này',
    });
  };

  const handleBatchAddGallery = (newItems: GalleryItem[]) => {
    updateAndSyncAppData((prev) => ({
      ...prev,
      gallery: [...newItems, ...prev.gallery],
    }));
  };

  const handleDeleteGallery = (id: string) => {
    const gal = appData.gallery.find((g) => g.id === id);
    setDeleteConfirmTarget({
      type: 'gallery',
      id,
      name: gal ? gal.title : 'Tác phẩm này',
    });
  };

  // Project Handlers
  const handleDeleteProject = (id: string) => {
    const prj = appData.projects.find((p) => p.id === id);
    setDeleteConfirmTarget({
      type: 'project',
      id,
      name: prj ? prj.title : 'Dự án này',
    });
  };

  // Confirm and execute in-app deletion
  const confirmExecuteDelete = () => {
    if (!deleteConfirmTarget) return;
    const { type, id } = deleteConfirmTarget;

    if (type === 'char') {
      updateAndSyncAppData((prev) => ({
        ...prev,
        characters: prev.characters.filter((c) => c.id !== id),
      }));
    } else if (type === 'ow') {
      updateAndSyncAppData((prev) => ({
        ...prev,
        openWorlds: prev.openWorlds.filter((w) => w.id !== id),
      }));
    } else if (type === 'gallery') {
      updateAndSyncAppData((prev) => ({
        ...prev,
        gallery: prev.gallery.filter((g) => g.id !== id),
      }));
    } else if (type === 'project') {
      updateAndSyncAppData((prev) => ({
        ...prev,
        projects: prev.projects.filter((p) => p.id !== id),
      }));
    } else if (type === 'feedback') {
      updateAndSyncAppData((prev) => ({
        ...prev,
        feedbacks: prev.feedbacks.filter((f) => f.id !== id),
      }));
    }

    setDeleteConfirmTarget(null);
  };

  // Open Creator Modal helpers
  const openAddChar = () => {
    setEditTargetItem(null);
    setCreatorInitialSection('char');
    setCreatorModalOpen(true);
  };

  const openEditChar = (char: CharacterItem) => {
    setEditTargetItem({ type: 'char', item: char });
    setCreatorModalOpen(true);
  };

  const openAddOW = () => {
    setEditTargetItem(null);
    setCreatorInitialSection('ow');
    setCreatorModalOpen(true);
  };

  const openEditOW = (ow: OpenWorldItem) => {
    setEditTargetItem({ type: 'ow', item: ow });
    setCreatorModalOpen(true);
  };

  const openAddGallery = () => {
    setEditTargetItem(null);
    setCreatorInitialSection('gallery');
    setCreatorModalOpen(true);
  };

  const openAddProject = () => {
    setEditTargetItem(null);
    setCreatorInitialSection('project');
    setCreatorModalOpen(true);
  };

  const openEditProject = (prj: ProjectItem) => {
    setEditTargetItem({ type: 'project', item: prj });
    setCreatorModalOpen(true);
  };

  const openEditProfile = () => {
    setEditTargetItem(null);
    setCreatorInitialSection('profile');
    setCreatorModalOpen(true);
  };

  const openEditCommission = () => {
    setEditTargetItem(null);
    setCreatorInitialSection('commission');
    setCreatorModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-[#050505] text-[#cc0000] relative selection:bg-red-950 selection:text-red-200">
      
      {/* Background Ambient Crimson Fog & Bling Sparkles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 left-1/4 w-[600px] h-[600px] bg-red-950/25 rounded-full blur-[140px] animate-crimson-pulse" />
        <div className="absolute top-1/3 -right-40 w-[500px] h-[500px] bg-red-950/20 rounded-full blur-[120px] animate-crimson-pulse" style={{ animationDelay: '2s' }} />
        <div className="absolute bottom-10 left-10 w-[500px] h-[500px] bg-red-950/20 rounded-full blur-[130px] animate-crimson-pulse" style={{ animationDelay: '3s' }} />

        {/* Floating Bling Sparkle Stars */}
        {sparklesActive && (
          <>
            <span className="absolute top-20 left-[10%] text-amber-300 text-xs animate-bling" style={{ animationDelay: '0.2s' }}>✦</span>
            <span className="absolute top-48 right-[15%] text-red-400 text-sm animate-bling" style={{ animationDelay: '1.2s' }}>✧</span>
            <span className="absolute top-96 left-[5%] text-red-300 text-base animate-bling" style={{ animationDelay: '2.5s' }}>⋆</span>
            <span className="absolute top-[60%] right-[8%] text-amber-200 text-xs animate-bling" style={{ animationDelay: '0.8s' }}>✦</span>
            <span className="absolute top-[85%] left-[20%] text-red-400 text-sm animate-bling" style={{ animationDelay: '1.9s' }}>✧</span>
            <span className="absolute top-[35%] right-[25%] text-amber-300 text-xs animate-bling" style={{ animationDelay: '3.1s' }}>✦</span>
          </>
        )}
      </div>

      {/* Main Navigation */}
      <Navbar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        soundEnabled={soundEnabled}
        setSoundEnabled={setSoundEnabled}
        sparklesActive={sparklesActive}
        setSparklesActive={setSparklesActive}
        isCreatorMode={isCreatorMode}
        setIsCreatorMode={setIsCreatorMode}
        totalLikes={totalLikes}
        isSyncing={isSyncing}
      />

      {/* Top Banner: Đàn Ngỗng Kéo Quảng Cáo Char/OW */}
      <main className="relative z-10 pt-2 pb-16">
        <GooseParade
          characters={appData.characters}
          openWorlds={appData.openWorlds}
          soundEnabled={soundEnabled}
          onSelectItem={(item, type) => setDetailItem({ item, type })}
        />

        {/* Home & Profile Mộng Tàn */}
        <ProfileSection
          profile={appData.profile}
          commission={appData.commission}
          soundEnabled={soundEnabled}
          isCreatorMode={isCreatorMode}
          onEditProfile={openEditProfile}
          onLikeAuthor={handleLikeAuthor}
          hasLikedAuthor={!!userLikes.author}
        />

        {/* Hộ Chiếu & Dấu Chân Thời Không (Passport Section) */}
        <PassportSection
          appData={appData}
          onUpdatePassport={handleUpdatePassport}
          onAddPassportComment={handleAddPassportComment}
          onLikePassportComment={handleLikePassportComment}
          onJumpToCharacter={handleJumpToCharacter}
          isCreatorMode={isCreatorMode}
          soundEnabled={soundEnabled}
          targetCharId={targetPassportCharId}
          shouldOpenBooklet={shouldOpenPassportBooklet}
          onClearTargetChar={() => {
            setTargetPassportCharId(null);
            setShouldOpenPassportBooklet(false);
          }}
          onOpenAIChat={handleOpenAIChat}
        />

        {/* Khu Vui Chơi Hoa Viên & Các Trò Chơi Mở Khóa Bằng Xu (Arcade Hub) */}
        <ArcadeHub
          appData={appData}
          soundEnabled={soundEnabled}
          onToggleSound={() => setSoundEnabled(!soundEnabled)}
        />

        {/* Character Roleplay Hub */}
        <CharacterSection
          characters={appData.characters}
          onSelectCharacter={(char) => setDetailItem({ item: char, type: 'char' })}
          onLikeCharacter={handleLikeChar}
          likedCharacterIds={userLikes.chars}
          soundEnabled={soundEnabled}
          isCreatorMode={isCreatorMode}
          onAddNewCharacter={openAddChar}
          onEditCharacter={openEditChar}
          onDeleteCharacter={handleDeleteChar}
          onToggleParade={handleToggleParadeChar}
          onOpenPassport={handleOpenPassportForChar}
          onOpenAIChat={handleOpenAIChat}
        />


        {/* Open World Hub */}
        <OpenWorldSection
          openWorlds={appData.openWorlds}
          onSelectOpenWorld={(ow) => setDetailItem({ item: ow, type: 'ow' })}
          onLikeOpenWorld={handleLikeOW}
          likedWorldIds={userLikes.ows}
          soundEnabled={soundEnabled}
          isCreatorMode={isCreatorMode}
          onAddNewOpenWorld={openAddOW}
          onEditOpenWorld={openEditOW}
          onDeleteOpenWorld={handleDeleteOW}
          onToggleParade={handleToggleParadeOW}
        />

        {/* Comment • Feedback */}
        <FeedbackSection
          feedbacks={appData.feedbacks}
          feedbackMainUrl={appData.commission.feedbackMainUrl}
          characters={appData.characters}
          openWorlds={appData.openWorlds}
          onLikeFeedback={handleLikeFeedback}
          likedFeedbackIds={userLikes.feedbacks}
          soundEnabled={soundEnabled}
          isCreatorMode={isCreatorMode}
          onAddFeedback={handleAddFeedback}
          onDeleteFeedback={handleDeleteFeedback}
          onUpdateFeedbackUrl={(url) =>
            updateAndSyncAppData((prev) => ({
              ...prev,
              commission: { ...prev.commission, feedbackMainUrl: url },
            }))
          }
        />

        {/* Khu Ảnh & Poster */}
        <GallerySection
          gallery={appData.gallery}
          onLikeGalleryItem={handleLikeGallery}
          likedGalleryIds={userLikes.gallery}
          soundEnabled={soundEnabled}
          isCreatorMode={isCreatorMode}
          onAddNewGalleryItem={openAddGallery}
          onDeleteGalleryItem={handleDeleteGallery}
          onBatchAddGalleryItems={handleBatchAddGallery}
        />

        {/* Khu Kho Dự Án (WIP Roadmap) */}
        <ProjectVaultSection
          projects={appData.projects}
          isCreatorMode={isCreatorMode}
          onAddNewProject={openAddProject}
          onEditProject={openEditProject}
          onDeleteProject={handleDeleteProject}
        />

        {/* Khu Commission / Donate */}
        <CommissionDonateSection
          commission={appData.commission}
          soundEnabled={soundEnabled}
          isCreatorMode={isCreatorMode}
          onEditCommission={openEditCommission}
        />
      </main>

      {/* Detail Popup Modal */}
      {detailItem.item && detailItem.type && (() => {
        const activeItem = detailItem.type === 'char'
          ? appData.characters.find((c) => c.id === detailItem.item?.id) || detailItem.item
          : appData.openWorlds.find((w) => w.id === detailItem.item?.id) || detailItem.item;
        const isLiked = detailItem.type === 'char'
          ? userLikes.chars.includes(activeItem.id)
          : userLikes.ows.includes(activeItem.id);

        return (
          <DetailModal
            item={activeItem}
            type={detailItem.type}
            onClose={() => setDetailItem({ item: null, type: null })}
            onLike={(id, type) => (type === 'char' ? handleLikeChar(id) : handleLikeOW(id))}
            isLiked={isLiked}
            soundEnabled={soundEnabled}
            onOpenPassport={handleOpenPassportForChar}
            onOpenAIChat={handleOpenAIChat}
          />
        );
      })()}

      {/* AI Character Chat, Commentary & Divination Modal */}
      {aiChatModal.isOpen && aiChatModal.character && (
        <CharacterAIChatModal
          character={aiChatModal.character}
          isOpen={aiChatModal.isOpen}
          onClose={() => setAiChatModal({ isOpen: false, character: null, mode: 'chat' })}
          soundEnabled={soundEnabled}
          initialMode={aiChatModal.mode || 'chat'}
        />
      )}

      {/* Creator Edit Modal */}
      {creatorModalOpen && (
        <CreatorEditorModal
          appData={appData}
          onSaveData={(newData) => updateAndSyncAppData(newData)}
          onClose={() => {
            setCreatorModalOpen(false);
            setEditTargetItem(null);
          }}
          initialSection={creatorInitialSection}
          editItemTarget={editTargetItem}
        />
      )}

      {/* In-App Delete Confirmation Modal */}
      {deleteConfirmTarget && (
        <div
          onClick={() => setDeleteConfirmTarget(null)}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 backdrop-blur-md p-4 animate-fadeIn"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md bg-[#0a0305] border border-[rgba(204,0,0,0.5)] rounded-3xl p-6 shadow-[0_0_50px_rgba(204,0,0,0.4)] text-center relative backdrop-blur-xl"
          >
            <div className="w-14 h-14 mx-auto rounded-full bg-[#180407] border border-[rgba(204,0,0,0.5)] flex items-center justify-center text-[#cc0000] mb-4 shadow-[0_0_15px_rgba(204,0,0,0.3)]">
              <Trash2 className="w-6 h-6 text-[#cc0000]" />
            </div>

            <h3 className="font-serif-dream text-lg font-bold text-red-200 text-glow mb-2">
              Xác Nhận Xóa
            </h3>

            <p className="text-xs text-red-200/80 font-serif leading-relaxed mb-6">
              Bạn có chắc muốn xóa <span className="font-bold text-red-400">"{deleteConfirmTarget.name}"</span> khỏi mộng cảnh? Hành động này sẽ cập nhật dữ liệu ngay lập tức.
            </p>

            <div className="flex items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setDeleteConfirmTarget(null)}
                className="px-4 py-2 rounded-xl bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs font-medium cursor-pointer transition-colors"
              >
                Hủy Bỏ
              </button>
              <button
                type="button"
                onClick={confirmExecuteDelete}
                className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(204,0,0,0.5)] cursor-pointer transition-all"
              >
                Xác Nhận Xóa ✦
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Floating Back to Top Button */}
      {showScrollTop && (
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="fixed bottom-6 right-6 z-40 p-3 rounded-full bg-[#140407]/90 border border-[rgba(204,0,0,0.5)] text-red-300 hover:text-white shadow-[0_0_20px_rgba(204,0,0,0.4)] transition-transform hover:scale-110 cursor-pointer backdrop-blur-md"
          title="Lướt lên đầu trang"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Footer */}
      <footer className="relative z-10 border-t border-[rgba(204,0,0,0.25)] bg-[#050102] py-10 px-4 text-center space-y-3 text-xs text-red-400/70">
        <div className="flex items-center justify-center gap-2 text-[#cc0000]">
          <span className="h-px w-12 bg-red-900/60"></span>
          <span className="font-chinese text-base font-bold">残梦 · 𝕿𝖎𝖓𝖍 𝕿𝖎𝖓𝖍</span>
          <span className="h-px w-12 bg-red-900/60"></span>
        </div>

        <p className="font-serif-dream italic text-red-200/90 max-w-md mx-auto">
          ❝ Muôn kẻ bước ra từ tro tàn của những giấc mơ. ❞
        </p>

        <p className="font-mono text-[11px] text-red-500/60">
          Residues of a Dream © 2026 Mộng Tàn. All characters & worldbuilding created with love.
        </p>
      </footer>

    </div>
  );
}
