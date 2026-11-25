import { DesignElement } from "../types";
import { genElementId, genGroupId } from "./id";

/**
 * Explodes a compound Navbar element into individual editable elements:
 * - 1 rect (Navbar background container)
 * - 1 heading (Brand logo/name)
 * - N text elements (Navigation links)
 * - 1 button (CTA action button)
 * All linked by a single shared groupId (Figma-Style Grouping).
 */
export function explodeNavbar(el: DesignElement): DesignElement[] {
  const brand = el.subTitle || "App Branding";
  const navLinks = (
    el.content && el.content.trim() ? el.content : "Home, Fitur, Harga"
  )
    .split(/[,|]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const cta = el.value !== undefined ? el.value : "Masuk";
  const groupId = genGroupId();
  const baseZ = el.zIndex || 1;

  // 1. Background Container
  const bgElement: DesignElement = {
    id: genElementId(),
    type: "rect",
    name: "Navbar Background",
    x: el.x,
    y: el.y,
    width: el.width,
    height: el.height,
    zIndex: baseZ,
    fill: el.fill || "#0f172a",
    stroke: el.stroke || "#1e293b",
    strokeWidth: el.strokeWidth || 1,
    borderRadius: el.borderRadius || 12,
    groupId,
  };

  // 2. Brand Name / Logo
  const brandWidth = Math.min(180, Math.max(120, brand.length * 10 + 36));
  const brandElement: DesignElement = {
    id: genElementId(),
    type: "heading",
    name: "Brand Logo",
    x: el.x + 16,
    y: el.y + Math.max(0, (el.height - 28) / 2),
    width: brandWidth,
    height: 28,
    zIndex: baseZ + 1,
    content: "⚡ " + brand,
    fontSize: 15,
    fontWeight: "bold",
    color: el.color || "#818cf8",
    groupId,
  };

  // 3. CTA Button (if any)
  const ctaWidth = cta ? Math.min(110, Math.max(70, cta.length * 9 + 28)) : 0;
  const ctaElement: DesignElement | null = cta
    ? {
        id: genElementId(),
        type: "button",
        name: "CTA Masuk",
        x: el.x + el.width - ctaWidth - 16,
        y: el.y + Math.max(0, (el.height - 34) / 2),
        width: ctaWidth,
        height: 34,
        zIndex: baseZ + 2,
        content: cta,
        fill: "#4f46e5",
        color: "#ffffff",
        borderRadius: 8,
        groupId,
      }
    : null;

  // 4. Nav Links
  const linkElements: DesignElement[] = [];
  const linksEnd = ctaElement ? ctaElement.x - 20 : el.x + el.width - 16;
  const linkWidth = 65;
  const totalLinksWidth = navLinks.length * linkWidth;
  const linkStartX = Math.max(
    brandElement.x + brandWidth + 16,
    linksEnd - totalLinksWidth,
  );

  navLinks.forEach((link, idx) => {
    linkElements.push({
      id: genElementId(),
      type: "text",
      name: `Menu Link: ${link}`,
      x: linkStartX + idx * linkWidth,
      y: el.y + Math.max(0, (el.height - 24) / 2),
      width: linkWidth,
      height: 24,
      zIndex: baseZ + 1,
      content: link,
      fontSize: 13,
      fontWeight: "medium",
      color: "#cbd5e1",
      textAlign: "center",
      groupId,
    });
  });

  return [
    bgElement,
    brandElement,
    ...linkElements,
    ...(ctaElement ? [ctaElement] : []),
  ];
}

/**
 * Explodes a compound Bottom Navigation element into individual editable elements:
 * - 1 rect (Bottom nav background container)
 * - N text elements (Navigation tab links)
 * All linked by a single shared groupId (Figma-Style Grouping).
 */
export function explodeBottomNav(el: DesignElement): DesignElement[] {
  const tabs = (
    el.content && el.content.trim()
      ? el.content
      : "Beranda, Eksplor, Dompet, Profil"
  )
    .split(/[,|]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const groupId = genGroupId();
  const baseZ = el.zIndex || 1;

  // 1. Background
  const bgElement: DesignElement = {
    id: genElementId(),
    type: "rect",
    name: "Bottom Nav Background",
    x: el.x,
    y: el.y,
    width: el.width,
    height: el.height,
    zIndex: baseZ,
    fill: el.fill || "#0f172a",
    stroke: el.stroke || "#1e293b",
    strokeWidth: el.strokeWidth || 1,
    borderRadius: el.borderRadius || 0,
    groupId,
  };

  // 2. Each Tab Item (as individual text link)
  const tabWidth = el.width / Math.max(1, tabs.length);
  const tabElements: DesignElement[] = tabs.map((tab, idx) => ({
    id: genElementId(),
    type: "text",
    name: `Tab: ${tab}`,
    x: el.x + idx * tabWidth,
    y: el.y + Math.max(0, (el.height - 24) / 2),
    width: tabWidth,
    height: 24,
    zIndex: baseZ + 1,
    content: tab,
    fontSize: 12,
    fontWeight: idx === 0 ? "bold" : "normal",
    color: idx === 0 ? "#818cf8" : "#94a3b8",
    textAlign: "center",
    groupId,
  }));

  return [bgElement, ...tabElements];
}

// ─────────────────────────────────────────────────────────────────────────
// Compound UI-Kit components → individual editable elements (Figma "Ungroup")
// ─────────────────────────────────────────────────────────────────────────

type Base = Partial<DesignElement> &
  Pick<DesignElement, "type" | "name" | "x" | "y" | "width" | "height">;

function make(base: Base, groupId: string, z: number): DesignElement {
  return { id: genElementId(), zIndex: z, groupId, ...base } as DesignElement;
}

/** Component types that support one-click "explode". */
export const EXPLODABLE_TYPES = [
  "pricing-card",
  "testimonial-card",
  "metric-card",
  "chat-bubble",
  "timeline-item",
  "credit-card",
  "poll-card",
  "browser-mockup",
  "audio-player",
  "stepper",
] as const;

export function isExplodable(type: string): boolean {
  return (EXPLODABLE_TYPES as readonly string[]).includes(type);
}

export function explodePricingCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 20;
  const w = el.width - p * 2;
  const features = [
    "Semua Fitur Presenter & AI",
    "Kolaborasi Tim Tanpa Batas",
    "Ekspor PPTX, PDF & Video HD",
  ];
  const out: DesignElement[] = [
    make(
      {
        type: "rect",
        name: "Pricing Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#4f46e5",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 18,
      },
      g,
      z,
    ),
    make(
      {
        type: "text",
        name: "Plan Name",
        x: el.x + p,
        y: el.y + p,
        width: w,
        height: 20,
        content: el.subTitle || "Paket Profesional",
        fontSize: 12,
        fontWeight: "bold",
        textTransform: "uppercase",
        color: "#818cf8",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Price",
        x: el.x + p,
        y: el.y + p + 28,
        width: w,
        height: 40,
        content: el.content || "Rp 99.000 / bulan",
        fontSize: 28,
        fontWeight: "extrabold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
  ];
  features.forEach((f, i) =>
    out.push(
      make(
        {
          type: "text",
          name: `Feature ${i + 1}`,
          x: el.x + p,
          y: el.y + p + 84 + i * 26,
          width: w,
          height: 22,
          content: "✓ " + f,
          fontSize: 12,
          color: "#cbd5e1",
        },
        g,
        z + 1,
      ),
    ),
  );
  const btnH = 36;
  out.push(
    make(
      {
        type: "button",
        name: "Pricing CTA",
        x: el.x + p,
        y: el.y + el.height - p - btnH,
        width: w,
        height: btnH,
        content: "Mulai Uji Coba Gratis →",
        fill: "#4f46e5",
        color: "#ffffff",
        borderRadius: 8,
      },
      g,
      z + 2,
    ),
  );
  return out;
}

export function explodeTestimonialCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 20;
  const w = el.width - p * 2;
  const name = el.name && el.name !== "Testimonial" ? el.name : "Dr. Hendra Kurniawan";
  return [
    make(
      {
        type: "rect",
        name: "Testimonial Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#1e293b",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 16,
      },
      g,
      z,
    ),
    make(
      {
        type: "text",
        name: "Rating",
        x: el.x + p,
        y: el.y + p,
        width: w,
        height: 20,
        content: "★★★★★",
        fontSize: 14,
        color: "#fbbf24",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Quote",
        x: el.x + p,
        y: el.y + p + 28,
        width: w,
        height: Math.max(40, el.height - p * 2 - 28 - 52),
        content:
          "“" +
          (el.content ||
            "Platform ini mengubah efisiensi pembuatan slide dan prototipe kami menjadi 5x lebih cepat.") +
          "”",
        fontSize: 13,
        fontStyle: "italic",
        color: "#e2e8f0",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Author Name",
        x: el.x + p,
        y: el.y + el.height - p - 40,
        width: w,
        height: 20,
        content: name,
        fontSize: 13,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Author Role",
        x: el.x + p,
        y: el.y + el.height - p - 18,
        width: w,
        height: 18,
        content: el.subTitle || "Dosen Pembimbing & Peneliti",
        fontSize: 11,
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
  ];
}

export function explodeMetricCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 20;
  const w = el.width - p * 2;
  const trendColor =
    el.value === "down" ? "#f43f5e" : el.value === "neutral" ? "#94a3b8" : "#10b981";
  const out: DesignElement[] = [
    make(
      {
        type: "rect",
        name: "Metric Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#1e293b",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 18,
      },
      g,
      z,
    ),
    make(
      {
        type: "text",
        name: "Metric Label",
        x: el.x + p,
        y: el.y + p,
        width: w,
        height: 18,
        content: el.subTitle || "Metrik Utama",
        fontSize: 11,
        fontWeight: "semibold",
        textTransform: "uppercase",
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Metric Value",
        x: el.x + p,
        y: el.y + el.height / 2 - 24,
        width: w,
        height: 48,
        content: el.content || "0",
        fontSize: 36,
        fontWeight: "extrabold",
        color: el.color || "#818cf8",
      },
      g,
      z + 1,
    ),
  ];
  if (el.badgeText) {
    out.push(
      make(
        {
          type: "text",
          name: "Metric Trend",
          x: el.x + p,
          y: el.y + el.height - p - 18,
          width: w,
          height: 18,
          content: el.badgeText,
          fontSize: 12,
          fontWeight: "medium",
          color: trendColor,
        },
        g,
        z + 1,
      ),
    );
  }
  return out;
}

export function explodeChatBubble(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const isRight = el.variant === "secondary" || el.textAlign === "right";
  const av = 28;
  const gap = 10;
  const bubbleW = Math.max(60, el.width - av - gap);
  const bubbleX = isRight ? el.x : el.x + av + gap;
  const avatarX = isRight ? el.x + el.width - av : el.x;
  return [
    make(
      {
        type: "circle",
        name: "Chat Avatar",
        x: avatarX,
        y: el.y + el.height - av,
        width: av,
        height: av,
        fill: "#4f46e5",
      },
      g,
      z,
    ),
    make(
      {
        type: "rect",
        name: "Chat Bubble",
        x: bubbleX,
        y: el.y,
        width: bubbleW,
        height: el.height,
        fill: el.fill || (isRight ? "#4f46e5" : "#1e293b"),
        stroke: el.stroke || (isRight ? "#6366f1" : "#334155"),
        strokeWidth: 1,
        borderRadius: 16,
      },
      g,
      z,
    ),
    make(
      {
        type: "text",
        name: "Chat Message",
        x: bubbleX + 12,
        y: el.y + 10,
        width: bubbleW - 24,
        height: Math.max(20, el.height - 36),
        content:
          el.content ||
          "Halo! Bagaimana progres presentasi naskah skripsi Anda hari ini?",
        fontSize: 13,
        color: el.color || "#f8fafc",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Chat Time",
        x: bubbleX + 12,
        y: el.y + el.height - 22,
        width: bubbleW - 24,
        height: 14,
        content: el.subTitle || "10:42",
        fontSize: 10,
        textAlign: "right",
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
  ];
}

export function explodeTimelineItem(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 16;
  const dot = 14;
  const textX = el.x + p + dot + 12;
  const w = Math.max(40, el.width - (textX - el.x) - p);
  return [
    make(
      {
        type: "rect",
        name: "Timeline Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 14,
      },
      g,
      z,
    ),
    make(
      {
        type: "circle",
        name: "Timeline Dot",
        x: el.x + p,
        y: el.y + p + 2,
        width: dot,
        height: dot,
        fill: "#6366f1",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Timeline Phase",
        x: textX,
        y: el.y + p,
        width: w,
        height: 16,
        content: el.subTitle || "Fase 01 • Q1 2026",
        fontSize: 11,
        fontWeight: "semibold",
        color: "#818cf8",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Timeline Title",
        x: textX,
        y: el.y + p + 20,
        width: w,
        height: 20,
        content: el.name || "Milestone Peluncuran Arsitektur",
        fontSize: 13,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Timeline Description",
        x: textX,
        y: el.y + p + 44,
        width: w,
        height: Math.max(24, el.height - p * 2 - 44),
        content:
          el.content ||
          "Penyelesaian integrasi pipeline analitik dan pengujian stres performa.",
        fontSize: 11,
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
  ];
}

export function explodeCreditCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 16;
  return [
    make(
      {
        type: "rect",
        name: "Card Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill:
          el.fill ||
          "linear-gradient(135deg, #1e1b4b 0%, #312e81 50%, #4338ca 100%)",
        stroke: el.stroke || "#4338ca80",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 18,
      },
      g,
      z,
    ),
    make(
      {
        type: "rect",
        name: "EMV Chip",
        x: el.x + p,
        y: el.y + p,
        width: 36,
        height: 24,
        fill: "#f59e0b",
        borderRadius: 4,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "icon",
        name: "Wifi Wave",
        iconName: "Wifi",
        x: el.x + el.width - p - 24,
        y: el.y + p,
        width: 24,
        height: 24,
        color: "#cbd5e1",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Card Number",
        x: el.x + p,
        y: el.y + Math.max(p + 30, el.height * 0.45),
        width: el.width - p * 2,
        height: 24,
        content: el.content || "•••• •••• •••• 5892",
        fontSize: 15,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Cardholder Name",
        x: el.x + p,
        y: el.y + el.height - p - 24,
        width: Math.max(80, (el.width - p * 2) * 0.6),
        height: 24,
        content: el.subTitle || "ALEXANDER PRATAMA",
        fontSize: 11,
        fontWeight: "bold",
        textTransform: "uppercase",
        color: "#e0e7ff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Expiry Date",
        x: el.x + el.width - p - 60,
        y: el.y + el.height - p - 24,
        width: 60,
        height: 24,
        content: el.value || "09/29",
        fontSize: 11,
        fontWeight: "bold",
        color: "#ffffff",
        textAlign: "right",
      },
      g,
      z + 1,
    ),
  ];
}

export function explodePollCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 14;
  const w = el.width - p * 2;
  const barH = 28;
  return [
    make(
      {
        type: "rect",
        name: "Poll Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 16,
      },
      g,
      z,
    ),
    make(
      {
        type: "heading",
        name: "Poll Question",
        x: el.x + p,
        y: el.y + p,
        width: w,
        height: 22,
        content: el.subTitle || "Metode pembayaran utama?",
        fontSize: 13,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "rect",
        name: "Option 1 Bar",
        x: el.x + p,
        y: el.y + p + 30,
        width: w,
        height: barH,
        fill: "#1e293b",
        borderRadius: 8,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "rect",
        name: "Option 1 Fill",
        x: el.x + p,
        y: el.y + p + 30,
        width: w * 0.68,
        height: barH,
        fill: "#4f46e5",
        borderRadius: 8,
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "text",
        name: "Option 1 Text",
        x: el.x + p + 8,
        y: el.y + p + 34,
        width: w - 16,
        height: 20,
        content: "QRIS & E-Wallet (68%)",
        fontSize: 11,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 3,
    ),
    make(
      {
        type: "rect",
        name: "Option 2 Bar",
        x: el.x + p,
        y: el.y + p + 30 + barH + 8,
        width: w,
        height: barH,
        fill: "#1e293b",
        borderRadius: 8,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "rect",
        name: "Option 2 Fill",
        x: el.x + p,
        y: el.y + p + 30 + barH + 8,
        width: w * 0.32,
        height: barH,
        fill: "#312e81",
        borderRadius: 8,
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "text",
        name: "Option 2 Text",
        x: el.x + p + 8,
        y: el.y + p + 34 + barH + 8,
        width: w - 16,
        height: 20,
        content: "Transfer Bank & Kartu (32%)",
        fontSize: 11,
        color: "#cbd5e1",
      },
      g,
      z + 3,
    ),
    make(
      {
        type: "text",
        name: "Total Votes",
        x: el.x + p,
        y: el.y + el.height - p - 18,
        width: w,
        height: 18,
        content: el.value || "1.248 responden",
        fontSize: 10,
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
  ];
}

export function explodeBrowserMockup(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const headerH = 34;
  return [
    make(
      {
        type: "rect",
        name: "Browser Frame",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 14,
      },
      g,
      z,
    ),
    make(
      {
        type: "rect",
        name: "Chrome Header",
        x: el.x,
        y: el.y,
        width: el.width,
        height: headerH,
        fill: "#0f172a",
        stroke: "#1e293b",
        strokeWidth: 1,
        borderRadius: 0,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "circle",
        name: "Red Dot",
        x: el.x + 12,
        y: el.y + 12,
        width: 10,
        height: 10,
        fill: "#f43f5e",
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "circle",
        name: "Yellow Dot",
        x: el.x + 28,
        y: el.y + 12,
        width: 10,
        height: 10,
        fill: "#f59e0b",
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "circle",
        name: "Green Dot",
        x: el.x + 44,
        y: el.y + 12,
        width: 10,
        height: 10,
        fill: "#10b981",
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "rect",
        name: "Address Bar",
        x: el.x + 64,
        y: el.y + 6,
        width: Math.max(100, el.width - 80),
        height: 22,
        fill: "#1e293b",
        borderRadius: 6,
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "text",
        name: "URL Text",
        x: el.x + 72,
        y: el.y + 8,
        width: Math.max(80, el.width - 96),
        height: 18,
        content: el.content || "https://designflow.app/dashboard",
        fontSize: 10,
        color: "#94a3b8",
      },
      g,
      z + 3,
    ),
    make(
      {
        type: "text",
        name: "Viewport Content",
        x: el.x + 16,
        y: el.y + headerH + 16,
        width: el.width - 32,
        height: Math.max(30, el.height - headerH - 32),
        content: el.subTitle || "Pratinjau Dashboard",
        fontSize: 13,
        textAlign: "center",
        color: "#cbd5e1",
      },
      g,
      z + 1,
    ),
  ];
}

export function explodeAudioPlayer(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const btnSize = Math.min(36, Math.max(24, el.height - 20));
  return [
    make(
      {
        type: "rect",
        name: "Player Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 16,
      },
      g,
      z,
    ),
    make(
      {
        type: "circle",
        name: "Play Button Circle",
        x: el.x + 12,
        y: el.y + Math.max(0, (el.height - btnSize) / 2),
        width: btnSize,
        height: btnSize,
        fill: "#4f46e5",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "icon",
        name: "Play Icon",
        iconName: "Play",
        x: el.x + 12 + Math.max(0, (btnSize - 16) / 2),
        y: el.y + Math.max(0, (el.height - 16) / 2),
        width: 16,
        height: 16,
        color: "#ffffff",
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "text",
        name: "Track Title",
        x: el.x + 16 + btnSize + 8,
        y: el.y + 8,
        width: Math.max(60, el.width - btnSize - 140),
        height: 20,
        content: el.subTitle || "DesignFlow Podcast #12",
        fontSize: 11,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Speaker Info",
        x: el.x + 16 + btnSize + 8,
        y: el.y + 28,
        width: Math.max(60, el.width - btnSize - 140),
        height: 18,
        content: el.content || "Diskusi Desain Produk",
        fontSize: 9,
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Time Tracker",
        x: el.x + el.width - 90,
        y: el.y + Math.max(0, (el.height - 18) / 2),
        width: 80,
        height: 18,
        content: el.value || "02:18 / 05:40",
        fontSize: 10,
        color: "#818cf8",
        textAlign: "right",
      },
      g,
      z + 1,
    ),
  ];
}

export function explodeStepper(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 12;
  const steps = ["1. Akun", "2. Verifikasi", "3. Pembayaran"];
  const stepW = (el.width - p * 2) / steps.length;
  const circleSize = 24;

  const parts: DesignElement[] = [
    make(
      {
        type: "rect",
        name: "Stepper Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 14,
      },
      g,
      z,
    ),
  ];

  steps.forEach((st, idx) => {
    const cx = el.x + p + idx * stepW + 8;
    const cy = el.y + Math.max(0, (el.height - circleSize) / 2);
    parts.push(
      make(
        {
          type: "circle",
          name: `Step ${idx + 1} Circle`,
          x: cx,
          y: cy,
          width: circleSize,
          height: circleSize,
          fill: idx === 0 ? "#10b981" : idx === 1 ? "#4f46e5" : "#1e293b",
        },
        g,
        z + 1,
      ),
      make(
        {
          type: "text",
          name: `Step ${idx + 1} Label`,
          x: cx + circleSize + 6,
          y: cy + 3,
          width: Math.max(40, stepW - circleSize - 12),
          height: 18,
          content: st,
          fontSize: 10,
          fontWeight: idx === 1 ? "bold" : "normal",
          color: idx === 1 ? "#ffffff" : "#94a3b8",
        },
        g,
        z + 1,
      ),
    );
  });

  return parts;
}

/** Dispatch to the right exploder for any supported compound component. */
export function explodeCompound(el: DesignElement): DesignElement[] | null {
  switch (el.type) {
    case "pricing-card":
      return explodePricingCard(el);
    case "testimonial-card":
      return explodeTestimonialCard(el);
    case "metric-card":
      return explodeMetricCard(el);
    case "chat-bubble":
      return explodeChatBubble(el);
    case "timeline-item":
      return explodeTimelineItem(el);
    case "credit-card":
      return explodeCreditCard(el);
    case "poll-card":
      return explodePollCard(el);
    case "browser-mockup":
      return explodeBrowserMockup(el);
    case "audio-player":
      return explodeAudioPlayer(el);
    case "stepper":
      return explodeStepper(el);
    case "navbar":
      return explodeNavbar(el);
    case "bottom-nav":
      return explodeBottomNav(el);
    default:
      return null;
  }
}
