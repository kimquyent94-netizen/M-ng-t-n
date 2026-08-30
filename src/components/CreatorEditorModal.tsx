import React, { useState } from 'react';
import { 
  X, 
  Upload, 
  Link as LinkIcon, 
  Save, 
  Sparkles, 
  Plus, 
  Trash2, 
  Check, 
  Download, 
  RefreshCw, 
  FileText, 
  AlertTriangle, 
  ArrowRight, 
  Edit3, 
  Tag, 
  DollarSign, 
  Package, 
  Coffee,
  Wand2,
  ChefHat,
  Scroll,
  HelpCircle,
  Eye,
  ChevronDown,
  ChevronUp,
  Loader2
} from 'lucide-react';
import { 
  AppData, 
  CharacterItem, 
  OpenWorldItem, 
  GalleryItem, 
  ProjectItem, 
  FeedbackItem, 
  CategoryType, 
  ProjectStatus, 
  CommissionPackage,
  CharacterGameProfile
} from '../types';

interface CreatorEditorModalProps {
  appData: AppData;
  onSaveData: (newData: AppData) => void;
  onClose: () => void;
  initialSection?: 'char' | 'ow' | 'gallery' | 'project' | 'profile' | 'commission' | 'backup';
  editItemTarget?: {
    type: 'char' | 'ow' | 'gallery' | 'project';
    item: any;
  } | null;
}

export const CreatorEditorModal: React.FC<CreatorEditorModalProps> = ({
  appData,
  onSaveData,
  onClose,
  initialSection = 'char',
  editItemTarget = null,
}) => {
  const [activeSection, setActiveSection] = useState<'char' | 'ow' | 'gallery' | 'project' | 'profile' | 'commission' | 'backup'>(
    editItemTarget ? editItemTarget.type : initialSection
  );

  // Character Form state
  const initialIsEditingChar = editItemTarget?.type === 'char';
  const [selectedCharId, setSelectedCharId] = useState<string | null>(initialIsEditingChar ? editItemTarget.item.id : null);
  const [charId, setCharId] = useState(initialIsEditingChar ? editItemTarget.item.id : `char-${Date.now()}`);
  const [charName, setCharName] = useState(initialIsEditingChar ? editItemTarget.item.name : '');
  const [charCategory, setCharCategory] = useState<CategoryType>(initialIsEditingChar ? editItemTarget.item.category : 'BL');
  const [charTags, setCharTags] = useState(initialIsEditingChar ? editItemTarget.item.tags.join(', ') : 'Roleplay, Dark Romance');
  const [charImage, setCharImage] = useState(initialIsEditingChar ? editItemTarget.item.image : 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop');
  const [charTagline, setCharTagline] = useState(initialIsEditingChar ? editItemTarget.item.tagline : '');
  const [charDescription, setCharDescription] = useState(initialIsEditingChar ? editItemTarget.item.description : '');
  const [charGreeting, setCharGreeting] = useState(initialIsEditingChar ? editItemTarget.item.greetingSnippet || '' : '');
  const [charLinkGgai, setCharLinkGgai] = useState(initialIsEditingChar ? editItemTarget.item.linkGgai || '' : '');
  const [charLinkWeb, setCharLinkWeb] = useState(initialIsEditingChar ? editItemTarget.item.linkWeb || '' : '');
  const [charLinkOther, setCharLinkOther] = useState(initialIsEditingChar ? editItemTarget.item.linkOther || '' : '');
  const [charInParade, setCharInParade] = useState(initialIsEditingChar ? editItemTarget.item.featuredInParade : true);
  const [charBadge, setCharBadge] = useState(initialIsEditingChar ? editItemTarget.item.paradeBadge || 'Mới debut! ✦' : 'Mới debut! ✦');
  const [charGameProfile, setCharGameProfile] = useState<CharacterGameProfile | undefined>(
    initialIsEditingChar ? editItemTarget.item.gameProfile : undefined
  );
  const [confirmDeleteCharId, setConfirmDeleteCharId] = useState<string | null>(null);

  // AI Generation State
  const [isGeneratingAI, setIsGeneratingAI] = useState<boolean>(false);
  const [aiPromptInput, setAiPromptInput] = useState<string>('');
  const [showAIPromptModal, setShowAIPromptModal] = useState<boolean>(false);
  const [showGameProfileAccordion, setShowGameProfileAccordion] = useState<boolean>(false);
  const [aiStatusMessage, setAiStatusMessage] = useState<string>('');

  // Switch character to edit or reset to new
  const handleSelectCharToEdit = (char: CharacterItem) => {
    setSelectedCharId(char.id);
    setCharId(char.id);
    setCharName(char.name);
    setCharCategory(char.category);
    setCharTags(char.tags.join(', '));
    setCharImage(char.image);
    setCharTagline(char.tagline);
    setCharDescription(char.description);
    setCharGreeting(char.greetingSnippet || '');
    setCharLinkGgai(char.linkGgai || '');
    setCharLinkWeb(char.linkWeb || '');
    setCharLinkOther(char.linkOther || '');
    setCharInParade(char.featuredInParade || false);
    setCharBadge(char.paradeBadge || 'Mới debut! ✦');
    setCharGameProfile(char.gameProfile || undefined);
    setConfirmDeleteCharId(null);
  };

  const handleResetNewChar = () => {
    setSelectedCharId(null);
    setCharId(`char-${Date.now()}`);
    setCharName('');
    setCharCategory('BL');
    setCharTags('Roleplay, Dark Romance');
    setCharImage('https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=800&auto=format&fit=crop');
    setCharTagline('');
    setCharDescription('');
    setCharGreeting('');
    setCharLinkGgai('');
    setCharLinkWeb('');
    setCharLinkOther('');
    setCharInParade(true);
    setCharBadge('Mới debut! ✦');
    setCharGameProfile(undefined);
    setConfirmDeleteCharId(null);
  };

  // AI Handler: Full Character Generation
  const handleGenerateCharacterWithAI = async (customPrompt?: string) => {
    const promptToUse = (customPrompt || aiPromptInput || 'Ma Tôn lãnh khốc bá đạo nhưng chiếm hữu').trim();
    setIsGeneratingAI(true);
    setAiStatusMessage('AI đang kiến tạo nhân vật & thiết lập game...');
    setShowAIPromptModal(false);

    try {
      const response = await fetch('/api/ai/generate-character', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: promptToUse,
          category: charCategory
        })
      });

      if (!response.ok) {
        throw new Error('AI Server response not OK');
      }

      const result = await response.json();
      if (result.character) {
        const c = result.character;
        setCharName(c.name || charName);
        if (c.category) setCharCategory(c.category);
        if (c.tags) setCharTags(Array.isArray(c.tags) ? c.tags.join(', ') : c.tags);
        if (c.tagline) setCharTagline(c.tagline);
        if (c.description) setCharDescription(c.description);
        if (c.greetingSnippet) setCharGreeting(c.greetingSnippet);
        if (c.image) setCharImage(c.image);
        if (c.gameProfile) {
          setCharGameProfile(c.gameProfile);
          setShowGameProfileAccordion(true);
        }
        setSavedMessage('✨ AI đã tạo nhân vật & thiết lập game thành công!');
        setSavedSuccess(true);
        setTimeout(() => {
          setSavedSuccess(false);
          setSavedMessage('');
        }, 2000);
      }
    } catch (err) {
      console.warn('AI Gen error, using fallback:', err);
      // Client-side fallback if offline
      setCharName(prev => prev || 'Dạ Cảnh Tiên Quân');
      setCharTagline(prev => prev || 'Thế gian vạn dặm chỉ vì một ánh mắt...');
      setCharDescription(prev => prev || 'Tiên quân cao lãnh thanh thuần, tuy ngoài lạnh nhưng lòng ấm áp.');
      setSavedMessage('✨ Đã sinh thiết lập mẫu thành công!');
      setSavedSuccess(true);
      setTimeout(() => {
        setSavedSuccess(false);
        setSavedMessage('');
      }, 2000);
    } finally {
      setIsGeneratingAI(false);
      setAiStatusMessage('');
    }
  };

  // AI Handler: Enrich Game Profile Only
  const handleEnrichGameProfileWithAI = async () => {
    if (!charName.trim()) {
      alert('Vui lòng nhập Tên Nhân Vật trước khi nhờ AI thiết lập game!');
      return;
    }
    setIsGeneratingAI(true);
    setAiStatusMessage('AI đang tạo hội thoại ngỗng, thư trà, đố vui & quẻ mệnh...');

    try {
      const response = await fetch('/api/ai/enrich-character', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: charName,
          category: charCategory,
          tags: charTags.split(',').map(t => t.trim()),
          description: charDescription || charTagline
        })
      });

      if (response.ok) {
        const result = await response.json();
        if (result.gameProfile) {
          setCharGameProfile(result.gameProfile);
          setShowGameProfileAccordion(true);
          setSavedMessage('✨ AI đã tự động tạo hồ sơ Game hoàn hảo!');
          setSavedSuccess(true);
          setTimeout(() => {
            setSavedSuccess(false);
            setSavedMessage('');
          }, 2000);
        }
      }
    } catch (err) {
      console.warn('Enrich error:', err);
    } finally {
      setIsGeneratingAI(false);
      setAiStatusMessage('');
    }
  };

  // Delete Character Handler
  const handleDeleteChar = (idToDelete: string) => {
    const updatedChars = appData.characters.filter((c) => c.id !== idToDelete);
    onSaveData({
      ...appData,
      characters: updatedChars,
    });
    setSavedMessage('Đã xóa nhân vật khỏi mộng cảnh thành công!');
    setSavedSuccess(true);
    setConfirmDeleteCharId(null);
    handleResetNewChar();
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
    }, 2000);
  };

  // Open World Form state
  const initialIsEditingOW = editItemTarget?.type === 'ow';
  const [selectedOWId, setSelectedOWId] = useState<string | null>(initialIsEditingOW ? editItemTarget.item.id : null);
  const [owId, setOwId] = useState(initialIsEditingOW ? editItemTarget.item.id : `ow-${Date.now()}`);
  const [owName, setOwName] = useState(initialIsEditingOW ? editItemTarget.item.name : '');
  const [owGenre, setOwGenre] = useState(initialIsEditingOW ? editItemTarget.item.genre : 'Dark Gothic / Roleplay');
  const [owTags, setOwTags] = useState(initialIsEditingOW ? editItemTarget.item.tags.join(', ') : 'Open World, Multi-char');
  const [owImage, setOwImage] = useState(initialIsEditingOW ? editItemTarget.item.image : 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop');
  const [owPremise, setOwPremise] = useState(initialIsEditingOW ? editItemTarget.item.premise : '');
  const [owFactions, setOwFactions] = useState(initialIsEditingOW ? editItemTarget.item.factions || '' : '');
  const [owLore, setOwLore] = useState(initialIsEditingOW ? editItemTarget.item.lore : '');
  const [owLinkGgai, setOwLinkGgai] = useState(initialIsEditingOW ? editItemTarget.item.linkGgai || '' : '');
  const [owLinkWeb, setOwLinkWeb] = useState(initialIsEditingOW ? editItemTarget.item.linkWeb || '' : '');
  const [owLinkOther, setOwLinkOther] = useState(initialIsEditingOW ? editItemTarget.item.linkOther || '' : '');
  const [owInParade, setOwInParade] = useState(initialIsEditingOW ? editItemTarget.item.featuredInParade : false);
  const [confirmDeleteOWId, setConfirmDeleteOWId] = useState<string | null>(null);

  const handleSelectOWToEdit = (ow: OpenWorldItem) => {
    setSelectedOWId(ow.id);
    setOwId(ow.id);
    setOwName(ow.name);
    setOwGenre(ow.genre);
    setOwTags(ow.tags.join(', '));
    setOwImage(ow.image);
    setOwPremise(ow.premise);
    setOwFactions(ow.factions || '');
    setOwLore(ow.lore);
    setOwLinkGgai(ow.linkGgai || '');
    setOwLinkWeb(ow.linkWeb || '');
    setOwLinkOther(ow.linkOther || '');
    setOwInParade(ow.featuredInParade || false);
    setConfirmDeleteOWId(null);
  };

  const handleResetNewOW = () => {
    setSelectedOWId(null);
    setOwId(`ow-${Date.now()}`);
    setOwName('');
    setOwGenre('Dark Gothic / Roleplay');
    setOwTags('Open World, Multi-char');
    setOwImage('https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop');
    setOwPremise('');
    setOwFactions('');
    setOwLore('');
    setOwLinkGgai('');
    setOwLinkWeb('');
    setOwLinkOther('');
    setOwInParade(false);
    setConfirmDeleteOWId(null);
  };

  const handleDeleteOW = (idToDelete: string) => {
    const updatedOWs = appData.openWorlds.filter((w) => w.id !== idToDelete);
    onSaveData({
      ...appData,
      openWorlds: updatedOWs,
    });
    setSavedMessage('Đã xóa thế giới Open World thành công!');
    setSavedSuccess(true);
    setConfirmDeleteOWId(null);
    handleResetNewOW();
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
    }, 2000);
  };

  // Gallery Form state
  const initialIsEditingGal = editItemTarget?.type === 'gallery';
  const [selectedGalId, setSelectedGalId] = useState<string | null>(initialIsEditingGal ? editItemTarget.item.id : null);
  const [galTitle, setGalTitle] = useState(initialIsEditingGal ? editItemTarget.item.title : '');
  const [galCategory, setGalCategory] = useState(initialIsEditingGal ? editItemTarget.item.category : 'Typography / Poster');
  const [galContent, setGalContent] = useState(initialIsEditingGal ? editItemTarget.item.content : '');
  const [galImage, setGalImage] = useState(initialIsEditingGal ? editItemTarget.item.image : 'https://images.unsplash.com/photo-1579783900882-c0d3dad7b119?q=80&w=800&auto=format&fit=crop');
  const [confirmDeleteGalId, setConfirmDeleteGalId] = useState<string | null>(null);

  const handleDeleteGallery = (idToDelete: string) => {
    const updatedGal = appData.gallery.filter((g) => g.id !== idToDelete);
    onSaveData({
      ...appData,
      gallery: updatedGal,
    });
    setSavedMessage('Đã xóa hình ảnh khỏi kho ảnh thành công!');
    setSavedSuccess(true);
    setConfirmDeleteGalId(null);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
    }, 2000);
  };

  // Project Form state
  const initialIsEditingPrj = editItemTarget?.type === 'project';
  const [selectedPrjId, setSelectedPrjId] = useState<string | null>(initialIsEditingPrj ? editItemTarget.item.id : null);
  const [prjTitle, setPrjTitle] = useState(initialIsEditingPrj ? editItemTarget.item.title : '');
  const [prjType, setPrjType] = useState<'Char' | 'OW' | 'Sự kiện' | 'Ngoại truyện'>(initialIsEditingPrj ? editItemTarget.item.targetType : 'Char');
  const [prjTargetName, setPrjTargetName] = useState(initialIsEditingPrj ? editItemTarget.item.targetName : '');
  const [prjProgress, setPrjProgress] = useState(initialIsEditingPrj ? editItemTarget.item.progress : 50);
  const [prjStatus, setPrjStatus] = useState<ProjectStatus>(initialIsEditingPrj ? editItemTarget.item.status : 'Viết lore & kịch bản');
  const [prjDesc, setPrjDesc] = useState(initialIsEditingPrj ? editItemTarget.item.description : '');
  const [prjImage, setPrjImage] = useState(initialIsEditingPrj ? editItemTarget.item.image || '' : '');
  const [prjDate, setPrjDate] = useState(initialIsEditingPrj ? editItemTarget.item.expectedDate : '30/09/2026');
  const [confirmDeletePrjId, setConfirmDeletePrjId] = useState<string | null>(null);

  const handleDeleteProject = (idToDelete: string) => {
    const updatedPrj = appData.projects.filter((p) => p.id !== idToDelete);
    onSaveData({
      ...appData,
      projects: updatedPrj,
    });
    setSavedMessage('Đã xóa dự án khỏi kho tiến độ thành công!');
    setSavedSuccess(true);
    setConfirmDeletePrjId(null);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
    }, 2000);
  };

  // Profile Form state
  const [profName, setProfName] = useState(appData.profile.name);
  const [profAltName, setProfAltName] = useState(appData.profile.altName);
  const [profBirthday, setProfBirthday] = useState(appData.profile.birthday);
  const [profDebutDate, setProfDebutDate] = useState(appData.profile.debutDate);
  const [profHobbies, setProfHobbies] = useState(appData.profile.hobbies.join(', '));
  const [profDebutReason, setProfDebutReason] = useState(appData.profile.debutReason);
  const [profDiscord, setProfDiscord] = useState(appData.profile.discordTag);
  const [profFrench, setProfFrench] = useState(appData.profile.frenchQuote);

  // Commission Form state
  const [commQr, setCommQr] = useState(appData.commission.qrImage);
  const [commBankName, setCommBankName] = useState(appData.commission.bankName);
  const [commAccountNo, setCommAccountNo] = useState(appData.commission.accountNumber);
  const [commAccountHolder, setCommAccountHolder] = useState(appData.commission.accountHolder);
  const [commOrderUrl, setCommOrderUrl] = useState(appData.commission.orderUrl);
  const [commIntroText, setCommIntroText] = useState(
    appData.commission.introText ||
      'Khiều một ly matcha latte 🍵 hoặc đặt làm riêng một Character / Open World theo bối cảnh bạn mong muốn để tiếp lửa cho Mộng Tàn!'
  );
  const [commWorkflowNotes, setCommWorkflowNotes] = useState(
    appData.commission.workflowNotes ||
      `1. Trao đổi ý tưởng, bối cảnh, tính cách nhân vật hoặc thế giới bạn mong muốn.\n2. Mộng Tàn lên bản nháp kịch bản mở đầu (greeting) và bảng thiết lập (persona).\n3. Tiến hành test phản hồi trên nền tảng AI bạn chỉ định, chỉnh sửa từ ngữ đến khi bạn ưng ý nhất.`
  );
  const [commFacebook, setCommFacebook] = useState(appData.commission.socials.facebook);
  const [commFacebookGroup, setCommFacebookGroup] = useState(appData.commission.socials.facebookGroup);
  const [commCarrd, setCommCarrd] = useState(appData.commission.socials.carrd);

  // Commission Packages List & Live Editor
  const [commPackages, setCommPackages] = useState<CommissionPackage[]>(appData.commission.packages || []);
  const [confirmDeletePkgId, setConfirmDeletePkgId] = useState<string | null>(null);
  const [commSubTab, setCommSubTab] = useState<'packages' | 'workflow' | 'bank'>('packages');

  const handleUpdatePackageField = (pkgId: string, field: keyof CommissionPackage, value: any) => {
    setCommPackages((prev) =>
      prev.map((p) => {
        if (p.id !== pkgId) return p;
        return { ...p, [field]: value };
      })
    );
  };

  const handleUpdatePackageFeatures = (pkgId: string, text: string) => {
    const lines = text.split('\n');
    setCommPackages((prev) =>
      prev.map((p) => {
        if (p.id !== pkgId) return p;
        return { ...p, features: lines };
      })
    );
  };

  const handleAddNewPackageDirectly = () => {
    const newId = `pkg-${Date.now()}`;
    const newPkg: CommissionPackage = {
      id: newId,
      title: 'Gói Commission Mới',
      tag: 'Custom Bot / Roleplay',
      price: '150.000đ - 250.000đ',
      description: 'Mô tả chi tiết về quyền lợi và đối tượng phù hợp của gói...',
      features: [
        'Viết Persona & Background chi tiết (1000+ từ)',
        'Greeting mở đầu cuốn hút, gợi cảm xúc mạnh',
        'Test & tinh chỉnh prompt đến khi ưng ý',
      ],
      popular: false,
    };
    setCommPackages((prev) => [...prev, newPkg]);
  };

  const handleDeletePackage = (pkgId: string) => {
    const updatedList = commPackages.filter((p) => p.id !== pkgId);
    setCommPackages(updatedList);
    setConfirmDeletePkgId(null);
  };

  const handleTogglePopularPackage = (pkgId: string) => {
    setCommPackages((prev) =>
      prev.map((p) => (p.id === pkgId ? { ...p, popular: !p.popular } : p))
    );
  };

  // Status feedback
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [savedMessage, setSavedMessage] = useState('');

  // Batch images state for multi-image upload
  const [batchUploadedImages, setBatchUploadedImages] = useState<Array<{ id: string; url: string; title: string; category: string; content: string }>>([]);
  const [batchDefaultCategory, setBatchDefaultCategory] = useState('Typography / Poster');
  const [galleryMode, setGalleryMode] = useState<'single' | 'batch'>('single');

  // Helper for image upload from file (single)
  const handleImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>, setter: (val: string) => void) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        if (typeof reader.result === 'string') {
          setter(reader.result);
        }
      };
      reader.readAsDataURL(file);
    }
  };

  // Helper for multiple images upload
  const handleMultiImageFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files && files.length > 0) {
      Array.from(files).forEach((file: File, index: number) => {
        const reader = new FileReader();
        reader.onload = () => {
          if (typeof reader.result === 'string') {
            const rawName = file.name.replace(/\.[^/.]+$/, "");
            const formattedTitle = rawName ? rawName.charAt(0).toUpperCase() + rawName.slice(1) : `Artwork #${Date.now()}`;
            setBatchUploadedImages((prev) => [
              ...prev,
              {
                id: `batch-${Date.now()}-${index}-${Math.random().toString(36).substring(2, 6)}`,
                url: reader.result as string,
                title: formattedTitle,
                category: batchDefaultCategory,
                content: 'Tác phẩm trong kho mộng cảnh của Mộng Tàn.',
              },
            ]);
          }
        };
        reader.readAsDataURL(file);
      });
    }
  };

  const handleSaveBatchGallery = () => {
    if (batchUploadedImages.length === 0) return;
    const newItems: GalleryItem[] = batchUploadedImages.map((img, idx) => ({
      id: `gal-${Date.now()}-${idx}`,
      title: img.title.trim() || `Artwork #${idx + 1}`,
      category: img.category.trim() || 'Typography / Poster',
      content: img.content.trim() || 'Tác phẩm trong kho mộng cảnh của Mộng Tàn.',
      image: img.url,
      likes: 0,
      createdAt: new Date().toISOString().split('T')[0],
    }));

    onSaveData({
      ...appData,
      gallery: [...newItems, ...appData.gallery],
    });

    setSavedMessage(`Đã đăng tải thành công ${newItems.length} ảnh vào kho!`);
    setSavedSuccess(true);
    setBatchUploadedImages([]);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
      onClose();
    }, 1400);
  };

  // Save Character handler
  const handleSaveChar = (e: React.FormEvent) => {
    e.preventDefault();
    const tagsArray = charTags.split(',').map((t) => t.trim()).filter(Boolean);
    const isUpdating = Boolean(selectedCharId);

    const existingChar = isUpdating ? appData.characters.find((c) => c.id === selectedCharId) : null;

    const newChar: CharacterItem = {
      id: selectedCharId || `char-${Date.now()}`,
      name: charName.trim(),
      category: charCategory,
      tags: tagsArray.length ? tagsArray : ['Mộng Tàn', charCategory],
      image: charImage.trim(),
      linkGgai: charLinkGgai.trim() || undefined,
      linkWeb: charLinkWeb.trim() || undefined,
      linkOther: charLinkOther.trim() || undefined,
      tagline: charTagline.trim(),
      description: charDescription.trim(),
      greetingSnippet: charGreeting.trim(),
      likes: existingChar ? existingChar.likes : 0,
      createdAt: existingChar ? existingChar.createdAt : new Date().toISOString().split('T')[0],
      featuredInParade: charInParade,
      paradeBadge: charBadge.trim(),
      gameProfile: charGameProfile,
    };

    let updatedChars = [...appData.characters];
    if (isUpdating) {
      updatedChars = updatedChars.map((c) => (c.id === newChar.id ? newChar : c));
    } else {
      updatedChars.unshift(newChar);
    }

    onSaveData({
      ...appData,
      characters: updatedChars,
    });

    setSavedMessage(isUpdating ? 'Đã cập nhật thông tin nhân vật thành công!' : 'Đã tạo nhân vật mới thành công!');
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
      onClose();
    }, 1200);
  };

  // Save Open World handler
  const handleSaveOW = (e: React.FormEvent) => {
    e.preventDefault();
    const tagsArray = owTags.split(',').map((t) => t.trim()).filter(Boolean);
    const isUpdating = Boolean(selectedOWId);
    const existingOW = isUpdating ? appData.openWorlds.find((w) => w.id === selectedOWId) : null;

    const newOW: OpenWorldItem = {
      id: selectedOWId || `ow-${Date.now()}`,
      name: owName.trim(),
      genre: owGenre.trim(),
      tags: tagsArray.length ? tagsArray : ['Open World'],
      image: owImage.trim(),
      premise: owPremise.trim(),
      factions: owFactions.trim(),
      lore: owLore.trim(),
      linkGgai: owLinkGgai.trim() || undefined,
      linkWeb: owLinkWeb.trim() || undefined,
      linkOther: owLinkOther.trim() || undefined,
      likes: existingOW ? existingOW.likes : 0,
      createdAt: existingOW ? existingOW.createdAt : new Date().toISOString().split('T')[0],
      featuredInParade: owInParade,
    };

    let updatedOWs = [...appData.openWorlds];
    if (isUpdating) {
      updatedOWs = updatedOWs.map((w) => (w.id === newOW.id ? newOW : w));
    } else {
      updatedOWs.unshift(newOW);
    }

    onSaveData({
      ...appData,
      openWorlds: updatedOWs,
    });

    setSavedMessage(isUpdating ? 'Đã cập nhật thế giới Open World thành công!' : 'Đã tạo thế giới mới thành công!');
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
      onClose();
    }, 1200);
  };

  // Save Gallery handler
  const handleSaveGallery = (e: React.FormEvent) => {
    e.preventDefault();
    const newGal: GalleryItem = {
      id: selectedGalId || `gal-${Date.now()}`,
      title: galTitle.trim(),
      category: galCategory.trim(),
      content: galContent.trim(),
      image: galImage.trim(),
      likes: 0,
      createdAt: new Date().toISOString().split('T')[0],
    };

    const updatedGal = [newGal, ...appData.gallery.filter((g) => g.id !== newGal.id)];

    onSaveData({
      ...appData,
      gallery: updatedGal,
    });

    setSavedMessage('Đã đăng ảnh vào Kho Ảnh thành công!');
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
      onClose();
    }, 1200);
  };

  // Save Project handler
  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    const newPrj: ProjectItem = {
      id: selectedPrjId || `prj-${Date.now()}`,
      title: prjTitle.trim(),
      targetType: prjType,
      targetName: prjTargetName.trim(),
      progress: Number(prjProgress),
      status: prjStatus,
      description: prjDesc.trim(),
      image: prjImage.trim() || undefined,
      expectedDate: prjDate.trim(),
    };

    const updatedPrj = [newPrj, ...appData.projects.filter((p) => p.id !== newPrj.id)];

    onSaveData({
      ...appData,
      projects: updatedPrj,
    });

    setSavedMessage('Đã lưu tiến độ dự án thành công!');
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
      onClose();
    }, 1200);
  };

  // Save Profile handler
  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    const hobbiesArray = profHobbies.split(',').map((h) => h.trim()).filter(Boolean);

    onSaveData({
      ...appData,
      profile: {
        ...appData.profile,
        name: profName.trim(),
        altName: profAltName.trim(),
        birthday: profBirthday.trim(),
        debutDate: profDebutDate.trim(),
        hobbies: hobbiesArray,
        debutReason: profDebutReason.trim(),
        discordTag: profDiscord.trim(),
        frenchQuote: profFrench.trim(),
      },
    });

    setSavedMessage('Đã lưu thông tin hồ sơ Mộng Tàn!');
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
      onClose();
    }, 1200);
  };

  // Save Commission handler
  const handleSaveCommission = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveData({
      ...appData,
      commission: {
        ...appData.commission,
        qrImage: commQr.trim(),
        bankName: commBankName.trim(),
        accountNumber: commAccountNo.trim(),
        accountHolder: commAccountHolder.trim(),
        orderUrl: commOrderUrl.trim(),
        introText: commIntroText.trim(),
        workflowNotes: commWorkflowNotes.trim(),
        packages: commPackages,
        socials: {
          ...appData.commission.socials,
          discord: profDiscord.trim(),
          facebook: commFacebook.trim(),
          facebookGroup: commFacebookGroup.trim(),
          carrd: commCarrd.trim(),
        },
      },
    });

    setSavedMessage('Đã lưu toàn bộ nội dung Commission, Bảng Giá & Donate thành công!');
    setSavedSuccess(true);
    setTimeout(() => {
      setSavedSuccess(false);
      setSavedMessage('');
      onClose();
    }, 1200);
  };

  // Export JSON Backup
  const handleExportBackup = () => {
    const dataStr = 'data:text/json;charset=utf-8,' + encodeURIComponent(JSON.stringify(appData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute('href', dataStr);
    downloadAnchor.setAttribute('download', `mongtan_backup_${new Date().toISOString().slice(0, 10)}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
  };

  // Import JSON Backup
  const handleImportBackup = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(reader.result as string);
          if (parsed.characters && parsed.profile) {
            onSaveData(parsed);
            setSavedMessage('Khôi phục dữ liệu sao lưu thành công!');
            setSavedSuccess(true);
            setTimeout(() => {
              setSavedSuccess(false);
              setSavedMessage('');
              onClose();
            }, 1200);
          }
        } catch {
          alert('Tệp sao lưu không hợp lệ!');
        }
      };
      reader.readAsText(file);
    }
  };

  return (
    <div 
      onClick={onClose}
      className="fixed inset-0 z-[80] flex items-center justify-center bg-black/85 backdrop-blur-md p-2 sm:p-6 overflow-y-auto animate-fadeIn pt-16 pb-8 sm:py-8"
    >
      <div 
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-4xl bg-[#0a0305] border border-[rgba(204,0,0,0.5)] rounded-3xl overflow-hidden shadow-[0_0_60px_rgba(204,0,0,0.4)] my-auto max-h-[92vh] flex flex-col backdrop-blur-xl"
      >
        
        {/* Header */}
        <div className="flex items-center justify-between p-4 sm:p-5 border-b border-[rgba(204,0,0,0.25)] bg-black/60 sticky top-0 z-20 backdrop-blur-md">
          <div className="flex items-center gap-2.5">
            <span className="font-chinese text-[#cc0000] text-xl font-bold">残</span>
            <div>
              <h2 className="font-serif-dream text-base sm:text-lg font-bold text-red-200 text-glow">
                Trung Tâm Quản Trị & Cập Nhật Nội Dung
              </h2>
              <p className="text-[11px] text-red-400/70 font-mono">
                Mộng Tàn · Thêm, sửa, xóa nhân vật, open world & bảng giá tức thì
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="px-3.5 py-1.5 rounded-full bg-red-950/90 hover:bg-[#cc0000] text-red-100 hover:text-white border border-red-500/80 shadow-[0_0_12px_rgba(204,0,0,0.5)] flex items-center gap-1.5 text-xs font-bold transition-all cursor-pointer"
            title="Đóng cửa sổ"
          >
            <X className="w-4 h-4" />
            <span>Đóng ✕</span>
          </button>
        </div>

        {/* Section Tabs */}
        <div className="flex items-center gap-1.5 p-3 bg-[#060103] border-b border-[rgba(204,0,0,0.25)] overflow-x-auto scrollbar-none">
          {[
            { id: 'char', label: 'Character', icon: '🥀' },
            { id: 'ow', label: 'Open World', icon: '🌌' },
            { id: 'gallery', label: 'Kho Ảnh', icon: '🖼️' },
            { id: 'project', label: 'Dự Án', icon: '📜' },
            { id: 'profile', label: 'Hồ Sơ Mộng Tàn', icon: '✦' },
            { id: 'commission', label: 'Donate & Giá', icon: '🍵' },
            { id: 'backup', label: 'Sao Lưu Data', icon: '💾' },
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => {
                setActiveSection(tab.id as any);
                setConfirmDeleteCharId(null);
                setConfirmDeleteOWId(null);
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-medium whitespace-nowrap flex items-center gap-1.5 transition-all cursor-pointer ${
                activeSection === tab.id
                  ? 'bg-[#cc0000] text-white border border-red-500 shadow-[0_0_10px_rgba(204,0,0,0.4)]'
                  : 'text-red-400/70 hover:text-red-200 hover:bg-[#180407]'
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Scrollable Form Body */}
        <div className="p-6 overflow-y-auto flex-1 text-left space-y-6">
          
          {/* SECTION: CHARACTER */}
          {activeSection === 'char' && (
            <div className="space-y-5">
              
              {/* Character Selector & Quick Actions */}
              <div className="p-4 rounded-2xl bg-[#120407] border border-[rgba(204,0,0,0.35)] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span>✦ DANH SÁCH NHÂN VẬT HIỆN CÓ ({appData.characters.length})</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleResetNewChar}
                    className="px-3 py-1 rounded-xl bg-[#cc0000] hover:bg-red-700 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Thêm Nhân Vật Mới</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 max-h-36 overflow-y-auto pt-1">
                  {appData.characters.map((c) => {
                    const isSelected = selectedCharId === c.id;
                    return (
                      <div
                        key={c.id}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs transition-all border ${
                          isSelected
                            ? 'bg-[#cc0000] border-red-400 text-white shadow-[0_0_10px_rgba(204,0,0,0.4)] font-bold'
                            : 'bg-black/60 border-[rgba(204,0,0,0.3)] text-red-200 hover:border-[#cc0000] hover:text-white'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectCharToEdit(c)}
                          className="flex items-center gap-1.5 cursor-pointer"
                        >
                          <img
                            src={c.image}
                            alt=""
                            className="w-4 h-4 rounded-full object-cover border border-red-500/50"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=800&auto=format&fit=crop';
                            }}
                          />
                          <span className="max-w-[130px] truncate">{c.name}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setConfirmDeleteCharId(c.id)}
                          className="ml-1 p-0.5 rounded hover:bg-black/50 text-red-300 hover:text-white cursor-pointer"
                          title="Xóa nhân vật này"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Inline Delete Confirmation for Character */}
                {confirmDeleteCharId && (
                  <div className="mt-3 p-3.5 rounded-xl bg-red-950 border border-red-600 animate-fadeIn flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 text-red-200">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>
                        Xác nhận xóa <strong className="text-white">"{appData.characters.find((c) => c.id === confirmDeleteCharId)?.name}"</strong> khỏi mộng cảnh?
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteCharId(null)}
                        className="px-3 py-1 rounded-lg bg-black/60 hover:bg-black text-red-300 border border-[rgba(204,0,0,0.4)] cursor-pointer"
                      >
                        Hủy
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteChar(confirmDeleteCharId)}
                        className="px-3.5 py-1 rounded-lg bg-[#cc0000] hover:bg-red-700 text-white font-bold cursor-pointer shadow-[0_0_10px_rgba(204,0,0,0.5)]"
                      >
                        Xác Nhận Xóa
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Form Body */}
              <form onSubmit={handleSaveChar} className="space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-[rgba(204,0,0,0.25)] pb-3 gap-2">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow flex items-center gap-2">
                      <span>{selectedCharId ? `Chỉnh sửa: ${charName || 'Nhân vật'}` : '+ Thêm Nhân Vật Mới (Roleplay Bot)'}</span>
                    </h3>
                    {selectedCharId && (
                      <span className="text-[10px] px-2 py-0.5 rounded bg-red-950/80 border border-red-600 text-red-300 font-mono">
                        ID: {selectedCharId}
                      </span>
                    )}
                  </div>

                  {/* AI Generation Buttons */}
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      disabled={isGeneratingAI}
                      onClick={() => setShowAIPromptModal(true)}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-purple-900 to-indigo-900 hover:from-purple-800 hover:to-indigo-800 border border-purple-500/60 text-purple-200 text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(168,85,247,0.4)] cursor-pointer transition-all disabled:opacity-50"
                    >
                      {isGeneratingAI ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Wand2 className="w-3.5 h-3.5 text-purple-300" />}
                      <span>AI Tạo Char & Game</span>
                    </button>

                    <button
                      type="button"
                      disabled={isGeneratingAI || !charName.trim()}
                      onClick={handleEnrichGameProfileWithAI}
                      className="px-3 py-1.5 rounded-xl bg-gradient-to-r from-amber-900 to-red-900 hover:from-amber-800 hover:to-red-800 border border-amber-500/60 text-amber-200 text-xs font-semibold flex items-center gap-1.5 shadow-[0_0_15px_rgba(245,158,11,0.3)] cursor-pointer transition-all disabled:opacity-50"
                      title="AI tự động phân tích tên & lore để tạo khẩu vị ngỗng, thư trà, đố vui, quẻ duyên"
                    >
                      {isGeneratingAI ? <Loader2 className="w-3.5 h-3.5 animate-spin" /> : <Sparkles className="w-3.5 h-3.5 text-amber-300" />}
                      <span>AI Tạo Game Traits</span>
                    </button>
                  </div>
                </div>

                {/* AI Progress Notification */}
                {isGeneratingAI && (
                  <div className="p-3 rounded-2xl bg-purple-950/80 border border-purple-500/60 flex items-center gap-3 animate-pulse text-xs text-purple-200">
                    <Loader2 className="w-4 h-4 text-purple-400 animate-spin shrink-0" />
                    <span>{aiStatusMessage || 'AI đang xử lý kiến tạo nhân vật...'}</span>
                  </div>
                )}

                {/* AI Prompt Modal */}
                {showAIPromptModal && (
                  <div className="p-4 rounded-2xl bg-gradient-to-br from-[#1b052e] via-[#10031c] to-[#08010d] border-2 border-purple-500/80 shadow-[0_0_30px_rgba(168,85,247,0.5)] space-y-3 animate-in zoom-in-95">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <Wand2 className="w-4 h-4 text-purple-300" />
                        <h4 className="font-serif-dream text-sm font-bold text-purple-100">
                          AI Kiến Tạo Nhân Vật & Thiết Lập Game Tự Động
                        </h4>
                      </div>
                      <button
                        type="button"
                        onClick={() => setShowAIPromptModal(false)}
                        className="text-purple-400 hover:text-white"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>

                    <p className="text-[11px] text-purple-300/80">
                      Nhập ý tưởng ngắn hoặc chọn mẫu bên dưới. AI sẽ tự động sinh tên, ảnh, khẩu hiệu, persona, greeting và toàn bộ kịch bản game (ngỗng, trà, đố vui, quẻ).
                    </p>

                    <input
                      type="text"
                      placeholder="Ví dụ: Ma Tôn bá đạo chiếm hữu, Kiếm tiên lạnh lùng, Y sư dịu dàng ôn nhu..."
                      value={aiPromptInput}
                      onChange={(e) => setAiPromptInput(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-purple-500/50 text-purple-100 text-xs focus:outline-none focus:border-purple-400"
                    />

                    {/* Quick Preset Tags */}
                    <div className="flex flex-wrap gap-1.5">
                      {[
                        'Ma Tôn Cửu U Bá Đạo',
                        'Kiếm Khách Cô Độc Lạnh Lùng',
                        'Y Sĩ Dưỡng Sinh Ôn Nhu',
                        'Hồ Ly Tinh Quái Mê Hoặc',
                        'Thái Tử Hoàng Cung Phúc Hắc',
                        'Sát Thủ Bóng Đêm Thầm Lặng'
                      ].map((preset, idx) => (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => {
                            setAiPromptInput(preset);
                            handleGenerateCharacterWithAI(preset);
                          }}
                          className="px-2 py-1 rounded-lg bg-purple-950/90 hover:bg-purple-900 border border-purple-700/60 text-[10px] text-purple-200 cursor-pointer transition-colors"
                        >
                          ✦ {preset}
                        </button>
                      ))}
                    </div>

                    <div className="flex items-center justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setShowAIPromptModal(false)}
                        className="px-3 py-1.5 rounded-xl bg-black/60 text-purple-300 text-xs cursor-pointer"
                      >
                        Đóng
                      </button>
                      <button
                        type="button"
                        onClick={() => handleGenerateCharacterWithAI()}
                        className="px-4 py-1.5 rounded-xl bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold text-xs shadow-[0_0_15px_rgba(168,85,247,0.5)] cursor-pointer"
                      >
                        Bắt Đầu Sinh Char 🪄
                      </button>
                    </div>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Tên Nhân Vật *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Dạ Quân Vô Ngân · 夜君无痕"
                      value={charName}
                      onChange={(e) => setCharName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Thể Loại (Category) *</label>
                    <select
                      value={charCategory}
                      onChange={(e) => setCharCategory(e.target.value as CategoryType)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    >
                      <option value="BL">BL (Boy Love / Đam Mỹ)</option>
                      <option value="GL">GL (Girl Love / Bách Hợp)</option>
                      <option value="BG">BG (Boy Girl / Ngôn Tình)</option>
                      <option value="OW">OW (Open World Bot)</option>
                      <option value="Khác">Khác / Đa dạng</option>
                    </select>
                  </div>
                </div>

                {/* Image URL or File Upload */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Ảnh Nhân Vật (URL hoặc Tải tệp lên) *</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Dán link ảnh (https://...)"
                      value={charImage}
                      onChange={(e) => setCharImage(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                    <label className="px-3.5 py-2 rounded-xl bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Tải từ tệp</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileUpload(e, setCharImage)}
                      />
                    </label>
                  </div>

                  {/* Preview Thumbnail */}
                  {charImage && (
                    <div className="mt-2 w-16 h-16 rounded-xl overflow-hidden border border-[rgba(204,0,0,0.5)]">
                      <img src={charImage} alt="Preview" className="w-full h-full object-cover" />
                    </div>
                  )}
                </div>

                {/* Tagline */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Khẩu Hiệu / Tagline Ngắn *</label>
                  <input
                    type="text"
                    required
                    placeholder="Kẻ bước ra từ tro tàn của vạn kiếp trầm luân..."
                    value={charTagline}
                    onChange={(e) => setCharTagline(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                {/* Tags */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Tags (cách nhau bằng dấu phẩy)</label>
                  <input
                    type="text"
                    placeholder="BL, Cổ Trang, Ma Tôn, Chiếm Hữu"
                    value={charTags}
                    onChange={(e) => setCharTags(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                {/* Greeting */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Lời Thoại Khởi Đầu (Greeting Snippet)</label>
                  <textarea
                    rows={3}
                    placeholder="“Ngươi tỉnh rồi? Đừng cử động bừa bãi...”"
                    value={charGreeting}
                    onChange={(e) => setCharGreeting(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                {/* Long Description / Lore */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Mô Tả Giới Thiệu / Persona & Lore Chi Tiết (Cho Viết Dài Thoải Mái) *</label>
                  <textarea
                    required
                    rows={6}
                    placeholder="Nhập toàn bộ thông tin bối cảnh, thiết lập ngoại hình, tính cách, gợi ý kịch bản roleplay..."
                    value={charDescription}
                    onChange={(e) => setCharDescription(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000] font-serif leading-relaxed"
                  />
                </div>

                {/* EXPANDABLE GAME TRAITS & MINIGAMES ACCORDION */}
                <div className="rounded-2xl bg-gradient-to-b from-[#18080c] to-[#0e0204] border border-amber-500/40 overflow-hidden shadow-[0_0_20px_rgba(245,158,11,0.15)]">
                  <button
                    type="button"
                    onClick={() => setShowGameProfileAccordion(!showGameProfileAccordion)}
                    className="w-full p-3.5 flex items-center justify-between bg-black/40 hover:bg-black/60 transition-colors cursor-pointer text-left"
                  >
                    <div className="flex items-center gap-2.5">
                      <div className="w-7 h-7 rounded-lg bg-amber-950 border border-amber-500/60 flex items-center justify-center text-amber-300">
                        <ChefHat className="w-4 h-4" />
                      </div>
                      <div>
                        <span className="font-serif-dream text-xs sm:text-sm font-bold text-amber-200 block">
                          ✦ Thiết Lập Game & Minigames Tương Tác
                        </span>
                        <span className="text-[10px] text-amber-300/70">
                          Khẩu vị Ngỗng Quán · Thư Trà Đạo · Câu Đố Vui · Quẻ Duyên (Tự động hoặc tùy chỉnh)
                        </span>
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      {charGameProfile ? (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-500 text-emerald-300 font-mono">
                          ✓ Đã có hồ sơ Game
                        </span>
                      ) : (
                        <span className="text-[10px] px-2 py-0.5 rounded-full bg-amber-950 border border-amber-500 text-amber-300 font-mono">
                          ✦ Dùng AI / Thủ công
                        </span>
                      )}
                      {showGameProfileAccordion ? <ChevronUp className="w-4 h-4 text-amber-400" /> : <ChevronDown className="w-4 h-4 text-amber-400" />}
                    </div>
                  </button>

                  {showGameProfileAccordion && (
                    <div className="p-4 border-t border-amber-900/40 space-y-4 bg-black/50 text-xs animate-in fade-in duration-200">
                      
                      {/* Section 1: Goose Kitchen Food Preference */}
                      <div className="p-3 rounded-xl bg-black/60 border border-red-900/40 space-y-3">
                        <span className="font-bold text-red-300 block font-mono flex items-center gap-1.5">
                          <ChefHat className="w-3.5 h-3.5 text-red-400" />
                          <span>1. KHẨU VỊ NGỖNG QUÁN (SĂN NGỖNG & NẤU ĂN)</span>
                        </span>
                        
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] text-red-300/80 mb-1">Món Ăn Yêu Thích</label>
                            <input
                              type="text"
                              placeholder="Ví dụ: Ngỗng Quay Mật Ong / Lẩu Ngỗng Tiêu Đen..."
                              value={charGameProfile?.preferredRecipeName || ''}
                              onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), preferredRecipeName: e.target.value }))}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-red-900/60 text-red-100 text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-red-300/80 mb-1">Lời Thoại Khi Yêu Cầu Món</label>
                            <input
                              type="text"
                              placeholder="“Ta muốn ăn thịt ngỗng nướng giòn rụm...”"
                              value={charGameProfile?.requestDialog || ''}
                              onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), requestDialog: e.target.value }))}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-red-900/60 text-red-100 text-xs focus:outline-none focus:border-red-500"
                            />
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] text-emerald-300/80 mb-1">Lời Thoại Khen Ngợi (Nấu đúng món)</label>
                            <input
                              type="text"
                              placeholder="“Mùi vị này... rất hợp ý ta!”"
                              value={charGameProfile?.successFeedback || ''}
                              onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), successFeedback: e.target.value }))}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-emerald-900/60 text-emerald-100 text-xs focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-rose-300/80 mb-1">Lời Thoại Bình Phẩm (Nấu sai/khét)</label>
                            <input
                              type="text"
                              placeholder="“Ngươi nấu thứ gì thế này? Mau dọn đi!”"
                              value={charGameProfile?.failFeedback || ''}
                              onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), failFeedback: e.target.value }))}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-rose-900/60 text-rose-100 text-xs focus:outline-none focus:border-rose-500"
                            />
                          </div>
                        </div>
                      </div>

                      {/* Section 2: Tea Sanctuary Confession */}
                      <div className="p-3 rounded-xl bg-black/60 border border-emerald-900/40 space-y-3">
                        <span className="font-bold text-emerald-300 block font-mono flex items-center gap-1.5">
                          <Scroll className="w-3.5 h-3.5 text-emerald-400" />
                          <span>2. PHONG THƯ TÂM TÌNH (TRÀ ĐẠO HOA VIÊN)</span>
                        </span>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="block text-[11px] text-emerald-300/80 mb-1">Tiêu Đề Thư Kín</label>
                            <input
                              type="text"
                              placeholder="Ví dụ: Bức Thư Đỏ Từng Phong Kín Của Ma Tôn"
                              value={charGameProfile?.teaLetterTitle || ''}
                              onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), teaLetterTitle: e.target.value }))}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-emerald-900/60 text-emerald-100 text-xs focus:outline-none focus:border-emerald-500"
                            />
                          </div>

                          <div>
                            <label className="block text-[11px] text-emerald-300/80 mb-1">Lời Chúc / Ban Phước</label>
                            <input
                              type="text"
                              placeholder="✦ Ban Phước: Tấm Lòng Trung Nghĩa · Hảo Cảm +50"
                              value={charGameProfile?.teaBlessing || ''}
                              onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), teaBlessing: e.target.value }))}
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-emerald-900/60 text-emerald-100 text-xs focus:outline-none focus:border-emerald-500"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="block text-[11px] text-emerald-300/80 mb-1">Nội Dung Thư Tâm Tình</label>
                          <textarea
                            rows={2}
                            placeholder="“Uống chén trà của ngươi, hàn khí hàng vạn năm nơi đáy Cửu U dường như cũng phải tan chảy...”"
                            value={charGameProfile?.teaLetter || ''}
                            onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), teaLetter: e.target.value }))}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-emerald-900/60 text-emerald-100 text-xs focus:outline-none focus:border-emerald-500"
                          />
                        </div>
                      </div>

                      {/* Section 3: Trivia Question & Destiny */}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        <div className="p-3 rounded-xl bg-black/60 border border-purple-900/40 space-y-2">
                          <span className="font-bold text-purple-300 block font-mono flex items-center gap-1.5">
                            <HelpCircle className="w-3.5 h-3.5 text-purple-400" />
                            <span>3. CÂU ĐỐ TRIVIA</span>
                          </span>
                          <input
                            type="text"
                            placeholder="Câu hỏi đố về nhân vật này..."
                            value={charGameProfile?.triviaQuestion || ''}
                            onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), triviaQuestion: e.target.value }))}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-purple-900/60 text-purple-100 text-xs focus:outline-none focus:border-purple-500"
                          />
                        </div>

                        <div className="p-3 rounded-xl bg-black/60 border border-amber-900/40 space-y-2">
                          <span className="font-bold text-amber-300 block font-mono flex items-center gap-1.5">
                            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
                            <span>4. QUẺ DUYÊN & THƠ VẬN MỆNH</span>
                          </span>
                          <input
                            type="text"
                            placeholder="Thơ định mệnh (2 câu đối)..."
                            value={charGameProfile?.destinyPoem || ''}
                            onChange={(e) => setCharGameProfile(prev => ({ ...(prev || {}), destinyPoem: e.target.value }))}
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black border border-amber-900/60 text-amber-100 text-xs focus:outline-none focus:border-amber-500"
                          />
                        </div>
                      </div>

                    </div>
                  )}
                </div>

                {/* Links GGAI / Web / Link Code Prompt */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Link GGAI / Janitor / Chub</label>
                    <input
                      type="url"
                      placeholder="https://janitorai.com/characters/..."
                      value={charLinkGgai}
                      onChange={(e) => setCharLinkGgai(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Link Web / Character.ai / Bot</label>
                    <input
                      type="url"
                      placeholder="https://character.ai/chat/..."
                      value={charLinkWeb}
                      onChange={(e) => setCharLinkWeb(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Link Mã Code / Tavern Card / Drive / Khác</label>
                    <input
                      type="url"
                      placeholder="https://chub.ai/... hoặc link code/prompt"
                      value={charLinkOther}
                      onChange={(e) => setCharLinkOther(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>
                </div>

                {/* Featured in Goose Parade */}
                <div className="p-3.5 rounded-xl bg-[#160407] border border-[rgba(204,0,0,0.35)] flex items-center justify-between">
                  <div>
                    <span className="text-xs font-bold text-red-200 block">🦢 Cho Đàn Ngỗng Kéo Quảng Cáo Ở Home</span>
                    <span className="text-[11px] text-red-400/70">Hiển thị nổi bật trên banner ngỗng chạy qua khi vừa vào app</span>
                  </div>
                  <input
                    type="checkbox"
                    checked={charInParade}
                    onChange={(e) => setCharInParade(e.target.checked)}
                    className="w-5 h-5 accent-[#cc0000] rounded cursor-pointer"
                  />
                </div>

                {/* Bottom Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-[rgba(204,0,0,0.25)]">
                  {selectedCharId ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteCharId(selectedCharId)}
                      className="px-3.5 py-2 rounded-xl bg-red-950 hover:bg-red-900 border border-red-700 text-red-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                      <span>Xóa Nhân Vật Này</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer"
                    >
                      {selectedCharId ? 'Lưu Thay Đổi ✦' : '+ Tạo Character Mới ✦'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* SECTION: OPEN WORLD */}
          {activeSection === 'ow' && (
            <div className="space-y-5">
              
              {/* Open World Selector */}
              <div className="p-4 rounded-2xl bg-[#120407] border border-[rgba(204,0,0,0.35)] space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider flex items-center gap-1.5">
                    <span>✦ DANH SÁCH THẾ GIỚI HIỆN CÓ ({appData.openWorlds.length})</span>
                  </span>
                  <button
                    type="button"
                    onClick={handleResetNewOW}
                    className="px-3 py-1 rounded-xl bg-[#cc0000] hover:bg-red-700 text-white text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all shadow-sm"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>+ Thêm Thế Giới Mới</span>
                  </button>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {appData.openWorlds.map((w) => {
                    const isSelected = selectedOWId === w.id;
                    return (
                      <div
                        key={w.id}
                        className={`flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs transition-all border ${
                          isSelected
                            ? 'bg-[#cc0000] border-red-400 text-white shadow-[0_0_10px_rgba(204,0,0,0.4)] font-bold'
                            : 'bg-black/60 border-[rgba(204,0,0,0.3)] text-red-200 hover:border-[#cc0000] hover:text-white'
                        }`}
                      >
                        <button
                          type="button"
                          onClick={() => handleSelectOWToEdit(w)}
                          className="flex items-center gap-1.5 cursor-pointer"
                        >
                          <img
                            src={w.image}
                            alt=""
                            className="w-4 h-4 rounded-full object-cover border border-red-500/50"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=800&auto=format&fit=crop';
                            }}
                          />
                          <span className="max-w-[140px] truncate">{w.name}</span>
                        </button>

                        <button
                          type="button"
                          onClick={() => setConfirmDeleteOWId(w.id)}
                          className="ml-1 p-0.5 rounded hover:bg-black/50 text-red-300 hover:text-white cursor-pointer"
                          title="Xóa thế giới này"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    );
                  })}
                </div>

                {/* Inline Delete Confirmation for OW */}
                {confirmDeleteOWId && (
                  <div className="mt-3 p-3.5 rounded-xl bg-red-950 border border-red-600 animate-fadeIn flex flex-col sm:flex-row items-center justify-between gap-3 text-xs">
                    <div className="flex items-center gap-2 text-red-200">
                      <AlertTriangle className="w-4 h-4 text-amber-400 shrink-0" />
                      <span>
                        Xác nhận xóa <strong className="text-white">"{appData.openWorlds.find((w) => w.id === confirmDeleteOWId)?.name}"</strong> khỏi mộng cảnh?
                      </span>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => setConfirmDeleteOWId(null)}
                        className="px-3 py-1 rounded-lg bg-black/60 hover:bg-black text-red-300 border border-[rgba(204,0,0,0.4)] cursor-pointer"
                      >
                        Hủy
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteOW(confirmDeleteOWId)}
                        className="px-3.5 py-1 rounded-lg bg-[#cc0000] hover:bg-red-700 text-white font-bold cursor-pointer shadow-[0_0_10px_rgba(204,0,0,0.5)]"
                      >
                        Xác Nhận Xóa
                      </button>
                    </div>
                  </div>
                )}
              </div>

              {/* Form Body */}
              <form onSubmit={handleSaveOW} className="space-y-4">
                <div className="flex items-center justify-between border-b border-[rgba(204,0,0,0.25)] pb-2">
                  <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow">
                    {selectedOWId ? `Chỉnh sửa: ${owName || 'Thế giới'}` : '+ Thêm Vũ Trụ Open World Mới'}
                  </h3>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Tên Thế Giới *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Tàn Mộng Chi Cảnh · 残梦之境"
                      value={owName}
                      onChange={(e) => setOwName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Thể Loại Bối Cảnh *</label>
                    <input
                      type="text"
                      required
                      placeholder="Dark Gothic / Cyberpunk / Dị Giới"
                      value={owGenre}
                      onChange={(e) => setOwGenre(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>
                </div>

                {/* Image */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Ảnh Bối Cảnh / Bản Đồ Thế Giới *</label>
                  <div className="flex flex-col sm:flex-row gap-2">
                    <input
                      type="text"
                      required
                      placeholder="Dán link ảnh thế giới"
                      value={owImage}
                      onChange={(e) => setOwImage(e.target.value)}
                      className="flex-1 px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                    <label className="px-3.5 py-2 rounded-xl bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer">
                      <Upload className="w-3.5 h-3.5" />
                      <span>Tải tệp</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="hidden"
                        onChange={(e) => handleImageFileUpload(e, setOwImage)}
                      />
                    </label>
                  </div>
                </div>

                {/* Premise */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Tóm Tắt Tiền Đề Thế Giới *</label>
                  <textarea
                    rows={2}
                    required
                    placeholder="Một thế giới nơi những mảnh vỡ giấc mơ của muôn loài hội tụ..."
                    value={owPremise}
                    onChange={(e) => setOwPremise(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                {/* Factions */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Các Phe Phái / Thế Lực</label>
                  <textarea
                    rows={2}
                    placeholder="✦ Phe Mộng Du Giả&#10;✦ Phe Chấp Chế Tàn Tro"
                    value={owFactions}
                    onChange={(e) => setOwFactions(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                {/* Full Lore */}
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Toàn Bộ Lore & Luật Lệ Mộng Cảnh *</label>
                  <textarea
                    rows={5}
                    required
                    placeholder="Chi tiết luật lệ, sự kiện bão tàn tro, cách tạo nhân vật tham gia..."
                    value={owLore}
                    onChange={(e) => setOwLore(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000] font-serif leading-relaxed"
                  />
                </div>

                {/* Links GGAI / Web / Link Code Prompt */}
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Link GGAI</label>
                    <input
                      type="url"
                      placeholder="https://janitorai.com/..."
                      value={owLinkGgai}
                      onChange={(e) => setOwLinkGgai(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Link Web / Bản Đồ</label>
                    <input
                      type="url"
                      placeholder="https://character.ai/... hoặc link web"
                      value={owLinkWeb}
                      onChange={(e) => setOwLinkWeb(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Link Mã Code / JSON / Thiết Lập</label>
                    <input
                      type="url"
                      placeholder="https://... link mã code/thiết lập"
                      value={owLinkOther}
                      onChange={(e) => setOwLinkOther(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>
                </div>

                {/* Bottom Action Buttons */}
                <div className="flex items-center justify-between pt-4 border-t border-[rgba(204,0,0,0.25)]">
                  {selectedOWId ? (
                    <button
                      type="button"
                      onClick={() => setConfirmDeleteOWId(selectedOWId)}
                      className="px-3.5 py-2 rounded-xl bg-red-950 hover:bg-red-900 border border-red-700 text-red-200 text-xs font-semibold flex items-center gap-1.5 cursor-pointer transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-400" />
                      <span>Xóa Thế Giới Này</span>
                    </button>
                  ) : (
                    <div />
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={onClose}
                      className="px-4 py-2 rounded-xl bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs cursor-pointer"
                    >
                      Hủy
                    </button>
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer"
                    >
                      {selectedOWId ? 'Lưu Thay Đổi ✦' : '+ Tạo Thế Giới Mới ✦'}
                    </button>
                  </div>
                </div>
              </form>
            </div>
          )}

          {/* SECTION: GALLERY */}
          {activeSection === 'gallery' && (
            <div className="space-y-6">
              
              {/* Existing Gallery List with delete */}
              <div className="p-4 rounded-2xl bg-[#120407] border border-[rgba(204,0,0,0.35)] space-y-3">
                <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider block">
                  ✦ QUẢN LÝ ẢNH TRONG KHO ({appData.gallery.length})
                </span>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 max-h-48 overflow-y-auto">
                  {appData.gallery.map((g) => (
                    <div key={g.id} className="relative group rounded-xl overflow-hidden border border-[rgba(204,0,0,0.3)] bg-black">
                      <img src={g.image} alt={g.title} className="w-full h-24 object-cover" />
                      <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col justify-between p-2">
                        <span className="text-[10px] text-white truncate font-medium">{g.title}</span>
                        <button
                          type="button"
                          onClick={() => handleDeleteGallery(g.id)}
                          className="self-end p-1 rounded bg-[#cc0000] text-white text-xs hover:bg-red-700 cursor-pointer"
                          title="Xóa ảnh"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Mode Toggle: Single vs Batch Multi-upload */}
              <div className="flex items-center gap-2 p-1.5 rounded-xl bg-black/60 border border-[rgba(204,0,0,0.3)]">
                <button
                  type="button"
                  onClick={() => setGalleryMode('single')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    galleryMode === 'single'
                      ? 'bg-[#cc0000] text-white shadow-sm'
                      : 'text-red-400 hover:text-red-200'
                  }`}
                >
                  Đăng 1 Ảnh Chi Tiết
                </button>
                <button
                  type="button"
                  onClick={() => setGalleryMode('batch')}
                  className={`flex-1 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 ${
                    galleryMode === 'batch'
                      ? 'bg-[#cc0000] text-white shadow-sm'
                      : 'text-red-400 hover:text-red-200'
                  }`}
                >
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Đăng Nhiều Ảnh Cùng Lúc (Batch)</span>
                </button>
              </div>

              {/* MODE 1: Single Image Upload */}
              {galleryMode === 'single' ? (
                <form onSubmit={handleSaveGallery} className="space-y-4">
                  <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow">
                    + Đăng Tải 1 Ảnh / Typography / Concept Art Mới
                  </h3>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Tên Tác Phẩm / Poster *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Typography Concept: Tàn Mộng · 残梦"
                      value={galTitle}
                      onChange={(e) => setGalTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Phân Loại Ảnh</label>
                    <input
                      type="text"
                      placeholder="Typography / Poster / Lore Art / Character Art"
                      value={galCategory}
                      onChange={(e) => setGalCategory(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Hình Ảnh (URL hoặc Tải tệp lên) *</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        required
                        placeholder="Dán link ảnh"
                        value={galImage}
                        onChange={(e) => setGalImage(e.target.value)}
                        className="flex-1 px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                      />
                      <label className="px-3.5 py-2 rounded-xl bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Tải tệp ảnh</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageFileUpload(e, setGalImage)}
                        />
                      </label>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Nội Dung / Mô Tả Tác Phẩm</label>
                    <textarea
                      rows={3}
                      placeholder="Mô tả ý tưởng thiết kế typography hoặc bối cảnh bức tranh..."
                      value={galContent}
                      onChange={(e) => setGalContent(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div className="flex justify-end gap-2 pt-4">
                    <button
                      type="submit"
                      className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer"
                    >
                      Đăng Lên Kho Ảnh ✦
                    </button>
                  </div>
                </form>
              ) : (
                /* MODE 2: Multi-Image Batch Upload */
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow flex items-center gap-2">
                      <span>✦ Đăng Nhiều Ảnh Cùng Lúc (Multi-Upload)</span>
                    </h3>
                    <span className="text-xs text-red-400 font-mono">
                      Đã chọn: {batchUploadedImages.length} ảnh
                    </span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-red-300 mb-1">Phân Loại Chung Cho Bộ Ảnh</label>
                      <input
                        type="text"
                        value={batchDefaultCategory}
                        onChange={(e) => setBatchDefaultCategory(e.target.value)}
                        placeholder="Typography / Poster / Artwork"
                        className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                      />
                    </div>

                    <div className="flex items-end">
                      <label className="w-full py-2 px-4 rounded-xl bg-gradient-to-r from-[#2a060b] to-[#400810] hover:from-[#3a080f] hover:to-[#550b16] border border-[rgba(204,0,0,0.6)] text-red-100 text-xs font-bold flex items-center justify-center gap-2 cursor-pointer shadow-[0_0_15px_rgba(204,0,0,0.3)]">
                        <Upload className="w-4 h-4 text-red-400" />
                        <span>Chọn nhiều ảnh từ máy (Giữ Ctrl/Shift)</span>
                        <input
                          type="file"
                          accept="image/*"
                          multiple
                          className="hidden"
                          onChange={handleMultiImageFileUpload}
                        />
                      </label>
                    </div>
                  </div>

                  {/* Previews of selected batch images */}
                  {batchUploadedImages.length > 0 ? (
                    <div className="space-y-3 pt-2">
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-mono text-red-300 font-bold">
                          Xem trước & Đổi tên ảnh trước khi đăng ({batchUploadedImages.length} ảnh):
                        </span>
                        <button
                          type="button"
                          onClick={() => setBatchUploadedImages([])}
                          className="text-[11px] text-red-400 hover:text-red-200 underline cursor-pointer"
                        >
                          Xóa tất cả
                        </button>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-h-64 overflow-y-auto p-2 rounded-xl bg-black/50 border border-[rgba(204,0,0,0.25)]">
                        {batchUploadedImages.map((img, index) => (
                          <div key={img.id} className="flex gap-2.5 p-2 rounded-lg bg-[#140407] border border-[rgba(204,0,0,0.3)] items-center">
                            <img src={img.url} alt="" className="w-14 h-14 object-cover rounded-md border border-red-900 shrink-0" />
                            <div className="flex-1 min-w-0 space-y-1">
                              <input
                                type="text"
                                value={img.title}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setBatchUploadedImages((prev) =>
                                    prev.map((item, i) => (i === index ? { ...item, title: val } : item))
                                  );
                                }}
                                placeholder="Tên tác phẩm..."
                                className="w-full px-2 py-1 rounded bg-black/80 border border-[rgba(204,0,0,0.3)] text-red-100 text-xs"
                              />
                              <input
                                type="text"
                                value={img.category}
                                onChange={(e) => {
                                  const val = e.target.value;
                                  setBatchUploadedImages((prev) =>
                                    prev.map((item, i) => (i === index ? { ...item, category: val } : item))
                                  );
                                }}
                                placeholder="Phân loại..."
                                className="w-full px-2 py-0.5 rounded bg-black/80 border border-[rgba(204,0,0,0.3)] text-red-300 text-[10px]"
                              />
                            </div>
                            <button
                              type="button"
                              onClick={() => setBatchUploadedImages((prev) => prev.filter((_, i) => i !== index))}
                              className="p-1 rounded bg-red-950/80 hover:bg-red-900 text-red-400 hover:text-white"
                              title="Bỏ ảnh này"
                            >
                              <Trash2 className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ))}
                      </div>

                      <div className="flex justify-end gap-2 pt-2">
                        <button
                          type="button"
                          onClick={handleSaveBatchGallery}
                          className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-bold shadow-[0_0_20px_rgba(204,0,0,0.5)] cursor-pointer flex items-center gap-2"
                        >
                          <Check className="w-4 h-4" />
                          <span>Đăng Tất Cả {batchUploadedImages.length} Ảnh Lên Kho ✦</span>
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="p-8 rounded-xl bg-black/40 border border-dashed border-[rgba(204,0,0,0.3)] text-center">
                      <p className="text-xs text-red-400/80 font-serif">
                        Chưa chọn ảnh nào. Nhấp nút "Chọn nhiều ảnh từ máy" ở trên để chọn đồng thời nhiều ảnh poster/typography.
                      </p>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}

          {/* SECTION: PROJECT */}
          {activeSection === 'project' && (
            <div className="space-y-6">
              
              {/* Existing Projects List with delete */}
              <div className="p-4 rounded-2xl bg-[#120407] border border-[rgba(204,0,0,0.35)] space-y-3">
                <span className="text-xs font-mono font-bold text-red-400 uppercase tracking-wider block">
                  ✦ QUẢN LÝ DỰ ÁN TRONG KHO ({appData.projects.length})
                </span>
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {appData.projects.map((p) => (
                    <div key={p.id} className="flex items-center justify-between p-2.5 rounded-xl bg-black/60 border border-[rgba(204,0,0,0.3)] text-xs">
                      <div>
                        <span className="font-bold text-red-200 block">{p.title}</span>
                        <span className="text-[11px] text-red-400/80">{p.status} · {p.progress}%</span>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(p.id)}
                        className="p-1.5 rounded bg-red-950 hover:bg-red-900 border border-red-700 text-red-300 cursor-pointer"
                        title="Xóa dự án"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              {/* Add Project Form */}
              <form onSubmit={handleSaveProject} className="space-y-4">
                <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow">
                  + Cập Nhật Dự Án Đang Phát Triển (Kho Dự Án)
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Tiêu Đề Dự Án *</label>
                    <input
                      type="text"
                      required
                      placeholder="Ví dụ: Bot BL Cổ Phong: Huyết Long Chi Ái"
                      value={prjTitle}
                      onChange={(e) => setPrjTitle(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Tên Đối Tượng / Char / OW *</label>
                    <input
                      type="text"
                      required
                      placeholder="Long Vương Ngao Diệp"
                      value={prjTargetName}
                      onChange={(e) => setPrjTargetName(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Phân Loại</label>
                    <select
                      value={prjType}
                      onChange={(e) => setPrjType(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    >
                      <option value="Char">Char Roleplay</option>
                      <option value="OW">Open World</option>
                      <option value="Sự kiện">Sự kiện đặc biệt</option>
                      <option value="Ngoại truyện">Ngoại truyện</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Trạng Thái Dự Án</label>
                    <select
                      value={prjStatus}
                      onChange={(e) => setPrjStatus(e.target.value as any)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    >
                      <option value="Lên ý tưởng">Lên ý tưởng</option>
                      <option value="Viết lore & kịch bản">Viết lore & kịch bản</option>
                      <option value="Prompt & Bot test">Prompt & Bot test</option>
                      <option value="Sắp debut">Sắp debut</option>
                      <option value="Đã hoàn thiện">Đã hoàn thiện</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Tiến Độ (%): {prjProgress}%</label>
                    <input
                      type="range"
                      min="0"
                      max="100"
                      value={prjProgress}
                      onChange={(e) => setPrjProgress(Number(e.target.value))}
                      className="w-full accent-[#cc0000]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Ngày Dự Kiến Ra Mắt</label>
                    <input
                      type="text"
                      placeholder="Ví dụ: 15/09/2026"
                      value={prjDate}
                      onChange={(e) => setPrjDate(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Ảnh Preview (Tùy chọn)</label>
                    <input
                      type="text"
                      placeholder="Link ảnh minh họa"
                      value={prjImage}
                      onChange={(e) => setPrjImage(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Mô Tả Ngắn Về Dự Án</label>
                  <textarea
                    rows={3}
                    placeholder="Mô tả nội dung bot đang phát triển..."
                    value={prjDesc}
                    onChange={(e) => setPrjDesc(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-4">
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer"
                  >
                    Lưu Tiến Độ Dự Án ✦
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* SECTION: PROFILE */}
          {activeSection === 'profile' && (
            <form onSubmit={handleSaveProfile} className="space-y-4">
              <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow">
                Chỉnh Sửa Hồ Sơ & Thông Tin Mộng Tàn
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Tên Tác Giả</label>
                  <input
                    type="text"
                    value={profName}
                    onChange={(e) => setProfName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Biệt Danh / Tên Phụ</label>
                  <input
                    type="text"
                    value={profAltName}
                    onChange={(e) => setProfAltName(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Ngày / Tháng Sinh</label>
                  <input
                    type="text"
                    value={profBirthday}
                    onChange={(e) => setProfBirthday(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Ngày Debut</label>
                  <input
                    type="text"
                    value={profDebutDate}
                    onChange={(e) => setProfDebutDate(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-medium text-red-300 mb-1">Sở Thích</label>
                <input
                  type="text"
                  value={profHobbies}
                  onChange={(e) => setProfHobbies(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                />
              </div>

              <div>
                <label className="block text-xs font-medium text-red-300 mb-1">Lý Do Debut</label>
                <textarea
                  rows={2}
                  value={profDebutReason}
                  onChange={(e) => setProfDebutReason(e.target.value)}
                  className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Discord Tag</label>
                  <input
                    type="text"
                    value={profDiscord}
                    onChange={(e) => setProfDiscord(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>

                <div>
                  <label className="block text-xs font-medium text-red-300 mb-1">Câu Tiếng Pháp (Subtitle)</label>
                  <input
                    type="text"
                    value={profFrench}
                    onChange={(e) => setProfFrench(e.target.value)}
                    className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-4">
                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-semibold shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer"
                >
                  Lưu Hồ Sơ ✦
                </button>
              </div>
            </form>
          )}

          {/* SECTION: COMMISSION & DONATE */}
          {activeSection === 'commission' && (
            <div className="space-y-5">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-[rgba(204,0,0,0.25)] pb-3">
                <div>
                  <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow flex items-center gap-2">
                    <DollarSign className="w-4 h-4 text-amber-400" />
                    <span>Chỉnh Sửa Toàn Diện Nội Dung Commission & Donate</span>
                  </h3>
                  <p className="text-[11px] text-red-400/80 font-serif">
                    Tùy chỉnh bảng giá các gói commission, quy trình nhận đơn, QR donate và thông tin tài khoản.
                  </p>
                </div>
              </div>

              {/* Commission Sub Tabs */}
              <div className="flex items-center gap-1.5 p-1 rounded-xl bg-black/70 border border-[rgba(204,0,0,0.3)] overflow-x-auto">
                <button
                  type="button"
                  onClick={() => setCommSubTab('packages')}
                  className={`flex-1 min-w-[140px] py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
                    commSubTab === 'packages'
                      ? 'bg-gradient-to-r from-red-800 to-[#cc0000] text-white shadow-sm'
                      : 'text-red-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Package className="w-3.5 h-3.5" />
                  <span>Các Gói Commission ({commPackages.length})</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCommSubTab('workflow')}
                  className={`flex-1 min-w-[140px] py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
                    commSubTab === 'workflow'
                      ? 'bg-gradient-to-r from-red-800 to-[#cc0000] text-white shadow-sm'
                      : 'text-red-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>Lời Nhắn & Quy Trình</span>
                </button>

                <button
                  type="button"
                  onClick={() => setCommSubTab('bank')}
                  className={`flex-1 min-w-[140px] py-2 px-3 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center justify-center gap-1.5 whitespace-nowrap ${
                    commSubTab === 'bank'
                      ? 'bg-gradient-to-r from-red-800 to-[#cc0000] text-white shadow-sm'
                      : 'text-red-300 hover:text-white hover:bg-white/5'
                  }`}
                >
                  <Coffee className="w-3.5 h-3.5" />
                  <span>QR Donate & Ngân Hàng</span>
                </button>
              </div>

              {/* SUB-TAB 1: PACKAGES MANAGER */}
              {commSubTab === 'packages' && (
                <div className="space-y-6">
                  {/* Top Header & Quick Add */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-black/60 p-3.5 rounded-xl border border-[rgba(204,0,0,0.3)]">
                    <div>
                      <span className="text-xs font-mono font-bold text-red-300 uppercase tracking-wider flex items-center gap-2">
                        <span>✦ CÁC GÓI COMMISSION ĐANG HIỂN THỊ ({commPackages.length})</span>
                      </span>
                      <p className="text-[11px] text-red-400/80 mt-0.5">
                        Bạn có thể gõ trực tiếp vào các ô bên dưới để sửa tên, giá, mô tả và quyền lợi của từng gói ngay tức thì.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={handleAddNewPackageDirectly}
                      className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-red-700 to-[#cc0000] hover:from-red-600 hover:to-red-500 text-white text-xs font-bold shadow-[0_0_15px_rgba(204,0,0,0.4)] cursor-pointer flex items-center justify-center gap-1.5 shrink-0 transition-all hover:scale-102"
                    >
                      <Plus className="w-4 h-4" />
                      <span>+ Thêm Gói Commission Mới</span>
                    </button>
                  </div>

                  {/* List of Live-Editable Package Cards */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {commPackages.map((pkg, index) => (
                      <div
                        key={pkg.id}
                        className={`p-4 rounded-2xl border transition-all flex flex-col justify-between space-y-3.5 relative ${
                          pkg.popular
                            ? 'bg-[#180407] border-[#cc0000] shadow-[0_0_20px_rgba(204,0,0,0.35)]'
                            : 'bg-black/70 border-[rgba(204,0,0,0.35)] hover:border-[rgba(204,0,0,0.6)]'
                        }`}
                      >
                        {/* Top index & popular toggle */}
                        <div className="flex items-center justify-between border-b border-[rgba(204,0,0,0.2)] pb-2.5">
                          <div className="flex items-center gap-2">
                            <span className="w-5 h-5 rounded-full bg-red-950/80 border border-[rgba(204,0,0,0.4)] text-[10px] font-mono font-bold text-red-300 flex items-center justify-center">
                              #{index + 1}
                            </span>
                            <span className="text-[11px] font-serif-dream text-red-300 font-bold">
                              Gói Commission
                            </span>
                          </div>

                          <div className="flex items-center gap-2">
                            <button
                              type="button"
                              onClick={() => handleTogglePopularPackage(pkg.id)}
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border transition-all cursor-pointer ${
                                pkg.popular
                                  ? 'bg-[#cc0000] border-red-300 text-white shadow-sm'
                                  : 'bg-black/50 border-[rgba(204,0,0,0.3)] text-red-400/60 hover:text-red-300'
                              }`}
                              title="Nhấp để gắn/hủy nhãn Được Yêu Thích Nhất"
                            >
                              {pkg.popular ? '★ Được Yêu Thích Nhất' : '☆ Đặt Yêu Thích'}
                            </button>

                            {confirmDeletePkgId === pkg.id ? (
                              <div className="flex items-center gap-1">
                                <button
                                  type="button"
                                  onClick={() => handleDeletePackage(pkg.id)}
                                  className="px-2 py-0.5 rounded bg-red-700 text-white text-[10px] font-bold hover:bg-red-600 cursor-pointer"
                                >
                                  Xóa
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeletePkgId(null)}
                                  className="px-2 py-0.5 rounded bg-black/60 text-red-300 text-[10px] hover:bg-black cursor-pointer"
                                >
                                  Hủy
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeletePkgId(pkg.id)}
                                className="p-1 rounded text-red-400/60 hover:text-red-300 hover:bg-red-950/50 cursor-pointer"
                                title="Xóa gói này"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            )}
                          </div>
                        </div>

                        {/* Title & Tag Inputs */}
                        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                          <div className="sm:col-span-2">
                            <label className="block text-[10px] font-mono uppercase text-red-400/80 mb-0.5">
                              Tên Gói
                            </label>
                            <input
                              type="text"
                              value={pkg.title}
                              onChange={(e) => handleUpdatePackageField(pkg.id, 'title', e.target.value)}
                              placeholder="Tên gói commission"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs font-semibold focus:outline-none focus:border-[#cc0000]"
                            />
                          </div>

                          <div>
                            <label className="block text-[10px] font-mono uppercase text-red-400/80 mb-0.5">
                              Tag / Thể Loại
                            </label>
                            <input
                              type="text"
                              value={pkg.tag}
                              onChange={(e) => handleUpdatePackageField(pkg.id, 'tag', e.target.value)}
                              placeholder="Roleplay / OW"
                              className="w-full px-2.5 py-1.5 rounded-lg bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                            />
                          </div>
                        </div>

                        {/* Price Input */}
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-red-400/80 mb-0.5">
                            Mức Giá Hiển Thị
                          </label>
                          <input
                            type="text"
                            value={pkg.price}
                            onChange={(e) => handleUpdatePackageField(pkg.id, 'price', e.target.value)}
                            placeholder="150.000đ - 250.000đ"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-300 font-bold font-serif-dream text-xs focus:outline-none focus:border-[#cc0000]"
                          />
                        </div>

                        {/* Description Input */}
                        <div>
                          <label className="block text-[10px] font-mono uppercase text-red-400/80 mb-0.5">
                            Mô Tả Ngắn Về Gói
                          </label>
                          <textarea
                            rows={2}
                            value={pkg.description}
                            onChange={(e) => handleUpdatePackageField(pkg.id, 'description', e.target.value)}
                            placeholder="Mô tả tóm tắt nội dung gói..."
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-200/90 text-xs focus:outline-none focus:border-[#cc0000] font-serif leading-relaxed"
                          />
                        </div>

                        {/* Features List Input */}
                        <div>
                          <div className="flex items-center justify-between mb-0.5">
                            <label className="block text-[10px] font-mono uppercase text-red-400/80">
                              Quyền Lợi & Tính Năng (Mỗi dòng 1 ý)
                            </label>
                            <span className="text-[9px] text-red-400/60 font-mono">Checklist</span>
                          </div>
                          <textarea
                            rows={3}
                            value={pkg.features ? pkg.features.join('\n') : ''}
                            onChange={(e) => handleUpdatePackageFeatures(pkg.id, e.target.value)}
                            placeholder="Viết Persona chi tiết (1000+ từ)&#10;Greeting cuốn hút&#10;Test & tinh chỉnh prompt"
                            className="w-full px-2.5 py-1.5 rounded-lg bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-200/80 text-xs focus:outline-none focus:border-[#cc0000] font-mono leading-relaxed"
                          />
                        </div>
                      </div>
                    ))}

                    {/* Quick Add Card at the end */}
                    <div
                      onClick={handleAddNewPackageDirectly}
                      className="p-6 rounded-2xl border-2 border-dashed border-[rgba(204,0,0,0.35)] hover:border-[#cc0000] bg-black/30 hover:bg-red-950/20 flex flex-col items-center justify-center text-center gap-2 cursor-pointer transition-all min-h-[220px] group"
                    >
                      <div className="w-10 h-10 rounded-full bg-red-950/60 border border-[rgba(204,0,0,0.4)] text-red-300 group-hover:text-white group-hover:scale-110 flex items-center justify-center transition-all">
                        <Plus className="w-5 h-5" />
                      </div>
                      <span className="font-serif-dream text-sm font-bold text-red-300 group-hover:text-red-200">
                        + Thêm Gói Commission Mới
                      </span>
                      <p className="text-[11px] text-red-400/70 max-w-xs font-serif">
                        Tạo thêm một gói bảng giá mới và tùy chỉnh nội dung theo ý bạn
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* SUB-TAB 2: WORKFLOW & INTRO TEXT */}
              {commSubTab === 'workflow' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">
                      Mô Tả Ngắn Giới Thiệu Commission (Banner Intro)
                    </label>
                    <textarea
                      rows={2}
                      value={commIntroText}
                      onChange={(e) => setCommIntroText(e.target.value)}
                      placeholder="Khiều một ly matcha latte 🍵 hoặc đặt làm riêng một Character / Open World..."
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-1">
                      <label className="block text-xs font-medium text-red-300">
                        Quy Trình Nhận Commission & Các Bước Thực Hiện / Lưu Ý (Hỗ trợ xuống dòng)
                      </label>
                      <span className="text-[10px] text-red-400 font-mono">Hiển thị trong khung ghi chú</span>
                    </div>
                    <textarea
                      rows={6}
                      value={commWorkflowNotes}
                      onChange={(e) => setCommWorkflowNotes(e.target.value)}
                      placeholder={`1. Trao đổi ý tưởng, bối cảnh, tính cách nhân vật hoặc thế giới bạn mong muốn.\n2. Mộng Tàn lên bản nháp kịch bản mở đầu (greeting) và bảng thiết lập (persona).\n3. Tiến hành test phản hồi trên nền tảng AI bạn chỉ định, chỉnh sửa từ ngữ đến khi bạn ưng ý nhất.`}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000] font-sans leading-relaxed"
                    />
                  </div>
                </div>
              )}

              {/* SUB-TAB 3: BANK & QR CODE */}
              {commSubTab === 'bank' && (
                <div className="space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Ảnh QR Donate (URL hoặc Tải tệp lên)</label>
                    <div className="flex flex-col sm:flex-row gap-2">
                      <input
                        type="text"
                        value={commQr}
                        onChange={(e) => setCommQr(e.target.value)}
                        placeholder="Link ảnh QR"
                        className="flex-1 px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                      />
                      <label className="px-3.5 py-2 rounded-xl bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] text-red-300 text-xs font-medium flex items-center justify-center gap-1.5 cursor-pointer">
                        <Upload className="w-3.5 h-3.5" />
                        <span>Tải ảnh QR</span>
                        <input
                          type="file"
                          accept="image/*"
                          className="hidden"
                          onChange={(e) => handleImageFileUpload(e, setCommQr)}
                        />
                      </label>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-red-300 mb-1">Tên Ngân Hàng / Ví Điện Tử</label>
                      <input
                        type="text"
                        value={commBankName}
                        onChange={(e) => setCommBankName(e.target.value)}
                        placeholder="MB Bank / Vietcombank / MoMo"
                        className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-red-300 mb-1">Số Tài Khoản</label>
                      <input
                        type="text"
                        value={commAccountNo}
                        onChange={(e) => setCommAccountNo(e.target.value)}
                        placeholder="9999-MONG-TAN"
                        className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-red-300 mb-1">Chủ Tài Khoản</label>
                      <input
                        type="text"
                        value={commAccountHolder}
                        onChange={(e) => setCommAccountHolder(e.target.value)}
                        placeholder="MỘNG TÀN · TÀN MỘNG"
                        className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">
                      Link Đặt Cơm / Form Commission (Google Form / Ko-fi / PlayerDuo)
                    </label>
                    <input
                      type="url"
                      placeholder="https://forms.gle/..."
                      value={commOrderUrl}
                      onChange={(e) => setCommOrderUrl(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-red-300 mb-1">Link Facebook</label>
                      <input
                        type="url"
                        value={commFacebook}
                        onChange={(e) => setCommFacebook(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-medium text-red-300 mb-1">Link Facebook Group</label>
                      <input
                        type="url"
                        value={commFacebookGroup}
                        onChange={(e) => setCommFacebookGroup(e.target.value)}
                        className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-red-300 mb-1">Link Carrd Cá Nhân</label>
                    <input
                      type="url"
                      value={commCarrd}
                      onChange={(e) => setCommCarrd(e.target.value)}
                      className="w-full px-3 py-2 rounded-xl bg-black/80 border border-[rgba(204,0,0,0.35)] text-red-100 text-xs focus:outline-none focus:border-[#cc0000]"
                    />
                  </div>
                </div>
              )}

              {/* Master Save Button for Commission */}
              <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-4 border-t border-[rgba(204,0,0,0.25)]">
                <span className="text-xs text-red-400/80 font-serif">
                  * Nhấp lưu để áp dụng ngay toàn bộ các gói, quy trình và thông tin donate.
                </span>

                <button
                  type="button"
                  onClick={handleSaveCommission}
                  className="w-full sm:w-auto px-6 py-2.5 rounded-xl bg-gradient-to-r from-red-700 via-[#cc0000] to-red-600 hover:from-red-600 hover:to-red-500 text-white text-xs font-bold shadow-[0_0_20px_rgba(204,0,0,0.4)] cursor-pointer flex items-center justify-center gap-2 transition-all hover:scale-102"
                >
                  <Save className="w-4 h-4" />
                  <span>Lưu Toàn Bộ Nội Dung Commission ✦</span>
                </button>
              </div>
            </div>
          )}

          {/* SECTION: BACKUP & EXPORT */}
          {activeSection === 'backup' && (
            <div className="space-y-6">
              <h3 className="font-serif-dream text-base font-bold text-red-200 text-glow">
                Sao Lưu Dữ Liệu & Khôi Phục (Backup Data)
              </h3>

              <p className="text-xs text-red-300/80 leading-relaxed font-serif">
                Mọi thông tin bạn thêm, sửa, xóa đều được tự động lưu vào bộ nhớ trình duyệt (localStorage). 
                Để đảm bảo an toàn tuyệt đối khi đổi thiết bị hoặc xóa cookie, bạn có thể xuất tệp JSON sao lưu về máy bất cứ lúc nào!
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                <button
                  onClick={handleExportBackup}
                  className="p-5 rounded-2xl bg-[#180407] hover:bg-red-950 border border-[rgba(204,0,0,0.4)] flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer"
                >
                  <Download className="w-6 h-6 text-red-400" />
                  <span className="font-bold text-red-200 text-sm">Xuất Tệp Sao Lưu (Export JSON)</span>
                  <span className="text-[11px] text-red-400/70">Tải tệp chứa toàn bộ nhân vật, OW, ảnh và cấu hình</span>
                </button>

                <label className="p-5 rounded-2xl bg-black/60 hover:bg-[#180407] border border-[rgba(204,0,0,0.35)] flex flex-col items-center justify-center gap-2 text-center transition-colors cursor-pointer">
                  <Upload className="w-6 h-6 text-emerald-400" />
                  <span className="font-bold text-emerald-300 text-sm">Nhập Tệp Sao Lưu (Import JSON)</span>
                  <span className="text-[11px] text-red-400/70">Khôi phục lại dữ liệu từ tệp json đã lưu</span>
                  <input
                    type="file"
                    accept=".json"
                    className="hidden"
                    onChange={handleImportBackup}
                  />
                </label>
              </div>
            </div>
          )}

        </div>

        {/* Footer notification */}
        {savedSuccess && (
          <div className="p-3 bg-[#180407] border-t border-emerald-500 text-emerald-300 text-xs font-semibold flex items-center justify-center gap-2 animate-fadeIn">
            <Check className="w-4 h-4 text-emerald-400" />
            <span>{savedMessage || 'Đã lưu thành công dữ liệu vào mộng cảnh!'}</span>
          </div>
        )}

      </div>
    </div>
  );
};
