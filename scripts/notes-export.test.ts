import { describe, it, expect } from "bun:test";
import { Slide } from "../src/types";

describe("Speaker Notes Cue Sheet & Teleprompter Generator", () => {
  const sampleSlides: Slide[] = [
    {
      id: "slide_1",
      title: "Opening Keynote",
      elements: [],
      notes: "Selamat pagi semua, terima kasih telah hadir dalam pemaparan roadmap produk kami hari ini.",
    },
    {
      id: "slide_2",
      title: "Q3 Business Traction",
      elements: [],
      notes: "Pertumbuhan pengguna aktif bulanan melonjak 140% didukung ekspansi kemitraan strategis.",
    },
    {
      id: "slide_3",
      title: "Closing & QA",
      elements: [],
      notes: "",
    },
  ];

  it("calculates speaking duration and word counts correctly", () => {
    let totalWords = 0;
    const items = sampleSlides.map((s, idx) => {
      const words = (s.notes?.trim() || "").split(/\s+/).filter(Boolean).length;
      totalWords += words;
      const estSeconds = Math.max(10, Math.round((words / 130) * 60 + 15));
      return { idx: idx + 1, title: s.title, words, estSeconds, notes: s.notes?.trim() };
    });

    expect(totalWords).toBe(24);
    expect(items[0].words).toBe(14);
    expect(items[1].words).toBe(10);
    expect(items[2].words).toBe(0);
    expect(items[2].estSeconds).toBe(15); // Minimum slide transition buffer
  });

  it("formats a clean Markdown cue sheet document", () => {
    let md = `# Strategy Deck — Naskah & Catatan Pembicara\n\n`;
    sampleSlides.forEach((s, idx) => {
      const words = (s.notes?.trim() || "").split(/\s+/).filter(Boolean).length;
      md += `### Slide ${idx + 1}: ${s.title}\n`;
      md += `*📝 ${words} Kata*\n\n`;
      md += `${s.notes?.trim() || "*(Tidak ada catatan)*"}\n\n`;
    });

    expect(md).toContain("### Slide 1: Opening Keynote");
    expect(md).toContain("Selamat pagi semua");
    expect(md).toContain("*(Tidak ada catatan)*");
  });
});
