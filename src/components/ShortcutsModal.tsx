import React, { useState } from 'react';
import { HelpCircle, X, Keyboard, Search } from 'lucide-react';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface ShortcutItem {
  keys: string[];
  description: string;
}

interface ShortcutCategory {
  title: string;
  items: ShortcutItem[];
}

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({ isOpen, onClose }) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (!isOpen) return null;

  const categories: ShortcutCategory[] = [
    {
      title: 'Kanvas & Navigasi',
      items: [
        { keys: ['Spasi', 'Drag'], description: 'Alat Tangan (Pan Kanvas bebas)' },
        { keys: ['Ctrl', 'Wheel'], description: 'Perbesar / Perkecil Kanvas (Zoom)' },
        { keys: ['Ctrl', '0'], description: 'Sesuaikan Kanvas ke Layar (Fit Screen)' },
        { keys: ['Shift', '2'], description: 'Zoom ke Elemen Terpilih (Zoom to Selection)' },
        { keys: ['Shift', 'R'], description: 'Nyalakan / Matikan Penggaris Piksel (Rulers)' },
        { keys: ['Ctrl', ';'], description: 'Nyalakan / Matikan Penggaris & Panduan (Toggle Rulers)' },
        { keys: ['Shift', 'M'], description: 'Nyalakan / Matikan Batas Area Aman (Safe Margin)' },
        { keys: ['Ctrl', 'Shift', 'F'], description: 'Mode Fokus Kanvas / Sembunyikan Panel (Zen Mode)' },
        { keys: ['Alt', 'S'], description: 'Buka Pengatur Kisi Slide (Slide Sorter / Light Table: 3/4/6 Kolom)' },
        { keys: ['Alt', 'C'], description: 'Buka / Tutup Editor Kode DSL (Declarative Design DSL)' },
        { keys: ['Format DSL'], description: 'Format dan rapikan kode DSL otomatis dengan 1 klik' },
        { keys: ['Ctrl', 'Enter'], description: 'Terapkan Perubahan Kode DSL ke Kanvas Visual' },
        { keys: ['Tab', 'Shift+Tab'], description: 'Indent / Outdent 2 spasi di Editor Kode DSL' },
        { keys: ['Ctrl', 'F'], description: 'Cari & Ganti Teks / Warna Token di Editor DSL (Find & Replace)' },
        { keys: ['Ctrl', 'K'], description: 'Buka Spotlight Command Palette Cepat' },
        { keys: ['Ctrl', 'H'], description: 'Buka Dialog Cari & Ganti Teks (Find & Replace)' },
        { keys: ['Ctrl', 'E'], description: 'Buka Modal Ekspor Desain (PNG/WebP/PDF/React)' },
        { keys: ['Alt', 'Shift', 'F'], description: 'Rapikan & perbaiki tata letak slide otomatis (Auto-Fix Linter)' },
        { keys: ['Ctrl', 'Shift', 'C'], description: 'Salin Gambar Artboard Aktif ke Clipboard (PNG 2x)' },
        { keys: ['Ctrl', 'Shift', '↑ / ↓'], description: 'Pindah urutan posisi slide aktif naik / turun' },
        { keys: ['Statistik Dek'], description: 'Analisis durasi bicara & kesiapan naskah pembicara' },
        { keys: ['←', '→'], description: 'Pindah slide saat kanvas kosong (Idle Slide Navigation)' },
        { keys: ['Drag Kartu Slide'], description: 'Geser & susun ulang urutan slide langsung di Slide Strip atau Sorter' },
        { keys: ['Double-Click Judul'], description: 'Ubah nama slide langsung di thumbnail slide strip' },
      ],
    },
    {
      title: 'Manipulasi & Edit Elemen',
      items: [
        { keys: ['Double-Click Teks'], description: 'Edit teks langsung pada kanvas (WYSIWYG)' },
        { keys: ['Double-Click Interaktif'], description: 'Putar / ubah nilai komponen seketika (Toggle, Slider, Stepper, Radial KPI, Avatar)' },
        { keys: ['Ctrl', 'C'], description: 'Salin elemen ke clipboard antar-slide' },
        { keys: ['Ctrl', 'V'], description: 'Tempel elemen dari clipboard' },
        { keys: ['Ctrl', 'Alt', 'C'], description: 'Salin gaya visual elemen (Format Painter)' },
        { keys: ['Ctrl', 'Alt', 'V'], description: 'Tempel gaya visual ke elemen terpilih' },
        { keys: ['Ctrl', 'D'], description: 'Duplikat elemen terpilih instan' },
        { keys: ['Ctrl', 'Shift', 'D'], description: 'Duplikat slide aktif instan' },
        { keys: ['Alt', 'Drag'], description: 'Duplikat elemen instan saat digeser di kanvas' },
        { keys: ['Smart Guides'], description: 'Garis magnetik presisi dengan badge piksel posisi real-time' },
        { keys: ['Delete'], description: 'Hapus elemen yang dipilih' },
        { keys: ['Ctrl', ']'], description: 'Bawa maju 1 tingkat susunan layer' },
        { keys: ['Ctrl', '['], description: 'Kirim mundur 1 tingkat susunan layer' },
        { keys: ['Ctrl', 'Shift', ']'], description: 'Bawa ke posisi paling depan (Bring to Front)' },
        { keys: ['Ctrl', 'Shift', '['], description: 'Kirim ke posisi paling belakang (Send to Back)' },
        { keys: ['Ctrl', 'L'], description: 'Kunci / buka kunci elemen terpilih (Toggle Lock)' },
        { keys: ['Shift', 'Drag'], description: 'Kunci rasio aspek proporsional saat resize' },
        { keys: ['Shift', 'Putar'], description: 'Snap rotasi presisi per 15 derajat' },
      ],
    },
    {
      title: 'Seleksi, Perataan & Kelompok',
      items: [
        { keys: ['Ctrl', 'A'], description: 'Pilih semua elemen pada slide aktif' },
        { keys: ['Ctrl', 'Shift', 'I'], description: 'Balikkan seleksi elemen (Invert Selection)' },
        { keys: ['Ctrl', 'Shift', 'L'], description: 'Kunci / buka kunci elemen terpilih (Batch Lock)' },
        { keys: ['Ctrl', 'Shift', 'H'], description: 'Sembunyikan / tampilkan elemen terpilih (Batch Hide)' },
        { keys: ['Escape'], description: 'Batalkan seluruh seleksi (Deselect All)' },
        { keys: ['Ctrl', 'G'], description: 'Kelompokkan elemen terpilih (Group)' },
        { keys: ['Ctrl', 'Shift', 'G'], description: 'Pisahkan kelompok elemen (Ungroup)' },
        { keys: ['Panah'], description: 'Geser posisi elemen 1 piksel' },
        { keys: ['Shift', 'Panah'], description: 'Geser posisi elemen 10 piksel' },
        { keys: ['Marquee Drag'], description: 'Pilih banyak elemen sekaligus di background' },
        { keys: ['Multi-Seleksi (2+)'], description: 'Tampilkan Floating Alignment Bar (Rata Kiri/Tengah/Kanan, Distribute, Grup)' },
      ],
    },
    {
      title: 'Riwayat & Mode Presentasi',
      items: [
        { keys: ['F5'], description: 'Mulai Mode Slideshow Presentasi Interaktif' },
        { keys: ['0-9', 'Enter'], description: 'Lompat langsung ke nomor slide tertentu saat Q&A (misal: 4 + Enter)' },
        { keys: ['Home', 'End'], description: 'Lompat langsung ke slide pertama atau terakhir' },
        { keys: ['B'], description: 'Layar Kosong Hitam (Black Screen) untuk fokus audiens' },
        { keys: ['W'], description: 'Layar Kosong Putih (White Screen) untuk diskusi' },
        { keys: ['Ctrl', 'Z'], description: 'Urungkan tindakan terakhir (Undo)' },
        { keys: ['Ctrl', 'Y'], description: 'Ulangi tindakan (Redo)' },
        { keys: ['L'], description: 'Nyalakan / Matikan Laser Pointer saat presentasi' },
        { keys: ['S'], description: 'Nyalakan / Matikan Spotlight Mode (Sorot fokus bundar kursor)' },
        { keys: ['P'], description: 'Nyalakan / Matikan Alat Pena Coretan (Doodle Annotation)' },
        { keys: ['Kuas (2/4/8px)'], description: 'Pilih ketebalan garis kuas pena coretan saat presentasi' },
        { keys: ['U'], description: 'Batalkan coretan pena terakhir (Undo Stroke)' },
        { keys: ['C'], description: 'Hapus seluruh coretan pena pada slide' },
        { keys: ['G'], description: 'Buka laci kisi miniatur slide & pencarian cepat di mode presentasi' },
        { keys: ['Laci Slide'], description: 'Buka laci miniatur slide pada kontrol untuk lompat langsung 1-klik' },
        { keys: ['N'], description: 'Tampilkan / Sembunyikan Catatan Pembicara' },
        { keys: ['Auto-Scroll'], description: 'Gulir otomatis teks catatan pembicara (Teleprompter) dengan kecepatan 1-3x' },
        { keys: ['M'], description: 'Aktifkan / Matikan Efek Suara Slide' },
        { keys: ['F'], description: 'Mode Layar Penuh (Fullscreen)' },
        { keys: ['→', 'Spasi'], description: 'Pindah ke slide berikutnya' },
        { keys: ['←'], description: 'Kembali ke slide sebelumnya' },
        { keys: ['Swipe ◄/►'], description: 'Usap layar sentuh (Tablet / HP) ke kiri/kanan untuk ganti slide' },
        { keys: ['PgUp', 'PgDn'], description: 'Dukungan Remote Clicker Nirkabel di Layar Utama & Audiens' },
      ],
    },
  ];

  const query = searchQuery.trim().toLowerCase();
  const filteredCategories = categories
    .map((cat) => {
      const matchingItems = cat.items.filter((item) => {
        if (!query) return true;
        return (
          item.description.toLowerCase().includes(query) ||
          item.keys.some((k) => k.toLowerCase().includes(query)) ||
          cat.title.toLowerCase().includes(query)
        );
      });
      return {
        ...cat,
        items: matchingItems,
      };
    })
    .filter((cat) => cat.items.length > 0);

  const totalMatching = filteredCategories.reduce((acc, cat) => acc + cat.items.length, 0);

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-3 sm:p-6 md:p-8 select-none">
      <div className="w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden flex flex-col animate-in zoom-in-95 duration-150 max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-5rem)] my-auto">
        {/* Header */}
        <div className="p-4 border-b border-slate-800 flex items-center justify-between bg-slate-950/40 shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 rounded-xl bg-indigo-500/10 text-indigo-400">
              <Keyboard className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-sm font-bold text-slate-100">Daftar Pintasan Keyboard (Shortcuts)</h3>
              <p className="text-[11px] text-slate-400">Tingkatkan efisiensi kerja desain Anda seperti di Figma & Canva</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 hover:bg-slate-800 text-slate-400 hover:text-white rounded-lg transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Search Bar */}
        <div className="p-3 bg-slate-950/60 border-b border-slate-800/80 flex items-center gap-2 shrink-0">
          <div className="relative flex-1">
            <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari pintasan keyboard... (contoh: zoom, kunci, teks, presentasi)"
              className="w-full bg-slate-900 border border-slate-700/80 rounded-xl pl-9 pr-8 py-1.5 text-xs text-slate-200 placeholder-slate-500 outline-none focus:border-indigo-500 transition-colors"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 p-0.5 text-slate-400 hover:text-white"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
          <span className="text-[10px] font-mono px-2 py-1 rounded-lg bg-indigo-500/10 border border-indigo-500/20 text-indigo-300 shrink-0">
            {totalMatching} hasil
          </span>
        </div>

        {/* Shortcuts Categories Grid */}
        <div className="p-4 sm:p-5 flex-1 min-h-0 overflow-y-auto space-y-5 text-xs">
          {totalMatching === 0 ? (
            <div className="py-12 flex flex-col items-center justify-center text-center">
              <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-slate-400 mb-2">
                <Search className="w-5 h-5" />
              </div>
              <p className="text-sm font-semibold text-slate-300">Tidak ada pintasan yang cocok</p>
              <p className="text-xs text-slate-500 mt-1">
                Tidak ditemukan pintasan keyboard dengan kata kunci &quot;{searchQuery}&quot;
              </p>
              <button
                onClick={() => setSearchQuery('')}
                className="mt-3 px-3 py-1 bg-slate-800 hover:bg-slate-700 text-indigo-400 rounded-lg text-xs font-medium transition-colors"
              >
                Hapus Pencarian
              </button>
            </div>
          ) : (
            filteredCategories.map((cat, idx) => (
              <div key={idx} className="space-y-2">
                <span className="text-[10px] font-bold uppercase tracking-wider text-indigo-400 block border-b border-slate-800 pb-1">
                  {cat.title} ({cat.items.length})
                </span>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
                  {cat.items.map((item, itemIdx) => (
                    <div
                      key={itemIdx}
                      className="p-2 rounded-lg bg-slate-950/60 border border-slate-800/80 flex items-center justify-between gap-2"
                    >
                      <span className="text-slate-300 text-[11px] truncate">{item.description}</span>
                      <div className="flex items-center gap-1 shrink-0">
                        {item.keys.map((k, kIdx) => (
                          <kbd
                            key={kIdx}
                            className="px-1.5 py-0.5 rounded bg-slate-800 border border-slate-700 text-slate-200 font-mono text-[10px] font-semibold shadow-sm"
                          >
                            {k}
                          </kbd>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        <div className="p-3 border-t border-slate-800 bg-slate-950/40 flex items-center justify-between text-[11px] text-slate-500">
          <span>Tips: Anda juga dapat menekan tombol <kbd className="px-1 py-0.5 bg-slate-800 rounded font-mono text-[10px]">?</kbd> kapan saja untuk membuka panduan ini.</span>
          <button
            onClick={onClose}
            className="px-3 py-1 bg-indigo-600 hover:bg-indigo-500 text-white rounded-lg font-semibold transition-colors"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};
