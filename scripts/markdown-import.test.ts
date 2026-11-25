import { describe, it, expect } from "bun:test";
import { parseMarkdownToProject } from "../src/utils/markdownSlideParser";

describe("Markdown Slide Importer (parseMarkdownToProject)", () => {
  it("parses single slide with header and paragraph", () => {
    const md = `# Judul Presentasi Utama\n\nIni adalah pengantar singkat presentasi riset kami.`;
    const project = parseMarkdownToProject(md);

    expect(project.slides.length).toBe(1);
    expect(project.slides[0].title).toBe("Judul Presentasi Utama");
    expect(project.slides[0].elements.length).toBe(2);
    expect(project.slides[0].elements[0].type).toBe("heading");
    expect(project.slides[0].elements[0].content).toBe("Judul Presentasi Utama");
    expect(project.slides[0].elements[1].type).toBe("text");
  });

  it("splits slides separated by --- delimiter", () => {
    const md = `---
title: "Deck Proyek GNN"
---

# Slide 1: Pendahuluan
Latar belakang masalah transaksi perbankan.

---

# Slide 2: Metodologi
Deskripsi arsitektur FastGNN dan parameter embedding.

---

# Slide 3: Kesimpulan
Hasil evaluasi menunjukkan peningkatan efisiensi 5x lipat.`;

    const project = parseMarkdownToProject(md);

    expect(project.title).toBe("Deck Proyek GNN");
    expect(project.slides.length).toBe(3);
    expect(project.slides[0].title).toBe("Slide 1: Pendahuluan");
    expect(project.slides[1].title).toBe("Slide 2: Metodologi");
    expect(project.slides[2].title).toBe("Slide 3: Kesimpulan");
  });

  it("extracts code blocks into code-snippet elements", () => {
    const md = `# Arsitektur Kode\n\n\`\`\`ts\nfunction predict(x: Tensor) {\n  return x.dot(w);\n}\n\`\`\``;
    const project = parseMarkdownToProject(md);

    expect(project.slides.length).toBe(1);
    const codeEl = project.slides[0].elements.find((e) => e.type === "code-snippet");
    expect(codeEl).toBeDefined();
    expect(codeEl?.content).toContain("function predict");
  });

  it("extracts blockquotes into quote elements", () => {
    const md = `# Kutipan Pelanggan\n\n> Inovasi ini mengubah cara tim kami bekerja secara radikal.`;
    const project = parseMarkdownToProject(md);

    const quoteEl = project.slides[0].elements.find((e) => e.type === "quote");
    expect(quoteEl).toBeDefined();
    expect(quoteEl?.content).toContain("Inovasi ini mengubah");
  });
});
