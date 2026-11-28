/**
 * ============================================================================
 * DATA PORTOFOLIO TERPUSAT (MUDAH DIUBAH OLEH PEMULA)
 * Semua konten teks, proyek, pengalaman, pendidikan, keahlian, dan kontak
 * diambil langsung dari dokumen Markdown profil Mochammad Faizal Fajar Murdani.
 * ============================================================================
 */

export interface ProjectItem {
  id: string;
  title: string;
  role: string;
  period: string;
  category: string;
  techStack: string[];
  summary: string;
  highlights: {
    label: string;
    detail: string;
  }[];
  liveDemoUrl: string;
  repoUrl: string;
  sampleUnits: {
    id: string;
    name: string;
    type: 'SUV' | 'Sedan' | 'Hatchback';
    year: number;
    transmission: string;
    price: string;
    specs: string;
  }[];
}

export interface ExperienceItem {
  role: string;
  company: string;
  location: string;
  period: string;
  type: string;
  responsibilities: {
    title: string;
    description: string;
  }[];
}

export interface EducationItem {
  institution: string;
  degree: string;
  location: string;
  period: string;
  focusLabel: string;
  topics: string[];
}

export interface SkillCategory {
  id: 'analysis' | 'frontend' | 'support' | 'soft';
  index: string;
  title: string;
  subtitle: string;
  items: string[];
}

export const PROFILE_DATA = {
  name: 'Mochammad Faizal Fajar Murdani',
  shortName: 'Faizal Murdani',
  role: 'Aspiring System Analyst & Frontend Web Developer',
  tagline:
    'Menjembatani kebutuhan bisnis dan pengguna menjadi solusi sistem digital yang fungsional dan intuitif.',
  location: 'Semarang, Jawa Tengah, Indonesia',
  availability: 'Terbuka untuk peluang magang & kolaborasi proyek',
  contact: {
    phone: '08123456789',
    email: 'Faizal@gmail.com',
    linkedin: 'https://linkedin.com',
    github: 'https://github.com',
    portfolio: 'https://faizalmurdani.dev',
  },
};

export const ABOUT_DATA = {
  paragraphs: [
    'Mahasiswa aktif S1 Sistem Informasi di Universitas Dian Nuswantoro (UDINUS), lulusan SMKN 1 Wirosari dari jurusan Teknik Komputer dan Jaringan (TKJ) dengan fokus kuat pada System Analysis, Instalasi Jaringan, dan Pengembangan Perangkat Lunak.',
    'Memiliki fondasi teknis dalam pemeliharaan sistem perangkat keras (troubleshooting) serta pengalaman langsung dalam membangun antarmuka website komersial (Frontend). Saya berfokus pada analisis kebutuhan pengguna (user-centric) untuk merancang alur sistem yang efisien, terstruktur, dan berdampak langsung pada tujuan bisnis.',
  ],
  pillars: [
    {
      index: '01',
      title: 'Analisis Sistem & Alur Bisnis',
      description:
        'Mengumpulkan kebutuhan pengguna secara terstruktur untuk menerjemahkan tujuan bisnis menjadi alur sistem yang logis dan efisien.',
    },
    {
      index: '02',
      title: 'Antarmuka Frontend Komersial',
      description:
        'Merancang dan membangun antarmuka web modern yang responsif, mudah dinavigasi, serta berfokus pada kenyamanan interaksi pengguna.',
    },
    {
      index: '03',
      title: 'Fondasi Hardware & Jaringan',
      description:
        'Berpengalaman langsung menangani instalasi jaringan, diagnosa perangkat keras, serta pengujian kelayakan sistem (QA).',
    },
  ],
};

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: 'showroom-mobil',
    title: 'Website Katalog & Showroom Mobil',
    role: 'Frontend Developer & System UI Planner',
    period: '2025 — Proyek Komersial',
    category: 'Web Development / Commercial UI',
    techStack: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI'],
    summary:
      'Merancang dan membangun platform katalog digital untuk showroom mobil guna meningkatkan daya tarik visual dan mempermudah proses pencarian unit kendaraan bagi calon pembeli.',
    highlights: [
      {
        label: 'Analisis Alur & Struktur',
        detail:
          'Menganalisis kebutuhan bisnis dan perilaku navigasi pelanggan untuk menyusun arsitektur katalog serta kategorisasi kendaraan yang intuitif.',
      },
      {
        label: 'Pengembangan Antarmuka (UI)',
        detail:
          'Membangun tampilan frontend yang responsif dan modern untuk meningkatkan engagement serta mendukung konversi penjualan digital.',
      },
      {
        label: 'Optimasi Pengalaman Pengguna (UX)',
        detail:
          'Merancang tata letak fitur filter dan perbandingan spesifikasi kendaraan agar calon pembeli dapat mengambil keputusan dengan cepat.',
      },
    ],
    liveDemoUrl: '#preview-showroom',
    repoUrl: 'https://github.com',
    sampleUnits: [
      {
        id: 'unit-1',
        name: 'Horizon X-Trail Touring',
        type: 'SUV',
        year: 2024,
        transmission: 'CVT Automatic',
        price: 'Rp 465.000.000',
        specs: '1.5L Turbo · 7 Penumpang · Panoramic Sunroof',
      },
      {
        id: 'unit-2',
        name: 'Civic Elegance RS',
        type: 'Sedan',
        year: 2023,
        transmission: 'Automatic',
        price: 'Rp 512.000.000',
        specs: '1.5L VTEC · Sport Mode · Honda Sensing',
      },
      {
        id: 'unit-3',
        name: 'Urban City RS Hatch',
        type: 'Hatchback',
        year: 2024,
        transmission: 'CVT',
        price: 'Rp 342.000.000',
        specs: '1.5L i-VTEC · Apple CarPlay · 6 Airbags',
      },
      {
        id: 'unit-4',
        name: 'Fortress Prestige 4x2',
        type: 'SUV',
        year: 2023,
        transmission: '6-Speed AT',
        price: 'Rp 558.000.000',
        specs: '2.4L Diesel · 360 Camera · Power Tailgate',
      },
    ],
  },
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    role: 'Teknisi Komputer (Magang)',
    company: 'OKTA COMPUTER',
    location: 'Semarang, Jawa Tengah',
    period: 'Juli – November',
    type: 'Internship (4 Bulan)',
    responsibilities: [
      {
        title: 'Diagnosa & Perbaikan Sistem',
        description:
          'Mendiagnosis serta menyelesaikan berbagai permasalahan teknis perangkat keras (hardware) dan perangkat lunak (software), mulai dari pemeliharaan rutin hingga perbaikan tingkat lanjut (heavy maintenance).',
      },
      {
        title: 'Konsultasi Teknis Pelanggan',
        description:
          'Memberikan layanan konsultasi langsung (customer service) untuk memetakan keluhan sistem dari pengguna dan merekomendasikan solusi perbaikan yang efisien.',
      },
      {
        title: 'Quality Assurance (QA)',
        description:
          'Melakukan pengujian sistem secara menyeluruh untuk memastikan performa optimal perangkat sebelum diserahkan kembali kepada pelanggan.',
      },
    ],
  },
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    institution: 'Universitas Dian Nuswantoro (UDINUS)',
    degree: 'S1 Sistem Informasi',
    location: 'Semarang, Jawa Tengah',
    period: '2026 – Sekarang',
    focusLabel: 'Fokus & Mata Kuliah Relevan',
    topics: [
      'Analisis & Perancangan Sistem Informasi',
      'Basis Data',
      'Rekayasa Perangkat Lunak',
      'Interaksi Manusia dan Komputer',
    ],
  },
  {
    institution: 'SMKN 1 Wirosari',
    degree: 'Teknik Komputer dan Jaringan (TKJ)',
    location: 'Jawa Tengah, Indonesia',
    period: 'Lulusan SMK',
    focusLabel: 'Kompetensi Inti',
    topics: [
      'Instalasi & Konfigurasi Jaringan',
      'Pemeliharaan & Troubleshooting Hardware',
      'Diagnostik Sistem Operasi & Perangkat',
    ],
  },
];

export const SKILLS_DATA: SkillCategory[] = [
  {
    id: 'analysis',
    index: '01',
    title: 'System Analysis & Design',
    subtitle: 'Merancang alur sistem berbasis kebutuhan pengguna & bisnis',
    items: [
      'Requirement Gathering',
      'User-Centric System Design',
      'System Troubleshooting & Diagnostics',
      'Wireframing & Prototyping',
    ],
  },
  {
    id: 'frontend',
    index: '02',
    title: 'Frontend Web Development',
    subtitle: 'Membangun antarmuka web modern, cepat, dan responsif',
    items: [
      'HTML5 & Semantic Markup',
      'CSS3 & Responsive Web Design',
      'JavaScript (ES6+)',
      'React & Tailwind CSS',
    ],
  },
  {
    id: 'support',
    index: '03',
    title: 'IT Support & Hardware',
    subtitle: 'Pemeliharaan infrastruktur fisik & jaminan kualitas perangkat',
    items: [
      'Hardware & Software Maintenance',
      'Technical Customer Support',
      'System Testing & Quality Control',
    ],
  },
  {
    id: 'soft',
    index: '04',
    title: 'Soft Skills',
    subtitle: 'Komunikasi teknis dan pendekatan pemecahan masalah',
    items: [
      'Analytical Thinking',
      'Structured Problem Solving',
      'Technical Communication',
      'Attention to Detail',
    ],
  },
];

export const NAV_LINKS = [
  { label: 'About', href: '#about' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Skills', href: '#skills' },
];
