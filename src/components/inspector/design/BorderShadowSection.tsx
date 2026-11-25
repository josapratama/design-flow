import React, { useState } from 'react';
import { useTranslation } from '../../../i18n/PolyglotContext';
import { ShieldAlert, Sparkles, Sliders } from 'lucide-react';
import { DesignElement } from '../../../types';
import { CanvaSpectrumPicker } from '../../common/CanvaColorPicker';

interface BorderShadowSectionProps {
  element: DesignElement;
  handleChange: (field: keyof DesignElement, val: any) => void;
  handleEyeDropper: (field: 'fill' | 'color' | 'stroke') => void;
}

export const BorderShadowSection: React.FC<BorderShadowSectionProps> = ({
  element,
  handleChange,
  handleEyeDropper,
}) => {
  const { t } = useTranslation();
  const [showStrokeSpectrum, setShowStrokeSpectrum] = useState(false);
  const isPureText = ['heading', 'text', 'quote'].includes(element.type);

  const currentRadius = element.borderRadius !== undefined ? element.borderRadius : 0;
  const currentStrokeWidth = element.stroke ? (element.strokeWidth !== undefined ? element.strokeWidth : 1) : 0;
  const currentShadow = element.shadow || 'none';

  const shadowOptions = [
    { id: 'none', label: t('inspector.shadowNone') || 'None' },
    { id: 'sm', label: 'SM' },
    { id: 'md', label: 'MD' },
    { id: 'lg', label: 'LG' },
    { id: 'xl', label: 'XL' },
    { id: '2xl', label: '2XL' },
  ];

  const borderControls = (
    <div className="space-y-4">
      {/* Sudut Lengkung (Border Radius) dengan Slider & User Input */}
      <div className="space-y-1.5">
        <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-slate-300">
          <span>{t('inspector.borderRadius') || 'Sudut Lengkung (Radius)'}</span>
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => handleChange('borderRadius', currentRadius === 9999 ? 0 : 9999)}
              title="Tegel Pill / Lingkaran Penuh"
              className={`px-1.5 py-0.5 rounded text-[10px] font-mono border transition-all ${
                currentRadius >= 999
                  ? 'bg-indigo-600 text-white border-indigo-500 font-bold'
                  : 'bg-slate-100 dark:bg-slate-900 border-slate-300 dark:border-slate-800 text-slate-600 dark:text-slate-400 hover:text-indigo-600'
              }`}
            >
              Pill
            </button>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded px-1.5 py-0.5">
              <input
                type="number"
                min={0}
                max={9999}
                value={currentRadius >= 999 ? 9999 : currentRadius}
                onChange={(e) => handleChange('borderRadius', Math.max(0, parseInt(e.target.value, 10) || 0))}
                className="w-10 bg-transparent text-slate-900 dark:text-slate-100 text-right font-mono text-[11px] outline-none"
              />
              <span className="font-mono text-slate-400 text-[10px]">px</span>
            </div>
          </div>
        </div>

        {/* Slider Sudut Lengkung */}
        <div className="flex items-center gap-2">
          <input
            type="range"
            min={0}
            max={60}
            step={1}
            value={currentRadius >= 999 ? 60 : currentRadius}
            onChange={(e) => handleChange('borderRadius', parseInt(e.target.value, 10))}
            className="w-full accent-indigo-600 dark:accent-indigo-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
          />
        </div>
      </div>

      {/* Garis Tepi (Border / Stroke) */}
      <div className="space-y-3 pt-3 border-t border-slate-200 dark:border-slate-800">
        <div className="flex items-center justify-between">
          <label className="text-[11px] text-slate-700 dark:text-slate-300 font-medium">
            {t('inspector.borderStroke') || 'Garis Tepi (Border)'}
          </label>
          {element.stroke && (
            <button
              type="button"
              onClick={() => {
                handleChange('stroke', undefined);
                handleChange('strokeWidth', 0);
              }}
              className="text-[10px] text-rose-500 hover:text-rose-600 dark:text-rose-400 hover:underline font-medium"
            >
              {t('inspector.removeBorder') || 'Hapus Border'}
            </button>
          )}
        </div>

        {/* Baris Warna & Gaya Garis */}
        <div className="grid grid-cols-2 gap-2">
          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-medium">
              {t('inspector.strokeColor') || 'Warna Garis'}
            </span>
            <button
              type="button"
              onClick={() => setShowStrokeSpectrum(!showStrokeSpectrum)}
              title="Klik untuk membuka spektrum warna garis kustom"
              className={`w-full flex items-center justify-between gap-1.5 p-1.5 rounded-lg border text-left transition-all ${
                showStrokeSpectrum
                  ? 'border-indigo-500 ring-2 ring-indigo-500/20 bg-white dark:bg-slate-900 shadow-xs'
                  : 'border-slate-300 dark:border-slate-800 bg-slate-50 dark:bg-slate-950 hover:border-slate-400 dark:hover:border-slate-700'
              }`}
            >
              <div className="flex items-center gap-1.5 truncate">
                <div
                  className="w-5 h-5 rounded-md border border-slate-300 dark:border-slate-700 shadow-2xs shrink-0"
                  style={{
                    backgroundColor: element.stroke && element.stroke.startsWith('#') ? element.stroke : '#6366f1',
                  }}
                />
                <span className="text-[11px] font-mono text-slate-800 dark:text-slate-200 truncate">
                  {element.stroke && element.stroke.startsWith('#') ? element.stroke : '#6366f1'}
                </span>
              </div>
              <Sliders className="w-3 h-3 text-slate-400 shrink-0" />
            </button>
          </div>

          <div>
            <span className="text-[10px] text-slate-500 dark:text-slate-400 block mb-1 font-medium">
              {t('inspector.strokeStyle') || 'Gaya Garis'}
            </span>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded-lg p-0.5">
              {[
                { id: 'solid', label: 'Solid' },
                { id: 'dashed', label: 'Putus' },
                { id: 'dotted', label: 'Titik' },
              ].map((dash) => (
                <button
                  key={dash.id}
                  type="button"
                  onClick={() => {
                    handleChange('strokeDash', dash.id as any);
                    if (!element.stroke) handleChange('stroke', '#6366f1');
                    if (!element.strokeWidth) handleChange('strokeWidth', 2);
                  }}
                  className={`flex-1 py-1 rounded text-[10px] font-medium transition-all ${
                    (element.strokeDash || 'solid') === dash.id && element.stroke
                      ? 'bg-indigo-600 text-white font-semibold shadow-xs'
                      : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {dash.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Panel Spektrum Warna Garis In-Line (Pas 100% selebar container) */}
        {showStrokeSpectrum && (
          <CanvaSpectrumPicker
            value={element.stroke && element.stroke.startsWith('#') ? element.stroke : '#6366f1'}
            onChange={(newColor) => {
              handleChange('stroke', newColor);
              if (!element.strokeWidth) handleChange('strokeWidth', 2);
            }}
            onClose={() => setShowStrokeSpectrum(false)}
            label={t('inspector.strokeColor') || 'Warna Garis'}
            allowTransparent={false}
          />
        )}

        {/* Ketebalan Garis dengan Slider & User Input */}
        <div className="space-y-1.5">
          <div className="flex items-center justify-between text-[11px] font-medium text-slate-700 dark:text-slate-300">
            <span className="text-slate-500 dark:text-slate-400">
              {t('inspector.strokeWidth') || 'Ketebalan Garis'}
            </span>
            <div className="flex items-center gap-1 bg-slate-100 dark:bg-slate-950 border border-slate-300 dark:border-slate-800 rounded px-1.5 py-0.5">
              <input
                type="number"
                min={0}
                max={30}
                value={currentStrokeWidth}
                onChange={(e) => {
                  const val = Math.max(0, parseInt(e.target.value, 10) || 0);
                  if (val === 0) {
                    handleChange('stroke', undefined);
                    handleChange('strokeWidth', 0);
                  } else {
                    if (!element.stroke) handleChange('stroke', '#6366f1');
                    handleChange('strokeWidth', val);
                  }
                }}
                className="w-8 bg-transparent text-slate-900 dark:text-slate-100 text-right font-mono text-[11px] outline-none"
              />
              <span className="font-mono text-slate-400 text-[10px]">px</span>
            </div>
          </div>

          {/* Slider Ketebalan */}
          <div className="flex items-center gap-2">
            <input
              type="range"
              min={0}
              max={16}
              step={1}
              value={currentStrokeWidth}
              onChange={(e) => {
                const val = parseInt(e.target.value, 10);
                if (val === 0) {
                  handleChange('stroke', undefined);
                  handleChange('strokeWidth', 0);
                } else {
                  if (!element.stroke) handleChange('stroke', '#6366f1');
                  handleChange('strokeWidth', val);
                }
              }}
              className="w-full accent-indigo-600 dark:accent-indigo-500 h-1.5 bg-slate-200 dark:bg-slate-800 rounded-lg cursor-pointer"
            />
          </div>
        </div>
      </div>

      {/* Efek Bayangan (Shadow) Segmented Control */}
      <div className="space-y-2 pt-3 border-t border-slate-200 dark:border-slate-800">
        <label className="text-[11px] text-slate-700 dark:text-slate-300 font-medium block">
          {t('inspector.shadowEffect') || 'Efek Bayangan (Shadow)'}
        </label>
        <div className="grid grid-cols-6 gap-1 bg-slate-100 dark:bg-slate-950 p-1 rounded-lg border border-slate-300 dark:border-slate-800">
          {shadowOptions.map((s) => (
            <button
              key={s.id}
              type="button"
              onClick={() => handleChange('shadow', s.id)}
              className={`py-1 rounded text-[10px] font-semibold transition-all ${
                currentShadow === s.id
                  ? 'bg-indigo-600 text-white shadow-xs'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200 dark:hover:bg-slate-900'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>

        {/* Pendaran Warna Neon (Glow Presets) */}
        <div className="pt-1 flex items-center justify-between">
          <span className="text-[10px] text-slate-500 dark:text-slate-400 font-medium flex items-center gap-1">
            <Sparkles className="w-3 h-3 text-indigo-500" />
            <span>{t('inspector.glow') || 'Pendaran (Glow):'}</span>
          </span>
          <div className="flex items-center gap-1.5">
            {[
              { id: 'glow-indigo', name: 'Indigo', color: 'bg-indigo-500' },
              { id: 'glow-cyan', name: 'Cyan', color: 'bg-cyan-400' },
              { id: 'glow-emerald', name: 'Emerald', color: 'bg-emerald-400' },
              { id: 'glow-rose', name: 'Rose', color: 'bg-rose-400' },
            ].map((g) => (
              <button
                key={g.id}
                type="button"
                onClick={() => handleChange('shadow', element.shadow === g.id ? 'none' : g.id)}
                title={g.name}
                className={`w-3.5 h-3.5 rounded-full ${g.color} transition-all ${
                  element.shadow === g.id
                    ? 'ring-2 ring-indigo-400 scale-125 shadow-sm'
                    : 'opacity-70 hover:opacity-100 hover:scale-110'
                }`}
              />
            ))}
            {element.shadow?.startsWith('glow-') && (
              <button
                type="button"
                onClick={() => handleChange('shadow', 'none')}
                title="Hapus Glow"
                className="text-[9px] text-slate-400 hover:text-rose-400 ml-1 font-mono"
              >
                ✕
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  if (isPureText) {
    return (
      <details className="group border border-slate-200 dark:border-slate-800/80 rounded-xl bg-slate-50/60 dark:bg-slate-950/40 overflow-hidden">
        <summary className="px-3 py-2 cursor-pointer flex items-center justify-between text-xs font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-slate-100 select-none">
          <span>{t('inspector.borderAndShadowOptional') || 'Border & Bayangan (Opsional)'}</span>
          <span className="text-slate-400 text-[10px] group-open:rotate-180 transition-transform">
            ▼
          </span>
        </summary>
        <div className="p-3 border-t border-slate-200 dark:border-slate-800">
          {borderControls}
        </div>
      </details>
    );
  }

  return borderControls;
};
