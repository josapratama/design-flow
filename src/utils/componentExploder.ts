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
  const availableW = Math.max(120, el.width - 32);
  const brandWidth = Math.min(140, Math.max(60, Math.floor(availableW * 0.35)));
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
    fontSize: 14,
    fontWeight: "bold",
    color: el.color || "#818cf8",
    groupId,
  };

  // 3. CTA Button (if any)
  const ctaWidth = cta ? Math.min(90, Math.max(50, Math.floor(availableW * 0.22))) : 0;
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
  const maxLinksRight = ctaElement ? ctaElement.x - 8 : el.x + el.width - 16;
  const minLinksLeft = brandElement.x + brandWidth + 8;
  const spaceForLinks = Math.max(40, maxLinksRight - minLinksLeft);
  const linkCount = Math.max(1, navLinks.length);
  const linkWidth = Math.min(65, Math.floor(spaceForLinks / linkCount));

  navLinks.forEach((link, idx) => {
    linkElements.push({
      id: genElementId(),
      type: "text",
      name: `Menu Link: ${link}`,
      x: minLinksLeft + idx * linkWidth,
      y: el.y + Math.max(0, (el.height - 24) / 2),
      width: Math.max(20, linkWidth - 4),
      height: 24,
      zIndex: baseZ + 1,
      content: link,
      fontSize: 11,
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
  "navbar",
  "bottom-nav",
  "countdown-timer",
  "cart-preview",
  "newsletter-box",
  "trust-badges",
  "feature-checklist",
  "crypto-card",
  "kanban-card",
] as const;

export function isExplodable(type: string, element?: DesignElement): boolean {
  if ((EXPLODABLE_TYPES as readonly string[]).includes(type)) return true;
  if (type === "card" && element?.content && (element.content.includes("\n") || element.content.includes("[ Tombol:"))) return true;
  return false;
}

export function explodePricingCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 20;
  const w = el.width - p * 2;
  const planName = el.subTitle || "Paket Profesional";
  const price = el.content || "Rp 99.000";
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
        fill: el.fill || "linear-gradient(135deg, #0f172a 0%, #1e1b4b 100%)",
        stroke: el.stroke || "#4f46e5",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 18,
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "heading",
        name: "Plan Name",
        x: el.x + p,
        y: el.y + p,
        width: Math.max(80, w - 85),
        height: 20,
        content: planName,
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
        type: "badge-shape",
        name: "Popular Badge",
        x: el.x + el.width - p - 75,
        y: el.y + p,
        width: 75,
        height: 20,
        content: "POPULER",
        fontSize: 9,
        fontWeight: "bold",
        fill: "rgba(99, 102, 241, 0.2)",
        stroke: "rgba(99, 102, 241, 0.4)",
        strokeWidth: 1,
        color: "#a5b4fc",
        borderRadius: 10,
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
        width: Math.max(60, w - 60),
        height: 36,
        content: price,
        fontSize: 26,
        fontWeight: "extrabold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Period Label",
        x: el.x + p + Math.min(130, w - 55),
        y: el.y + p + 40,
        width: 50,
        height: 18,
        content: "/ bulan",
        fontSize: 10,
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "line",
        name: "Divider Line",
        x: el.x + p,
        y: el.y + p + 68,
        width: w,
        height: 1,
        stroke: "#1e293b",
        strokeWidth: 1,
      },
      g,
      z + 1,
    ),
  ];
  features.forEach((f, i) => {
    const fy = el.y + p + 74 + i * 24;
    out.push(
      make(
        {
          type: "badge-shape",
          name: `Feature Check ${i + 1}`,
          x: el.x + p,
          y: fy + 2,
          width: 16,
          height: 16,
          content: "✓",
          fontSize: 9,
          fontWeight: "bold",
          fill: "rgba(16, 185, 129, 0.2)",
          color: "#34d399",
          borderRadius: 8,
        },
        g,
        z + 1,
      ),
      make(
        {
          type: "text",
          name: `Feature ${i + 1}`,
          x: el.x + p + 22,
          y: fy,
          width: w - 22,
          height: 20,
          content: f,
          fontSize: 11,
          color: "#cbd5e1",
        },
        g,
        z + 1,
      ),
    );
  });
  const btnH = 34;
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
        fontSize: 11,
        fontWeight: "semibold",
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
  const authorName = el.name && el.name !== "Testimonial" ? el.name : "Dr. Hendra Kurniawan";
  const authorInitials = authorName.slice(0, 2).toUpperCase();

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
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "text",
        name: "Quote Icon",
        x: el.x + p,
        y: el.y + p,
        width: 30,
        height: 20,
        content: "“",
        fontSize: 24,
        fontWeight: "extrabold",
        color: "rgba(129, 140, 248, 0.6)",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Rating Stars",
        x: el.x + el.width - p - 80,
        y: el.y + p + 2,
        width: 80,
        height: 20,
        content: "★★★★★",
        fontSize: 14,
        color: "#fbbf24",
        textAlign: "right",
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
        height: Math.max(30, el.height - p * 2 - 28 - 48),
        content:
          "“" +
          (el.content ||
            "Platform ini mengubah efisiensi pembuatan slide dan prototipe kami menjadi 5x lebih cepat dengan hasil yang memukau.") +
          "”",
        fontSize: 12,
        fontStyle: "italic",
        color: "#e2e8f0",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "badge-shape",
        name: "Author Avatar",
        x: el.x + p,
        y: el.y + el.height - p - 36,
        width: 32,
        height: 32,
        content: authorInitials,
        fontSize: 11,
        fontWeight: "bold",
        fill: "linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)",
        color: "#ffffff",
        borderRadius: 16,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Author Name",
        x: el.x + p + 40,
        y: el.y + el.height - p - 36,
        width: Math.max(60, w - 40),
        height: 18,
        content: authorName,
        fontSize: 12,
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
        x: el.x + p + 40,
        y: el.y + el.height - p - 18,
        width: Math.max(60, w - 40),
        height: 16,
        content: el.subTitle || "Dosen Pembimbing & Peneliti",
        fontSize: 10,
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
  const p = Math.min(24, Math.floor(el.width * 0.08));
  const w = Math.max(20, el.width - p * 2);
  const trendColor =
    el.value === "down" ? "#f43f5e" : el.value === "neutral" ? "#94a3b8" : "#10b981";

  const out: DesignElement[] = [
    make(
      {
        type: "rect",
        name: el.name ? `${el.name} (Background)` : "Metric Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#1e293b",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 18,
        shadow: el.shadow,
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
        width: el.iconName ? Math.max(40, w - 28) : w,
        height: 18,
        content: el.subTitle || "Metrik Utama",
        fontSize: 12,
        fontWeight: "semibold",
        textTransform: "uppercase",
        color: "#94a3b8",
        letterSpacing: 0.05,
      },
      g,
      z + 1,
    ),
  ];

  if (el.iconName) {
    out.push(
      make(
        {
          type: "icon",
          name: "Metric Icon",
          iconName: el.iconName,
          x: el.x + el.width - p - 20,
          y: el.y + p,
          width: 20,
          height: 20,
          color: el.color || "#818cf8",
        },
        g,
        z + 1,
      ),
    );
  }

  const valH = Math.min(44, Math.max(24, el.height - p * 2 - 40));
  const valY = el.badgeText
    ? Math.round(el.y + p + 18 + (el.height - p * 2 - 36 - valH) / 2)
    : Math.round(el.y + p + 18 + (el.height - p * 2 - 18 - valH) / 2);

  out.push(
    make(
      {
        type: "heading",
        name: "Metric Value",
        x: el.x + p,
        y: Math.max(el.y + p + 18, Math.min(el.y + el.height - p - valH, valY)),
        width: w,
        height: valH,
        content: el.content || "0",
        fontSize: Math.min(36, Math.max(18, Math.floor(el.height * 0.28))),
        fontWeight: "extrabold",
        color: el.color || "#818cf8",
        letterSpacing: -0.025,
      },
      g,
      z + 1,
    ),
  );

  if (el.badgeText) {
    out.push(
      make(
        {
          type: "text",
          name: "Metric Trend",
          x: el.x + p,
          y: Math.min(el.y + el.height - p - 18, el.y + el.height - 20),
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
  const question = el.subTitle || "Metode pembayaran utama?";
  const totalVotes = el.value || "1.248 responden";
  const pollItems = (el.content || "QRIS & E-Wallet (68%) | Transfer Bank (22%) | Kartu Kredit (10%)")
    .split("|")
    .map((item) => {
      const m = item.match(/(.+?)\s*\((\d+)%\)/);
      return m
        ? { label: m[1].trim(), pct: Math.min(100, Math.max(5, parseInt(m[2], 10))) }
        : { label: item.trim(), pct: 33 };
    });

  const out: DesignElement[] = [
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
        shadow: el.shadow,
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
        width: Math.max(60, w - 100),
        height: 20,
        content: question,
        fontSize: 12,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Total Votes",
        x: el.x + el.width - p - 90,
        y: el.y + p + 2,
        width: 90,
        height: 16,
        content: totalVotes,
        fontSize: 10,
        color: "#94a3b8",
        textAlign: "right",
      },
      g,
      z + 1,
    ),
  ];

  const availableHeight = el.height - p * 2 - 30;
  const itemHeight = Math.min(32, Math.max(22, (availableHeight - (pollItems.length - 1) * 8) / Math.max(1, pollItems.length)));
  pollItems.forEach((pi, idx) => {
    const py = el.y + p + 26 + idx * (itemHeight + 8);
    out.push(
      make(
        {
          type: "rect",
          name: `Option ${idx + 1} Bar`,
          x: el.x + p,
          y: py,
          width: w,
          height: itemHeight,
          fill: "#1e293b",
          borderRadius: 8,
        },
        g,
        z + 1,
      ),
      make(
        {
          type: "rect",
          name: `Option ${idx + 1} Fill`,
          x: el.x + p,
          y: py,
          width: Math.max(10, (w * pi.pct) / 100),
          height: itemHeight,
          fill: idx === 0 ? "rgba(99, 102, 241, 0.45)" : "rgba(79, 70, 229, 0.25)",
          borderRadius: 8,
        },
        g,
        z + 2,
      ),
      make(
        {
          type: "text",
          name: `Option ${idx + 1} Text`,
          x: el.x + p + 8,
          y: py + Math.max(2, (itemHeight - 16) / 2),
          width: w - 16,
          height: 16,
          content: `${pi.label} (${pi.pct}%)`,
          fontSize: 11,
          fontWeight: "semibold",
          color: "#ffffff",
        },
        g,
        z + 3,
      ),
    );
  });

  return out;
}

export function explodeBrowserMockup(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const headerH = 34;
  const urlText = el.content || "https://designflow.app/dashboard";
  const previewText = el.subTitle || "Pratinjau Halaman Web";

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
        shadow: el.shadow,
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
        x: el.x + 26,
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
        x: el.x + 40,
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
        x: el.x + 58,
        y: el.y + 6,
        width: Math.max(80, el.width - 74),
        height: 22,
        fill: "#1e293b",
        stroke: "#334155",
        strokeWidth: 1,
        borderRadius: 6,
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "text",
        name: "URL Text",
        x: el.x + 64,
        y: el.y + 8,
        width: Math.max(60, el.width - 86),
        height: 18,
        content: `🔒 ${urlText}`,
        fontSize: 10,
        color: "#cbd5e1",
      },
      g,
      z + 3,
    ),
    make(
      {
        type: "badge-shape",
        name: "Globe Badge",
        x: el.x + Math.max(0, (el.width - 44) / 2),
        y: el.y + headerH + Math.max(10, (el.height - headerH - 60) / 2),
        width: 44,
        height: 44,
        content: "🌐",
        fontSize: 20,
        fill: "rgba(99, 102, 241, 0.12)",
        stroke: "rgba(99, 102, 241, 0.25)",
        strokeWidth: 1,
        borderRadius: 14,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Viewport Content",
        x: el.x + 16,
        y: el.y + headerH + Math.max(10, (el.height - headerH - 60) / 2) + 50,
        width: el.width - 32,
        height: 22,
        content: previewText,
        fontSize: 12,
        fontWeight: "semibold",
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
  const btnSize = Math.min(36, Math.max(26, el.height - 24));
  const trackTitle = el.subTitle || "DesignFlow Podcast #12";
  const timeStr = el.value || "02:18 / 05:40";

  const out: DesignElement[] = [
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
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "circle",
        name: "Play Button Circle",
        x: el.x + 14,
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
        type: "text",
        name: "Play Icon",
        x: el.x + 14,
        y: el.y + Math.max(0, (el.height - btnSize) / 2) + 4,
        width: btnSize,
        height: btnSize - 8,
        content: "▶",
        fontSize: 12,
        textAlign: "center",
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
        y: el.y + 10,
        width: Math.max(60, el.width - btnSize - 130),
        height: 18,
        content: trackTitle,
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
        name: "Time Tracker",
        x: el.x + el.width - 94,
        y: el.y + 10,
        width: 80,
        height: 18,
        content: timeStr,
        fontSize: 10,
        color: "#818cf8",
        textAlign: "right",
      },
      g,
      z + 1,
    ),
  ];

  // Waveform bars
  const waveX = el.x + 16 + btnSize + 8;
  const waveW = Math.max(40, el.width - waveX + el.x - 16);
  const barHeights = [40, 70, 90, 60, 30, 80, 100, 60, 40, 85, 75, 45, 95, 50, 30, 70];
  const barW = Math.max(2, Math.floor((waveW - (barHeights.length - 1) * 2) / barHeights.length));
  barHeights.forEach((h, i) => {
    const bx = waveX + i * (barW + 2);
    const bh = Math.max(3, Math.round((14 * h) / 100));
    const by = el.y + el.height - 18 - bh;
    out.push(
      make(
        {
          type: "rect",
          name: `Wave Bar ${i + 1}`,
          x: bx,
          y: by,
          width: barW,
          height: bh,
          fill: i < 7 ? "#6366f1" : "#334155",
          borderRadius: 2,
        },
        g,
        z + 1,
      ),
    );
  });

  return out;
}

export function explodeStepper(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 14;
  const rawSteps = (el.content || "1. Akun | 2. Verifikasi | 3. Pembayaran | 4. Selesai")
    .split("|")
    .map((s) => s.trim())
    .filter(Boolean);
  const activeStep = parseInt(el.value || "2", 10) || 2;
  const circleSize = 22;
  const stepW = (el.width - p * 2) / Math.max(1, rawSteps.length);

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
        shadow: el.shadow,
      },
      g,
      z,
    ),
  ];

  rawSteps.forEach((st, idx) => {
    const stepNum = idx + 1;
    const isCompleted = stepNum < activeStep;
    const isCurrent = stepNum === activeStep;
    const cx = el.x + p + idx * stepW + 4;
    const cy = el.y + Math.max(0, (el.height - circleSize) / 2);

    parts.push(
      make(
        {
          type: "badge-shape",
          name: `Step ${stepNum} Circle`,
          x: cx,
          y: cy,
          width: circleSize,
          height: circleSize,
          content: isCompleted ? "✓" : String(stepNum),
          fontSize: 10,
          fontWeight: "bold",
          fill: isCompleted ? "#10b981" : isCurrent ? "#6366f1" : "#1e293b",
          stroke: isCurrent ? "#818cf8" : isCompleted ? "#34d399" : "#334155",
          strokeWidth: 1,
          color: isCompleted || isCurrent ? "#ffffff" : "#94a3b8",
          borderRadius: 11,
        },
        g,
        z + 1,
      ),
      make(
        {
          type: "text",
          name: `Step ${stepNum} Label`,
          x: cx + circleSize + 6,
          y: cy + 2,
          width: Math.max(20, stepW - circleSize - 10),
          height: 18,
          content: st.replace(/^\d+[\.\)]\s*/, ""),
          fontSize: 11,
          fontWeight: isCurrent ? "bold" : "normal",
          color: isCurrent ? "#ffffff" : isCompleted ? "#34d399" : "#94a3b8",
        },
        g,
        z + 1,
      ),
    );
  });

  return parts;
}

export function explodeCountdownTimer(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 14;
  const w = el.width - p * 2;
  const titleText = el.subTitle || "FLASH SALE BERAKHIR DALAM";
  const timerStr = el.content || "04:25:18";
  const parts = timerStr.split(":").map((s) => s.trim());
  const hh = parts[0] || "04";
  const mm = parts[1] || "25";
  const ss = parts[2] || "18";
  const coupon = el.value || "DISKONKILAT";
  const colW = Math.max(30, Math.floor((w - 24) / 3));

  const out: DesignElement[] = [
    make(
      {
        type: "rect",
        name: "Countdown Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "linear-gradient(135deg, #1f1224 0%, #3f1025 100%)",
        stroke: el.stroke || "#f43f5e",
        strokeWidth: el.strokeWidth || 1.5,
        borderRadius: el.borderRadius ?? 16,
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "heading",
        name: "Header Label",
        x: el.x + p,
        y: el.y + p,
        width: Math.max(60, w - 85),
        height: 18,
        content: `🔥 ${titleText}`,
        fontSize: 10,
        fontWeight: "bold",
        color: "#f43f5e",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "badge-shape",
        name: "Discount Badge",
        x: el.x + el.width - p - 75,
        y: el.y + p,
        width: 75,
        height: 18,
        content: "DISKON 50%",
        fontSize: 9,
        fontWeight: "bold",
        fill: "rgba(244, 63, 94, 0.2)",
        stroke: "rgba(244, 63, 94, 0.4)",
        strokeWidth: 1,
        color: "#fda4af",
        borderRadius: 9,
      },
      g,
      z + 1,
    ),
  ];

  // 3 Digital Clock Columns
  [
    { val: hh, label: "JAM" },
    { val: mm, label: "MNT" },
    { val: ss, label: "DTK" },
  ].forEach((col, i) => {
    const cx = el.x + p + i * (colW + 12);
    const cy = el.y + p + 26;
    out.push(
      make(
        {
          type: "rect",
          name: `Clock Box ${col.label}`,
          x: cx,
          y: cy,
          width: colW,
          height: 48,
          fill: "rgba(0, 0, 0, 0.6)",
          stroke: "rgba(244, 63, 94, 0.3)",
          strokeWidth: 1,
          borderRadius: 8,
        },
        g,
        z + 1,
      ),
      make(
        {
          type: "heading",
          name: `Clock Digit ${col.label}`,
          x: cx,
          y: cy + 4,
          width: colW,
          height: 26,
          content: col.val,
          fontSize: 20,
          fontWeight: "extrabold",
          textAlign: "center",
          color: "#ffffff",
        },
        g,
        z + 2,
      ),
      make(
        {
          type: "text",
          name: `Clock Label ${col.label}`,
          x: cx,
          y: cy + 30,
          width: colW,
          height: 14,
          content: col.label,
          fontSize: 8,
          fontWeight: "bold",
          textAlign: "center",
          color: "#fda4af",
        },
        g,
        z + 2,
      ),
    );
  });

  // Voucher Coupon Pill
  if (coupon) {
    out.push(
      make(
        {
          type: "text",
          name: "Voucher Code",
          x: el.x + p,
          y: el.y + el.height - p - 18,
          width: w,
          height: 16,
          content: `KUPON: ${coupon}`,
          fontSize: 10,
          fontWeight: "bold",
          textAlign: "center",
          color: "#f43f5e",
        },
        g,
        z + 1,
      ),
    );
  }

  return out;
}

export function explodeCartPreview(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 14;
  const w = el.width - p * 2;
  const titleText = el.subTitle || "Keranjang Belanja (2 Item)";
  const rawItems = (el.content || "1x Lisensi Studio Pro: Rp 149.000 | 1x Paket Template AI: Rp 49.000")
    .split(/[\n|]/)
    .map((s) => s.trim())
    .filter(Boolean);
  const total = el.value || "Rp 198.000";

  const out: DesignElement[] = [
    make(
      {
        type: "rect",
        name: "Cart Container",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#3b82f6",
        strokeWidth: el.strokeWidth || 1.5,
        borderRadius: el.borderRadius ?? 16,
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "heading",
        name: "Cart Title",
        x: el.x + p,
        y: el.y + p,
        width: Math.max(60, w - 85),
        height: 20,
        content: `🛒 ${titleText}`,
        fontSize: 12,
        fontWeight: "bold",
        color: "#60a5fa",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "badge-shape",
        name: "Item Count Badge",
        x: el.x + el.width - p - 75,
        y: el.y + p,
        width: 75,
        height: 20,
        content: `${rawItems.length} Produk`,
        fontSize: 9,
        fontWeight: "bold",
        fill: "rgba(59, 130, 246, 0.15)",
        stroke: "rgba(59, 130, 246, 0.3)",
        strokeWidth: 1,
        color: "#93c5fd",
        borderRadius: 10,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "line",
        name: "Header Divider Line",
        x: el.x + p,
        y: el.y + p + 26,
        width: w,
        height: 1,
        stroke: "#1e293b",
        strokeWidth: 1,
      },
      g,
      z + 1,
    ),
  ];

  rawItems.forEach((item, idx) => {
    const parts = item.split(":");
    const name = parts[0]?.trim().replace(/^[-•]\s*/, "") || item;
    const price = parts[1]?.trim() || "";
    const iy = el.y + p + 34 + idx * 22;

    out.push(
      make(
        {
          type: "text",
          name: `Item ${idx + 1} Name`,
          x: el.x + p,
          y: iy,
          width: Math.max(60, w - (price ? 90 : 0)),
          height: 18,
          content: `• ${name}`,
          fontSize: 11,
          color: "#cbd5e1",
        },
        g,
        z + 1,
      ),
    );
    if (price) {
      out.push(
        make(
          {
            type: "text",
            name: `Item ${idx + 1} Price`,
            x: el.x + el.width - p - 85,
            y: iy,
            width: 85,
            height: 18,
            content: price,
            fontSize: 11,
            fontWeight: "semibold",
            textAlign: "right",
            color: "#e2e8f0",
          },
          g,
          z + 1,
        ),
      );
    }
  });

  const btmY = el.y + el.height - p - 30;
  out.push(
    make(
      {
        type: "line",
        name: "Footer Divider Line",
        x: el.x + p,
        y: btmY - 6,
        width: w,
        height: 1,
        stroke: "#1e293b",
        strokeWidth: 1,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Total Label & Price",
        x: el.x + p,
        y: btmY,
        width: Math.max(60, w - 105),
        height: 24,
        content: `Total: ${total}`,
        fontSize: 13,
        fontWeight: "extrabold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "button",
        name: "Checkout Button",
        x: el.x + el.width - p - 95,
        y: btmY - 2,
        width: 95,
        height: 28,
        content: "Checkout →",
        fontSize: 11,
        fontWeight: "bold",
        fill: "#2563eb",
        color: "#ffffff",
        borderRadius: 8,
      },
      g,
      z + 1,
    ),
  );

  return out;
}

export function explodeNewsletterBox(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 14;
  const w = el.width - p * 2;
  const headline = el.subTitle || "Dapatkan Tips Desain Presentasi";
  const desc = el.content || "Update mingguan teknik visual slide & template gratis.";
  const placeholder = el.value || "Ketik email bisnis Anda...";

  return [
    make(
      {
        type: "rect",
        name: "Newsletter Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "linear-gradient(135deg, #1e1b4b 0%, #0f172a 100%)",
        stroke: el.stroke || "#6366f1",
        strokeWidth: el.strokeWidth || 1.5,
        borderRadius: el.borderRadius ?? 16,
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "badge-shape",
        name: "Mail Icon Badge",
        x: el.x + p,
        y: el.y + p,
        width: 32,
        height: 32,
        content: "✉",
        fontSize: 14,
        fill: "rgba(99, 102, 241, 0.15)",
        stroke: "rgba(99, 102, 241, 0.3)",
        strokeWidth: 1,
        color: "#818cf8",
        borderRadius: 10,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Newsletter Title",
        x: el.x + p + 40,
        y: el.y + p,
        width: Math.max(60, w - 40),
        height: 18,
        content: headline,
        fontSize: 12,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Newsletter Description",
        x: el.x + p + 40,
        y: el.y + p + 20,
        width: Math.max(60, w - 40),
        height: 20,
        content: desc,
        fontSize: 10,
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "rect",
        name: "Email Input Field",
        x: el.x + p,
        y: el.y + el.height - p - 32,
        width: Math.max(60, Math.floor(w * 0.6)),
        height: 32,
        fill: "#0f172a",
        stroke: "#4338ca",
        strokeWidth: 1,
        borderRadius: 8,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Input Placeholder",
        x: el.x + p + 10,
        y: el.y + el.height - p - 26,
        width: Math.max(50, Math.floor(w * 0.6) - 20),
        height: 18,
        content: placeholder,
        fontSize: 11,
        color: "#64748b",
      },
      g,
      z + 2,
    ),
    make(
      {
        type: "button",
        name: "Subscribe CTA Button",
        x: el.x + p + Math.floor(w * 0.6) + 8,
        y: el.y + el.height - p - 32,
        width: Math.max(60, w - Math.floor(w * 0.6) - 8),
        height: 32,
        content: "Langganan",
        fontSize: 11,
        fontWeight: "bold",
        fill: "#6366f1",
        color: "#ffffff",
        borderRadius: 8,
      },
      g,
      z + 1,
    ),
  ];
}

export function explodeTrustBadges(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 8;
  const w = el.width - p * 2;
  const badgeW = Math.max(80, Math.floor((w - 16) / 3));

  const out: DesignElement[] = [
    make(
      {
        type: "rect",
        name: "Trust Row Container",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#10b981",
        strokeWidth: el.strokeWidth || 1.5,
        borderRadius: el.borderRadius ?? 16,
        shadow: el.shadow,
      },
      g,
      z,
    ),
  ];

  [
    { title: "SSL 256-Bit", sub: "Terenkripsi Aman" },
    { title: "Garansi 30 Hari", sub: "Uang Kembali 100%" },
    { title: "QRIS & Kartu", sub: "Verifikasi Otomatis" },
  ].forEach((b, i) => {
    const bx = el.x + p + i * (badgeW + 8);
    const by = el.y + p + 6;
    out.push(
      make(
        {
          type: "heading",
          name: `Badge Title ${i + 1}`,
          x: bx,
          y: by,
          width: badgeW,
          height: 18,
          content: b.title,
          fontSize: 11,
          fontWeight: "bold",
          textAlign: "center",
          color: "#34d399",
        },
        g,
        z + 1,
      ),
      make(
        {
          type: "text",
          name: `Badge Sub ${i + 1}`,
          x: bx,
          y: by + 18,
          width: badgeW,
          height: 16,
          content: b.sub,
          fontSize: 9,
          textAlign: "center",
          color: "#94a3b8",
        },
        g,
        z + 1,
      ),
    );
  });

  return out;
}

export function explodeFeatureChecklist(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 16;
  const w = el.width - p * 2;
  const heading = el.subTitle || "KENAPA MEMILIH KAMI";
  const rawChecklist = (el.content || "Kecepatan tinggi | Ekspor instan | Dukungan 24/7")
    .split(/[\n|]/)
    .map((s) => s.trim().replace(/^[•✓-]\s*/, ""))
    .filter(Boolean);

  const out: DesignElement[] = [
    make(
      {
        type: "rect",
        name: "Checklist Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#06b6d4",
        strokeWidth: el.strokeWidth || 1.5,
        borderRadius: el.borderRadius ?? 16,
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "badge-shape",
        name: "Checklist Icon Badge",
        x: el.x + p,
        y: el.y + p,
        width: 22,
        height: 22,
        content: "☑",
        fontSize: 12,
        fontWeight: "bold",
        fill: "rgba(6, 182, 212, 0.15)",
        color: "#22d3ee",
        borderRadius: 6,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Checklist Title",
        x: el.x + p + 28,
        y: el.y + p + 2,
        width: Math.max(60, w - 28),
        height: 20,
        content: heading,
        fontSize: 11,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "line",
        name: "Header Divider Line",
        x: el.x + p,
        y: el.y + p + 28,
        width: w,
        height: 1,
        stroke: "#1e293b",
        strokeWidth: 1,
      },
      g,
      z + 1,
    ),
  ];

  const availableHeight = el.height - p * 2 - 36;
  const rowSpacing = Math.min(32, Math.max(22, availableHeight / Math.max(1, rawChecklist.length)));

  rawChecklist.forEach((item, i) => {
    const iy = el.y + p + 36 + i * rowSpacing;
    out.push(
      make(
        {
          type: "badge-shape",
          name: `Checkmark Badge ${i + 1}`,
          x: el.x + p,
          y: iy + 2,
          width: 18,
          height: 18,
          content: "✓",
          fontSize: 10,
          fontWeight: "bold",
          fill: "rgba(6, 182, 212, 0.2)",
          color: "#22d3ee",
          borderRadius: 9,
        },
        g,
        z + 1,
      ),
      make(
        {
          type: "text",
          name: `Checkmark Item ${i + 1}`,
          x: el.x + p + 26,
          y: iy,
          width: Math.max(40, w - 26),
          height: 22,
          content: item,
          fontSize: 11,
          color: "#e2e8f0",
        },
        g,
        z + 1,
      ),
    );
  });

  return out;
}

export function explodeCryptoCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 16;
  const w = el.width - p * 2;

  const coinName = el.subTitle || "Bitcoin (BTC / IDR)";
  const coinPrice = el.content || "Rp 1.482.500.000";
  const changePct = el.value || "+8.42% (24j)";

  let coinSymbol = "₿";
  if (/eth|ethereum/i.test(coinName)) coinSymbol = "Ξ";
  else if (/sol|solana/i.test(coinName)) coinSymbol = "◎";
  else if (/usdt|tether/i.test(coinName)) coinSymbol = "₮";
  else if (/ada|cardano/i.test(coinName)) coinSymbol = "₳";
  else if (/xrp|ripple/i.test(coinName)) coinSymbol = "✕";

  const trendWidth = Math.max(76, Math.min(110, 18 + changePct.length * 7));

  return [
    make(
      {
        type: "rect",
        name: "Crypto Card Container",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "linear-gradient(135deg, #171717 0%, #2e1065 100%)",
        stroke: el.stroke || "#8b5cf6",
        strokeWidth: el.strokeWidth || 1,
        borderRadius: el.borderRadius ?? 16,
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "badge-shape",
        name: "Coin Avatar",
        x: el.x + p,
        y: el.y + p,
        width: 32,
        height: 32,
        content: coinSymbol,
        fontSize: 14,
        fontWeight: "bold",
        fill: "rgba(245, 158, 11, 0.2)",
        stroke: "rgba(245, 158, 11, 0.4)",
        strokeWidth: 1,
        color: "#fbbf24",
        borderRadius: 16,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Coin Name",
        x: el.x + p + 32 + 8,
        y: el.y + p,
        width: Math.max(40, w - 32 - 8 - trendWidth),
        height: 18,
        content: coinName,
        fontSize: 12,
        fontWeight: "bold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Wallet Status",
        x: el.x + p + 32 + 8,
        y: el.y + p + 18,
        width: Math.max(40, w - 32 - 8 - trendWidth),
        height: 14,
        content: "Dompet Terhubung",
        fontSize: 10,
        color: "#94a3b8",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "badge-shape",
        name: "24h Trend Pill",
        x: el.x + el.width - p - trendWidth,
        y: el.y + p + 2,
        width: trendWidth,
        height: 22,
        content: `↗ ${changePct}`,
        fontSize: 10,
        fontWeight: "bold",
        fill: "rgba(16, 185, 129, 0.2)",
        stroke: "rgba(16, 185, 129, 0.3)",
        strokeWidth: 1,
        color: "#34d399",
        borderRadius: 11,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Balance Label",
        x: el.x + p,
        y: el.y + p + 44,
        width: w,
        height: 16,
        content: "ESTIMASI SALDO",
        fontSize: 10,
        fontWeight: "semibold",
        color: "#d8b4fe",
        letterSpacing: 1,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Crypto Price IDR",
        x: el.x + p,
        y: el.y + p + 60,
        width: w,
        height: 28,
        content: coinPrice,
        fontSize: 20,
        fontWeight: "extrabold",
        color: "#ffffff",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "button",
        name: "Send Action Button",
        x: el.x + p,
        y: el.y + el.height - p - 32,
        width: (w - 10) / 2,
        height: 32,
        content: "Kirim",
        fontSize: 11,
        fontWeight: "bold",
        fill: "#9333ea",
        color: "#ffffff",
        borderRadius: 8,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "button",
        name: "Receive Action Button",
        x: el.x + p + (w - 10) / 2 + 10,
        y: el.y + el.height - p - 32,
        width: (w - 10) / 2,
        height: 32,
        content: "Terima",
        fontSize: 11,
        fontWeight: "bold",
        fill: "#1e293b",
        stroke: "rgba(168, 85, 247, 0.4)",
        strokeWidth: 1,
        color: "#e9d5ff",
        borderRadius: 8,
      },
      g,
      z + 1,
    ),
  ];
}

export function explodeKanbanCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 14;
  const w = el.width - p * 2;
  const tag = el.subTitle || "FITUR UTAMA";
  const priority = el.badgeText || "PRIORITAS TINGGI";
  const taskTitle = el.content || "Finalisasi Desain Wireframe & Navigasi Mobile";
  const progress = el.value || "3 / 4 Subtask";

  return [
    make(
      {
        type: "rect",
        name: "Kanban Task Container",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "#0f172a",
        stroke: el.stroke || "#6366f1",
        strokeWidth: el.strokeWidth || 1.5,
        borderRadius: el.borderRadius ?? 14,
        shadow: el.shadow,
      },
      g,
      z,
    ),
    make(
      {
        type: "badge-shape",
        name: "Category Tag",
        x: el.x + p,
        y: el.y + p,
        width: Math.max(60, Math.min(100, tag.length * 8 + 16)),
        height: 20,
        content: tag,
        fontSize: 9,
        fontWeight: "bold",
        fill: "rgba(99, 102, 241, 0.2)",
        stroke: "rgba(99, 102, 241, 0.3)",
        strokeWidth: 1,
        color: "#a5b4fc",
        borderRadius: 6,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "badge-shape",
        name: "Priority Badge",
        x: el.x + el.width - p - 105,
        y: el.y + p,
        width: 105,
        height: 20,
        content: priority,
        fontSize: 9,
        fontWeight: "bold",
        fill: "rgba(244, 63, 94, 0.2)",
        stroke: "rgba(244, 63, 94, 0.3)",
        strokeWidth: 1,
        color: "#fda4af",
        borderRadius: 6,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "heading",
        name: "Task Title",
        x: el.x + p,
        y: el.y + p + 28,
        width: w,
        height: Math.max(22, el.height - p * 2 - 64),
        content: taskTitle,
        fontSize: 12,
        fontWeight: "bold",
        color: "#f8fafc",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "line",
        name: "Divider Line",
        x: el.x + p,
        y: el.y + el.height - p - 26,
        width: w,
        height: 1,
        stroke: "#1e293b",
        strokeWidth: 1,
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "text",
        name: "Subtask Progress",
        x: el.x + p,
        y: el.y + el.height - p - 20,
        width: Math.max(60, w - 60),
        height: 18,
        content: `✓ ${progress}`,
        fontSize: 10,
        fontWeight: "semibold",
        color: "#34d399",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "circle",
        name: "Assignee Avatar 1",
        x: el.x + el.width - p - 36,
        y: el.y + el.height - p - 22,
        width: 20,
        height: 20,
        fill: "#6366f1",
      },
      g,
      z + 1,
    ),
    make(
      {
        type: "circle",
        name: "Assignee Avatar 2",
        x: el.x + el.width - p - 20,
        y: el.y + el.height - p - 22,
        width: 20,
        height: 20,
        fill: "#06b6d4",
      },
      g,
      z + 2,
    ),
  ];
}

export function explodeStructuredCard(el: DesignElement): DesignElement[] {
  const g = genGroupId();
  const z = el.zIndex || 1;
  const p = 16;
  const w = Math.max(100, el.width - p * 2);
  const out: DesignElement[] = [
    make(
      {
        type: "rect",
        name: el.name ? `${el.name} (Background)` : "Card Background",
        x: el.x,
        y: el.y,
        width: el.width,
        height: el.height,
        fill: el.fill || "linear-gradient(145deg, #0f172a 0%, #1e1b4b 100%)",
        stroke: el.stroke || "#334155",
        strokeWidth: el.strokeWidth || 1.5,
        borderRadius: el.borderRadius ?? 18,
        shadow: el.shadow,
      },
      g,
      z,
    ),
  ];

  const lines = (el.content || "").split("\n").map((l) => l.trim()).filter(Boolean);
  let curY = el.y + p;
  const maxY = el.y + el.height - p;

  lines.forEach((line, idx) => {
    if (curY >= maxY) return;

    // First line as prominent heading
    if (idx === 0) {
      const headerH = 22;
      const badgeW = el.badgeText ? Math.min(120, Math.max(60, el.badgeText.length * 8 + 16)) : 0;
      const textW = badgeW > 0 ? w - badgeW - 10 : w;

      out.push(
        make(
          {
            type: "heading",
            name: "Judul Kartu",
            x: el.x + p,
            y: curY,
            width: Math.max(40, textW),
            height: headerH,
            content: line,
            fontSize: 13,
            fontWeight: "bold",
            color: "#38bdf8",
            textTransform: "uppercase",
          },
          g,
          z + 1 + idx,
        ),
      );

      if (el.badgeText) {
        out.push(
          make(
            {
              type: "text",
              name: "Badge Tag",
              x: el.x + el.width - p - badgeW,
              y: curY,
              width: badgeW,
              height: headerH,
              content: el.badgeText,
              fontSize: 10,
              fontWeight: "bold",
              color: "#38bdf8",
              textAlign: "right",
            },
            g,
            z + 1 + idx,
          ),
        );
      }

      curY += headerH + 8;
      return;
    }

    // Status / Tag marker: [Status: RUNNING] or [Tag: ONLINE]
    const statusMatch = line.match(/^\[\s*(?:Status|Tag):\s*(.+?)\s*\]$/i);
    if (statusMatch) {
      const statusText = statusMatch[1].trim();
      const statusH = 22;
      if (curY + statusH <= maxY) {
        out.push(
          make(
            {
              type: "text",
              name: "Status Badge",
              x: el.x + p,
              y: curY,
              width: w,
              height: statusH,
              content: `● ${statusText}`,
              fontSize: 11,
              fontWeight: "bold",
              color: statusText.toUpperCase().includes("DOWN") || statusText.toUpperCase().includes("ERROR")
                ? "#f43f5e"
                : statusText.toUpperCase().includes("WARN")
                ? "#fbbf24"
                : "#34d399",
            },
            g,
            z + 1 + idx,
          ),
        );
        curY += statusH + 6;
      }
      return;
    }

    // Progress bar marker: [Progres: 42% • Label]
    const progressMatch = line.match(/^\[\s*(?:Progres|Progress|Meter|CPU|RAM|Load|Disk|SLA|Akurasi):\s*(\d+(?:\.\d+)?%?)(?:\s*[•|-]?\s*(.*?))?\s*\]$/i);
    if (progressMatch) {
      const rawVal = progressMatch[1];
      const pct = Math.min(100, Math.max(0, parseFloat(rawVal) || 0));
      const label = progressMatch[2]?.trim() || "Kapasitas / Progres";
      const blockH = 34;

      if (curY + blockH <= maxY) {
        // Label & percent text
        out.push(
          make(
            {
              type: "text",
              name: `Progress Label`,
              x: el.x + p,
              y: curY,
              width: w,
              height: 16,
              content: `${label} — ${rawVal.includes("%") ? rawVal : rawVal + "%"}`,
              fontSize: 10,
              fontWeight: "semibold",
              color: "#94a3b8",
            },
            g,
            z + 1 + idx,
          ),
        );
        // Track
        out.push(
          make(
            {
              type: "rect",
              name: `Progress Track`,
              x: el.x + p,
              y: curY + 18,
              width: w,
              height: 6,
              fill: "#0f172a",
              stroke: "#334155",
              strokeWidth: 1,
              borderRadius: 4,
            },
            g,
            z + 1 + idx,
          ),
        );
        // Bar Fill
        const barW = Math.max(4, Math.round(w * (pct / 100)));
        out.push(
          make(
            {
              type: "rect",
              name: `Progress Fill`,
              x: el.x + p,
              y: curY + 18,
              width: barW,
              height: 6,
              fill: pct >= 90 ? "#10b981" : pct > 80 ? "#f59e0b" : "#6366f1",
              borderRadius: 4,
            },
            g,
            z + 2 + idx,
          ),
        );
        curY += blockH + 6;
      }
      return;
    }

    // Button marker: [ Tombol: Beli Sekarang ] or [ Mulai Sekarang ]
    const btnMatch = line.match(/^\[\s*(?:Tombol:\s*)?(.+?)\s*\]$/i);
    const reservedPrefix = /^(?:Status|Tag|Progres|Progress|Meter|CPU|RAM|Load|Disk|SLA|Akurasi|Metrik|KeyVal|Spec|Data|Flow|Pipa|Pipeline|Masukkan|Input):/i;
    if (btnMatch && !reservedPrefix.test(btnMatch[1])) {
      const btnH = 34;
      if (curY + btnH <= maxY) {
        out.push(
          make(
            {
              type: "button",
              name: "Tombol Aksi",
              x: el.x + p,
              y: curY,
              width: w,
              height: btnH,
              content: btnMatch[1],
              fill: "#4f46e5",
              color: "#ffffff",
              borderRadius: 12,
              fontSize: 12,
              fontWeight: "bold",
            },
            g,
            z + 1 + idx,
          ),
        );
        curY += btnH + 8;
      }
      return;
    }

    // Default regular line (quotes, bullet points, keyvals, metrics, regular text)
    const lineH = 20;
    if (curY + lineH <= maxY) {
      out.push(
        make(
          {
            type: "text",
            name: `Baris ${idx + 1}`,
            x: el.x + p,
            y: curY,
            width: w,
            height: lineH,
            content: line,
            fontSize: 11,
            color: "#cbd5e1",
          },
          g,
          z + 1 + idx,
        ),
      );
      curY += lineH + 4;
    }
  });

  return out;
}

/** Dispatch to the right exploder for any supported compound component. */
export function explodeCompound(el: DesignElement): DesignElement[] | null {
  switch (el.type) {
    case "card":
      return explodeStructuredCard(el);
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
    case "countdown-timer":
      return explodeCountdownTimer(el);
    case "cart-preview":
      return explodeCartPreview(el);
    case "newsletter-box":
      return explodeNewsletterBox(el);
    case "trust-badges":
      return explodeTrustBadges(el);
    case "feature-checklist":
      return explodeFeatureChecklist(el);
    case "crypto-card":
      return explodeCryptoCard(el);
    case "kanban-card":
      return explodeKanbanCard(el);
    default:
      return null;
  }
}
