import React, { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { STUDIO_TEMPLATES_50 } from '../templates/studioTemplates50';
import { MARKETPLACE_TEMPLATES_50, MarketplaceItem } from '../templates/marketplaceTemplates50';
import { TemplateDefinition } from '../templates/decks/types';
import {
  Sparkles,
  Globe,
  Upload,
  X,
  Search,
  Plus,
  RefreshCw,
  Eye,
  ChevronLeft,
  ChevronRight,
  Download,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Layers,
  Layout,
  Smartphone,
  Presentation,
  User,
  Share2
} from 'lucide-react';
import { ElementRenderer } from './ElementRenderer';
import { useDialog } from './dialogs/DialogProvider';
import { useTranslation } from '../i18n/PolyglotContext';
import { useTheme } from '../theme/ThemeContext';
import {
  listTemplates,
  getTemplate,
  uploadTemplate,
  isLoggedIn,
} from '../utils/apiClient';
import { DesignProject, DesignMode, Slide } from '../types';

const TemplateCardThumbnail: React.FC<{ slide: Slide }> = ({ slide }) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(0.15);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const update = () => {
      const w = el.clientWidth;
      if (w > 0) {
        setScale(w / (slide.width || 1920));
      }
    };
    update();
    const ro = new ResizeObserver(update);
    ro.observe(el);
    return () => ro.disconnect();
  }, [slide.width]);

  return (
    <div ref={containerRef} className="absolute inset-0 pointer-events-none origin-top-left overflow-hidden">
      <div
        style={{
          width: slide.width || 1920,
          height: slide.height || 1080,
          transform: `scale(${scale})`,
          transformOrigin: '0 0',
          backgroundColor: slide.background || '#090d16',
        }}
        className="relative select-none"
      >
        {slide.elements.map(el => {
          if (el.hidden) return null;
          return (
            <div
              key={el.id}
              style={{
                position: 'absolute',
                left: el.x,
                top: el.y,
                width: el.width,
                height: el.height,
                transform: [
                  el.rotation ? `rotate(${el.rotation}deg)` : '',
                  el.flipX ? 'scaleX(-1)' : '',
                  el.flipY ? 'scaleY(-1)' : '',
                ].filter(Boolean).join(' ') || undefined,
                zIndex: el.zIndex,
                opacity: el.opacity !== undefined ? el.opacity : 1,
              }}
            >
              <ElementRenderer element={el} isSelected={false} isThumbnail={true} />
            </div>
          );
        })}
      </div>
    </div>
  );
};

interface TemplatesModalProps {
  isOpen?: boolean;
  initialTab?: 'studio' | 'marketplace' | 'upload';
  onSelectTemplate: (template: TemplateDefinition) => void;
  onAppendTemplate?: (template: TemplateDefinition) => void;
  onInsertSingleSlide?: (slide: Slide, templateName?: string) => void;
  currentSlideCount?: number;
  currentProject?: DesignProject | null;
  showToast?: (msg: string) => void;
  onClose: () => void;
}

export const TemplatesModal: React.FC<TemplatesModalProps> = ({
  initialTab = 'studio',
  onSelectTemplate,
  onAppendTemplate,
  onInsertSingleSlide,
  currentSlideCount = 1,
  currentProject,
  showToast,
  onClose,
}) => {
  const { confirm, alert: dialogAlert } = useDialog();
  const { t } = useTranslation();
  const { isDark } = useTheme();

  // Active Main Tab
  const [activeTab, setActiveTab] = useState<'studio' | 'marketplace' | 'upload'>(initialTab);

  // Search & Category Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<'all' | 'slide' | 'uiux' | 'graphic'>('all');

  // Preview Lightbox
  const [previewTemplate, setPreviewTemplate] = useState<TemplateDefinition | null>(null);
  const [previewSlideIdx, setPreviewSlideIdx] = useState(0);
  const thumbStripRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll thumbnail strip so the active slide button is always in view and starts at slide 1
  useEffect(() => {
    if (!previewTemplate) return;
    if (previewSlideIdx === 0 && thumbStripRef.current) {
      thumbStripRef.current.scrollLeft = 0;
    } else {
      const activeBtn = document.getElementById(`template-preview-thumb-${previewSlideIdx}`);
      activeBtn?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
    }
  }, [previewSlideIdx, previewTemplate]);

  // Marketplace Cloud Data & Loading
  const [cloudTemplates, setCloudTemplates] = useState<MarketplaceItem[]>(MARKETPLACE_TEMPLATES_50);
  const [isLoadingMarketplace, setIsLoadingMarketplace] = useState(false);
  const [uploadName, setUploadName] = useState('');
  const [uploadDesc, setUploadDesc] = useState('');
  const [isUploading, setIsUploading] = useState(false);

  // Fetch from backend API if online
  const loadMarketplaceFromApi = useCallback(async () => {
    setIsLoadingMarketplace(true);
    try {
      const data = await listTemplates();
      if (data && Array.isArray(data.templates) && data.templates.length > 0) {
        // Merge with local fallback
        const map = new Map<string, MarketplaceItem>();
        MARKETPLACE_TEMPLATES_50.forEach(t => map.set(t.id, t));
        data.templates.forEach((t: any) => {
          const existing = map.get(t.id);
          if (existing) {
            map.set(t.id, {
              ...existing,
              downloads: t.downloads ?? existing.downloads,
              ...(typeof t.slidesCount === 'number' ? { slidesCount: t.slidesCount } : {}),
            } as any);
          } else {
            map.set(t.id, {
              id: t.id,
              name: t.name,
              category: t.category ?? 'slide',
              description: t.description ?? '',
              icon: 'Sparkles',
              badge: 'Komunitas',
              author: 'Komunitas DesignFlow',
              downloads: t.downloads ?? 10,
              slidesCount: typeof t.slidesCount === 'number' ? t.slidesCount : undefined,
              needsHydration: !Array.isArray((t as any).slides),
              slides: (t as any).slides ?? MARKETPLACE_TEMPLATES_50[0].slides,
            } as any);
          }
        });
        setCloudTemplates(Array.from(map.values()));
      }
    } catch {
      // Offline fallback: keep MARKETPLACE_TEMPLATES_50
      setCloudTemplates(MARKETPLACE_TEMPLATES_50);
    } finally {
      setIsLoadingMarketplace(false);
    }
  }, []);

  useEffect(() => {
    loadMarketplaceFromApi();
  }, [loadMarketplaceFromApi]);

  // Keyboard navigation for modal & carousel preview lightbox
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (previewTemplate) {
          e.stopPropagation();
          setPreviewTemplate(null);
        } else {
          const target = e.target as HTMLElement;
          if (target?.tagName === 'INPUT' || target?.tagName === 'TEXTAREA') {
            target.blur();
            return;
          }
          onClose();
        }
        return;
      }
      if (!previewTemplate) return;
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setPreviewSlideIdx(prev => Math.max(0, prev - 1));
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setPreviewSlideIdx(prev => Math.min(previewTemplate.slides.length - 1, prev + 1));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [previewTemplate, onClose]);

  const resolveFullTemplate = async (template: TemplateDefinition): Promise<TemplateDefinition> => {
    if (!(template as any).needsHydration) return template;
    try {
      const full = (await getTemplate(template.id)) as {
        slides?: TemplateDefinition["slides"];
      } | null;
      if (full && Array.isArray(full.slides) && full.slides.length > 0) {
        const hydrated = {
          ...template,
          slides: full.slides,
          needsHydration: false,
          slidesCount: full.slides.length,
        } as TemplateDefinition;
        setCloudTemplates((prev) =>
          prev.map((item) => (item.id === template.id ? ({ ...item, ...hydrated } as MarketplaceItem) : item)),
        );
        return hydrated;
      }
    } catch {}
    return template;
  };

  const handleReplace = async (template: TemplateDefinition) => {
    if (currentSlideCount > 1) {
      const ok = await confirm({
        title: t('templates.confirmReplaceTitle') || t('dialog.replaceTemplateTitle') || 'Ganti Seluruh Slide?',
        message: t('templates.confirmReplaceMsg', { name: template.name, count: currentSlideCount }) || `Perhatian: Membuka template "${template.name}" akan menggantikan seluruh ${currentSlideCount} slide proyek aktif saat ini. Lanjutkan?\n\n(Tip: Pilih tombol "+ Tambah" jika ingin menyisipkan slide template tanpa menghapus pekerjaan lama).`,
        confirmText: t('templates.useTemplate') || 'Ganti & Buka Template',
        cancelText: t('common.cancel') || 'Batal',
        variant: 'warning',
      });
      if (!ok) return;
    }
    const resolved = await resolveFullTemplate(template);
    onSelectTemplate(resolved);
    showToast?.(t('templates.appliedToast', { name: resolved.name }) || `✨ Template "${resolved.name}" berhasil diterapkan!`);
    onClose();
  };

  const handleAppend = async (template: TemplateDefinition) => {
    const resolved = await resolveFullTemplate(template);
    if (onAppendTemplate) {
      onAppendTemplate(resolved);
    } else {
      onSelectTemplate(resolved);
    }
    showToast?.(t('templates.appendedToast', { count: resolved.slides.length }) || `➕ ${resolved.slides.length} slide berhasil ditambahkan ke akhir proyek!`);
    onClose();
  };

  // Upload Project to Marketplace
  const handleUploadToMarketplace = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!currentProject || !uploadName.trim()) return;

    if (!isLoggedIn()) {
      await dialogAlert({
        title: t('templates.loginRequiredTitle') || 'Perlu Masuk Akun Cloud',
        message: t('templates.loginRequiredMsg') || 'Silakan masuk atau daftarkan nama akun cloud Anda di menu Berkas → Cloud Sync untuk dapat membagikan template ke marketplace.',
        variant: 'warning',
      });
      return;
    }

    setIsUploading(true);
    try {
      await uploadTemplate({
        name: uploadName.trim(),
        category: currentProject.mode,
        description: uploadDesc.trim() || `${currentProject.slides.length} slide • Dibuat dengan DesignFlow Studio`,
        title: currentProject.title,
        mode: currentProject.mode,
        slides: currentProject.slides,
      });
      showToast?.(t('templates.publishedToast', { name: uploadName.trim() }) || `🎉 Template "${uploadName.trim()}" berhasil dipublikasikan ke marketplace komunitas!`);
      setUploadName('');
      setUploadDesc('');
      setActiveTab('marketplace');
      await loadMarketplaceFromApi();
    } catch (err: any) {
      await dialogAlert({
        title: t('templates.publishFailedTitle') || 'Gagal Membagikan Template',
        message: err.message ?? 'Pastikan koneksi server backend berjalan normal.',
        variant: 'danger',
      });
    } finally {
      setIsUploading(false);
    }
  };

  // Filter templates depending on tab & query
  const sourceList = activeTab === 'studio' ? STUDIO_TEMPLATES_50 : cloudTemplates;

  const filteredTemplates = useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    return sourceList.filter(tpl => {
      const matchesCategory = selectedCategory === 'all' || tpl.category === selectedCategory;
      const matchesQuery =
        !q ||
        tpl.name.toLowerCase().includes(q) ||
        tpl.description.toLowerCase().includes(q) ||
        tpl.badge.toLowerCase().includes(q) ||
        ((tpl as MarketplaceItem).author && (tpl as MarketplaceItem).author!.toLowerCase().includes(q));
      return matchesCategory && matchesQuery;
    });
  }, [sourceList, selectedCategory, searchQuery]);

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 md:p-8 select-none animate-in fade-in duration-150"
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-5xl max-h-[calc(100vh-2.5rem)] sm:max-h-[calc(100vh-4rem)] my-auto bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col"
      >
        
        {/* MODAL HEADER: Title, Tab Switcher & Close */}
        <div className="p-4 sm:p-5 border-b border-slate-200 dark:border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 bg-slate-50 dark:bg-slate-950/60 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2.5 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 shadow-sm border border-indigo-500/20">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base sm:text-lg font-black text-slate-900 dark:text-slate-100 tracking-tight">
                  {t('templates.modalTitle') || 'Pusat Template Desain'}
                </h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 border border-indigo-500/20">
                  100+ Template
                </span>
              </div>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                {t('templates.modalSubtitle') || 'Koleksi template presentasi, UI wireframe, dan grafis siap pakai berkualitas tinggi'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center">
            {/* Primary Navigation Tabs */}
            <div className="flex items-center p-1 rounded-xl bg-slate-200/80 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 text-xs font-bold">
              <button
                type="button"
                onClick={() => setActiveTab('studio')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                  activeTab === 'studio'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Sparkles className="w-3.5 h-3.5" />
                <span>{t('templates.studioTab') || 'Studio Bawaan'} ({STUDIO_TEMPLATES_50.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('marketplace')}
                className={`px-3 py-1.5 rounded-lg flex items-center gap-1.5 transition-all ${
                  activeTab === 'marketplace'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
              >
                <Globe className="w-3.5 h-3.5" />
                <span>{t('templates.communityTab') || 'Marketplace Komunitas'} ({cloudTemplates.length})</span>
              </button>

              <button
                type="button"
                onClick={() => setActiveTab('upload')}
                className={`px-2.5 py-1.5 rounded-lg flex items-center gap-1 transition-all ${
                  activeTab === 'upload'
                    ? 'bg-indigo-600 text-white shadow-sm'
                    : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200'
                }`}
                title={t('templates.shareTab') || 'Bagikan template aktif Anda ke komunitas'}
              >
                <Upload className="w-3.5 h-3.5" />
                <span className="hidden md:inline">{t('templates.shareTab') || 'Bagikan'}</span>
              </button>
            </div>

            <button
              onClick={onClose}
              className="p-2 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white rounded-xl transition-colors cursor-pointer"
              title={t('common.close') || 'Tutup Modal'}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* TAB 1 & 2: BROWSE TEMPLATES (Studio & Marketplace) */}
        {activeTab !== 'upload' && (
          <>
            {/* Filter Pills & Live Search Bar */}
            <div className="px-4 sm:px-6 py-2.5 border-b border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-950/30 flex flex-wrap items-center justify-between gap-3 shrink-0">
              <div className="flex items-center gap-1.5 overflow-x-auto py-0.5">
                {[
                  { id: 'all', label: t('templates.catAll') || 'Semua Kategori' },
                  { id: 'slide', label: t('templates.catSlide') || 'Presentasi / Slide' },
                  { id: 'uiux', label: t('templates.catUiux') || 'UI/UX Wireframe' },
                  { id: 'graphic', label: t('templates.catGraphic') || 'Grafis & Media' },
                ].map(cat => (
                  <button
                    key={cat.id}
                    onClick={() => setSelectedCategory(cat.id as any)}
                    className={`px-3 py-1 rounded-lg text-xs font-bold transition-all whitespace-nowrap cursor-pointer ${
                      selectedCategory === cat.id
                        ? 'bg-indigo-600 text-white shadow-sm'
                        : 'bg-white dark:bg-slate-800/80 text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-slate-700/80'
                    }`}
                  >
                    {cat.label}
                  </button>
                ))}
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto">
                <span className="text-[11px] font-mono text-slate-500 dark:text-slate-400 hidden lg:inline">
                  {t('templates.showingCount', { filtered: filteredTemplates.length, total: sourceList.length }) || `Menampilkan ${filteredTemplates.length} dari ${sourceList.length} template`}
                </span>
                <div className="relative flex-1 sm:w-72">
                  <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none" />
                  <input
                    type="text"
                    placeholder={t('templates.searchPlaceholder') || "Cari nama, topik, badge, atau pembuat..."}
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl pl-9 pr-8 py-1.5 text-xs text-slate-900 dark:text-slate-100 placeholder:text-slate-400 outline-none focus:border-indigo-500 font-medium transition-colors"
                  />
                  {searchQuery && (
                    <button
                      onClick={() => setSearchQuery('')}
                      className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600 dark:hover:text-white text-xs"
                    >
                      ✕
                    </button>
                  )}
                </div>
              </div>
            </div>

            {/* Template Card Grid */}
            <div className="flex-1 overflow-y-auto p-4 sm:p-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
              {filteredTemplates.length === 0 ? (
                <div className="col-span-full py-16 text-center text-slate-400 dark:text-slate-500">
                  <Sparkles className="w-10 h-10 mx-auto mb-3 opacity-40 text-indigo-400" />
                  <p className="text-sm font-semibold text-slate-700 dark:text-slate-300">
                    {t('templates.noMatching', { query: searchQuery }) || `Tidak ada template yang cocok dengan "${searchQuery}"`}
                  </p>
                  <p className="text-xs mt-1">{t('templates.tryKeywords') || 'Coba gunakan kata kunci lain atau pilih tab "Semua Kategori".'}</p>
                  <button
                    onClick={() => { setSearchQuery(''); setSelectedCategory('all'); }}
                    className="mt-4 px-3 py-1.5 rounded-lg bg-indigo-600 text-white text-xs font-semibold hover:bg-indigo-500 transition-colors"
                  >
                    {t('templates.resetFilter') || 'Reset Filter'}
                  </button>
                </div>
              ) : (
                filteredTemplates.map(template => {
                  const mktItem = template as MarketplaceItem;
                  return (
                    <div
                      key={template.id}
                      className="group bg-white dark:bg-slate-950/70 border border-slate-200 dark:border-slate-800 hover:border-indigo-500/60 rounded-2xl p-4 flex flex-col justify-between hover:shadow-xl dark:hover:shadow-indigo-500/5 transition-all duration-200"
                    >
                      <div>
                        {/* Interactive Artboard Mini Preview */}
                        <div
                          onClick={() => {
                            setPreviewTemplate(template);
                            setPreviewSlideIdx(0);
                          }}
                          className="w-full aspect-video rounded-xl bg-slate-900 overflow-hidden relative border border-slate-200/80 dark:border-slate-800/80 group-hover:border-indigo-500/40 shadow-inner cursor-pointer @container"
                        >
                          {template.slides[0] && (
                            <TemplateCardThumbnail slide={template.slides[0]} />
                          )}

                          {/* Hover Overlay with Preview Icon */}
                          <div className="absolute inset-0 bg-slate-950/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-1.5 backdrop-blur-[2px]">
                            <span className="px-3 py-1.5 rounded-xl bg-indigo-600 text-white text-xs font-bold shadow-lg flex items-center gap-1.5">
                              <Eye className="w-3.5 h-3.5" />
                              Pratinjau Slide
                            </span>
                          </div>

                          {/* Category Badge Corner */}
                          <div className="absolute top-2 left-2 z-10">
                            <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-slate-950/85 text-indigo-300 border border-indigo-400/30 backdrop-blur-sm shadow">
                              {template.badge.includes('•') ? template.badge.split('•')[1].trim() : template.badge}
                            </span>
                          </div>

                          <div className="absolute top-2 right-2 z-10">
                            <span className="text-[10px] font-mono font-bold px-2 py-0.5 rounded-full bg-slate-950/85 text-slate-200 border border-slate-700/60 backdrop-blur-sm">
                              {template.slides.length} Slide
                            </span>
                          </div>
                        </div>

                        {/* Title & Metadata */}
                        <div className="mt-3.5">
                          <h4 className="text-sm font-bold text-slate-900 dark:text-slate-100 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-colors line-clamp-1">
                            {template.name.replace(/\(\d+\s*Slide\)/i, `(${template.slides.length} Slide)`)}
                          </h4>
                          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1 line-clamp-2 leading-relaxed">
                            {template.description.replace(/\b\d+\s*slide\b/i, `${template.slides.length} slide`)}
                          </p>
                        </div>

                        {/* Author & Downloads (If marketplace) */}
                        {mktItem.author && (
                          <div className="mt-2.5 flex items-center justify-between text-[11px] text-slate-400 font-medium border-t border-slate-100 dark:border-slate-900 pt-2">
                            <span className="flex items-center gap-1 text-slate-600 dark:text-slate-400 truncate max-w-[150px]">
                              <User className="w-3 h-3 text-indigo-400" />
                              {mktItem.author}
                            </span>
                            <span className="flex items-center gap-2 font-mono text-emerald-600 dark:text-emerald-400">
                              {typeof (mktItem as any).slidesCount === 'number' && (mktItem as any).slidesCount > 0 && (
                                <span className="text-slate-500 dark:text-slate-400">
                                  {(mktItem as any).slidesCount} slide
                                </span>
                              )}
                              <span className="flex items-center gap-1">
                                <Download className="w-3 h-3" />
                                {(mktItem.downloads ?? 100).toLocaleString()}
                              </span>
                            </span>
                          </div>
                        )}
                      </div>

                      {/* Card Bottom Action Buttons */}
                      <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800/80 flex items-center justify-between gap-2">
                        <button
                          type="button"
                          onClick={async () => {
                            const resolved = await resolveFullTemplate(template);
                            setPreviewTemplate(resolved);
                            setPreviewSlideIdx(0);
                          }}
                          className="px-2.5 py-1.5 rounded-lg text-xs font-semibold bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white flex items-center gap-1.5 transition-colors cursor-pointer"
                        >
                          <Eye className="w-3.5 h-3.5 text-indigo-500 dark:text-indigo-400" />
                          <span>Detail</span>
                        </button>

                        <div className="flex items-center gap-1.5">
                          {onAppendTemplate && (
                            <button
                              type="button"
                              onClick={() => handleAppend(template)}
                              title="Sisipkan slide template ini ke akhir proyek tanpa menghapus slide lama"
                              className="px-2.5 py-1.5 rounded-lg bg-indigo-50 dark:bg-slate-800 hover:bg-indigo-100 dark:hover:bg-slate-700 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-slate-700 text-xs font-bold flex items-center gap-1 transition-all cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                              Tambah
                            </button>
                          )}

                          <button
                            type="button"
                            onClick={() => handleReplace(template)}
                            title="Terapkan template ini ke proyek"
                            className="px-3 py-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-bold flex items-center gap-1.5 transition-all shadow-sm cursor-pointer"
                          >
                            <RefreshCw className="w-3.5 h-3.5" />
                            Gunakan
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </>
        )}

        {/* TAB 3: SHARE / UPLOAD TEMPLATE TO MARKETPLACE */}
        {activeTab === 'upload' && (
          <div className="flex-1 overflow-y-auto p-6 max-w-2xl mx-auto w-full">
            <div className="text-center mb-6">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 text-indigo-600 dark:text-indigo-400 flex items-center justify-center mx-auto mb-3 border border-indigo-500/20">
                <Share2 className="w-6 h-6" />
              </div>
              <h4 className="text-lg font-bold text-slate-900 dark:text-slate-100">
                Bagikan Karya Anda ke Marketplace Komunitas
              </h4>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                Karya template Anda akan dapat diakses, dipelajari, dan digunakan oleh seluruh pengguna DesignFlow di seluruh dunia.
              </p>
            </div>

            <form onSubmit={handleUploadToMarketplace} className="space-y-4 bg-slate-50 dark:bg-slate-950/60 p-5 rounded-2xl border border-slate-200 dark:border-slate-800">
              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Nama Template
                </label>
                <input
                  type="text"
                  required
                  placeholder="Misal: Pitch Deck Startup AI 2026, Minimalist Portfolio..."
                  value={uploadName}
                  onChange={e => setUploadName(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500"
                />
              </div>

              <div>
                <label className="text-xs font-bold text-slate-700 dark:text-slate-300 block mb-1">
                  Deskripsi Singkat
                </label>
                <textarea
                  rows={3}
                  placeholder="Jelaskan tujuan template, isi slide, dan untuk siapa template ini cocok..."
                  value={uploadDesc}
                  onChange={e => setUploadDesc(e.target.value)}
                  className="w-full bg-white dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-900 dark:text-slate-100 outline-none focus:border-indigo-500"
                />
              </div>

              {currentProject && (
                <div className="p-3 rounded-xl bg-indigo-50 dark:bg-indigo-950/30 border border-indigo-200 dark:border-indigo-800/40 text-xs text-indigo-900 dark:text-indigo-300 flex items-center justify-between">
                  <span>{t('templates.connectedProject') || 'Proyek Aktif Terhubung:'}</span>
                  <span className="font-bold">{currentProject.title} ({currentProject.slides.length} Slide)</span>
                </div>
              )}

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setActiveTab('studio')}
                  className="px-4 py-2 rounded-xl text-xs font-bold text-slate-600 dark:text-slate-400 hover:bg-slate-200 dark:hover:bg-slate-800 transition-colors"
                >
                  {t('common.back') || 'Kembali'}
                </button>
                <button
                  type="submit"
                  disabled={isUploading || !uploadName.trim()}
                  className="px-5 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white text-xs font-bold flex items-center gap-2 shadow transition-all cursor-pointer"
                >
                  {isUploading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>{t('templates.uploading') || 'Mengunggah...'}</span>
                    </>
                  ) : (
                    <>
                      <Upload className="w-4 h-4" />
                      <span>{t('templates.publishBtn') || 'Publikasikan Template'}</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        )}

        {/* FULLSCREEN CAROUSEL PREVIEW LIGHTBOX */}
        {previewTemplate && (() => {
          const activePreviewSlide = previewTemplate.slides[previewSlideIdx] || previewTemplate.slides[0];
          const slideW = activePreviewSlide.width || 1920;
          const slideH = activePreviewSlide.height || 1080;
          const pScale = Math.min(840 / slideW, 460 / slideH);

          return (
            <div className="fixed inset-0 z-60 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 select-none animate-in fade-in duration-150">
              <div className="w-full max-w-5xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-3xl shadow-2xl overflow-hidden flex flex-col max-h-[95vh]">
                
                {/* Lightbox Header */}
                <div className="p-4 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between bg-slate-50 dark:bg-slate-950/70">
                  <div className="flex items-center gap-2.5">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black bg-indigo-500/20 text-indigo-600 dark:text-indigo-400 border border-indigo-500/30">
                      {previewTemplate.badge}
                    </span>
                    <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-slate-100">
                      {previewTemplate.name}
                    </h3>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-mono">
                      (Slide {previewSlideIdx + 1} / {previewTemplate.slides.length})
                    </span>
                    <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-md text-[10px] font-mono font-semibold bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border border-slate-300 dark:border-slate-700">
                      {slideW}×{slideH} ({slideW / slideH > 1.7 ? '16:9' : slideW / slideH < 0.6 ? '9:16' : '1:1'}) • {activePreviewSlide.elements.length} {t('sidebar.componentsCount') || 'elemen'}
                    </span>
                  </div>

                  <div className="flex items-center gap-2">
                    {onInsertSingleSlide && (
                      <button
                        type="button"
                        onClick={() => {
                          const currentSlide = previewTemplate.slides[previewSlideIdx];
                          if (currentSlide) {
                            onInsertSingleSlide(currentSlide, previewTemplate.name);
                            if (showToast) {
                              showToast(t('templates.slideInsertedToast', { title: currentSlide.title }) || `✓ Berhasil menyisipkan slide "${currentSlide.title}" ke proyek`);
                            }
                            setPreviewTemplate(null);
                            onClose();
                          }
                        }}
                        title={t('templates.insertSingleTooltip') || "Sisipkan hanya slide yang sedang Anda lihat ini ke dalam proyek"}
                        className="px-3 py-1.5 rounded-xl bg-emerald-50 dark:bg-emerald-950/40 hover:bg-emerald-100 dark:hover:bg-emerald-900/50 text-emerald-700 dark:text-emerald-300 border border-emerald-300 dark:border-emerald-800 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shadow-xs"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t('templates.insertSingle') || "Sisipkan Slide Ini Saja (+1)"}</span>
                      </button>
                    )}

                    {onAppendTemplate && (
                      <button
                        type="button"
                        onClick={() => {
                          handleAppend(previewTemplate);
                          setPreviewTemplate(null);
                        }}
                        className="px-3 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800 hover:bg-slate-200 dark:hover:bg-slate-700 text-indigo-600 dark:text-indigo-300 font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Plus className="w-3.5 h-3.5" />
                        <span>{t('templates.addToProject') || "Tambah ke Proyek"}</span>
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => {
                        handleReplace(previewTemplate);
                        setPreviewTemplate(null);
                      }}
                      className="px-4 py-1.5 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs flex items-center gap-1.5 transition-all shadow cursor-pointer"
                    >
                      <RefreshCw className="w-3.5 h-3.5" />
                      <span>{t('templates.useThisTemplate') || "Gunakan Template Ini"}</span>
                    </button>

                    <button
                      onClick={() => setPreviewTemplate(null)}
                      className="p-1.5 hover:bg-slate-200 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 rounded-xl transition-colors cursor-pointer"
                      title={t('templates.closePreview') || "Tutup Pratinjau (Esc)"}
                    >
                      <X className="w-5 h-5" />
                    </button>
                  </div>
                </div>

                {/* Lightbox Visual Canvas View */}
                <div className="flex-1 bg-slate-900/90 flex items-center justify-center p-6 relative overflow-hidden min-h-[420px]">
                  {/* Left / Right Navigation Chevrons */}
                  {previewTemplate.slides.length > 1 && (
                    <>
                      <button
                        type="button"
                        disabled={previewSlideIdx === 0}
                        onClick={() => setPreviewSlideIdx(prev => Math.max(0, prev - 1))}
                        className="absolute left-4 z-20 p-2.5 rounded-2xl bg-slate-950/80 hover:bg-slate-900 disabled:opacity-20 text-white border border-slate-700 shadow-xl transition-all cursor-pointer"
                        title={t('templates.prevSlide') || "Slide Sebelumnya (←)"}
                      >
                        <ChevronLeft className="w-5 h-5" />
                      </button>
                      <button
                        type="button"
                        disabled={previewSlideIdx === previewTemplate.slides.length - 1}
                        onClick={() => setPreviewSlideIdx(prev => Math.min(previewTemplate.slides.length - 1, prev + 1))}
                        className="absolute right-4 z-20 p-2.5 rounded-2xl bg-slate-950/80 hover:bg-slate-900 disabled:opacity-20 text-white border border-slate-700 shadow-xl transition-all cursor-pointer"
                        title={t('templates.nextSlide') || "Slide Selanjutnya (→)"}
                      >
                        <ChevronRight className="w-5 h-5" />
                      </button>
                    </>
                  )}

                  {/* Rendered Slide Artboard Container */}
                  <div
                    style={{
                      width: slideW * pScale,
                      height: slideH * pScale,
                    }}
                    className="relative shadow-2xl rounded-sm overflow-hidden select-none border border-slate-700/50"
                  >
                    <div
                      style={{
                        width: slideW,
                        height: slideH,
                        transform: `scale(${pScale})`,
                        transformOrigin: '0 0',
                        backgroundColor: activePreviewSlide.background || '#090d16',
                      }}
                      className="relative overflow-hidden"
                    >
                      {activePreviewSlide.elements.map(el => (
                        <div
                          key={el.id}
                          style={{
                            position: 'absolute',
                            left: el.x,
                            top: el.y,
                            width: el.width,
                            height: el.height,
                            transform: el.rotation ? `rotate(${el.rotation}deg)` : undefined,
                            zIndex: el.zIndex,
                            opacity: el.opacity !== undefined ? el.opacity : 1,
                          }}
                        >
                          <ElementRenderer element={el} isSelected={false} isThumbnail={false} />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Lightbox Footer Thumbnail Strip */}
                {previewTemplate.slides.length > 1 && (
                  <div
                    ref={thumbStripRef}
                    className="p-3 border-t border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-950/70 flex items-center justify-start gap-2.5 overflow-x-auto scroll-smooth"
                  >
                    {previewTemplate.slides.map((s, idx) => (
                      <button
                        key={s.id}
                        id={`template-preview-thumb-${idx}`}
                        onClick={() => setPreviewSlideIdx(idx)}
                        className={`flex items-center gap-2 px-3 py-1.5 rounded-xl border text-xs font-bold transition-all shrink-0 cursor-pointer ${
                          previewSlideIdx === idx
                            ? 'bg-indigo-600 text-white border-indigo-600 shadow-md scale-105'
                            : 'bg-white dark:bg-slate-900 text-slate-600 dark:text-slate-400 border-slate-200 dark:border-slate-800 hover:border-indigo-400'
                        }`}
                      >
                        <span>Slide {idx + 1}</span>
                        <span className="text-[10px] opacity-75 font-normal truncate max-w-[120px]">{s.title}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          );
        })()}

      </div>
    </div>
  );
};
