import React, { useState, useEffect } from 'react';
import { useTranslation } from '../../i18n/PolyglotContext';
import { getQrCodeUrl } from '../../utils/qrGenerator';
import {
  Smartphone,
  X,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Wifi,
  ExternalLink,
} from 'lucide-react';

interface PresenterRemoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  currentIndex: number;
  totalSlides: number;
  sessionId?: string;
  onPrevSlide: () => void;
  onNextSlide: () => void;
}

export const PresenterRemoteModal: React.FC<PresenterRemoteModalProps> = ({
  isOpen,
  onClose,
  currentIndex,
  totalSlides,
  sessionId,
  onPrevSlide,
  onNextSlide,
}) => {
  const { t } = useTranslation();
  const [copied, setCopied] = useState(false);
  const [qrDataUrl, setQrDataUrl] = useState('');

  const sessionQuery = sessionId ? `&session=${encodeURIComponent(sessionId)}` : '';
  const remoteUrl =
    typeof window !== 'undefined'
      ? `${window.location.origin}${window.location.pathname}?remote=1${sessionQuery}`
      : `https://designflow.app?remote=1${sessionQuery}`;

  useEffect(() => {
    if (!isOpen) return;
    try {
      const dataUri = getQrCodeUrl(remoteUrl, 320, '4f46e5', 'ffffff');
      setQrDataUrl(dataUri);
    } catch {}
  }, [isOpen, remoteUrl]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.stopPropagation();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(remoteUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="absolute inset-0" onClick={onClose} />

      <div className="relative w-full max-w-sm bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-5 z-10 animate-in zoom-in-95 duration-150 flex flex-col items-center text-center">
        {/* Header */}
        <div className="w-full flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-indigo-400">
            <Smartphone className="w-5 h-5" />
            <h3 className="text-sm font-bold text-slate-100">{t('presenter.smartphoneRemote')}</h3>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-400 hover:text-white rounded-xl hover:bg-slate-800 transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* QR Code Container */}
        <div className="p-3 bg-white rounded-2xl shadow-xl border-4 border-indigo-500/20 mb-3">
          {qrDataUrl ? (
            <img src={qrDataUrl} alt={t('presenter.smartphoneRemote')} className="w-48 h-48 rounded-lg" />
          ) : (
            <div className="w-48 h-48 flex items-center justify-center text-xs text-slate-400">
              {t('common.loading')}
            </div>
          )}
        </div>

        {/* Instructions */}
        <p className="text-xs text-slate-300 font-medium mb-1">
          {t('presenter.scanWithPhone')}
        </p>
        <p className="text-[11px] text-slate-500 mb-3 px-2">
          {t('presenter.remoteInstructions')}
        </p>
        <div className="flex flex-wrap items-center justify-center gap-1.5 mb-4">
          {['Swipe Slide', 'Touchpad Laser', 'Media / Clicker'].map((feat) => (
            <span
              key={feat}
              className="px-2 py-0.5 rounded-full bg-slate-800/80 border border-slate-700/70 text-[10px] font-medium text-slate-300"
            >
              {feat}
            </span>
          ))}
        </div>

        {/* Status Pill */}
        <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 text-[11px] font-mono mb-4">
          <Wifi className="w-3.5 h-3.5 animate-pulse text-emerald-400" />
          <span>{t('presenter.activeSlidePill', { current: currentIndex + 1, total: totalSlides })}</span>
        </div>

        {/* Local Test Buttons */}
        <div className="w-full flex items-center gap-2 mb-3">
          <button
            type="button"
            onClick={onPrevSlide}
            disabled={currentIndex === 0}
            className="flex-1 py-2 px-3 rounded-xl bg-slate-800 hover:bg-slate-700 disabled:opacity-30 text-xs font-semibold text-white flex items-center justify-center gap-1 transition-colors"
          >
            <ChevronLeft className="w-4 h-4" />
            <span>{t('presenter.advanceBackward')}</span>
          </button>
          <button
            type="button"
            onClick={onNextSlide}
            disabled={currentIndex === totalSlides - 1}
            className="flex-1 py-2 px-3 rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-30 text-xs font-semibold text-white flex items-center justify-center gap-1 transition-colors shadow-md shadow-indigo-600/30"
          >
            <span>{t('presenter.advanceForward')}</span>
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>

        {/* Copy Link Button */}
        <button
          type="button"
          onClick={handleCopyLink}
          className="w-full py-2 px-3 rounded-xl border border-slate-800 hover:border-slate-700 bg-slate-950/60 text-xs font-semibold text-slate-300 hover:text-white flex items-center justify-center gap-1.5 transition-colors"
        >
          {copied ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5 text-indigo-400" />}
          <span>{copied ? t('presenter.remoteLinkCopied') : t('presenter.copyRemoteLink')}</span>
        </button>
      </div>
    </div>
  );
};
