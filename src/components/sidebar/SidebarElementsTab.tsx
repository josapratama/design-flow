import React, { useState } from 'react';
import {
  Type, Quote, List, Hash, Minus,
  Square, Circle, Triangle, Star, Hexagon,
  MoveRight, Heart, Diamond, MessageSquare,
  Sparkles,
} from 'lucide-react';
import { DesignElement } from '../../types';
import { createBaseElement } from './sidebarUtils';
import { SidebarSmartBlocksTab } from './SidebarSmartBlocksTab';

interface SidebarElementsTabProps {
  onAddElement: (element: DesignElement) => void;
  onAddElements: (elements: DesignElement[]) => void;
}

export const SidebarElementsTab: React.FC<SidebarElementsTabProps> = ({
  onAddElement,
  onAddElements,
}) => {
  const [section, setSection] = useState<'text' | 'shapes' | 'blocks'>('text');

  // ── Typography ───────────────────────────────────────────────────────────────
  const textItems = [
    {
      label: 'Judul Utama (H1)',
      sub: '48px bold — headline slide',
      icon: Hash,
      action: () => onAddElement(createBaseElement('heading', 'Judul Utama', 640, 72, {
        content: 'Judul Presentasi Utama',
        fontSize: 48, fontWeight: 'bold', color: '#ffffff',
      })),
    },
    {
      label: 'Sub-Judul (H2)',
      sub: '32px semibold — topik',
      icon: Type,
      action: () => onAddElement(createBaseElement('heading', 'Sub-Judul', 520, 52, {
        content: 'Sub-Judul / Topik Pembahasan',
        fontSize: 32, fontWeight: 'semibold', color: '#94a3b8',
      })),
    },
    {
      label: 'Heading H3',
      sub: '24px medium — sub-bagian',
      icon: Type,
      action: () => onAddElement(createBaseElement('heading', 'Heading H3', 440, 40, {
        content: 'Heading Bagian Ketiga',
        fontSize: 24, fontWeight: 'medium', color: '#cbd5e1',
      })),
    },
    {
      label: 'Paragraf Teks',
      sub: '18px — isi narasi',
      icon: Type,
      action: () => onAddElement(createBaseElement('text', 'Paragraf', 500, 90, {
        content: 'Deskripsi penjelasan naskah secara komprehensif dengan tata bahasa yang lugas.',
        fontSize: 18, color: '#cbd5e1',
      })),
    },
    {
      label: 'Caption / Label',
      sub: '12px — keterangan kecil',
      icon: Type,
      action: () => onAddElement(createBaseElement('text', 'Caption', 320, 28, {
        content: 'Sumber: Penelitian Primer 2025',
        fontSize: 12, color: '#64748b',
      })),
    },
    {
      label: 'Bullet List',
      sub: '3 poin narasi',
      icon: List,
      action: () => onAddElement(createBaseElement('text', 'Bullet List', 480, 110, {
        content: '• Poin pertama yang penting\n• Poin kedua yang mendukung\n• Poin ketiga sebagai penutup',
        fontSize: 18, color: '#e2e8f0', lineHeight: 1.7,
      })),
    },
    {
      label: 'Numbered List',
      sub: '3 langkah berurutan',
      icon: List,
      action: () => onAddElement(createBaseElement('text', 'Numbered List', 480, 110, {
        content: '1. Langkah pertama yang dikerjakan\n2. Langkah kedua sebagai lanjutan\n3. Langkah ketiga dan terakhir',
        fontSize: 18, color: '#e2e8f0', lineHeight: 1.7,
      })),
    },
    {
      label: 'Kutipan / Quote',
      sub: 'Italic + aksen garis',
      icon: Quote,
      action: () => onAddElement(createBaseElement('quote', 'Kutipan', 540, 120, {
        content: 'Inovasi membedakan antara seorang pemimpin dan pengikut.',
        subTitle: 'Steve Jobs — Pendiri Apple',
        fontSize: 22, color: '#e2e8f0',
      })),
    },
  ];

  // ── Shapes ───────────────────────────────────────────────────────────────────
  const shapes = [
    { id: 'rect',         name: 'Kotak / Card',    icon: Square,       action: () => onAddElement(createBaseElement('rect',         'Kotak',          240, 160, { fill: '#1e293b', borderRadius: 12, shadow: 'sm' })) },
    { id: 'circle',       name: 'Lingkaran',        icon: Circle,       action: () => onAddElement(createBaseElement('circle',       'Lingkaran',      140, 140, { fill: '#312e81' })) },
    { id: 'line',         name: 'Garis Pembatas',   icon: Minus,        action: () => onAddElement(createBaseElement('line',         'Garis',          400,   4, { fill: '#475569' })) },
    { id: 'triangle',     name: 'Segitiga',         icon: Triangle,     action: () => onAddElement(createBaseElement('triangle',     'Segitiga',       120, 120, { fill: '#6366f1' })) },
    { id: 'star',         name: 'Bintang',          icon: Star,         action: () => onAddElement(createBaseElement('star',         'Bintang',        120, 120, { fill: '#f59e0b' })) },
    { id: 'arrow',        name: 'Panah',            icon: MoveRight,    action: () => onAddElement(createBaseElement('arrow',        'Panah',          160,  60, { fill: '#06b6d4' })) },
    { id: 'hexagon',      name: 'Hexagon',          icon: Hexagon,      action: () => onAddElement(createBaseElement('hexagon',      'Hexagon',        140, 130, { fill: '#8b5cf6' })) },
    { id: 'heart',        name: 'Hati',             icon: Heart,        action: () => onAddElement(createBaseElement('heart',        'Hati',           120, 110, { fill: '#f43f5e' })) },
    { id: 'diamond',      name: 'Diamond',          icon: Diamond,      action: () => onAddElement(createBaseElement('diamond',      'Diamond',        120, 120, { fill: '#06b6d4' })) },
    { id: 'speech-bubble',name: 'Balon Percakapan', icon: MessageSquare,action: () => onAddElement(createBaseElement('speech-bubble','Balon Pesan',    220, 130, { content: 'Gagasan ide Anda!', fill: '#1e293b', stroke: '#475569', strokeWidth: 1.5 })) },
    { id: 'card',         name: 'Kartu Konten',     icon: Square,       action: () => onAddElement(createBaseElement('card',         'Kartu',          360, 220, { fill: 'rgba(30,41,59,0.85)', stroke: '#334155', strokeWidth: 1, borderRadius: 20, shadow: 'lg' })) },
    { id: 'badge-shape',  name: 'Badge Pill',       icon: Star,         action: () => onAddElement(createBaseElement('badge-shape',  'Badge',          130,  32, { content: '● BARU', fill: '#064e3b', color: '#34d399', borderRadius: 9999 })) },
  ];

  return (
    <div className="space-y-3">
      {/* Sub-nav */}
      <div className="flex items-center gap-1 bg-slate-900 p-0.5 rounded-lg border border-slate-800">
        {([
          { id: 'text',   label: 'Teks' },
          { id: 'shapes', label: 'Bentuk' },
          { id: 'blocks', label: 'Blok AI' },
        ] as const).map(s => (
          <button
            key={s.id}
            onClick={() => setSection(s.id)}
            className={`flex-1 py-1 rounded text-[10px] font-semibold transition-colors ${
              section === s.id ? 'bg-indigo-600 text-white' : 'text-slate-400 hover:text-white'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* ── TEXT ── */}
      {section === 'text' && (
        <div className="space-y-1.5">
          {textItems.map((item, i) => (
            <button
              key={i}
              onClick={item.action}
              className="w-full text-left p-2.5 rounded-xl bg-slate-900/60 hover:bg-slate-800 border border-slate-800 hover:border-indigo-500 transition-all flex items-center gap-2.5 group"
            >
              <div className="p-1.5 rounded-lg bg-indigo-500/10 text-indigo-400 group-hover:scale-105 transition-transform shrink-0">
                <item.icon className="w-3.5 h-3.5" />
              </div>
              <div className="min-w-0">
                <div className="font-semibold text-slate-200 text-[11px] truncate">{item.label}</div>
                <div className="text-[9px] text-slate-500 truncate">{item.sub}</div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* ── SHAPES ── */}
      {section === 'shapes' && (
        <div className="grid grid-cols-2 gap-1.5">
          {shapes.map(sh => (
            <button
              key={sh.id}
              onClick={sh.action}
              className="p-2 bg-slate-900/60 hover:bg-slate-800/80 border border-slate-800 hover:border-indigo-500/50 rounded-xl flex items-center gap-2 transition-all group"
            >
              <div className="w-7 h-7 rounded-lg bg-slate-800/80 border border-slate-700/60 flex items-center justify-center text-slate-400 group-hover:text-indigo-400 group-hover:border-indigo-500/40 group-hover:bg-indigo-950/20 transition-colors shrink-0">
                <sh.icon className="w-3.5 h-3.5" />
              </div>
              <span className="text-[11px] font-medium text-slate-300 group-hover:text-white truncate">
                {sh.name}
              </span>
            </button>
          ))}
        </div>
      )}

      {/* ── SMART BLOCKS ── */}
      {section === 'blocks' && (
        <SidebarSmartBlocksTab onAddElement={onAddElement} onAddElements={onAddElements} />
      )}
    </div>
  );
};
