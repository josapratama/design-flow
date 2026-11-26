import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from '../../i18n/PolyglotContext';
import {
  Camera,
  CameraOff,
  Move,
  Maximize2,
  Minimize2,
  Circle,
  Square,
  X,
  AlertCircle,
} from 'lucide-react';

export type WebcamPosition = 'bottom-right' | 'bottom-left' | 'top-right' | 'top-left';
export type WebcamShape = 'circle' | 'squircle';
export type WebcamSize = 'sm' | 'md' | 'lg';

interface PresenterWebcamOverlayProps {
  isActive: boolean;
  onClose: () => void;
}

export const PresenterWebcamOverlay: React.FC<PresenterWebcamOverlayProps> = ({
  isActive,
  onClose,
}) => {
  const { t } = useTranslation();
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);

  const [position, setPosition] = useState<WebcamPosition>('bottom-right');
  const [shape, setShape] = useState<WebcamShape>('circle');
  const [size, setSize] = useState<WebcamSize>('md');
  const [hasPermissionError, setHasPermissionError] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    if (!isActive) {
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
      return;
    }

    let isCancelled = false;

    const startWebcam = async () => {
      try {
        setHasPermissionError(false);
        setErrorMessage('');
        const stream = await navigator.mediaDevices.getUserMedia({
          video: {
            width: { ideal: 640 },
            height: { ideal: 640 },
            facingMode: 'user',
          },
          audio: false,
        });

        if (isCancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }

        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play().catch(() => {});
        }
      } catch (err: any) {
        if (!isCancelled) {
          setHasPermissionError(true);
          setErrorMessage(err?.message || t('presenter.cameraPermissionError'));
        }
      }
    };

    startWebcam();

    return () => {
      isCancelled = true;
      if (streamRef.current) {
        streamRef.current.getTracks().forEach((track) => track.stop());
        streamRef.current = null;
      }
    };
  }, [isActive]);

  if (!isActive) return null;

  const cyclePosition = () => {
    const positions: WebcamPosition[] = ['bottom-right', 'bottom-left', 'top-left', 'top-right'];
    const nextIdx = (positions.indexOf(position) + 1) % positions.length;
    setPosition(positions[nextIdx]);
  };

  const cycleSize = () => {
    const sizes: WebcamSize[] = ['sm', 'md', 'lg'];
    const nextIdx = (sizes.indexOf(size) + 1) % sizes.length;
    setSize(sizes[nextIdx]);
  };

  // Dimensions
  const dimPx = size === 'sm' ? 120 : size === 'md' ? 165 : 210;

  // Position classes
  const posClasses = {
    'bottom-right': 'bottom-6 right-6 sm:bottom-8 sm:right-8',
    'bottom-left': 'bottom-6 left-6 sm:bottom-8 sm:left-8',
    'top-right': 'top-20 right-6 sm:top-20 sm:right-8',
    'top-left': 'top-20 left-6 sm:top-20 sm:left-8',
  }[position];

  return (
    <div
      className={`fixed ${posClasses} z-45 transition-all duration-300 select-none group`}
      style={{ width: `${dimPx}px`, height: `${dimPx}px` }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {/* Video Container Frame */}
      <div
        className={`w-full h-full relative overflow-hidden shadow-2xl border-2 border-indigo-500/80 bg-slate-950 transition-all duration-300 ring-4 ring-indigo-500/20 backdrop-blur-md ${
          shape === 'circle' ? 'rounded-full' : 'rounded-3xl'
        }`}
      >
        {hasPermissionError ? (
          <div className="w-full h-full flex flex-col items-center justify-center p-3 text-center bg-slate-900/90 text-rose-300">
            <AlertCircle className="w-6 h-6 mb-1 text-rose-400" />
            <span className="text-[10px] font-semibold leading-tight">{errorMessage}</span>
          </div>
        ) : (
          <video
            ref={videoRef}
            autoPlay
            playsInline
            muted
            className="w-full h-full object-cover scale-x-[-1]" // Mirrored selfie camera
          />
        )}

        {/* Live Status Pip Dot */}
        {!hasPermissionError && (
          <span className="absolute top-2.5 left-2.5 w-2.5 h-2.5 rounded-full bg-rose-500 ring-2 ring-white/80 animate-pulse pointer-events-none" />
        )}
      </div>

      {/* Floating Control Pill (Visible on hover or touch) */}
      <div
        className={`absolute -top-3 left-1/2 -translate-x-1/2 flex items-center gap-1 p-1 bg-slate-900/95 border border-slate-700/80 rounded-full shadow-xl backdrop-blur-xl transition-all duration-200 z-50 ${
          isHovered ? 'opacity-100 scale-100' : 'opacity-0 scale-90 pointer-events-none'
        }`}
      >
        {/* Toggle Position */}
        <button
          type="button"
          onClick={cyclePosition}
          title={t('presenter.cyclePosition')}
          className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <Move className="w-3 h-3" />
        </button>

        {/* Toggle Shape */}
        <button
          type="button"
          onClick={() => setShape((s) => (s === 'circle' ? 'squircle' : 'circle'))}
          title={shape === 'circle' ? t('presenter.shapeSquircle') : t('presenter.shapeCircle')}
          className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          {shape === 'circle' ? <Square className="w-3 h-3" /> : <Circle className="w-3 h-3" />}
        </button>

        {/* Toggle Size */}
        <button
          type="button"
          onClick={cycleSize}
          title={`${t('presenter.changeSize')} (${size.toUpperCase()})`}
          className="p-1 rounded-full text-slate-300 hover:text-white hover:bg-slate-800 transition-colors"
        >
          {size === 'lg' ? <Minimize2 className="w-3 h-3" /> : <Maximize2 className="w-3 h-3" />}
        </button>

        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          title={t('common.close')}
          className="p-1 rounded-full text-slate-400 hover:text-rose-400 hover:bg-rose-500/20 transition-colors ml-0.5"
        >
          <X className="w-3 h-3" />
        </button>
      </div>
    </div>
  );
};
