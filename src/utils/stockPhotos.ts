export interface StockPhoto {
  id: string;
  category: 'business' | 'tech' | 'finance' | 'minimal' | 'nature';
  title: string;
  url: string;
  thumb: string;
  author: string;
}

export const STOCK_CATEGORIES: Array<{ id: string; label: string }> = [
  { id: 'all', label: 'Semua' },
  { id: 'business', label: 'Bisnis & Tim' },
  { id: 'tech', label: 'Teknologi & AI' },
  { id: 'finance', label: 'Finansial & Kota' },
  { id: 'minimal', label: 'Abstrak & Tekstur' },
];

export const CURATED_STOCK_PHOTOS: StockPhoto[] = [
  // Business & Meeting
  {
    id: 'biz_meeting_1',
    category: 'business',
    title: 'Modern Conference Meeting',
    url: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=300&q=70',
    author: 'Unsplash Business',
  },
  {
    id: 'biz_handshake_2',
    category: 'business',
    title: 'Partnership Handshake',
    url: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?w=300&q=70',
    author: 'Unsplash Partnership',
  },
  {
    id: 'biz_presentation_3',
    category: 'business',
    title: 'Keynote Stage Presentation',
    url: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1475721027785-f74eccf877e2?w=300&q=70',
    author: 'Unsplash Stage',
  },
  {
    id: 'biz_office_4',
    category: 'business',
    title: 'Open Creative Workspace',
    url: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1497366216548-37526070297c?w=300&q=70',
    author: 'Unsplash Workspace',
  },

  // Tech & AI
  {
    id: 'tech_datacenter_1',
    category: 'tech',
    title: 'Cloud Datacenter Server Rack',
    url: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1558494949-ef010cbdcc31?w=300&q=70',
    author: 'Unsplash Server',
  },
  {
    id: 'tech_code_2',
    category: 'tech',
    title: 'Software Development IDE Code',
    url: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=300&q=70',
    author: 'Unsplash Code',
  },
  {
    id: 'tech_ai_chip_3',
    category: 'tech',
    title: 'Semiconductor Microchip Processor',
    url: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1518770660439-4636190af475?w=300&q=70',
    author: 'Unsplash Hardware',
  },
  {
    id: 'tech_mobile_4',
    category: 'tech',
    title: 'Digital UI Application Mockup',
    url: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?w=300&q=70',
    author: 'Unsplash Mobile',
  },

  // Finance & Architecture
  {
    id: 'fin_growth_1',
    category: 'finance',
    title: 'Financial Chart & Market Growth',
    url: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?w=300&q=70',
    author: 'Unsplash Trading',
  },
  {
    id: 'fin_skyscraper_2',
    category: 'finance',
    title: 'Metropolitan Financial District',
    url: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=300&q=70',
    author: 'Unsplash Skyline',
  },
  {
    id: 'fin_analytics_3',
    category: 'finance',
    title: 'Data Science & Metrics Dashboard',
    url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=300&q=70',
    author: 'Unsplash Analytics',
  },

  // Minimalist & Texture
  {
    id: 'min_mesh_1',
    category: 'minimal',
    title: 'Cyber 3D Fluid Silk Waves',
    url: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=300&q=70',
    author: 'Unsplash Abstract',
  },
  {
    id: 'min_dark_geo_2',
    category: 'minimal',
    title: 'Dark Minimalist Monolith',
    url: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1550684848-fac1c5b4e853?w=300&q=70',
    author: 'Unsplash Geometry',
  },
  {
    id: 'min_gradient_3',
    category: 'minimal',
    title: 'Vibrant Mesh Aura Gradient',
    url: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=1600&q=80',
    thumb: 'https://images.unsplash.com/photo-1579546929518-9e396f3cc809?w=300&q=70',
    author: 'Unsplash Gradient',
  },
];
