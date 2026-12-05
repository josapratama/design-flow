import type { DesignProject } from "../types";
import { parseMarkdownToProject } from "./markdownSlideParser";

export const AI_HUB_URL: string =
  (typeof import.meta !== "undefined" &&
    (import.meta as any).env?.VITE_AI_HUB_URL) ||
  "https://ai-hub.josapratama.com";

export interface AIDeckOptions {
  slideCount?: number;
  tone?: "professional" | "creative" | "academic" | "pitch";
  language?: "id" | "en" | "ja";
  apiKey?: string;
  model?: string;
}

export interface AIDeckResult {
  project: DesignProject;
  markdown: string;
  source: "ai-hub" | "local-smart";
  notice?: string;
}

/**
 * Generates a structured Slidev/Markdown deck locally as a deterministic
 * fallback when AI Hub is offline or no API key is configured.
 */
export function generateDeckMarkdownLocal(
  topic: string,
  options: AIDeckOptions = {},
): string {
  const cleanTopic = topic.trim() || "Presentasi Modern";
  const count = Math.max(3, Math.min(12, options.slideCount ?? 5));
  const lang = options.language ?? "id";
  const tone = options.tone ?? "professional";

  const toneSuffix =
    lang === "en"
      ? tone === "pitch"
        ? "Investor Pitch & Growth Opportunity"
        : tone === "academic"
          ? "Research Framework & Empirical Insights"
          : tone === "creative"
            ? "Creative Vision & Interactive Storytelling"
            : "Strategic Overview & Actionable Roadmap"
      : lang === "ja"
        ? tone === "pitch"
          ? "投資家向けピッチと成長戦略"
          : tone === "academic"
            ? "研究フレームワークと実証分析"
            : tone === "creative"
              ? "クリエイティブ構想とストーリー"
              : "戦略的概要と実行ロードマップ"
        : tone === "pitch"
          ? "Pitch Deck, Nilai Jual & Proyeksi Pertumbuhan"
          : tone === "academic"
            ? "Kerangka Riset, Metodologi & Analisis"
            : tone === "creative"
              ? "Konsep Kreatif, Visual & Eksplorasi Ide"
              : "Ringkasan Strategis & Peta Jalan Implementasi";

  const labels =
    lang === "en"
      ? {
          subtitle: toneSuffix,
          agenda: "Agenda & Key Focus",
          problem: tone === "pitch" ? "Market Gap & Problem" : "Context & Challenges",
          solution: tone === "pitch" ? "Product & Value Proposition" : "Proposed Solution & Architecture",
          metrics: tone === "pitch" ? "Traction & Business Model" : "Impact & Key Metrics",
          sectionPrefix: "Section",
          closing: "Thank You & Next Steps",
          cta: "Questions & Discussion",
        }
      : lang === "ja"
        ? {
            subtitle: toneSuffix,
            agenda: "アジェンダと重点項目",
            problem: "背景と課題",
            solution: "提案ソリューション",
            metrics: "期待される効果と指標",
            sectionPrefix: "セクション",
            closing: "ご清聴ありがとうございました",
            cta: "質疑応答・次のステップ",
          }
        : {
            subtitle: toneSuffix,
            agenda: "Agenda & Fokus Utama",
            problem: tone === "pitch" ? "Masalah Pasar & Peluang" : "Latar Belakang & Tantangan",
            solution: tone === "pitch" ? "Solusi Produk & Keunggulan" : "Solusi & Arsitektur Usulan",
            metrics: tone === "pitch" ? "Traksi & Model Bisnis" : "Dampak & Metrik Keberhasilan",
            sectionPrefix: "Bagian",
            closing: "Terima Kasih & Langkah Berikutnya",
            cta: "Diskusi & Tanya Jawab",
          };

  const noteHint = (text: string) => `\n\n<!-- notes\n${text}\n-->`;

  const slides: string[] = [
    `---\ntitle: "${cleanTopic.replace(/"/g, "'")}"\n---\n\n# ${cleanTopic}\n\n## ${labels.subtitle}\n\n> Disusun otomatis dengan DesignFlow Studio${noteHint(`Perkenalkan topik "${cleanTopic}" dan jelaskan tujuan utama presentasi ini.`)}`,
    `# ${labels.agenda}\n\n- Pemahaman konteks & ruang lingkup ${cleanTopic}\n- Identifikasi tantangan utama & peluang\n- Strategi eksekusi & metrik keberhasilan${noteHint(`Sampaikan alur pembahasan dari latar belakang hingga langkah implementasi.`)}`,
    `# ${labels.problem}\n\n- Kebutuhan efisiensi dan konsistensi alur kerja\n- Hambatan integrasi antar sistem atau tim\n- Perlunya standar visual yang mudah diukur${noteHint(`Tekankan masalah utama yang ingin diselesaikan melalui ${cleanTopic}.`)}`,
  ];

  if (count >= 4) {
    slides.push(
      `# ${labels.solution}\n\n- Pendekatan modular bertahap untuk ${cleanTopic}\n- Otomatisasi tugas berulang & kolaborasi real-time\n- Evaluasi berkala berbasis data${noteHint(`Jelaskan arsitektur solusi dan keunggulan pendekatan yang diusulkan.`)}`,
    );
  }
  if (count >= 5) {
    slides.push(
      `# ${labels.metrics}\n\n- Peningkatan kecepatan eksekusi hingga 2x\n- Kualitas output lebih konsisten dan terukur\n- Adopsi tim yang cepat tanpa kurva belajar tinggi${noteHint(`Soroti indikator keberhasilan dan dampak terukur bagi tim atau bisnis.`)}`,
    );
  }
  for (let i = slides.length; i < count - 1; i++) {
    const sectionNum = i - 4;
    slides.push(
      `# ${labels.sectionPrefix} ${sectionNum}: ${cleanTopic}\n\n- Poin utama ${sectionNum}.1\n- Poin utama ${sectionNum}.2\n- Target pencapaian fase ini${noteHint(`Rincikan langkah eksekusi dan target pada ${labels.sectionPrefix.toLowerCase()} ${sectionNum}.`)}`,
    );
  }

  slides.push(
    `# ${labels.closing}\n\n## ${labels.cta}\n\n> ${cleanTopic}${noteHint(`Tutup presentasi dengan ringkasan singkat dan ajak audiens berdiskusi.`)}`,
  );

  return slides.slice(0, count).join("\n\n---\n\n");
}

/**
 * Generates a DesignFlow presentation project from a natural-language topic
 * using AI Hub (OpenAI-compatible endpoint) with automatic local fallback.
 */
export async function generateDeckWithAI(
  topic: string,
  options: AIDeckOptions = {},
): Promise<AIDeckResult> {
  const cleanTopic = topic.trim() || "Presentasi Modern";
  const count = Math.max(3, Math.min(12, options.slideCount ?? 5));
  const tone = options.tone ?? "professional";
  const lang = options.language ?? "id";

  const systemPrompt = [
    "You are an expert presentation designer.",
    `Generate a ${count}-slide presentation in ${lang === "id" ? "Indonesian" : lang === "ja" ? "Japanese" : "English"} with a ${tone} tone.`,
    "Output ONLY valid Markdown slides separated by `---`.",
    "Start with YAML frontmatter `---\\ntitle: \"...\"\\n---`.",
    "Use `# Title`, `## Subtitle`, `- Bullet points`, `> Quote`, and optional speaker notes `<!-- notes ... -->` per slide.",
  ].join(" ");

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 20000);
  try {
    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (options.apiKey?.trim()) {
      headers.Authorization = `Bearer ${options.apiKey.trim()}`;
    }

    const res = await fetch(`${AI_HUB_URL}/api/v1/chat/completions`, {
      method: "POST",
      headers,
      signal: controller.signal,
      body: JSON.stringify({
        model: options.model || "gpt-4o-mini",
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: `Create a ${count}-slide deck about: ${cleanTopic}` },
        ],
        temperature: 0.7,
      }),
    });

    if (res.ok) {
      const data = (await res.json()) as any;
      const content: string | undefined =
        data?.choices?.[0]?.message?.content || data?.content;
      if (content && content.trim().length > 20) {
        const cleaned = content
          .replace(/^```(?:markdown|md)?\n/i, "")
          .replace(/\n```$/i, "")
          .trim();
        const project = parseMarkdownToProject(cleaned);
        if (project.slides.length > 0) {
          return { project, markdown: cleaned, source: "ai-hub" };
        }
      }
    }

    const fallbackMd = generateDeckMarkdownLocal(cleanTopic, options);
    return {
      project: parseMarkdownToProject(fallbackMd),
      markdown: fallbackMd,
      source: "local-smart",
      notice:
        "AI Hub tidak terjangkau atau memerlukan API Key; menggunakan generator outline cerdas lokal.",
    };
  } catch {
    const fallbackMd = generateDeckMarkdownLocal(cleanTopic, options);
    return {
      project: parseMarkdownToProject(fallbackMd),
      markdown: fallbackMd,
      source: "local-smart",
      notice:
        "AI Hub tidak terjangkau; menggunakan generator outline cerdas lokal.",
    };
  } finally {
    clearTimeout(timer);
  }
}
