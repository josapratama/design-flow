import React, { useState, useEffect } from "react";
import {
  History,
  X,
  Plus,
  RotateCcw,
  Download,
  Trash2,
  Calendar,
  Layers,
  Sparkles,
  Check,
  Cloud,
  HardDrive,
  Loader2,
} from "lucide-react";
import { DesignProject, Slide } from "../types";
import { useDialog } from "./dialogs/DialogProvider";
import { genCheckpointId } from "../utils/id";
import confetti from "canvas-confetti";
import {
  listProjectVersions,
  createProjectVersion,
  getProjectVersion,
  restoreProjectVersion,
  ProjectVersionItem,
  isLoggedIn,
} from "../utils/apiClient";

interface VersionHistoryModalProps {
  project: DesignProject;
  onRestoreVersion: (slides: Slide[]) => void;
  onClose: () => void;
  cloudProjectId?: string | null;
}

export interface ProjectCheckpoint {
  id: string;
  name: string;
  timestamp: string;
  slideCount: number;
  slides: Slide[];
}

const STORAGE_KEY = "designflow_project_checkpoints";
const MAX_CHECKPOINTS = 30;

export const VersionHistoryModal: React.FC<VersionHistoryModalProps> = ({
  project,
  onRestoreVersion,
  onClose,
  cloudProjectId,
}) => {
  const { confirm, alert } = useDialog();
  const [tab, setTab] = useState<"cloud" | "local">(
    cloudProjectId && isLoggedIn() ? "cloud" : "local",
  );

  // Local storage checkpoints
  const [checkpoints, setCheckpoints] = useState<ProjectCheckpoint[]>([]);
  const [selectedCheckpointId, setSelectedCheckpointId] = useState<string | null>(null);

  // Cloud database versions
  const [cloudVersions, setCloudVersions] = useState<ProjectVersionItem[]>([]);
  const [selectedCloudVerId, setSelectedCloudVerId] = useState<string | null>(null);
  const [selectedCloudData, setSelectedCloudData] = useState<any | null>(null);
  const [isCloudLoading, setIsCloudLoading] = useState(false);

  const [newCheckpointName, setNewCheckpointName] = useState("");

  // Load saved local checkpoints
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) {
          setCheckpoints(parsed);
          if (parsed.length > 0) setSelectedCheckpointId(parsed[0].id);
        }
      }
    } catch {}
  }, []);

  // Load cloud versions if cloudProjectId available
  const loadCloudVersions = async () => {
    if (!cloudProjectId) return;
    setIsCloudLoading(true);
    try {
      const res = await listProjectVersions(cloudProjectId);
      setCloudVersions(res.versions || []);
      if (res.versions && res.versions.length > 0) {
        setSelectedCloudVerId(res.versions[0].id);
        loadCloudVersionDetail(res.versions[0].id);
      }
    } catch (err) {
      console.warn("Failed to load cloud versions:", err);
    } finally {
      setIsCloudLoading(false);
    }
  };

  const loadCloudVersionDetail = async (vId: string) => {
    if (!cloudProjectId) return;
    try {
      const detail = await getProjectVersion(cloudProjectId, vId);
      setSelectedCloudData(detail.data);
    } catch (err) {
      console.warn("Failed to load version detail:", err);
    }
  };

  useEffect(() => {
    if (tab === "cloud" && cloudProjectId) {
      loadCloudVersions();
    }
  }, [tab, cloudProjectId]);

  const saveCheckpointsToStorage = (updated: ProjectCheckpoint[]) => {
    let capped = updated.slice(0, MAX_CHECKPOINTS);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(capped));
    } catch {}
    setCheckpoints(capped);
  };

  const handleCreateVersion = async () => {
    const name = newCheckpointName.trim() || `Revisi #${(tab === "cloud" ? cloudVersions.length : checkpoints.length) + 1}`;

    if (tab === "cloud" && cloudProjectId) {
      setIsCloudLoading(true);
      try {
        await createProjectVersion(cloudProjectId, name, project);
        await loadCloudVersions();
        setNewCheckpointName("");
        confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
      } catch (err: any) {
        void alert({
          title: "Gagal Menyimpan Versi Cloud",
          message: err.message,
          variant: "danger",
        });
      } finally {
        setIsCloudLoading(false);
      }
    } else {
      // Local checkpoint
      const newCheckpoint: ProjectCheckpoint = {
        id: genCheckpointId(),
        name,
        timestamp: new Date().toLocaleString(),
        slideCount: project.slides.length,
        slides: JSON.parse(JSON.stringify(project.slides)),
      };

      const updated = [newCheckpoint, ...checkpoints];
      saveCheckpointsToStorage(updated);
      setSelectedCheckpointId(newCheckpoint.id);
      setNewCheckpointName("");
      confetti({ particleCount: 50, spread: 60, origin: { y: 0.6 } });
    }
  };

  const handleRestoreLocal = async (cp: ProjectCheckpoint) => {
    const isConfirmed = await confirm({
      title: "Pulihkan Versi Proyek",
      message: `Pulihkan proyek ke versi lokal "${cp.name}"? Seluruh slide yang aktif saat ini akan digantikan dengan cadangan dari ${cp.timestamp}.`,
      confirmText: "Pulihkan Versi",
      cancelText: "Batal",
      variant: "danger",
    });

    if (isConfirmed) {
      onRestoreVersion(cp.slides);
      confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
      onClose();
    }
  };

  const handleRestoreCloud = async (ver: ProjectVersionItem) => {
    if (!cloudProjectId) return;
    const isConfirmed = await confirm({
      title: "Pulihkan Revisi Cloud",
      message: `Pulihkan proyek ke "${ver.title}" (Revisi ${ver.version_num})? Kanvas akan di-rollback ke snapshot ini.`,
      confirmText: "Pulihkan Revisi",
      cancelText: "Batal",
      variant: "danger",
    });

    if (isConfirmed) {
      setIsCloudLoading(true);
      try {
        await restoreProjectVersion(cloudProjectId, ver.id);
        const detail = await getProjectVersion(cloudProjectId, ver.id);
        const restoredSlides = (detail.data as any)?.slides || [];
        onRestoreVersion(restoredSlides);
        confetti({ particleCount: 60, spread: 70, origin: { y: 0.6 } });
        onClose();
      } catch (err: any) {
        void alert({
          title: "Gagal Memulihkan Revisi Cloud",
          message: err.message,
          variant: "danger",
        });
      } finally {
        setIsCloudLoading(false);
      }
    }
  };

  const handleDeleteLocal = async (cpId: string) => {
    const isConfirmed = await confirm({
      title: "Hapus Checkpoint",
      message: "Apakah Anda yakin ingin menghapus arsip versi ini?",
      confirmText: "Hapus",
      cancelText: "Batal",
      variant: "danger",
    });

    if (isConfirmed) {
      const updated = checkpoints.filter((c) => c.id !== cpId);
      saveCheckpointsToStorage(updated);
      if (selectedCheckpointId === cpId) {
        setSelectedCheckpointId(updated[0]?.id || null);
      }
    }
  };

  const selectedLocalCheckpoint = checkpoints.find((c) => c.id === selectedCheckpointId);
  const selectedCloudVersion = cloudVersions.find((c) => c.id === selectedCloudVerId);

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6 md:p-8 animate-in fade-in duration-200">
      <div className="bg-slate-900 border border-slate-800 w-full max-w-4xl max-h-[calc(100vh-3.5rem)] sm:max-h-[calc(100vh-5rem)] my-auto flex flex-col rounded-2xl sm:rounded-3xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150">
        {/* Header */}
        <div className="px-5 py-4 border-b border-slate-800 flex items-center justify-between shrink-0 bg-slate-950/40">
          <div className="flex items-center gap-2.5">
            <div className="p-2 rounded-xl bg-indigo-500/15 text-indigo-400 border border-indigo-500/20">
              <History className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-base leading-tight">
                Riwayat Versi Proyek & Checkpoints
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Simpan dan pulihkan revisi proyek secara aman di Cloud Database SQLite atau Local Storage
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selector: Cloud Database vs Local Storage */}
        <div className="flex items-center border-b border-slate-800 bg-slate-950 px-5 pt-2 gap-2 shrink-0">
          <button
            onClick={() => setTab("cloud")}
            className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors ${
              tab === "cloud"
                ? "border-cyan-400 text-cyan-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <Cloud className="w-3.5 h-3.5" />
            <span>Cloud Revisions {cloudProjectId ? `(${cloudVersions.length})` : "(Belum Disinkron)"}</span>
          </button>
          <button
            onClick={() => setTab("local")}
            className={`pb-2.5 px-3 text-xs font-semibold border-b-2 flex items-center gap-1.5 transition-colors ${
              tab === "local"
                ? "border-indigo-400 text-indigo-400"
                : "border-transparent text-slate-400 hover:text-slate-200"
            }`}
          >
            <HardDrive className="w-3.5 h-3.5" />
            <span>Local Checkpoints ({checkpoints.length})</span>
          </button>
        </div>

        {/* Create New Version Bar */}
        <div className="px-5 py-3 bg-slate-950 border-b border-slate-800 flex items-center gap-2 shrink-0">
          <input
            type="text"
            placeholder={
              tab === "cloud"
                ? "Beri label revisi cloud baru (cth: 'Revisi Final Sidang', 'Versi Pitch Deck')..."
                : "Nama versi lokal baru (cth: 'Draft Bab 3')..."
            }
            value={newCheckpointName}
            onChange={(e) => setNewCheckpointName(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleCreateVersion();
            }}
            className="flex-1 bg-slate-900 border border-slate-800 rounded-xl px-3 py-2 text-xs text-slate-200 outline-none focus:border-indigo-500 font-medium"
          />
          <button
            onClick={handleCreateVersion}
            disabled={isCloudLoading || (tab === "cloud" && !cloudProjectId)}
            className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 disabled:opacity-50 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all shadow-md shadow-indigo-600/30 active:scale-95 shrink-0"
          >
            {isCloudLoading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Plus className="w-4 h-4" />}
            <span>Simpan Versi {tab === "cloud" ? "ke Cloud" : "Lokal"}</span>
          </button>
        </div>

        {/* Body Content */}
        <div className="flex-1 min-h-0 flex overflow-hidden">
          {tab === "cloud" ? (
            /* Cloud Version View */
            !cloudProjectId ? (
              <div className="flex-1 flex flex-col items-center justify-center p-8 text-center text-slate-400">
                <Cloud className="w-12 h-12 text-slate-600 mb-3" />
                <h4 className="font-bold text-white text-sm mb-1">Proyek Belum Disinkron ke Cloud</h4>
                <p className="text-xs text-slate-500 max-w-sm">
                  Simpan proyek ini ke cloud terlebih dahulu melalui menu <b>Cloud Sync</b> untuk mengaktifkan riwayat revisi basis data otomatis.
                </p>
              </div>
            ) : isCloudLoading && cloudVersions.length === 0 ? (
              <div className="flex-1 flex items-center justify-center">
                <Loader2 className="w-8 h-8 animate-spin text-cyan-400" />
              </div>
            ) : (
              <>
                {/* Cloud Versions List */}
                <div className="w-full sm:w-80 border-r border-slate-800 overflow-y-auto p-3 space-y-2 shrink-0 bg-slate-950/20">
                  {cloudVersions.length === 0 ? (
                    <div className="text-center py-12 px-4 text-slate-500 text-xs">
                      <Cloud className="w-8 h-8 mx-auto mb-2 opacity-40 text-cyan-400" />
                      <p className="font-medium text-slate-300">Belum ada revisi cloud</p>
                      <p className="text-[11px] mt-1 text-slate-600">
                        Klik tombol simpan di atas untuk membuat checkpoint database cloud pertama.
                      </p>
                    </div>
                  ) : (
                    cloudVersions.map((v) => {
                      const isSelected = selectedCloudVerId === v.id;
                      return (
                        <div
                          key={v.id}
                          onClick={() => {
                            setSelectedCloudVerId(v.id);
                            loadCloudVersionDetail(v.id);
                          }}
                          className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex flex-col gap-1.5 ${
                            isSelected
                              ? "bg-cyan-600/20 border-cyan-500 text-white shadow-sm ring-1 ring-cyan-500/30"
                              : "bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/60 text-slate-300"
                          }`}
                        >
                          <div className="flex items-center justify-between">
                            <span className="text-xs font-bold truncate">{v.title}</span>
                            <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
                              v{v.version_num}
                            </span>
                          </div>
                          <span className="text-[10px] text-slate-500 flex items-center gap-1">
                            <Calendar className="w-3 h-3" />
                            {new Date(v.created_at * 1000).toLocaleString()}
                          </span>
                        </div>
                      );
                    })
                  )}
                </div>

                {/* Cloud Detail & Action Pane */}
                <div className="hidden sm:flex flex-1 flex-col overflow-y-auto p-6 bg-slate-900">
                  {selectedCloudVersion ? (
                    <div className="space-y-6">
                      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                        <div>
                          <div className="flex items-center gap-2">
                            <h4 className="text-base font-bold text-white">{selectedCloudVersion.title}</h4>
                            <span className="text-xs font-mono px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                              Revisi #{selectedCloudVersion.version_num}
                            </span>
                          </div>
                          <p className="text-xs text-slate-400 mt-1">
                            Disimpan pada {new Date(selectedCloudVersion.created_at * 1000).toLocaleString()}
                          </p>
                        </div>
                        <button
                          onClick={() => handleRestoreCloud(selectedCloudVersion)}
                          disabled={isCloudLoading}
                          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-cyan-600/25 transition-all active:scale-95"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Pulihkan ke Revisi Ini</span>
                        </button>
                      </div>

                      <div className="p-4 bg-slate-950/60 border border-slate-800 rounded-2xl">
                        <span className="text-xs font-semibold text-slate-300 block mb-2">Pratinjau Isi Revisi</span>
                        {selectedCloudData?.slides ? (
                          <div className="grid grid-cols-2 gap-3">
                            {selectedCloudData.slides.slice(0, 4).map((s: any, idx: number) => (
                              <div
                                key={s.id || idx}
                                className="p-3 bg-slate-900 border border-slate-800 rounded-xl text-[11px] text-slate-300"
                              >
                                <span className="font-bold text-cyan-400 block mb-1">Slide {idx + 1}</span>
                                <span className="text-slate-500">{s.elements?.length || 0} elemen</span>
                              </div>
                            ))}
                          </div>
                        ) : (
                          <p className="text-xs text-slate-500">Memuat detail slide...</p>
                        )}
                      </div>
                    </div>
                  ) : (
                    <div className="flex-1 flex items-center justify-center text-xs text-slate-500">
                      Pilih revisi cloud di sebelah kiri untuk melihat detail
                    </div>
                  )}
                </div>
              </>
            )
          ) : (
            /* Local Storage View */
            <>
              <div className="w-full sm:w-80 border-r border-slate-800 overflow-y-auto p-3 space-y-2 shrink-0 bg-slate-950/20">
                {checkpoints.length === 0 ? (
                  <div className="text-center py-12 px-4 text-slate-500 text-xs">
                    <History className="w-8 h-8 mx-auto mb-2 opacity-40 text-indigo-400" />
                    <p className="font-medium text-slate-400">Belum ada versi lokal</p>
                  </div>
                ) : (
                  checkpoints.map((cp) => {
                    const isSelected = selectedCheckpointId === cp.id;
                    return (
                      <div
                        key={cp.id}
                        onClick={() => setSelectedCheckpointId(cp.id)}
                        className={`p-3 rounded-xl border text-left cursor-pointer transition-all flex flex-col gap-1.5 ${
                          isSelected
                            ? "bg-indigo-600/20 border-indigo-500 text-white shadow-sm ring-1 ring-indigo-500/30"
                            : "bg-slate-950/60 border-slate-800/80 hover:bg-slate-800/60 text-slate-300"
                        }`}
                      >
                        <span className="text-xs font-bold truncate">{cp.name}</span>
                        <div className="flex items-center justify-between text-[10px] text-slate-500">
                          <span>{cp.timestamp}</span>
                          <span className="font-mono">{cp.slideCount} slide</span>
                        </div>
                      </div>
                    );
                  })
                )}
              </div>

              {/* Local Detail & Action Pane */}
              <div className="hidden sm:flex flex-1 flex-col overflow-y-auto p-6 bg-slate-900">
                {selectedLocalCheckpoint ? (
                  <div className="space-y-6">
                    <div className="flex items-center justify-between border-b border-slate-800 pb-4">
                      <div>
                        <h4 className="text-base font-bold text-white">{selectedLocalCheckpoint.name}</h4>
                        <p className="text-xs text-slate-400 mt-1">Disimpan pada {selectedLocalCheckpoint.timestamp}</p>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleRestoreLocal(selectedLocalCheckpoint)}
                          className="px-4 py-2 bg-indigo-600 hover:bg-indigo-500 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-lg shadow-indigo-600/25 transition-all active:scale-95"
                        >
                          <RotateCcw className="w-4 h-4" />
                          <span>Pulihkan Versi Ini</span>
                        </button>
                        <button
                          onClick={() => handleDeleteLocal(selectedLocalCheckpoint.id)}
                          className="p-2 text-rose-400 hover:bg-rose-500/10 border border-slate-800 hover:border-rose-500/30 rounded-xl transition-all"
                          title="Hapus checkpoint lokal"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  <div className="flex-1 flex items-center justify-center text-xs text-slate-500">
                    Pilih versi lokal di sebelah kiri untuk melihat opsi
                  </div>
                )}
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};
