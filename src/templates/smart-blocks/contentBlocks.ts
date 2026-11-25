import { DesignElement } from '../../types';
import { SmartBlockDefinition } from './types';

export const CONTENT_BLOCKS: SmartBlockDefinition[] = [
  {
    id: 'team-3-cards',
    name: 'Profil Tim / Dewan Penguji (3 Kolom)',
    description: '3 kartu profil lengkap dengan avatar foto, nama pejabat/anggota, dan perannya.',
    icon: 'Users',
    category: 'all',
    generateElements: (startX = 180, startY = 320) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const cardWidth = 460;
      const gap = 50;

      const members = [
        {
          name: 'Dr. Hendra Kurniawan',
          role: 'Dosen Pembimbing Utama',
          img: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=500&auto=format&fit=crop&q=80',
        },
        {
          name: 'Josa Pratama',
          role: 'Ketua Peneliti / Mahasiswa',
          img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=500&auto=format&fit=crop&q=80',
        },
        {
          name: 'Prof. Rina Wijaya',
          role: 'Dosen Penguji Ahli',
          img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=500&auto=format&fit=crop&q=80',
        },
      ];

      members.forEach((m, idx) => {
        const xPos = startX + idx * (cardWidth + gap);

        // Container Card
        elements.push({
          id: `el_${now}_teamcard_${idx}`,
          type: 'card',
          name: `Kartu ${m.name}`,
          x: xPos,
          y: startY,
          width: cardWidth,
          height: 380,
          zIndex: 1,
          fill: '#131b2e',
          stroke: '#1e293b',
          borderRadius: 24,
          content: `\n\n\n\n\n\n\n\n${m.name}\n${m.role}`,
          fontSize: 18,
          color: '#f8fafc',
          textAlign: 'center',
        });

        // Photo
        elements.push({
          id: `el_${now}_teamimg_${idx}`,
          type: 'image',
          name: `Foto ${m.name}`,
          x: xPos + (cardWidth - 140) / 2,
          y: startY + 30,
          width: 140,
          height: 140,
          zIndex: 2,
          imageUrl: m.img,
          borderRadius: 70,
        });
      });

      return elements;
    },
  },

  {
    id: 'testimonial-quote-card',
    name: 'Kutipan & Testimonial Tokoh',
    description: 'Kartu testimonial dengan kutipan inspiratif, nama tokoh, avatar, dan badge kepuasan 5 bintang.',
    icon: 'Quote',
    category: 'all',
    generateElements: (startX = 360, startY = 260) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const cardW = 1200;
      const cardH = 460;

      // Card container
      elements.push({
        id: `el_${now}_quote_bg`,
        type: 'card',
        name: 'Wadah Testimonial',
        x: startX,
        y: startY,
        width: cardW,
        height: cardH,
        zIndex: 1,
        fill: '#131b2e',
        stroke: '#3b82f6',
        strokeWidth: 1.5,
        borderRadius: 24,
        shadow: 'xl',
      });

      // Rating badge 5 stars
      elements.push({
        id: `el_${now}_quote_rating`,
        type: 'button',
        name: 'Rating Bintang',
        x: startX + 60,
        y: startY + 45,
        width: 180,
        height: 36,
        zIndex: 2,
        content: '★★★★★ 5.0 RATING',
        fill: '#172554',
        stroke: '#3b82f6',
        color: '#fbbf24',
        borderRadius: 9999,
        fontSize: 12,
      });

      // Quote element
      elements.push({
        id: `el_${now}_quote_text`,
        type: 'quote',
        name: 'Kutipan Testimonial',
        x: startX + 60,
        y: startY + 105,
        width: cardW - 120,
        height: 180,
        zIndex: 2,
        content:
          'DesignFlow Studio mengubah cara tim kami mempresentasikan arsitektur sistem ke dewan direksi. Slide terstruktur, rendering kode instan, dan ekspor PowerPoint asli membuat produktivitas melonjak hingga 4 kali lipat.',
        subTitle: 'Dr. Michael Hansen — VP of Engineering, Global Tech Labs',
        fontSize: 24,
        color: '#f8fafc',
      });

      // Avatar
      elements.push({
        id: `el_${now}_quote_avatar`,
        type: 'avatar',
        name: 'Avatar Tokoh',
        x: startX + 60,
        y: startY + 320,
        width: 72,
        height: 72,
        zIndex: 2,
        imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
        borderRadius: 9999,
      });

      // Name & Title
      elements.push({
        id: `el_${now}_quote_name`,
        type: 'heading',
        name: 'Nama Tokoh',
        x: startX + 150,
        y: startY + 325,
        width: 600,
        height: 32,
        zIndex: 2,
        content: 'Dr. Michael Hansen',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ffffff',
      });

      elements.push({
        id: `el_${now}_quote_role`,
        type: 'text',
        name: 'Jabatan Tokoh',
        x: startX + 150,
        y: startY + 360,
        width: 600,
        height: 28,
        zIndex: 2,
        content: 'VP of Engineering, Global Tech Labs • Mantan Riset AI',
        fontSize: 15,
        color: '#94a3b8',
      });

      return elements;
    },
  },

  {
    id: 'customer-testimonials-grid',
    name: 'Grid Testimoni Pelanggan (3 Ulasan)',
    description: '3 kartu ulasan sosial proof berisi rating bintang 5, kutipan testimoni, avatar, nama, dan jabatan.',
    icon: 'Users',
    category: 'all',
    generateElements: (startX = 240, startY = 320) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const cardW = 440;
      const cardH = 340;
      const gap = 30;

      const testimonials = [
        {
          rating: '★★★★★',
          quote: '“DesignFlow memangkas waktu persiapan sidang presentasi kami hingga 70%. Alur kerja visual dan kode DSL-nya benar-benar luar biasa!”',
          author: 'Dr. Sarah Amalia',
          role: 'Dosen Pembimbing & Peneliti AI',
          initials: 'SA',
          avatarBg: '#4f46e5',
        },
        {
          rating: '★★★★★',
          quote: '“Kemampuan mengekspor ke kode React 19 + Tailwind bersih membuat proses transisi dari slide pitch ke prototipe MVP aplikasi sangat cepat.”',
          author: 'Rian Pratama',
          role: 'Lead Frontend Engineer',
          initials: 'RP',
          avatarBg: '#059669',
        },
        {
          rating: '★★★★★',
          quote: '“Fitur Teleprompter Podium dan mode audiens multi-layar membuat saya percaya diri saat berbicara di depan ratusan delegasi konferensi.”',
          author: 'Farhan Maulana',
          role: 'Founder & CEO FinTech',
          initials: 'FM',
          avatarBg: '#d97706',
        },
      ];

      testimonials.forEach((t, idx) => {
        const xPos = startX + idx * (cardW + gap);

        // Container Card
        elements.push({
          id: `el_${now}_testi_card_${idx}`,
          type: 'card',
          name: `Kartu Testimoni ${t.author}`,
          x: xPos,
          y: startY,
          width: cardW,
          height: cardH,
          zIndex: 1,
          fill: '#131b2e',
          stroke: '#1e293b',
          strokeWidth: 1.5,
          borderRadius: 20,
          shadow: 'lg',
        });

        // 5 Star Rating
        elements.push({
          id: `el_${now}_testi_stars_${idx}`,
          type: 'text',
          name: `Rating Bintang ${idx + 1}`,
          x: xPos + 24,
          y: startY + 24,
          width: 140,
          height: 24,
          zIndex: 2,
          content: t.rating,
          fontSize: 18,
          color: '#f59e0b',
        });

        // Quote Content
        elements.push({
          id: `el_${now}_testi_quote_${idx}`,
          type: 'text',
          name: `Kutipan ${t.author}`,
          x: xPos + 24,
          y: startY + 60,
          width: cardW - 48,
          height: 160,
          zIndex: 2,
          content: t.quote,
          fontSize: 15,
          lineHeight: 1.6,
          color: '#cbd5e1',
        });

        // Avatar Initials Circle
        elements.push({
          id: `el_${now}_testi_avt_${idx}`,
          type: 'avatar',
          name: `Avatar ${t.author}`,
          x: xPos + 24,
          y: startY + 244,
          width: 52,
          height: 52,
          zIndex: 2,
          fill: t.avatarBg,
          content: t.initials,
          color: '#ffffff',
          borderRadius: 9999,
        });

        // Author Name & Role
        elements.push({
          id: `el_${now}_testi_meta_${idx}`,
          type: 'text',
          name: `Identitas ${t.author}`,
          x: xPos + 88,
          y: startY + 246,
          width: cardW - 110,
          height: 48,
          zIndex: 2,
          content: `${t.author}\n${t.role}`,
          fontSize: 14,
          lineHeight: 1.4,
          color: '#ffffff',
          fontWeight: 'semibold',
        });
      });

      return elements;
    },
  },

  {
    id: 'app-faq-accordion-grid',
    name: 'Grid Tanya Jawab / FAQ (4 Kolom)',
    description: '4 kartu tanya jawab interaktif untuk mengatasi keraguan audiens atau pelanggan.',
    icon: 'HelpCircle',
    category: 'all',
    generateElements: (startX = 240, startY = 320) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const boxW = 680;
      const boxH = 170;
      const gapX = 40;
      const gapY = 24;

      const faqs = [
        {
          q: '❓ Apakah DesignFlow mendukung ekspor ke format PowerPoint (.pptx)?',
          a: 'Ya, Anda dapat langsung mengunduh seluruh presentasi ke format PPTX asli dengan tata letak teks dan bentuk yang tetap dapat diedit.',
          x: startX,
          y: startY,
        },
        {
          q: '⚡ Bisakah saya menggunakan kode DSL untuk membuat slide secara otomatis?',
          a: 'Tentu! Format DSL deklaratif mendukung pembuatan dan modifikasi slide instan dengan AI atau editor teks favorit Anda.',
          x: startX + boxW + gapX,
          y: startY,
        },
        {
          q: '🔒 Di mana data presentasi dan desain saya disimpan?',
          a: 'Seluruh proyek tersimpan 100% lokal di browser menggunakan IndexedDB aman tanpa mengirimkan konten rahasia ke cloud luar.',
          x: startX,
          y: startY + boxH + gapY,
        },
        {
          q: '💻 Apakah mode presentasi mendukung presenter layar ganda?',
          a: 'Ya, cukup klik Buka Layar Audiens untuk menampilkan slide murni ke proyektor sembari Anda melihat teleprompter naskah di laptop.',
          x: startX + boxW + gapX,
          y: startY + boxH + gapY,
        },
      ];

      faqs.forEach((faq, idx) => {
        elements.push({
          id: `el_${now}_faq_card_${idx}`,
          type: 'card',
          name: `FAQ ${idx + 1}`,
          x: faq.x,
          y: faq.y,
          width: boxW,
          height: boxH,
          zIndex: 1,
          fill: '#131b2e',
          stroke: '#1e293b',
          strokeWidth: 1.5,
          borderRadius: 18,
          shadow: 'md',
        });

        elements.push({
          id: `el_${now}_faq_txt_${idx}`,
          type: 'text',
          name: `Konten FAQ ${idx + 1}`,
          x: faq.x + 24,
          y: faq.y + 18,
          width: boxW - 48,
          height: boxH - 36,
          zIndex: 2,
          content: `${faq.q}\n\n${faq.a}`,
          fontSize: 14,
          lineHeight: 1.6,
          color: '#e2e8f0',
        });
      });

      return elements;
    },
  },

  {
    id: 'team-profiles-3-cols',
    name: 'Profil Anggota Tim (3 Kolom)',
    description: '3 kartu anggota tim inti lengkap dengan foto avatar, peran kepemimpinan, dan lencana keahlian.',
    icon: 'Users',
    category: 'all',
    generateElements: (startX = 240, startY = 320) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const cardW = 440;
      const cardH = 340;
      const gap = 30;

      const members = [
        {
          name: 'Adrian Wijaya, M.Sc.',
          role: 'Chief Technology Officer',
          tag: 'AI & Cloud Infrastructure',
          bio: '10+ tahun memimpin tim arsitektur distributed computing dan model NLP multimodal.',
          initials: 'AW',
          avatarBg: '#4f46e5',
        },
        {
          name: 'Nadia Salsabila, B.Des.',
          role: 'Head of Product & Design',
          tag: 'Design System & UX Strategy',
          bio: 'Praktisi human-centered design dengan portofolio produk SaaS terkemuka di Asia Tenggara.',
          initials: 'NS',
          avatarBg: '#0891b2',
        },
        {
          name: 'Dimas Ardiansyah',
          role: 'Lead Fullstack Architect',
          tag: 'React 19 & WebAssembly',
          bio: 'Spesialis optimalisasi performa rendering kanvas grafis dan interoperabilitas kode deklaratif.',
          initials: 'DA',
          avatarBg: '#059669',
        },
      ];

      members.forEach((m, idx) => {
        const xPos = startX + idx * (cardW + gap);

        // Container Card
        elements.push({
          id: `el_${now}_team_card_${idx}`,
          type: 'card',
          name: `Kartu ${m.name}`,
          x: xPos,
          y: startY,
          width: cardW,
          height: cardH,
          zIndex: 1,
          fill: '#131b2e',
          stroke: '#1e293b',
          strokeWidth: 1.5,
          borderRadius: 20,
          shadow: 'lg',
        });

        // Avatar
        elements.push({
          id: `el_${now}_team_avt_${idx}`,
          type: 'avatar',
          name: `Avatar ${m.name}`,
          x: xPos + 24,
          y: startY + 24,
          width: 60,
          height: 60,
          zIndex: 2,
          fill: m.avatarBg,
          content: m.initials,
          color: '#ffffff',
          borderRadius: 9999,
        });

        // Name & Role Header
        elements.push({
          id: `el_${now}_team_hdr_${idx}`,
          type: 'text',
          name: `Header ${m.name}`,
          x: xPos + 96,
          y: startY + 24,
          width: cardW - 120,
          height: 60,
          zIndex: 2,
          content: `${m.name}\n${m.role}`,
          fontSize: 15,
          lineHeight: 1.4,
          color: '#ffffff',
          fontWeight: 'bold',
        });

        // Pill Tag Badge
        elements.push({
          id: `el_${now}_team_pill_${idx}`,
          type: 'button',
          name: `Tag ${m.name}`,
          x: xPos + 24,
          y: startY + 100,
          width: 220,
          height: 28,
          zIndex: 2,
          content: m.tag,
          fill: 'rgba(99, 102, 241, 0.15)',
          stroke: '#4f46e5',
          color: '#a5b4fc',
          borderRadius: 9999,
          fontSize: 10,
          fontWeight: 'semibold',
        });

        // Bio
        elements.push({
          id: `el_${now}_team_bio_${idx}`,
          type: 'text',
          name: `Bio ${m.name}`,
          x: xPos + 24,
          y: startY + 144,
          width: cardW - 48,
          height: 160,
          zIndex: 2,
          content: m.bio,
          fontSize: 14,
          lineHeight: 1.6,
          color: '#cbd5e1',
        });
      });

      return elements;
    },
  },

  {
    id: 'key-pillars-3-cards',
    name: '3 Pilar Utama / Fitur Inti (3 Kolom)',
    description: '3 kartu pilar strategis bernomor urut (01, 02, 03) dengan judul, uraian solusi, dan tombol aksi.',
    icon: 'Layers',
    category: 'all',
    generateElements: (startX = 240, startY = 300) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const cardW = 440;
      const cardH = 380;
      const gap = 30;

      const pillars = [
        {
          num: '01',
          title: 'Arsitektur Skalabel',
          desc: 'Dibangun di atas fondasi React 19 mutakhir dengan rendering kanvas sub-milidetik untuk alur kerja grafis tanpa lag.',
          accent: '#6366f1',
          bg: '#131b2e',
        },
        {
          num: '02',
          title: 'Privasi & Offline Pertama',
          desc: 'Seluruh aset, slide, dan kode DSL tersimpan secara lokal di mesin Anda dengan IndexedDB aman tanpa risiko kebocoran data.',
          accent: '#06b6d4',
          bg: '#131b2e',
        },
        {
          num: '03',
          title: 'Ekspor Produksi Bersih',
          desc: 'Hasilkan kode React + Tailwind CSS bersih, dokumen naskah cetak, serta presentasi PowerPoint .pptx dalam 1 klik.',
          accent: '#10b981',
          bg: '#131b2e',
        },
      ];

      pillars.forEach((p, idx) => {
        const xPos = startX + idx * (cardW + gap);

        // Container Card
        elements.push({
          id: `el_${now}_pillar_card_${idx}`,
          type: 'card',
          name: `Pilar ${p.num} - ${p.title}`,
          x: xPos,
          y: startY,
          width: cardW,
          height: cardH,
          zIndex: 1,
          fill: p.bg,
          stroke: p.accent,
          strokeWidth: 1.5,
          borderRadius: 22,
          shadow: 'lg',
        });

        // Number Badge
        elements.push({
          id: `el_${now}_pillar_num_${idx}`,
          type: 'text',
          name: `Nomor ${p.num}`,
          x: xPos + 24,
          y: startY + 24,
          width: 80,
          height: 36,
          zIndex: 2,
          content: p.num,
          fontSize: 32,
          fontWeight: 'extrabold',
          color: p.accent,
        });

        // Title Heading
        elements.push({
          id: `el_${now}_pillar_hdr_${idx}`,
          type: 'heading',
          name: `Judul Pilar ${p.num}`,
          x: xPos + 24,
          y: startY + 70,
          width: cardW - 48,
          height: 40,
          zIndex: 2,
          content: p.title,
          fontSize: 20,
          fontWeight: 'bold',
          color: '#ffffff',
        });

        // Description
        elements.push({
          id: `el_${now}_pillar_desc_${idx}`,
          type: 'text',
          name: `Uraian Pilar ${p.num}`,
          x: xPos + 24,
          y: startY + 120,
          width: cardW - 48,
          height: 160,
          zIndex: 2,
          content: p.desc,
          fontSize: 15,
          lineHeight: 1.6,
          color: '#cbd5e1',
        });

        // Action Button
        elements.push({
          id: `el_${now}_pillar_btn_${idx}`,
          type: 'button',
          name: `Tombol Pilar ${p.num}`,
          x: xPos + 24,
          y: startY + 300,
          width: cardW - 48,
          height: 46,
          zIndex: 2,
          content: 'Pelajari Selengkapnya →',
          fill: 'rgba(255, 255, 255, 0.06)',
          stroke: p.accent,
          color: '#ffffff',
          borderRadius: 12,
          fontSize: 13,
          fontWeight: 'semibold',
        });
      });

      return elements;
    },
  },

  {
    id: 'bento-grid-4-cards',
    name: 'Bento Grid Showcase (4-Card Apple Style)',
    description: 'Layout bento asimetris modern: 1 kartu hero pilar utama + 3 kartu modular interaktif dengan metrik dan fitur',
    category: 'all',
    icon: 'LayoutGrid',
    generateElements: (originX = 120, originY = 240) => {
      const now = Date.now();
      const elements: DesignElement[] = [];

      const totalW = 1100;
      const totalH = 480;
      const gap = 20;

      // Left Column (Hero Card): width 530, height 480
      const heroW = 530;
      const heroH = totalH;

      // 1. Hero Card Background
      elements.push({
        id: `el_${now}_bento_hero_bg`,
        type: 'card',
        name: 'Hero Bento Card',
        x: originX,
        y: originY,
        width: heroW,
        height: heroH,
        zIndex: 1,
        fill: 'linear-gradient(145deg, #1e1b4b 0%, #0f172a 100%)',
        stroke: 'rgba(99, 102, 241, 0.4)',
        strokeWidth: 1.5,
        borderRadius: 24,
        shadow: '2xl',
      });

      // Hero Badge
      elements.push({
        id: `el_${now}_bento_hero_badge`,
        type: 'badge-shape',
        name: 'Hero Badge',
        x: originX + 28,
        y: originY + 28,
        width: 140,
        height: 32,
        zIndex: 2,
        content: 'CORE ENGINE V2',
        fill: 'rgba(99, 102, 241, 0.25)',
        stroke: '#818cf8',
        color: '#c7d2fe',
        fontSize: 11,
        fontWeight: 'bold',
        borderRadius: 8,
      });

      // Hero Title
      elements.push({
        id: `el_${now}_bento_hero_title`,
        type: 'heading',
        name: 'Hero Title',
        x: originX + 28,
        y: originY + 76,
        width: heroW - 56,
        height: 80,
        zIndex: 2,
        content: 'Arsitektur Modular Generasi Berikutnya',
        fontSize: 28,
        fontWeight: 'extrabold',
        color: '#ffffff',
        lineHeight: 1.25,
      });

      // Hero Description
      elements.push({
        id: `el_${now}_bento_hero_desc`,
        type: 'text',
        name: 'Hero Description',
        x: originX + 28,
        y: originY + 168,
        width: heroW - 56,
        height: 110,
        zIndex: 2,
        content: 'Platform terintegrasi yang menyatukan alur kerja desain modern, rendering instan, dan kolaborasi tanpa hambatan dengan presisi tingkat piksel.',
        fontSize: 15,
        lineHeight: 1.6,
        color: '#94a3b8',
      });

      // Hero Stat Inner Card
      elements.push({
        id: `el_${now}_bento_hero_stat`,
        type: 'card',
        name: 'Hero Stat Inner Card',
        x: originX + 28,
        y: originY + 295,
        width: heroW - 56,
        height: 85,
        zIndex: 2,
        fill: 'rgba(0, 0, 0, 0.35)',
        stroke: 'rgba(255, 255, 255, 0.1)',
        borderRadius: 16,
      });

      elements.push({
        id: `el_${now}_bento_hero_stat_num`,
        type: 'heading',
        name: 'Hero Stat Number',
        x: originX + 48,
        y: originY + 305,
        width: 180,
        height: 40,
        zIndex: 3,
        content: '99.99%',
        fontSize: 26,
        fontWeight: 'extrabold',
        color: '#38bdf8',
      });

      elements.push({
        id: `el_${now}_bento_hero_stat_lbl`,
        type: 'text',
        name: 'Hero Stat Label',
        x: originX + 48,
        y: originY + 348,
        width: 220,
        height: 24,
        zIndex: 3,
        content: 'Uptime SLA Ketersediaan Sistem',
        fontSize: 11,
        color: '#94a3b8',
      });

      // Hero CTA Button
      elements.push({
        id: `el_${now}_bento_hero_btn`,
        type: 'button',
        name: 'Hero CTA Button',
        x: originX + 28,
        y: originY + 400,
        width: heroW - 56,
        height: 48,
        zIndex: 2,
        content: 'Eksplorasi Ekosistem →',
        fill: '#6366f1',
        color: '#ffffff',
        borderRadius: 14,
        fontSize: 14,
        fontWeight: 'semibold',
        shadow: 'glow-indigo',
      });

      // Right Column
      const rightX = originX + heroW + gap;
      const rightW = totalW - heroW - gap;
      const topH = 225;
      const bottomH = totalH - topH - gap;

      // Card 2: Top Wide Card (Enterprise Security)
      elements.push({
        id: `el_${now}_bento_sec_bg`,
        type: 'card',
        name: 'Security Card',
        x: rightX,
        y: originY,
        width: rightW,
        height: topH,
        zIndex: 1,
        fill: 'linear-gradient(135deg, #021a12 0%, #0f172a 100%)',
        stroke: 'rgba(16, 185, 129, 0.4)',
        strokeWidth: 1.5,
        borderRadius: 24,
        shadow: 'xl',
      });

      elements.push({
        id: `el_${now}_bento_sec_badge`,
        type: 'badge-shape',
        name: 'Security Badge',
        x: rightX + 24,
        y: originY + 22,
        width: 140,
        height: 28,
        zIndex: 2,
        content: 'SOC-2 COMPLIANT',
        fill: 'rgba(16, 185, 129, 0.2)',
        stroke: '#34d399',
        color: '#6ee7b7',
        fontSize: 10,
        fontWeight: 'bold',
        borderRadius: 8,
      });

      elements.push({
        id: `el_${now}_bento_sec_title`,
        type: 'heading',
        name: 'Security Title',
        x: rightX + 24,
        y: originY + 62,
        width: rightW - 48,
        height: 40,
        zIndex: 2,
        content: 'Keamanan Tingkat Enterprise',
        fontSize: 20,
        fontWeight: 'bold',
        color: '#ffffff',
      });

      elements.push({
        id: `el_${now}_bento_sec_desc`,
        type: 'text',
        name: 'Security Description',
        x: rightX + 24,
        y: originY + 110,
        width: rightW - 48,
        height: 80,
        zIndex: 2,
        content: 'Enkripsi end-to-end 256-bit standar industri perbankan dengan audit trail real-time dan isolasi data terlindungi.',
        fontSize: 13,
        lineHeight: 1.5,
        color: '#94a3b8',
      });

      // Bottom Row: 2 Split Cards
      const subCardW = (rightW - gap) / 2;
      const bottomY = originY + topH + gap;

      // Card 3: Bottom Left (Live Sync / Collaboration)
      elements.push({
        id: `el_${now}_bento_collab_bg`,
        type: 'card',
        name: 'Collaboration Card',
        x: rightX,
        y: bottomY,
        width: subCardW,
        height: bottomH,
        zIndex: 1,
        fill: 'linear-gradient(135deg, #180512 0%, #0f172a 100%)',
        stroke: 'rgba(244, 63, 94, 0.35)',
        strokeWidth: 1.5,
        borderRadius: 24,
        shadow: 'lg',
      });

      elements.push({
        id: `el_${now}_bento_collab_badge`,
        type: 'badge-shape',
        name: 'Collab Badge',
        x: rightX + 20,
        y: bottomY + 20,
        width: 105,
        height: 26,
        zIndex: 2,
        content: '⚡ REAL-TIME',
        fill: 'rgba(244, 63, 94, 0.2)',
        stroke: '#fb7185',
        color: '#fecdd3',
        fontSize: 10,
        fontWeight: 'bold',
        borderRadius: 8,
      });

      elements.push({
        id: `el_${now}_bento_collab_title`,
        type: 'heading',
        name: 'Collab Title',
        x: rightX + 20,
        y: bottomY + 58,
        width: subCardW - 40,
        height: 35,
        zIndex: 2,
        content: 'Sinkronisasi Cepat',
        fontSize: 17,
        fontWeight: 'bold',
        color: '#ffffff',
      });

      elements.push({
        id: `el_${now}_bento_collab_desc`,
        type: 'text',
        name: 'Collab Desc',
        x: rightX + 20,
        y: bottomY + 100,
        width: subCardW - 40,
        height: 95,
        zIndex: 2,
        content: 'Kolaborasi multi-tim bebas konflik dengan latensi ultra rendah di bawah 30 milidetik.',
        fontSize: 12,
        lineHeight: 1.5,
        color: '#94a3b8',
      });

      // Card 4: Bottom Right (Productivity Boost Metric)
      const card4X = rightX + subCardW + gap;
      elements.push({
        id: `el_${now}_bento_metric_bg`,
        type: 'card',
        name: 'Metric Card',
        x: card4X,
        y: bottomY,
        width: subCardW,
        height: bottomH,
        zIndex: 1,
        fill: 'linear-gradient(135deg, #0e0b1f 0%, #0f172a 100%)',
        stroke: 'rgba(168, 85, 247, 0.35)',
        strokeWidth: 1.5,
        borderRadius: 24,
        shadow: 'lg',
      });

      elements.push({
        id: `el_${now}_bento_metric_num`,
        type: 'heading',
        name: 'Metric Number',
        x: card4X + 20,
        y: bottomY + 25,
        width: subCardW - 40,
        height: 48,
        zIndex: 2,
        content: '+140%',
        fontSize: 34,
        fontWeight: 'extrabold',
        color: '#c084fc',
      });

      elements.push({
        id: `el_${now}_bento_metric_title`,
        type: 'heading',
        name: 'Metric Title',
        x: card4X + 20,
        y: bottomY + 80,
        width: subCardW - 40,
        height: 28,
        zIndex: 2,
        content: 'Efisiensi Waktu Tim',
        fontSize: 15,
        fontWeight: 'bold',
        color: '#ffffff',
      });

      elements.push({
        id: `el_${now}_bento_metric_desc`,
        type: 'text',
        name: 'Metric Desc',
        x: card4X + 20,
        y: bottomY + 115,
        width: subCardW - 40,
        height: 80,
        zIndex: 2,
        content: 'Diukur berdasarkan hasil survei implementasi pada 1.500+ organisasi produktif.',
        fontSize: 12,
        lineHeight: 1.45,
        color: '#94a3b8',
      });

      return elements;
    },
  },

  {
    id: 'hero-header-cover',
    name: 'Cover Presentasi / Hero Header Modern',
    description: 'Header pembuka slide presentasi lengkap: eyebrow badge neon, headline besar, lead text, 2 tombol CTA, dan rating proof',
    icon: 'Sparkles',
    category: 'all',
    generateElements: (startX = 120, startY = 160) => {
      const now = Date.now();
      const elements: DesignElement[] = [];

      // 1. Eyebrow Badge Pill
      elements.push({
        id: `el_${now}_hero_badge`,
        type: 'badge-shape',
        name: 'Hero Eyebrow Pill',
        x: startX,
        y: startY,
        width: 220,
        height: 36,
        zIndex: 2,
        content: '✨ INOVASI DIGITAL 2026',
        fill: 'linear-gradient(135deg, rgba(99, 102, 241, 0.25) 0%, rgba(168, 85, 247, 0.25) 100%)',
        stroke: '#818cf8',
        strokeWidth: 1.5,
        color: '#c7d2fe',
        fontSize: 12,
        fontWeight: 'bold',
        letterSpacing: 1,
        borderRadius: 20,
      });

      // 2. Main Large Headline
      elements.push({
        id: `el_${now}_hero_title`,
        type: 'heading',
        name: 'Hero Display Title',
        x: startX,
        y: startY + 54,
        width: 880,
        height: 120,
        zIndex: 2,
        content: 'Membangun Solusi Masa Depan dengan Presisi & Kecepatan',
        fontSize: 46,
        fontWeight: 'extrabold',
        color: '#ffffff',
        lineHeight: 1.2,
        shadow: 'glow-indigo',
      });

      // 3. Lead Paragraph Subtitle
      elements.push({
        id: `el_${now}_hero_lead`,
        type: 'text',
        name: 'Hero Lead Text',
        x: startX,
        y: startY + 185,
        width: 780,
        height: 85,
        zIndex: 2,
        content: 'Platform terintegrasi yang memberdayakan tim desain dan rekayasa untuk berkolaborasi tanpa batas, mempercepat peluncuran produk, dan mencapai dampak maksimal.',
        fontSize: 18,
        lineHeight: 1.6,
        color: '#94a3b8',
      });

      // 4. Primary CTA Button (Gradient)
      elements.push({
        id: `el_${now}_hero_btn_primary`,
        type: 'button',
        name: 'Tombol Aksi Utama',
        x: startX,
        y: startY + 285,
        width: 210,
        height: 52,
        zIndex: 2,
        content: 'Mulai Sekarang Gratis →',
        fill: 'linear-gradient(135deg, #4f46e5 0%, #7c3aed 100%)',
        color: '#ffffff',
        fontSize: 15,
        fontWeight: 'bold',
        borderRadius: 14,
        shadow: 'glow-indigo',
      });

      // 5. Secondary CTA Button (Glassmorphic)
      elements.push({
        id: `el_${now}_hero_btn_sec`,
        type: 'button',
        name: 'Tombol Aksi Sekunder',
        x: startX + 226,
        y: startY + 285,
        width: 180,
        height: 52,
        zIndex: 2,
        content: 'Jadwalkan Demo',
        fill: 'rgba(255, 255, 255, 0.05)',
        stroke: 'rgba(255, 255, 255, 0.2)',
        strokeWidth: 1.5,
        color: '#e2e8f0',
        fontSize: 15,
        fontWeight: 'semibold',
        borderRadius: 14,
      });

      // 6. Social Proof / Trust Badge
      elements.push({
        id: `el_${now}_hero_proof_card`,
        type: 'card',
        name: 'Social Proof Card',
        x: startX,
        y: startY + 360,
        width: 440,
        height: 48,
        zIndex: 2,
        fill: 'rgba(15, 23, 42, 0.7)',
        stroke: 'rgba(255, 255, 255, 0.08)',
        borderRadius: 14,
        content: '⭐⭐⭐⭐⭐ 4.9/5 dari 2.500+ Tim Profesional Terkemuka',
        fontSize: 12,
        color: '#cbd5e1',
      });

      return elements;
    },
  },

  {
    id: 'cta-banner-final-slide',
    name: 'Banner Penutup & Panggilan Aksi (Final Slide CTA)',
    description: 'Tata letak penutup presentasi premium lengkap dengan ucapan terima kasih, pesan penutup, tombol aksi ganda, dan kartu kontak tim.',
    icon: 'Sparkles',
    category: 'all',
    generateElements: (startX = 160, startY = 130) => {
      const now = Date.now();
      const elements: DesignElement[] = [];
      const bannerW = 1600;
      const bannerH = 800;

      // Outer Container Card
      elements.push({
        id: `el_${now}_cta_bg`,
        type: 'card',
        name: 'Wadah Utama Penutup (CTA)',
        x: startX,
        y: startY,
        width: bannerW,
        height: bannerH,
        zIndex: 1,
        fill: '#0b1120',
        stroke: '#3b82f6',
        strokeWidth: 2,
        borderRadius: 32,
        shadow: '2xl',
      });

      // Accent Top Decorative Bar
      elements.push({
        id: `el_${now}_cta_bar`,
        type: 'card',
        name: 'Garis Aksen Atas',
        x: startX + 40,
        y: startY + 2,
        width: bannerW - 80,
        height: 6,
        zIndex: 2,
        fill: '#38bdf8',
        borderRadius: 9999,
      });

      // Eyebrow Pill Badge
      elements.push({
        id: `el_${now}_cta_badge`,
        type: 'badge-shape',
        name: 'Badge Sesi Tanya Jawab',
        x: startX + 60,
        y: startY + 60,
        width: 320,
        height: 36,
        zIndex: 2,
        content: '✨ TERIMA KASIH • SESI Q&A DIBUKA',
        fill: '#1e293b',
        stroke: '#38bdf8',
        color: '#7dd3fc',
        borderRadius: 9999,
        fontSize: 12,
        fontWeight: 'bold',
      });

      // Big Title / Headline
      elements.push({
        id: `el_${now}_cta_title`,
        type: 'heading',
        name: 'Judul Utama Penutup',
        x: startX + 60,
        y: startY + 116,
        width: bannerW - 120,
        height: 90,
        zIndex: 2,
        content: 'Mari Bangun Masa Depan Digital Bersama Kami',
        fontSize: 46,
        fontWeight: 'extrabold',
        color: '#ffffff',
      });

      // Subheading / Lead Paragraph
      elements.push({
        id: `el_${now}_cta_desc`,
        type: 'text',
        name: 'Pesan Deskripsi Penutup',
        x: startX + 60,
        y: startY + 215,
        width: 1200,
        height: 70,
        zIndex: 2,
        content:
          'Kami siap mewujudkan konsep produk digital Anda menjadi kenyataan yang berdampak tinggi. Diskusikan kebutuhan bisnis Anda atau jadwalkan sesi konsultasi teknologi hari ini.',
        fontSize: 20,
        lineHeight: 1.6,
        color: '#94a3b8',
      });

      // Action Button 1: Primary CTA
      elements.push({
        id: `el_${now}_cta_btn_primary`,
        type: 'button',
        name: 'Tombol Aksi Utama (Konsultasi)',
        x: startX + 60,
        y: startY + 310,
        width: 280,
        height: 56,
        zIndex: 2,
        content: 'Jadwalkan Konsultasi Gratis →',
        fill: '#2563eb',
        color: '#ffffff',
        borderRadius: 14,
        fontSize: 15,
        fontWeight: 'bold',
        shadow: 'lg',
      });

      // Action Button 2: Secondary / Pitch Deck
      elements.push({
        id: `el_${now}_cta_btn_secondary`,
        type: 'button',
        name: 'Tombol Aksi Kedua (Pitch Deck)',
        x: startX + 360,
        y: startY + 310,
        width: 250,
        height: 56,
        zIndex: 2,
        content: 'Unduh Pitch Deck (PDF)',
        fill: 'rgba(255, 255, 255, 0.06)',
        stroke: 'rgba(255, 255, 255, 0.2)',
        color: '#f1f5f9',
        borderRadius: 14,
        fontSize: 15,
        fontWeight: 'semibold',
      });

      // Contact Info Cards (3 Columns)
      const contactCards = [
        {
          label: 'SUREL BISNIS',
          val: 'halo@designflow.id',
          sub: 'Waktu respon < 24 jam',
          accent: '#38bdf8',
        },
        {
          label: 'TELEPON & WHATSAPP',
          val: '+62 812-3456-7890',
          sub: 'Senin - Jumat (09:00 - 18:00 WIB)',
          accent: '#34d399',
        },
        {
          label: 'KANTOR & SITUS WEB',
          val: 'www.designflow.id',
          sub: 'SCBD Lot 28, Senayan, Jakarta Selatan',
          accent: '#818cf8',
        },
      ];

      const cardW = 460;
      const cardGap = 50;
      const contactStartY = startY + 410;

      contactCards.forEach((c, idx) => {
        const cX = startX + 60 + idx * (cardW + cardGap);

        // Card Container
        elements.push({
          id: `el_${now}_contact_box_${idx}`,
          type: 'card',
          name: `Kartu Kontak ${c.label}`,
          x: cX,
          y: contactStartY,
          width: cardW,
          height: 180,
          zIndex: 2,
          fill: '#0f172a',
          stroke: 'rgba(255, 255, 255, 0.08)',
          strokeWidth: 1,
          borderRadius: 20,
        });

        // Eyebrow Label
        elements.push({
          id: `el_${now}_contact_lbl_${idx}`,
          type: 'badge-shape',
          name: `Label Kontak ${idx + 1}`,
          x: cX + 24,
          y: contactStartY + 24,
          width: 170,
          height: 26,
          zIndex: 3,
          content: c.label,
          fill: 'rgba(255, 255, 255, 0.05)',
          stroke: c.accent,
          color: c.accent,
          fontSize: 10,
          fontWeight: 'extrabold',
          borderRadius: 6,
        });

        // Main Contact Value
        elements.push({
          id: `el_${now}_contact_val_${idx}`,
          type: 'heading',
          name: `Isi Kontak ${idx + 1}`,
          x: cX + 24,
          y: contactStartY + 62,
          width: cardW - 48,
          height: 38,
          zIndex: 3,
          content: c.val,
          fontSize: 20,
          fontWeight: 'bold',
          color: '#ffffff',
        });

        // Subtitle / Note
        elements.push({
          id: `el_${now}_contact_sub_${idx}`,
          type: 'text',
          name: `Keterangan Kontak ${idx + 1}`,
          x: cX + 24,
          y: contactStartY + 110,
          width: cardW - 48,
          height: 44,
          zIndex: 3,
          content: c.sub,
          fontSize: 13,
          lineHeight: 1.4,
          color: '#94a3b8',
        });
      });

      return elements;
    },
  },
];
