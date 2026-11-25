import React from "react";
import { DesignElement } from "../../../types";
import { createBaseElement } from "../sidebarUtils";

export type Category =
  | "all"
  | "interactive"
  | "form"
  | "data"
  | "chart"
  | "nav"
  | "content"
  | "presentasi"
  | "wireframe"
  | "dashboard"
  | "marketing"
  | "media"
  | "dekorasi"
  | "fintech"
  | "ai"
  | "cloud"
  | "analytics"
  | "ecommerce"
  | "social";

export const CATEGORIES: { id: Category; label: string; emoji: string }[] = [
  { id: "all", label: "Semua", emoji: "⬛" },
  { id: "interactive", label: "⚡ Interaktif", emoji: "⚡" },
  { id: "fintech", label: "Fintech & Pay", emoji: "💳" },
  { id: "ai", label: "AI & ML", emoji: "🤖" },
  { id: "cloud", label: "Cloud & Dev", emoji: "☁️" },
  { id: "analytics", label: "Analitik", emoji: "📊" },
  { id: "ecommerce", label: "E-Commerce", emoji: "🛍️" },
  { id: "social", label: "Sosial & Tim", emoji: "👥" },
  { id: "form", label: "Form & Input", emoji: "✏️" },
  { id: "data", label: "Data & Kartu", emoji: "📑" },
  { id: "chart", label: "Grafik", emoji: "📈" },
  { id: "nav", label: "Navigasi", emoji: "🗺️" },
  { id: "content", label: "Konten", emoji: "📝" },
  { id: "presentasi", label: "Presentasi", emoji: "🎤" },
  { id: "wireframe", label: "Wireframe", emoji: "📱" },
  { id: "dashboard", label: "Dashboard", emoji: "🖥️" },
  { id: "marketing", label: "Marketing", emoji: "🚀" },
  { id: "media", label: "Media Player", emoji: "▶️" },
  { id: "dekorasi", label: "Dekorasi", emoji: "✨" },
];

export interface ComponentDef {
  id: string;
  cat: Category;
  name: string;
  desc: string;
  icon: React.ElementType;
  color: string;
  action: () => void;
  isInteractive?: boolean;
}

export type AddElementFn = (element: DesignElement) => void;
export type BaseElementFn = typeof createBaseElement;
