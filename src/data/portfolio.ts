export type Lang = "en" | "id";

export type PropertyColor =
  | "brown"
  | "lightblue"
  | "pink"
  | "orange"
  | "red"
  | "yellow"
  | "green"
  | "darkblue"
  | "railroad"
  | "utility";

export interface LocalizedText {
  en: string;
  id: string;
}

export interface WorkExperience {
  id: string;
  deedCode: string;
  color: PropertyColor;
  period: string;
  active?: boolean;
  role: LocalizedText;
  org: string;
  location: string;
  deedValue: string;
  summary: LocalizedText;
  bullets: { en: string[]; id: string[] };
  tags: string[];
}

export interface EducationItem {
  id: string;
  deedCode: string;
  color: PropertyColor;
  period: string;
  institution: string;
  location: string;
  degree: LocalizedText;
  active?: boolean;
}

export interface OrgExperience {
  id: string;
  deedCode: string;
  category: "himsi" | "other";
  color: PropertyColor;
  period: string;
  active?: boolean;
  role: LocalizedText;
  org: string;
  location: string;
  deedValue: string;
  bullets: { en: string[]; id: string[] };
}

export interface ProjectVisualShowcaseItem {
  id: string;
  badge: string;
  title: LocalizedText;
  caption: LocalizedText;
  image: string;
}

export interface ProjectCompetencyItem {
  name: string;
  atGraduation: number;
  atWork: number;
}

export interface ProjectLearningMethodItem {
  name: string;
  score: number;
}

export interface PropertyProject {
  id: string;
  deedNumber: string;
  color: PropertyColor;
  category: "data" | "outreach" | "leadership";
  badge: LocalizedText;
  status: LocalizedText;
  metricChip: string;
  deedPrice: string;
  rentValue: string;
  title: LocalizedText;
  org: string;
  period: string;
  summary: LocalizedText;
  featuredCallout?: {
    badge: string;
    headline: string;
    detail: string;
  };
  backgroundProject?: LocalizedText;
  keyParameters?: { label: string; value: string }[];
  questInfo?: {
    projectTitle: string;
    role?: string;
    institution?: string;
    scopeCoverage?: string;
    verifiedData?: string;
    platformTools: string;
    datasetSourceName?: string;
    kaggleUrl?: string;
    pptUrl?: string;
    pptLabel?: string;
    pptTitle?: string;
  };
  skillsTechnologies?: string[];
  keyBusinessInsights?: { title: string; detail: string }[];
  cohortOutcomes?: {
    label: string;
    count: string;
    pct: number;
    accentColor: string;
    summary: string;
  }[];
  segmentDeepDives?: {
    badge: string;
    title: string;
    headlineMetric: string;
    bullets: string[];
    takeaway: string;
  }[];
  strategicRecommendations?: {
    priority: string;
    title: string;
    action: string;
  }[];
  competencyEvaluation?: {
    learningOverall: string;
    learningMethods: ProjectLearningMethodItem[];
    graduationAvg: string;
    workAvg: string;
    competencies: ProjectCompetencyItem[];
  };
  tools?: string[];
  datasetStats?: { value: string; label: LocalizedText }[];
  dashboardUrl?: string;
  dashboardLabel?: string;
  datasetUrl?: string;
  previewImage?: string;
  gallery?: ProjectVisualShowcaseItem[];
  highlights: { en: string[]; id: string[] };
  tags: string[];
  visualType: "dashboard" | "outreach" | "percussion" | "community";
}

export interface HardSkill {
  name: string;
  category: "analytics" | "database" | "design" | "office";
  iconKey:
    | "office"
    | "canva"
    | "capcut"
    | "inkscape"
    | "mysql"
    | "drawio"
    | "uml"
    | "knime"
    | "looker"
    | "tableau";
  note: LocalizedText;
}

export interface SoftSkill {
  name: LocalizedText;
  description: LocalizedText;
}

export interface ChanceCardItem {
  id: string;
  deck: "chance" | "chest";
  year: string;
  category: LocalizedText;
  title: LocalizedText;
  issuer: LocalizedText;
  detail: LocalizedText;
  badgeText: string;
}

export interface CertificationItem {
  id: string;
  code: string;
  year: string;
  color: PropertyColor;
  category: LocalizedText;
  title: LocalizedText;
  issuer: LocalizedText;
  description: LocalizedText;
  credentialId: string;
  image?: string;
}

export interface BoardSquare {
  id: number;
  label: LocalizedText;
  sublabel: string;
  color: PropertyColor | "go" | "chance" | "chest" | "parking";
  targetSection: string;
  fact: LocalizedText;
}

export const PROFILE = {
  name: "Muhamad Bayu Khayatullah",
  shortName: "BAYU",
  monopolyTitle: "BAYU TYCOON",
  role: {
    en: "Information Systems · Data Analyst",
    id: "Sistem Informasi · Analis Data",
  },
  location: "South Tangerang / Jakarta, ID",
  email: "mbayuk0108@gmail.com",
  phone: "089636394107",
  whatsappUrl: "https://wa.me/6289636394107",
  linkedinUrl: "https://www.linkedin.com/in/muhamad-bayu-khayatullah",
  instagramUrl:
    "https://www.instagram.com/mhdbayyy?hvrq=MXdnZjl3b2dkeG1iZA%3D%3D&utm_source=qr",
  bio: {
    en: [
      "A Data Specialist with experience at Career Center UIN Jakarta managing institutional data using tools such as KNIME Analytics, Looker Studio, Tableau, MySQL, and Microsoft Office—covering data extraction, cleaning, cross-validation (Pustipanda & PDDIKTI), and real-time visualization.",
      "With strong analytical and problem-solving abilities, I turn raw datasets into clean, accurate insights and final evaluation reports that support operational and strategic decision-making.",
    ],
    id: [
      "Berpengalaman sebagai Staff Data Specialist di Career Center UIN Jakarta dalam mengelola siklus data menggunakan KNIME Analytics, Looker Studio, Tableau, MySQL, dan Microsoft Office—mulai dari ekstraksi, pembersihan, validasi silang (Pustipanda & PDDIKTI), hingga visualisasi real-time.",
      "Dengan kemampuan analisis dan pemecahan masalah yang kuat, saya terbiasa mengolah data mentah menjadi insight akurat dan laporan evaluasi akhir untuk mendukung pengambilan keputusan.",
    ],
  },
  educationSummary: {
    en: "I am an undergraduate Information Systems student at UIN Syarif Hidayatullah Jakarta with a strong interest in data management, administration, and networking. Through organizational leadership at HIMSI UIN Jakarta and team projects, I continue sharpening teamwork, critical thinking, communication, and time management.",
    id: "Mahasiswa S1 Sistem Informasi di UIN Syarif Hidayatullah Jakarta dengan minat kuat pada manajemen data, administrasi, dan networking. Melalui peran aktif di HIMSI UIN Jakarta serta berbagai proyek tim, saya terus mengasah kerja sama tim, berpikir kritis, komunikasi, dan manajemen waktu.",
  },
  metrics: [
    {
      value: "650+ / WK",
      label: {
        en: "Targeted WhatsApp Blasts",
        id: "Pesan WhatsApp / Minggu",
      },
    },
    {
      value: "Rp 2.45M",
      label: {
        en: "Milad Funds Raised (4 Wks)",
        id: "Dana Milad Terkumpul (4 Mgg)",
      },
    },
    {
      value: "8 ROLES",
      label: {
        en: "Work & Org Leadership",
        id: "Pengalaman Kerja & Org",
      },
    },
  ],
};

export const HERO_MENU_ITEMS = [
  {
    id: "projects",
    href: "#projects",
    label: {
      en: "Property Portfolio",
      id: "Portofolio Properti",
    },
    tag: { en: "PROPERTIES", id: "PROPERTI" },
    preview: {
      en: "Inspect data & BI projects: Chocolate Sales Analysis (Tableau) and FITK UIN Jakarta Tracer Study 2026 (Looker Studio).",
      id: "Lihat studi kasus proyek data & BI: Analisis Penjualan Cokelat (Tableau) dan Tracer Study FITK UIN Jakarta 2026 (Looker Studio).",
    },
  },
  {
    id: "deeds",
    href: "#deeds",
    label: {
      en: "Experience",
      id: "Pengalaman",
    },
    tag: { en: "EXPERIENCE", id: "PENGALAMAN" },
    preview: {
      en: "Review Career Center UIN Jakarta data specialist work, 2 core organizational & 6 volunteer roles, education, and 10+ analytics tools.",
      id: "Telusuri pengalaman Staff Data Specialist Career Center UIN Jakarta, 2 peran organisasi & 6 volunteer, pendidikan & toolkit.",
    },
  },
  {
    id: "about",
    href: "#about",
    label: {
      en: "Player Bank & Biography",
      id: "Profil Pemain & Biografi",
    },
    tag: { en: "PASSBOOK", id: "PROFIL" },
    preview: {
      en: "Read Bayu's academic profile at UIN Syarif Hidayatullah Jakarta, core interests, and key performance metrics.",
      id: "Baca profil akademik Bayu di UIN Syarif Hidayatullah Jakarta, minat utama, serta ringkasan pencapaian.",
    },
  },
  {
    id: "contact",
    href: "#contact",
    label: {
      en: "Pass GO & Connect",
      id: "Lewati GO & Hubungi Saya",
    },
    tag: { en: "CONNECT", id: "KONTAK" },
    preview: {
      en: "Connect via Email, WhatsApp (089636394107), LinkedIn, Instagram, or send a direct message.",
      id: "Terhubung lewat Email, WhatsApp (089636394107), LinkedIn, Instagram, atau kirim pesan langsung.",
    },
  },
];

export const WORK_EXPERIENCE: WorkExperience[] = [
  {
    id: "career-center-uin",
    deedCode: "DEED #01 · BOARDWALK",
    color: "darkblue",
    period: "Nov 2025 – Jul 2026",
    active: true,
    role: {
      en: "Staff Data Specialist",
      id: "Staff Data Specialist",
    },
    org: "Career Center UIN Jakarta",
    location:
      "Jl. Kertamukti, Pisangan, Kec. Ciputat Tim., Kota Tangerang Selatan, Banten 15419",
    deedValue: "$400M IMPACT",
    summary: {
      en: "Managed end-to-end Tracer Study data operations: Google Forms ETL, Pustipanda–PDDIKTI cross-validation, real-time dashboards, >650/week WhatsApp outreach, and final evaluation reporting.",
      id: "Mengelola operasional data Tracer Study secara menyeluruh: ETL Google Forms, rekonsiliasi Pustipanda–PDDIKTI, dashboard real-time, outreach WhatsApp >650 pesan/minggu, hingga laporan evaluasi akhir.",
    },
    bullets: {
      en: [
        "Performed data extraction, cleaning, and transformation on raw data (Google Forms) to standardize formats and eliminate anomalies or duplicates.",
        "Ensured data accuracy through reconciliation (cross-validation) between the internal database (Pustipanda) and the ministry's external database (PDDIKTI).",
        "Developed data visualization dashboards to consolidate data collection progress and track active data in real-time.",
        "Optimized data collection response rates by executing large-scale, targeted WhatsApp blasts (>650 messages/week).",
        "Analyzed and aggregated all data to compile the final tracer study evaluation report.",
      ],
      id: [
        "Melakukan ekstraksi, pembersihan, dan transformasi data mentah (Google Forms) untuk menstandarkan format serta menghilangkan anomali dan duplikasi.",
        "Menjamin akurasi data melalui rekonsiliasi (validasi silang) antara basis data internal (Pustipanda) dan basis data eksternal kementerian (PDDIKTI).",
        "Mengembangkan dashboard visualisasi data untuk mengonsolidasikan progres pengumpulan data dan memantau data aktif secara real-time.",
        "Mengoptimalkan tingkat respons pengumpulan data melalui pengiriman WhatsApp blast tertarget berskala besar (>650 pesan/minggu).",
        "Menganalisis dan mengagregasi seluruh data untuk menyusun laporan evaluasi akhir tracer study.",
      ],
    },
    tags: [
      "#DataCleaning",
      "#PDDIKTIReconciliation",
      "#RealTimeDashboard",
      "#WhatsAppOutreach",
      "#TracerStudy",
    ],
  },
];

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "uin-jakarta",
    deedCode: "RAILROAD #01",
    color: "railroad",
    period: "Aug 2024 – Aug 2027 (Expected)",
    active: true,
    institution: "Universitas Islam Negeri Syarif Hidayatullah Jakarta",
    location: "Jakarta, Indonesia",
    degree: {
      en: "Undergraduate Information Systems",
      id: "S1 Sistem Informasi",
    },
  },
  {
    id: "sman-8",
    deedCode: "RAILROAD #02",
    color: "railroad",
    period: "Graduated May 2023",
    institution: "Senior High School 08 South Tangerang",
    location: "South Tangerang, Indonesia",
    degree: {
      en: "Senior High School (SMA)",
      id: "Sekolah Menengah Atas",
    },
  },
  {
    id: "smpn-2",
    deedCode: "RAILROAD #03",
    color: "railroad",
    period: "Graduated Jun 2020",
    institution: "Junior High School 02 South Tangerang",
    location: "South Tangerang, Indonesia",
    degree: {
      en: "Junior High School (SMP)",
      id: "Sekolah Menengah Pertama",
    },
  },
  {
    id: "sdn-01",
    deedCode: "RAILROAD #04",
    color: "railroad",
    period: "Graduated Jun 2017",
    institution: "Public Elementary School 01 Cireundeu",
    location: "South Tangerang, Indonesia",
    degree: {
      en: "Elementary School (SD)",
      id: "Sekolah Dasar",
    },
  },
];

export const ORG_EXPERIENCE: OrgExperience[] = [
  {
    id: "himsi-spiritual",
    deedCode: "DEED #02 · GREEN",
    category: "himsi",
    color: "green",
    period: "Jul 2026 - Present",
    active: true,
    role: {
      en: "Head of Spiritual Division",
      id: "Ketua Divisi Kerohanian",
    },
    org: "Himpunan Sistem Informasi (HIMSI) UIN Jakarta",
    location: "Jakarta",
    deedValue: "$320M",
    bullets: {
      en: [
        'Coordinated two work programs to foster spiritual values and noble character among Information Systems students through initiatives such as "One Mission One Sadaqah," donation, and the creation of content promoting goodness (including "One Week, One Ayat" and viral acts of kindness), alongside achievements beyond the core programs specifically the "Ramadan Series" and "Himsi Peduli" that encouraged the entire Information Systems student body to participate in acts of kindness.',
      ],
      id: [
        'Mengkoordinasikan dua program kerja untuk menumbuhkan nilai spiritual dan akhlak mulia mahasiswa Sistem Informasi melalui inisiatif seperti "One Mission One Sadaqah", donasi, dan pembuatan konten kebaikan ("One Week, One Ayat" & aksi kebaikan), serta pencapaian di luar proker yaitu "Ramadan Series" dan "Himsi Peduli" yang mendorong partisipasi seluruh mahasiswa Sistem Informasi dalam aksi kebaikan.',
      ],
    },
  },
  {
    id: "himsi-internal",
    deedCode: "DEED #03 · RED",
    category: "himsi",
    color: "red",
    period: "Jul 2025 - May 2026",
    role: {
      en: "Staff Biro Internal",
      id: "Staff Biro Internal",
    },
    org: "Himpunan Sistem Informasi (HIMSI) UIN Jakarta",
    location: "Jakarta",
    deedValue: "$260M",
    bullets: {
      en: [
        'Managed the internal program "HIMSI PERCUSSION", covering planning, speaker selection and coordination, training implementation, material delivery, and effectiveness evaluation using pre-test and post-test methods.',
      ],
      id: [
        'Mengelola program internal "HIMSI PERCUSSION" mencakup perencanaan, seleksi dan koordinasi pembicara, pelaksanaan pelatihan, penyampaian materi, serta evaluasi efektivitas materi menggunakan metode pre-test dan post-test.',
      ],
    },
  },
];

export const VOLUNTEER_EXPERIENCE: OrgExperience[] = [
  {
    id: "meetup-16",
    deedCode: "DEED #04 · ORANGE",
    category: "himsi",
    color: "orange",
    period: "Oct 2025 - Nov 2025",
    role: {
      en: "Mentor — Meet UP 16.0",
      id: "Mentor — Meet UP 16.0",
    },
    org: "HIMSI UIN Jakarta",
    location: "Cisarua, Bogor, Indonesia",
    deedValue: "$200M",
    bullets: {
      en: [
        "Guided new Information Systems students to familiarize them with the internal environment of the study program.",
        "Supporting and facilitating students throughout the entire series of activities, from the beginning to the end of the study program's internal orientation event.",
      ],
      id: [
        "Membimbing mahasiswa baru Sistem Informasi agar mengenal lingkungan internal program studi.",
        "Mendampingi dan memfasilitasi mahasiswa sepanjang seluruh rangkaian kegiatan, dari awal hingga akhir acara orientasi internal program studi.",
      ],
    },
  },
  {
    id: "milad-himsi",
    deedCode: "DEED #05 · YELLOW",
    category: "himsi",
    color: "yellow",
    period: "Oct 2025",
    role: {
      en: "Funding Staff — Milad HIMSI 2025",
      id: "Staff Dana Usaha — Milad HIMSI 2025",
    },
    org: "HIMSI UIN Jakarta",
    location: "Jakarta",
    deedValue: "Rp 2.45M",
    bullets: {
      en: [
        'Marketed "Kriuk" snack products within the Faculty of Science and Technology for four weeks.',
        "Generated funds of Rp. 2,450,000,- in 4 weeks.",
      ],
      id: [
        'Memasarkan produk camilan "Kriuk" di lingkungan Fakultas Sains dan Teknologi selama empat minggu.',
        "Berhasil menghimpun dana sebesar Rp 2.450.000,- dalam 4 minggu.",
      ],
    },
  },
  {
    id: "networking-himsi",
    deedCode: "DEED #06 · PINK",
    category: "himsi",
    color: "pink",
    period: "Sep 2025",
    role: {
      en: "Staff of Public Relations — Networking 2025",
      id: "Staff Humas — Networking HIMSI 2025",
    },
    org: "HIMSI UIN Jakarta",
    location: "South Tangerang",
    deedValue: "60+ MEMBERS",
    bullets: {
      en: [
        "Sent registration announcements to each of the more than 60 HIMSI members.",
      ],
      id: [
        "Mengirimkan pengumuman pendaftaran secara personal kepada lebih dari 60 anggota HIMSI.",
      ],
    },
  },
  {
    id: "ramadhan-himsi",
    deedCode: "DEED #07 · LIGHT BLUE",
    category: "himsi",
    color: "lightblue",
    period: "Mar 2025",
    role: {
      en: "Staff of Public Relations — Ramadhan Series 2025",
      id: "Staff Humas — Ramadhan Series 2025",
    },
    org: "HIMSI UIN Jakarta",
    location: "Jakarta",
    deedValue: "50+ STUDENTS",
    bullets: {
      en: [
        "Sent out broadcast messages regarding Ramadan series registration to over 50 Information Systems students.",
      ],
      id: [
        "Mengirimkan pesan siaran terkait pendaftaran Ramadhan Series kepada lebih dari 50 mahasiswa Sistem Informasi.",
      ],
    },
  },
  {
    id: "pusat-karier-persami",
    deedCode: "DEED #08 · DARK BLUE",
    category: "other",
    color: "darkblue",
    period: "Nov 2025 - Jul 2026",
    role: {
      en: "Core Team Persami 1-6 & Growth Buddy 1-2",
      id: "Core Team Persami 1-6 & Growth Buddy 1-2",
    },
    org: "Pusat Karier UIN Jakarta",
    location: "South Tangerang",
    deedValue: "500+ CERTS",
    bullets: {
      en: [
        "Managed registration and analyzed feedback dashboards for event evaluation. Streamlined operations by cleaning data and automating the mass distribution of 500+ certificates via Autocrat/Document Studio.",
      ],
      id: [
        "Mengelola pendaftaran dan menganalisis dashboard umpan balik untuk evaluasi kegiatan. Menyederhanakan operasional melalui pembersihan data dan otomatisasi distribusi massal lebih dari 500 sertifikat melalui Autocrat/Document Studio.",
      ],
    },
  },
  {
    id: "english-club",
    deedCode: "DEED #09 · BROWN",
    category: "other",
    color: "brown",
    period: "May 2022 - Feb 2023",
    role: {
      en: "Head of Activities Science Division",
      id: "Ketua Divisi Activities Science",
    },
    org: "English Club (High School Extracurricular)",
    location: "South Tangerang",
    deedValue: "$80M",
    bullets: {
      en: [
        "Researching activity ideas",
        "Creating activities and briefs each week",
        "Developing and finalizing the weekly activity schedule",
      ],
      id: [
        "Melakukan riset ide kegiatan mingguan",
        "Menyusun kegiatan dan brief setiap minggu",
        "Mengembangkan serta memfinalisasi jadwal kegiatan mingguan",
      ],
    },
  },
];

export const PROPERTY_PROJECTS: PropertyProject[] = [
  {
    id: "chocolate-sales",
    deedNumber: "PROJECT 01",
    color: "darkblue",
    category: "data",
    badge: { en: "PROJECT 01 · TABLEAU BI", id: "PROYEK 01 · TABLEAU BI" },
    status: { en: "LIVE DASHBOARD", id: "DASHBOARD AKTIF" },
    metricChip: "2,900+ ROWS · 6 COUNTRIES",
    deedPrice: "TABLEAU",
    rentValue: "GOOGLE SHEETS",
    title: {
      en: "Chocolate Sales Performance Analysis",
      id: "Analisis Performa Penjualan Cokelat",
    },
    org: "Tableau & Google Sheets Project",
    period: "2022 – 2024 Dataset",
    summary: {
      en: "This sales dashboard is designed to evaluate global revenue trends, map regional market dominance, and measure sales team performance consistency, thereby supporting data-driven decision-making regarding marketing strategies and product prioritization.",
      id: "Dashboard penjualan ini dirancang untuk mengevaluasi tren pendapatan global, memetakan dominasi pasar regional, serta mengukur konsistensi kinerja tim sales guna mendukung pengambilan keputusan berbasis data dalam strategi pemasaran dan prioritas produk.",
    },
    backgroundProject: {
      en: "This project analyzes the Chocolate Sales dataset from Kaggle — a structured multi-year transaction table containing 2,900+ sales rows across 6 countries (Australia, UK, India, USA, Canada, New Zealand), 22 chocolate product variants, and 25 salespeople from 2022–2024. The raw Kaggle dataset records Sales Person, Country, Product, Date, USD Amount, and Boxes Shipped, which were cleaned and converted into net IDR in Google Sheets before building an interactive executive monitor in Tableau Public.",
      id: "Proyek ini menganalisis dataset Chocolate Sales dari Kaggle — dataset transaksi penjualan cokelat multi-tahun berisi 2.900+ baris transaksi di 6 negara, 22 varian produk, dan 25 tenaga penjual (2022–2024) yang dibersihkan dan dikonversi ke IDR di Google Sheets sebelum divisualisasikan di Tableau Public.",
    },
    questInfo: {
      projectTitle: "Chocolate Sales Performance Analysis",
      platformTools:
        "Tableau (Dashboarding & Visualization) · Google Sheets (Data Cleaning & Preparation)",
      datasetSourceName: "Kaggle — Chocolate Sales Dataset (atharvasoundankar)",
      kaggleUrl:
        "https://www.kaggle.com/datasets/atharvasoundankar/chocolate-sales/data",
    },
    skillsTechnologies: [
      "Tableau Public",
      "Google Sheets",
      "Data Cleaning & Preparation",
      "USD–IDR Currency Conversion",
      "Geographic Choropleth Mapping",
      "Sales Consistency Heatmap",
      "Seasonal Revenue Analysis",
      "Supply Chain Prioritization",
    ],
    keyBusinessInsights: [
      {
        title: "Q1 Seasonal Revenue Dip",
        detail:
          "Consistent Q1 revenue slowdowns across 2022–2024 signal management to concentrate promotional campaigns at the start of the year.",
      },
      {
        title: "Top 5 Product Supply Priority",
        detail:
          "Securing inventory for Smooth Silky Salty, 50% Dark Bites, White Choc, Peanut Butter Cubes, and Eclairs protects core revenue drivers.",
      },
      {
        title: "Heatmap Anomaly Detection",
        detail:
          "Monthly salesperson heatmap exposes performance drop-offs and outliers in the field, enabling coaching toward steady monthly targets.",
      },
      {
        title: "Regional Market Leadership",
        detail:
          "Country revenue mapping highlights Australia (Rp 53.6B), UK (Rp 49.7B), and India (Rp 49.3B) as leading market anchors.",
      },
    ],
    tools: [
      "Tableau (Dashboarding & Visualization)",
      "Google Sheets (Data Cleaning & Preparation)",
    ],
    datasetStats: [
      { value: "2,900+", label: { en: "Transaction Lines", id: "Baris Transaksi" } },
      { value: "6", label: { en: "Countries", id: "Negara" } },
      { value: "22", label: { en: "Product Variants", id: "Varian Produk" } },
      { value: "25", label: { en: "Salespeople", id: "Tenaga Penjual" } },
    ],
    dashboardUrl:
      "https://public.tableau.com/app/profile/muhamad.bayu.khayatullah/viz/FinalProject_MuhamadBayuKhayatullah/Dashboard1",
    datasetUrl:
      "https://docs.google.com/spreadsheets/d/1idU9Pjla7qPh17qiEP9TaiyUEgKdwsyKgEolAL1kM3A/edit?usp=sharing",
    previewImage: "/project-chocolate-dashboard.jpg",
    gallery: [
      {
        id: "dashboard",
        badge: "MAIN MONITOR · TABLEAU PUBLIC",
        title: {
          en: "Chocolate Sales Executive Dashboard",
          id: "Dashboard Utama Penjualan Cokelat",
        },
        caption: {
          en: "Unified interactive Tableau monitor combining Country Sales Map, Revenue Trend, Top 5 Best-Selling Products, and Sales Consistency Heatmap.",
          id: "Monitor Tableau interaktif terpadu yang menggabungkan peta penjualan negara, tren pendapatan, Top 5 produk terlaris, dan heatmap konsistensi sales.",
        },
        image: "/project-chocolate-dashboard.jpg",
      },
      {
        id: "map",
        badge: "REGIONAL MARKET DOMINANCE",
        title: {
          en: "Global Country Sales Map (Peta Penjualan Negara)",
          id: "Peta Dominasi Pasar 6 Negara",
        },
        caption: {
          en: "Choropleth market distribution comparing net IDR revenue across Australia, UK, India, USA, Canada, and New Zealand.",
          id: "Distribusi geografis pendapatan bersih (IDR) di 6 negara utama: Australia, Inggris, India, Amerika Serikat, Kanada, dan Selandia Baru.",
        },
        image: "/project-chocolate-map.png",
      },
      {
        id: "dataset",
        badge: "CLEANED DATA SOURCE · GOOGLE SHEETS",
        title: {
          en: "Structured Transaction Sample Dataset (Table1)",
          id: "Sampel Dataset Transaksi Terstruktur (Google Sheets)",
        },
        caption: {
          en: "Over 2,900 cleaned sales records across 22 chocolate product variants and 25 salespeople with standardized Amount, IDR conversion, and Box Shipped fields.",
          id: "Lebih dari 2.900 baris transaksi bersih mencakup 22 varian produk dan 25 tenaga penjual dengan konversi USD/IDR serta jumlah box terkirim.",
        },
        image: "/project-chocolate-dataset.jpg",
      },
    ],
    highlights: {
      en: [
        "Evaluated Q1 seasonal revenue dips to prioritize early-year marketing campaigns and protect supply chain continuity for top 5 products.",
        "Built a monthly salesperson consistency heatmap to surface performance anomalies in the field.",
        "Cleaned and standardized 2,900+ transaction lines across 6 countries, 22 product variants, and 25 salespeople in Google Sheets.",
      ],
      id: [
        "Mengevaluasi penurunan musiman Q1 untuk memfokuskan promosi awal tahun serta menjaga stok 5 produk terlaris.",
        "Membangun heatmap konsistensi bulanan tenaga penjual guna mendeteksi anomali kinerja di lapangan.",
        "Membersihkan dan menstandarkan 2.900+ baris transaksi lintas 6 negara, 22 varian produk, dan 25 tenaga penjual di Google Sheets.",
      ],
    },
    tags: ["Tableau", "Google Sheets", "Data Cleaning", "Sales Heatmap", "BI Dashboard"],
    visualType: "dashboard",
  },
  {
    id: "tracer-study-fitk-2026",
    deedNumber: "PROJECT 02",
    color: "darkblue",
    category: "data",
    badge: {
      en: "TRACER STUDY · UIN JAKARTA",
      id: "TRACER STUDY · UIN JAKARTA",
    },
    status: { en: "INTERNSHIP FLAGSHIP", id: "PROYEK MAGANG" },
    metricChip: "1,104 VERIFIED / 1,607 GRADS",
    deedPrice: "16 PRODI",
    rentValue: "#1 OF 13 FACULTIES",
    title: {
      en: "Tracer Study Fakultas Ilmu Tarbiyah dan Keguruan UIN Jakarta 2026",
      id: "Tracer Study Fakultas Ilmu Tarbiyah dan Keguruan UIN Jakarta 2026",
    },
    org: "Pusat Karier UIN Syarif Hidayatullah Jakarta",
    period: "Season 10 · 2026",
    summary: {
      en: "Comprehensive graduate tracer study report and interactive Looker Studio dashboard tracking 1,607 FITK UIN Jakarta 2025 graduates across 16 study programs (Wisuda 135–138), delivering validated insights from 1,104 respondents (68.70%) on career transition, sector alignment, learning methods, and graduate competencies.",
      id: "Laporan Tracer Study komprehensif dan dashboard interaktif Looker Studio untuk 1.607 wisudawan FITK UIN Jakarta lulusan 2025 di 16 program studi (Angkatan Wisuda 135–138), merangkum 1.104 responden terverifikasi (68,70%) terkait transisi karier, keselarasan bidang, evaluasi pembelajaran, dan kompetensi lulusan.",
    },
    featuredCallout: {
      badge: "#1 LARGEST FACULTY DATASET · UIN JAKARTA",
      headline: "Largest Graduate Dataset Across All 13 Faculties at UIN Jakarta",
      detail:
        "Fakultas Ilmu Tarbiyah dan Keguruan (FITK) holds the largest tracer study dataset among all 13 faculties at UIN Syarif Hidayatullah Jakarta—spanning 1,607 total graduates, 1,104 verified respondents (68.70%), and 16 undergraduate & master's study programs (12 S1 + 4 S2).",
    },
    backgroundProject: {
      en: "Conducted during the Career Center UIN Jakarta Internship (Data Specialist Season 10, published 06 June 2026), this project evaluates post-graduation career outcomes of 2025 FITK alumni (Graduation Cohorts 135–138). Out of 1,607 total graduates across 16 study programs, 1,104 responses were cleaned, cross-validated, and visualized into an executive 40-slide deck and live Looker Studio reporting dashboard—making FITK the largest faculty-level tracer dataset across UIN Jakarta's 13 faculties.",
      id: "Dilaksanakan dalam program Internship Data Specialist Season 10 Pusat Karier UIN Jakarta (06 Juni 2026), proyek ini memetakan capaian karier lulusan FITK tahun 2025 (Wisuda 135–138). Dari total 1.607 wisudawan pada 16 program studi, 1.104 data responden diverifikasi dan divisualisasikan menjadi laporan 40 slide serta dashboard Looker Studio—menjadikan FITK sebagai dataset fakultas terbesar dari 13 fakultas di UIN Jakarta.",
    },
    keyParameters: [
      { label: "Alumni Cohort", value: "2025 Graduates · Wisuda 135–138" },
      { label: "Total Wisudawan", value: "1,607 Graduates" },
      { label: "Verified Sample", value: "1,104 Respondents (68.70%)" },
      { label: "Program Studi", value: "16 Prodi (12 S1 · 4 S2)" },
      { label: "Faculty Scale", value: "#1 Largest of 13 Faculties" },
      { label: "Demographics", value: "78.6% Female · 21.4% Male" },
      { label: "Academic Profile", value: "79.1% GPA (IPK) 3.50–4.00" },
      { label: "Top Regions", value: "DKI Jakarta (363) · Banten (346) · Jabar (315)" },
    ],
    questInfo: {
      projectTitle: "Tracer Study FITK UIN Jakarta 2026",
      role: "Data Specialist Intern (Season 10)",
      institution: "Pusat Karier UIN Syarif Hidayatullah Jakarta",
      scopeCoverage:
        "1,607 Graduates · 16 Study Programs · Wisuda 135–138 · #1 Largest of 13 Faculties",
      verifiedData: "1,104 Verified Respondents (68.70% Response Rate)",
      platformTools:
        "Looker Studio (Google Data Studio), Google Sheets, PowerPoint / PDF Reporting",
      pptUrl: "/tracer-study-fitk-2026.pdf",
      pptLabel: "VIEW FITK PRESENTATION PPT (40 SLIDES)",
      pptTitle: "PPT Tracer Study FITK UIN Jakarta 2026 (40 Slides)",
    },
    skillsTechnologies: [
      "Looker Studio",
      "Google Sheets",
      "Data Cleaning & Validation",
      "Tracer Study Analytics",
      "Institutional Reporting",
      "Survey Cohort Segmentation",
      "Competency Gap Analysis",
    ],
    keyBusinessInsights: [
      {
        title: "68.4% Active Workforce & Pre-Graduation Hiring Advantage",
        detail:
          "Out of 1,104 verified alumni, 68.4% (755) are working, 24.4% (269) are seeking work, 4.6% (51) pursue further study, and 2.6% (29) run businesses. Notably, 53.5% of working graduates were hired before graduating, and 62.3% began job searching <6 months prior to graduation.",
      },
      {
        title: "78.1% Education Dominance vs. Entry-Level < UMR Gap",
        detail:
          "A total of 587 working graduates (78.1%) serve in the Education sector—mostly as Staff (93.2%) in private institutions (580) at local scale (60.2%). While 53.8% report strong major alignment (32.4% Sangat Sesuai + 21.4% Sesuai; 73% matching degree level), 76.9% earn < UMR (Rp 0–Rp 4.5M/month).",
      },
      {
        title: "Job-Seeker Timing & Interview Funnel Bottleneck",
        detail:
          "Among 269 unemployed alumni, 164 only started job hunting after graduating—unlike working peers who started earlier. While 60.6% were active in the past 4 weeks via online portals (217) and networks (149), 184 applied to <20 institutions and 262 received <20 interview invites.",
      },
      {
        title: "High Academic Performance & Study Program Concentration",
        detail:
          "Across 16 study programs led by PAI (192), PBSI (125), PIAUD (110), Manajemen Pendidikan (91), and Pendidikan Matematika (90), 94.4% hold S1 degrees, 79.1% graduated with GPA 3.50–4.00, 448 finished within 7–8 semesters, and 78.5% self-funded their S1 studies.",
      },
      {
        title: "76.5% Linear Further Study & International Reach",
        detail:
          "Of 51 alumni continuing education, 36 pursue Magister (S2), 12 Pendidikan Profesi, 2 Doktor (S3), and 1 Sarjana (S1)—with 76.5% staying linear to their S1 major. Primary campuses are UIN Jakarta & UNJ, extending overseas to Kuala Lumpur, Bangkok, Cairo, and Washington D.C.",
      },
      {
        title: "Early Entrepreneurship & Internship Learning Gap",
        detail:
          "Among 29 entrepreneurs, 48.3% are Founders running small (44.8%) or micro (34.5%) ventures, with 75.9% launching <6 months post-graduation and 26 earning < Rp 10M/month. Curriculum scores average 3.80/5.00, with Magang (3.65) and Demonstrasi (3.69) trailing Diskusi (3.96).",
      },
    ],
    cohortOutcomes: [
      {
        label: "Working (Bekerja)",
        count: "755 Alumni",
        pct: 68.4,
        accentColor: "#15489C",
        summary: "53.5% hired pre-graduation · 78.1% in Education · 93.2% Staff",
      },
      {
        label: "Job Seeking (Belum Bekerja)",
        count: "269 Alumni",
        pct: 24.4,
        accentColor: "#F37C22",
        summary: "60.6% active last 4 wks · 184 applied to <20 institutions",
      },
      {
        label: "Further Study (Lanjut Studi)",
        count: "51 Alumni",
        pct: 4.6,
        accentColor: "#1D8A4E",
        summary: "36 S2 & 12 Profesi · 76.5% linear · 56.9% self-funded",
      },
      {
        label: "Entrepreneurship (Wirausaha)",
        count: "29 Alumni",
        pct: 2.6,
        accentColor: "#1C7ED6",
        summary: "48.3% Founders · 44.8% small business · 75.9% launched <6 mos",
      },
    ],
    segmentDeepDives: [
      {
        badge: "SEGMENT 01 · N = 755 (68.4%)",
        title: "Employed Alumni: Alignment & Compensation",
        headlineMetric: "53.5% Hired Before Graduation",
        bullets: [
          "62.3% (of 470 respondents) began searching <6 months before graduating; 453 started working in 2025.",
          "Top employers are private institutions (580) at local (60.2%) and national (33.4%) scale, plus 6.4% multinational.",
          "76.9% earn < UMR (Rp 0–Rp 4.5M), 16.5% match UMR (Rp 4.5M–5.4M), and 6.6% exceed UMR (>Rp 5.4M).",
          "Top workplace enablers: Academic Knowledge (612), Self-Development (526), Communication (499), and IT Skills (470).",
        ],
        takeaway:
          "Strong sector absorption (78.1% Education, 73% degree-level match), but entry-level pay signals a need to expand higher-value career tracks.",
      },
      {
        badge: "SEGMENT 02 · N = 269 (24.4%)",
        title: "Job-Seeking Alumni: Funnel & Channel Insights",
        headlineMetric: "60.6% Active in Past 4 Weeks",
        bullets: [
          "164 started searching <6 months after graduation (only 74 started pre-graduation), delaying early placement.",
          "Primary job channels: online portals/ads (217), personal networks (149), print media (68), and campus networking (30).",
          "Application volume concentrates under 20 targets (184 alumni), yielding <20 responses (250) and <20 interviews (262).",
          "9.3% are confirmed to start working within 2 weeks and 13.8% are awaiting final application outcomes.",
        ],
        takeaway:
          "Moving job search initiation before graduation and scaling application volume beyond 20 institutions can lift interview conversion.",
      },
      {
        badge: "SEGMENT 03 · N = 51 (4.6%)",
        title: "Further Study: Linearity & Campus Reach",
        headlineMetric: "76.5% Linear with S1 Major",
        bullets: [
          "Degree pathways: 36 Magister (S2), 12 Pendidikan Profesi (e.g., PPG), 2 Doktor (S3), and 1 Sarjana (S1).",
          "Funding relies 56.9% (29) on personal funds and 39.2% on domestic government scholarships.",
          "Top destinations: UIN Jakarta and UNJ, alongside IPB, ITB, UNY, Unpad, UHAMKA, and overseas campuses.",
          "Geographic spread centers on Tangerang Selatan & Jabodetabek, reaching Kuala Lumpur, Bangkok, Cairo, and Washington.",
        ],
        takeaway:
          "High academic linearity shows strong motivation for teaching credentials (S2/PPG), though scholarship access remains a key enabler.",
      },
      {
        badge: "SEGMENT 04 · N = 29 (2.6%)",
        title: "Entrepreneurs: Venture Scale & Launch Speed",
        headlineMetric: "75.9% Launched <6 Mos Post-Grad",
        bullets: [
          "Roles split across 48.3% Founder, 31.0% Co-founder, and 20.7% Freelancer.",
          "Ownership structure: 19 self-owned ventures, 6 family-owned, and 4 partner-led businesses.",
          "Business scale: 44.8% Small, 34.5% Micro, and 17.2% Medium enterprises.",
          "26 of 29 entrepreneurs generate < Rp 10M monthly revenue, while 3 reach Rp 10M–25M/month.",
        ],
        takeaway:
          "Alumni founders move fast after graduation but mostly operate at micro-small revenue tiers, ideal for campus incubation support.",
      },
    ],
    strategicRecommendations: [
      {
        priority: "PRIORITY 01 · TIMING",
        title: "Pre-Graduation Career Activation",
        action:
          "Launch structured CV clinics and job-application sprints in Semester 7–8, as 53.5% of employed alumni secured offers before graduating while most job seekers started post-graduation.",
      },
      {
        priority: "PRIORITY 02 · CURRICULUM",
        title: "Strengthen Magang (3.65) & Demonstrasi (3.69)",
        action:
          "Expand formal internship partnerships beyond local private schools into EdTech, corporate training, and national institutions to raise practical readiness and entry-level compensation (> UMR).",
      },
      {
        priority: "PRIORITY 03 · PLACEMENT",
        title: "Job-Seeker Funnel & Interview Coaching",
        action:
          "Provide targeted application-pipeline mentoring for the 269 job-seeking alumni—shifting outreach beyond <20 institutions and sharpening interview readiness.",
      },
      {
        priority: "PRIORITY 04 · FURTHER STUDY & VENTURES",
        title: "PPG/S2 Scholarship & Micro-Venture Support",
        action:
          "Facilitate scholarship socialization for the 56.9% self-funded S2/Profesi cohort and connect early-stage alumni founders (< Rp 10M/mo revenue) with Pusat Karier entrepreneurship mentoring.",
      },
    ],
    competencyEvaluation: {
      learningOverall: "3.80 / 5.00",
      learningMethods: [
        { name: "Diskusi", score: 3.96 },
        { name: "Kerja Lapangan", score: 3.86 },
        { name: "Moderasi Beragama", score: 3.83 },
        { name: "Praktikum", score: 3.82 },
        { name: "Demonstrasi", score: 3.69 },
        { name: "Magang", score: 3.65 },
      ],
      graduationAvg: "4.44",
      workAvg: "4.47",
      competencies: [
        { name: "Komunikasi", atGraduation: 4.68, atWork: 4.73 },
        { name: "Pengembangan Diri", atGraduation: 4.68, atWork: 4.72 },
        { name: "Kerjasama Tim", atGraduation: 4.62, atWork: 4.70 },
        { name: "Penggunaan IT", atGraduation: 4.65, atWork: 4.68 },
        { name: "Etika", atGraduation: 4.62, atWork: 4.66 },
        { name: "Bahasa Inggris", atGraduation: 4.62, atWork: 4.66 },
        { name: "Profesionalisme", atGraduation: 4.46, atWork: 4.52 },
        { name: "Religiusitas", atGraduation: 4.54, atWork: 4.53 },
        { name: "Bahasa Arab", atGraduation: 3.41, atWork: 3.32 },
      ],
    },
    datasetStats: [
      {
        value: "1,607",
        label: { en: "Total Wisudawan / Graduates", id: "Total Wisudawan FITK" },
      },
      {
        value: "1,104",
        label: {
          en: "Verified Respondents (68.70%)",
          id: "Responden Terverifikasi (68,70%)",
        },
      },
      {
        value: "16",
        label: { en: "Total Study Programs", id: "Total Program Studi" },
      },
      {
        value: "#1 / 13",
        label: {
          en: "Largest Database at a UIN Jakarta Faculty",
          id: "Terbesar dari 13 Fakultas",
        },
      },
    ],
    dashboardUrl:
      "https://datastudio.google.com/reporting/a92a3183-8215-4c4a-aa04-8e88f702a802",
    dashboardLabel: "LIVE LOOKER STUDIO DASHBOARD",
    previewImage: "/project-fitk-cover.jpg",
    gallery: [
      {
        id: "fitk-report-cover",
        badge: "REPORT COVER",
        title: {
          en: "FITK Tracer Study 2026 — Executive Presentation",
          id: "Cover Laporan Tracer Study FITK 2026",
        },
        caption: {
          en: "Official Pusat Karier UIN Jakarta Season 10 Tracer Study cover slide (06 June 2026) representing the largest faculty cohort of 1,607 graduates across 16 study programs.",
          id: "Sampul resmi laporan Tracer Study Season 10 Pusat Karier UIN Jakarta (06 Juni 2026) untuk fakultas terbesar dengan 1.607 wisudawan pada 16 prodi.",
        },
        image: "/project-fitk-cover.jpg",
      },
      {
        id: "fitk-looker-page-1",
        badge: "LOOKER STUDIO · PAGE 1",
        title: {
          en: "Respondent Profile, Graduation Cohorts & 16 Prodi",
          id: "Profil Responden, Angkatan Wisuda & 16 Prodi",
        },
        caption: {
          en: "Interactive overview showing 1,104 verified respondents, gender breakdown (78.6% Female, 21.4% Male), cohorts 135–138 (peak at Wisuda 137 with 390), and ranking across all 16 FITK study programs.",
          id: "Halaman 1 Looker Studio menampilkan 1.104 responden, komposisi gender, distribusi wisuda 135–138, serta rincian lengkap 16 program studi FITK.",
        },
        image: "/project-fitk-dashboard-1.png",
      },
      {
        id: "fitk-looker-page-2",
        badge: "LOOKER STUDIO · PAGE 2",
        title: {
          en: "Study Duration, GPA, Activity Status & Funding",
          id: "Masa Studi, IPK, Kegiatan Alumni & Sumber Dana",
        },
        caption: {
          en: "Academic & outcome metrics highlighting 7–8 semester study duration (448 alumni), 79.1% GPA in 3.50–4.00, 94.4% S1 share, 78.5% private funding, and 68.4% active employment.",
          id: "Halaman 2 Looker Studio menampilkan masa studi 7–8 semester (448 alumni), IPK 3,50–4,00 (79,1%), jenjang S1 (94,4%), sumber biaya (78,5% pribadi), dan status kerja 68,4%.",
        },
        image: "/project-fitk-dashboard-2.png",
      },
    ],
    highlights: {
      en: [
        "68.4% (755/1,104) are employed—with 53.5% hired before graduation and 78.1% serving in the Education sector.",
        "53.8% report strong major-to-job alignment (73% at matching degree level), while 76.9% earn < UMR—highlighting a compensation gap.",
        "Teaching methods score 3.80/5.00 overall (Magang lowest at 3.65) and competencies grow from 4.44 at graduation to 4.47 at work.",
      ],
      id: [
        "68,4% (755/1.104) alumni telah bekerja—53,5% diterima sebelum lulus dan 78,1% berkarier di industri pendidikan.",
        "53,8% pekerjaan sesuai/sangat sesuai jurusan (73% setara jenjang pendidikan), namun 76,9% berpendapatan < UMR.",
        "Metode pembelajaran rata-rata 3,80/5,00 (Magang terendah 3,65) dan kompetensi naik dari 4,44 saat lulus menjadi 4,47 saat bekerja.",
      ],
    },
    tags: [
      "Looker Studio",
      "Tracer Study",
      "UIN Jakarta",
      "FITK",
      "Google Sheets",
      "Competency Analysis",
    ],
    visualType: "dashboard",
  },
];

export const HARD_SKILLS: HardSkill[] = [
  {
    name: "MySQL",
    category: "database",
    iconKey: "mysql",
    note: { en: "Relational queries & database management", id: "Query relasional & manajemen database" },
  },
  {
    name: "KNIME Analytics",
    category: "analytics",
    iconKey: "knime",
    note: { en: "Visual ETL workflows & data transformation", id: "Alur ETL visual & transformasi data" },
  },
  {
    name: "Looker Studio",
    category: "analytics",
    iconKey: "looker",
    note: { en: "Interactive executive & progress dashboards", id: "Dashboard interaktif & pemantauan progres" },
  },
  {
    name: "Tableau",
    category: "analytics",
    iconKey: "tableau",
    note: { en: "Visual analytics & data storytelling", id: "Analitik visual & penyajian insight data" },
  },
  {
    name: "Microsoft Office",
    category: "office",
    iconKey: "office",
    note: { en: "Excel reporting, Word docs & PowerPoint decks", id: "Pengolahan Excel, dokumen & presentasi" },
  },
  {
    name: "Draw.io",
    category: "database",
    iconKey: "drawio",
    note: { en: "System architecture & process flowcharts", id: "Diagram alur sistem & flowchart proses" },
  },
  {
    name: "UML",
    category: "database",
    iconKey: "uml",
    note: { en: "Use case, activity & class modeling", id: "Pemodelan use case, activity & class diagram" },
  },
  {
    name: "Canva",
    category: "design",
    iconKey: "canva",
    note: { en: "Campaign graphics, decks & visual reports", id: "Desain kampanye, presentasi & laporan visual" },
  },
  {
    name: "InkScape",
    category: "design",
    iconKey: "inkscape",
    note: { en: "Vector graphics & clean asset illustration", id: "Grafis vektor & ilustrasi aset visual" },
  },
  {
    name: "CapCut",
    category: "design",
    iconKey: "capcut",
    note: { en: "Video editing for campaigns & social content", id: "Penyuntingan video kampanye & konten" },
  },
];

export const SOFT_SKILLS: SoftSkill[] = [
  {
    name: { en: "Teamwork", id: "Kerja Sama Tim" },
    description: {
      en: "Adept at working cooperatively in groups or independently to execute and develop crucial projects.",
      id: "Terampil bekerja sama dalam tim maupun mandiri untuk mengeksekusi dan mengembangkan proyek penting.",
    },
  },
  {
    name: { en: "Critical Thinking", id: "Berpikir Kritis" },
    description: {
      en: "Able to analyze information objectively and make precise decisions for data management and administrative tasks.",
      id: "Mampu menganalisis informasi secara objektif dan mengambil keputusan tepat untuk manajemen data & administrasi.",
    },
  },
  {
    name: { en: "Communication", id: "Komunikasi" },
    description: {
      en: "Capable of conveying technical and non-technical ideas effectively to teammates and stakeholders.",
      id: "Mampu menyampaikan ide teknis maupun non-teknis secara efektif kepada rekan tim dan pemangku kepentingan.",
    },
  },
  {
    name: { en: "Time Management", id: "Manajemen Waktu" },
    description: {
      en: "Efficient in prioritizing workloads and sorting tasks according to importance to meet project deadlines.",
      id: "Efisien dalam memprioritaskan beban kerja dan mengurutkan tugas sesuai urgensi guna memenuhi tenggat proyek.",
    },
  },
  {
    name: { en: "Public Speaking", id: "Public Speaking" },
    description: {
      en: "Confident in presenting project progress, evaluations, and data insights to diverse audiences.",
      id: "Percaya diri mempresentasikan progres proyek, evaluasi, dan insight data di hadapan beragam audiens.",
    },
  },
];

export const CHANCE_CARDS: ChanceCardItem[] = [
  {
    id: "digiconomic-2024",
    deck: "chance",
    year: "2024",
    category: { en: "COMPETITION · CHANCE", id: "KOMPETISI · CHANCE" },
    title: {
      en: "Top 50 — Digiconomic Fest Essay Competition 2024",
      id: "Top 50 — Kompetisi Esai Digiconomic Fest 2024",
    },
    issuer: {
      en: "Digiconomic Fest · National Essay Competition",
      id: "Digiconomic Fest · Kompetisi Esai Nasional",
    },
    detail: {
      en: "Selected among the Top 50 finalists in the Digiconomic Fest Essay Competition 2024, demonstrating analytical writing and digital economy insight.",
      id: "Terpilih sebagai Top 50 finalis dalam Digiconomic Fest Essay Competition 2024 melalui gagasan analitis di bidang ekonomi digital.",
    },
    badgeText: "TOP 50 FINALIST",
  },
  {
    id: "english-for-all",
    deck: "chest",
    year: "2017–2023",
    category: { en: "COURSE · COMMUNITY CHEST", id: "KURSUS · COMMUNITY CHEST" },
    title: {
      en: "English For All — 6-Year Program (SBB to Intermediate 2)",
      id: "English For All — Program 6 Tahun (SBB s.d. Intermediate 2)",
    },
    issuer: {
      en: "English For All · Completed 2023",
      id: "English For All · Selesai 2023",
    },
    detail: {
      en: "Completed six consecutive years of structured English study from SBB level through Intermediate 2 (2017–2023).",
      id: "Menyelesaikan enam tahun pembelajaran Bahasa Inggris terstruktur dari level SBB hingga Intermediate 2 (2017–2023).",
    },
    badgeText: "6 YEARS · INTERMEDIATE 2",
  },
  {
    id: "english-active",
    deck: "chest",
    year: "2026",
    category: { en: "LANGUAGE · COMMUNITY CHEST", id: "BAHASA · COMMUNITY CHEST" },
    title: {
      en: "English Proficiency — Active Communication",
      id: "Kemampuan Bahasa Inggris — Aktif",
    },
    issuer: {
      en: "Academic, Technical & Organizational Contexts",
      id: "Konteks Akademik, Teknis & Organisasi",
    },
    detail: {
      en: "Active command of English for reading technical documentation, presenting evaluations, and collaborating across teams.",
      id: "Penguasaan Bahasa Inggris aktif untuk dokumentasi teknis, penyampaian evaluasi, dan kolaborasi lintas tim.",
    },
    badgeText: "ENGLISH (ACTIVE)",
  },
  {
    id: "milad-fundraising-card",
    deck: "chance",
    year: "2025",
    category: { en: "BANK BONUS · CHANCE", id: "BONUS BANK · CHANCE" },
    title: {
      en: "Collect Rp 2,450,000! Milad HIMSI Funding Milestone",
      id: "Terima Rp 2.450.000! Pencapaian Dana Milad HIMSI",
    },
    issuer: {
      en: "Milad HIMSI UIN Jakarta 2025 · Funding Staff",
      id: "Milad HIMSI UIN Jakarta 2025 · Staff Dana Usaha",
    },
    detail: {
      en: "Successfully marketed 'Kriuk' snack products across the Faculty of Science & Technology and generated Rp 2,450,000 within four weeks.",
      id: "Berhasil memasarkan produk camilan 'Kriuk' di Fakultas Sains dan Teknologi hingga terkumpul Rp 2.450.000 dalam empat minggu.",
    },
    badgeText: "Rp 2.45M IN 4 WKS",
  },
];

export const CERTIFICATION_ITEMS: CertificationItem[] = [
  {
    id: "cert-01",
    code: "CERT #01",
    year: "2024",
    color: "lightblue",
    category: { en: "BOOTCAMP · UI/UX DESIGN", id: "BOOTCAMP · DESAIN UI/UX" },
    title: {
      en: "Digital Skill Fair 31 — UI/UX Design",
      id: "Digital Skill Fair 31 — UI/UX Design",
    },
    issuer: {
      en: "Dibimbing.id · Certificate of Participation",
      id: "Dibimbing.id · Sertifikat Partisipasi",
    },
    description: {
      en: "Actively participated in Digital Skill Fair 31 — UI/UX Design organized by Dibimbing.id.",
      id: "Berpartisipasi aktif dalam Digital Skill Fair 31 — UI/UX Design yang diselenggarakan oleh Dibimbing.id.",
    },
    credentialId: "DIBIMBING-DSF-31",
    image: "/cert-01.jpg",
  },
  {
    id: "cert-02",
    code: "CERT #02",
    year: "2025/2026",
    color: "darkblue",
    category: { en: "ORGANIZATION APPRECIATION", id: "PENGHARGAAN ORGANISASI" },
    title: {
      en: "Sertifikat Penghargaan Kepengurusan HIMSI UIN Jakarta",
      id: "Sertifikat Penghargaan Kepengurusan HIMSI UIN Jakarta",
    },
    issuer: {
      en: "HIMSI & FST UIN Syarif Hidayatullah Jakarta",
      id: "HIMSI & FST UIN Syarif Hidayatullah Jakarta",
    },
    description: {
      en: "Awarded for outstanding achievement, enthusiasm, and dedication within HIMSI UIN Jakarta for the 2025/2026 term.",
      id: "Penghargaan atas prestasi, semangat, dan dedikasi dalam kepengurusan HIMSI UIN Jakarta periode 2025/2026.",
    },
    credentialId: "HIMSI-2025-2026",
    image: "/cert-02.jpg",
  },
  {
    id: "cert-03",
    code: "CERT #03",
    year: "2026",
    color: "darkblue",
    category: { en: "INTERNSHIP · DATA SPECIALIST", id: "MAGANG · DATA SPECIALIST" },
    title: {
      en: "Certificate of Internship — Staff of Data Specialist",
      id: "Certificate of Internship — Staff of Data Specialist",
    },
    issuer: {
      en: "Career Center UIN Syarif Hidayatullah Jakarta (Season 10)",
      id: "Pusat Karier UIN Syarif Hidayatullah Jakarta (Season 10)",
    },
    description: {
      en: "Successful completion of the Season 10 Internship Program as Staff of Data Specialist at Career Center UIN Jakarta.",
      id: "Menyelesaikan Program Magang Season 10 sebagai Staff of Data Specialist di Pusat Karier UIN Jakarta.",
    },
    credentialId: "2819/STR/PK-UIN/VI/2026",
    image: "/cert-03.jpg",
  },
  {
    id: "cert-04",
    code: "CERT #04",
    year: "2025",
    color: "yellow",
    category: { en: "COMMITTEE · MENTOR", id: "PANITIA · MENTOR" },
    title: {
      en: "Staff Kabim (Mentor) — Meet UP 16.0",
      id: "Staff Kabim (Mentor) — Meet UP 16.0",
    },
    issuer: {
      en: "HIMSI · Program Studi Sistem Informasi UIN Jakarta",
      id: "HIMSI · Program Studi Sistem Informasi UIN Jakarta",
    },
    description: {
      en: "Certificate of participation as Staff Kabim in Meet UP 16.0, Information Systems Study Program orientation.",
      id: "Sertifikat partisipasi sebagai Staff Kabim dalam kegiatan Meet UP 16.0 Program Studi Sistem Informasi.",
    },
    credentialId: "HIMSI-MEETUP-16",
    image: "/cert-04.jpg",
  },
  {
    id: "cert-05",
    code: "CERT #05",
    year: "2025",
    color: "brown",
    category: { en: "COMMITTEE · FUNDING", id: "PANITIA · FUNDING" },
    title: {
      en: "Staff Funding — Milad HIMSI 2025",
      id: "Staff Funding — Milad HIMSI 2025",
    },
    issuer: {
      en: "HIMSI UIN Syarif Hidayatullah Jakarta",
      id: "HIMSI UIN Syarif Hidayatullah Jakarta",
    },
    description: {
      en: "Certificate of participation as Staff Funding for the Milad HIMSI 2025 celebration.",
      id: "Sertifikat partisipasi sebagai Staff Funding dalam rangkaian acara Milad HIMSI 2025.",
    },
    credentialId: "MILAD-HIMSI-2025",
    image: "/cert-05.jpg",
  },
  {
    id: "cert-06",
    code: "CERT #06",
    year: "2025",
    color: "red",
    category: { en: "COMMITTEE · PUBLIC RELATIONS", id: "PANITIA · DIVISI HUMAS" },
    title: {
      en: "Divisi Humas — Ramadhan Series 2025",
      id: "Divisi Humas — Ramadhan Series 2025",
    },
    issuer: {
      en: "HIMSI UIN Jakarta (Periode 2024/2025)",
      id: "HIMSI UIN Jakarta (Periode 2024/2025)",
    },
    description: {
      en: "Certificate of appreciation for participating as Public Relations (Divisi Humas) Committee in Ramadhan Series 2025.",
      id: "Sertifikat penghargaan atas partisipasi sebagai Panitia Divisi Humas dalam acara Ramadhan Series 2025.",
    },
    credentialId: "RAMADHAN-2025",
    image: "/cert-06.jpg",
  },
  {
    id: "cert-07",
    code: "CERT #07",
    year: "2021",
    color: "green",
    category: { en: "TRAINING · MATH TECHNOLOGY", id: "PELATIHAN · TEKNOLOGI" },
    title: {
      en: "Pelatihan GeoGebra Penunjang Pembelajaran Matematika",
      id: "Pelatihan GeoGebra Penunjang Pembelajaran Matematika",
    },
    issuer: {
      en: "FIP Universitas Muhammadiyah Jakarta (UMJ)",
      id: "FIP Universitas Muhammadiyah Jakarta (UMJ)",
    },
    description: {
      en: "Certificate of appreciation as participant in GeoGebra training for mathematics learning support on 9 October 2021.",
      id: "Sertifikat penghargaan sebagai peserta pelatihan GeoGebra sebagai penunjang pembelajaran matematika.",
    },
    credentialId: "FIP-UMJ-2021",
    image: "/cert-07.jpg",
  },
  {
    id: "cert-08",
    code: "CERT #08",
    year: "2021",
    color: "orange",
    category: { en: "CERTIFICATE OF APPRECIATION", id: "SERTIFIKAT APRESIASI" },
    title: {
      en: "World Class Culture Program",
      id: "World Class Culture Program",
    },
    issuer: {
      en: "SMA Negeri 8 Kota Tangerang Selatan",
      id: "SMA Negeri 8 Kota Tangerang Selatan",
    },
    description: {
      en: "Certificate of Appreciation acknowledging completion of the World Class Culture Program on November 26th, 2021.",
      id: "Sertifikat penghargaan atas penyelesaian World Class Culture Program pada 26 November 2021.",
    },
    credentialId: "SMAN8-WCCP-2021",
    image: "/cert-08.jpg",
  },
  {
    id: "cert-09",
    code: "CERT #09",
    year: "2023",
    color: "pink",
    category: { en: "NATIONAL OLYMPIAD · FINALIST", id: "OLIMPIADE NASIONAL · FINALIS" },
    title: {
      en: "National English & Science Olympic 2023 (Score 825)",
      id: "National English & Science Olympic 2023 (Skor 825)",
    },
    issuer: {
      en: "Global House National Olympic Committee",
      id: "Global House National Olympic Committee",
    },
    description: {
      en: "Achieved Finalist qualification (Score 825) in the English Olympic 2023 category at National English & Science Olympic.",
      id: "Meraih kualifikasi Finalist (Skor 825) pada kategori English Olympic 2023 di National English and Science Olympic.",
    },
    credentialId: "GH/NESO/2023",
    image: "/cert-09.jpg",
  },
  {
    id: "cert-10",
    code: "CERT #10",
    year: "2023",
    color: "yellow",
    category: { en: "COURSE CERTIFICATE · EFA", id: "SERTIFIKAT KURSUS · EFA" },
    title: {
      en: "English For All — General English Intermediate 1",
      id: "English For All — General English Intermediate 1",
    },
    issuer: {
      en: "English For All (EFA) Ciputat",
      id: "English For All (EFA) Ciputat",
    },
    description: {
      en: "Completed a four-month General English course at Intermediate 1 level (December 2022 – March 2023), awarded 14 April 2023.",
      id: "Menyelesaikan kursus General English tingkat Intermediate 1 (Desember 2022 – Maret 2023), diterbitkan 14 April 2023.",
    },
    credentialId: "EFA-INT-1-2023",
    image: "/cert-10.jpg",
  },
  {
    id: "cert-11",
    code: "CERT #11",
    year: "2026",
    color: "lightblue",
    category: { en: "DATA ANALYTICS · CISCO", id: "ANALITIK DATA · CISCO" },
    title: {
      en: "Data Analytics Essentials — Cisco Networking Academy",
      id: "Data Analytics Essentials — Cisco Networking Academy",
    },
    issuer: {
      en: "Cisco Networking Academy · UIN Syarif Hidayatullah Jakarta",
      id: "Cisco Networking Academy · UIN Syarif Hidayatullah Jakarta",
    },
    description: {
      en: "Completed Data Analytics Essentials offered by UIN Syarif Hidayatullah Jakarta through the Cisco Networking Academy program (28 Apr 2026).",
      id: "Menyelesaikan program Data Analytics Essentials yang diselenggarakan UIN Syarif Hidayatullah Jakarta melalui Cisco Networking Academy (28 Apr 2026).",
    },
    credentialId: "b08571b0-09f9-402b-a4b2-8e1a8e504724",
    image: "/cert-11.png",
  },
  {
    id: "cert-12",
    code: "CERT #12",
    year: "2025",
    color: "green",
    category: { en: "VOLUNTEER · COMMUNITY", id: "VOLUNTEER · KOMUNITAS" },
    title: {
      en: "Volunteer — One Mission One Shadaqah 2",
      id: "Volunteer — One Mission One Shadaqah 2",
    },
    issuer: {
      en: "HIMSI · Program Studi Sistem Informasi UIN Jakarta",
      id: "HIMSI · Program Studi Sistem Informasi UIN Jakarta",
    },
    description: {
      en: 'Certificate of appreciation for serving as Volunteer in "One Mission One Shadaqah 2", Information Systems Study Program, UIN Syarif Hidayatullah Jakarta.',
      id: 'Sertifikat penghargaan sebagai Volunteer pada kegiatan "One Mission One Shadaqah 2" Program Studi Sistem Informasi UIN Syarif Hidayatullah Jakarta.',
    },
    credentialId: "HIMSI-OMOS-2",
    image: "/cert-12.jpg",
  },
];

export const BOARD_SQUARES: BoardSquare[] = [
  {
    id: 0,
    label: { en: "PASS GO", id: "LEWATI GO" },
    sublabel: "START",
    color: "go",
    targetSection: "#hero",
    fact: {
      en: "Welcome to Bayu's Monopoly Board! Roll the dice to jump across his career deeds and milestones.",
      id: "Selamat datang di Papan Monopoli Bayu! Kocok dadu untuk menjelajahi pengalaman & pencapaiannya.",
    },
  },
  {
    id: 1,
    label: { en: "UIN JAKARTA", id: "UIN JAKARTA" },
    sublabel: "IS '24–'27",
    color: "lightblue",
    targetSection: "#about",
    fact: {
      en: "Pursuing a Bachelor's degree in Information Systems at UIN Syarif Hidayatullah Jakarta (Aug 2024 – Aug 2027 Expected).",
      id: "Menempuh pendidikan S1 Sistem Informasi di UIN Syarif Hidayatullah Jakarta (Agu 2024 – Agu 2027).",
    },
  },
  {
    id: 2,
    label: { en: "CAREER CENTER", id: "CAREER CENTER" },
    sublabel: "DATA SPEC",
    color: "darkblue",
    targetSection: "#deeds",
    fact: {
      en: "Staff Data Specialist: cleaned Google Forms data, reconciled Pustipanda & PDDIKTI, and built live dashboards.",
      id: "Staff Data Specialist: membersihkan data Google Forms, rekonsiliasi Pustipanda & PDDIKTI, serta membangun dashboard real-time.",
    },
  },
  {
    id: 3,
    label: { en: "CHANCE ?", id: "CHANCE ?" },
    sublabel: "ESSAY TOP 50",
    color: "chance",
    targetSection: "#achievements",
    fact: {
      en: "Chance Card Drawn! Top 50 Finalist in Digiconomic Fest Essay Competition 2024.",
      id: "Kartu Chance Terbuka! Top 50 Finalis Kompetisi Esai Digiconomic Fest 2024.",
    },
  },
  {
    id: 4,
    label: { en: "WA BLAST OPS", id: "WA BLAST OPS" },
    sublabel: "650+/WK",
    color: "green",
    targetSection: "#deeds",
    fact: {
      en: "Boosted Tracer Study survey response rates through >650 targeted WhatsApp messages per week.",
      id: "Meningkatkan tingkat respons Tracer Study melalui >650 pesan WhatsApp tertarget setiap minggu.",
    },
  },
  {
    id: 5,
    label: { en: "HIMSI PERCUSSION", id: "HIMSI PERCUSSION" },
    sublabel: "BIRO INT",
    color: "red",
    targetSection: "#deeds",
    fact: {
      en: "Managed HIMSI PERCUSSION training end-to-end with speaker coordination and pre-test / post-test evaluations.",
      id: "Mengelola program pelatihan HIMSI PERCUSSION lengkap dengan koordinasi pemateri dan evaluasi pre-test / post-test.",
    },
  },
  {
    id: 6,
    label: { en: "CHEST", id: "DANA UMUM" },
    sublabel: "ENGLISH 6YR",
    color: "chest",
    targetSection: "#achievements",
    fact: {
      en: "Community Chest! Studied at English For All for 6 years (SBB to Intermediate 2) — English Active.",
      id: "Kartu Community Chest! Belajar di English For All selama 6 tahun (SBB s.d. Intermediate 2) — Bahasa Inggris Aktif.",
    },
  },
  {
    id: 7,
    label: { en: "MILAD KRIUK", id: "MILAD KRIUK" },
    sublabel: "Rp 2.45M",
    color: "yellow",
    targetSection: "#deeds",
    fact: {
      en: "Funding Staff for Milad HIMSI 2025: generated Rp 2,450,000 in 4 weeks across the Faculty of Science & Technology.",
      id: "Staff Dana Usaha Milad HIMSI 2025: menghimpun Rp 2.450.000 dalam 4 minggu di Fakultas Sains dan Teknologi.",
    },
  },
  {
    id: 8,
    label: { en: "TOOLKIT", id: "TOOLKIT" },
    sublabel: "10 TOOLS",
    color: "utility",
    targetSection: "#skills",
    fact: {
      en: "Equipped with MySQL, KNIME Analytics, Looker Studio, Tableau, UML, Draw.io, Canva, InkScape, CapCut & MS Office.",
      id: "Menguasai MySQL, KNIME Analytics, Looker Studio, Tableau, UML, Draw.io, Canva, InkScape, CapCut & MS Office.",
    },
  },
  {
    id: 9,
    label: { en: "FREE PARKING", id: "FREE PARKING" },
    sublabel: "CONNECT",
    color: "parking",
    targetSection: "#contact",
    fact: {
      en: "Free Parking! Connect directly with Bayu via Email, WhatsApp (089636394107), or LinkedIn.",
      id: "Free Parking! Hubungi Bayu langsung lewat Email, WhatsApp (089636394107), atau LinkedIn.",
    },
  },
];
