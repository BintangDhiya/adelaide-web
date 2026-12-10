import type {
    CompetencyCategory,
    CompetencyItem,
    CompetencyLevelNumber,
    GradeScaleItem,
    ProficiencyScaleItem,
} from "@/types/competency";

export const COMPETENCY_CATEGORIES: CompetencyCategory[] = [
    "Inti (AKHLAK)",
    "Kepemimpinan",
    "Teknis",
];

export const JOB_FAMILIES: string[] = [
    "Commercial & Business Development",
    "Corporate Security & Safety",
    "Corporate, Strategy & Legal",
    "Digital & IT",
    "Engineering & Maintenance",
    "Executive / Directorate Office",
    "Finance, Accounting & Risk",
    "Human Resources",
    "Internal Audit",
    "Procurement & General Affairs",
    "Production & Security Printing",
    "R&D, Product Development & Design",
    "SEMUA JABATAN STRUKTURAL",
    "SEMUA KARYAWAN",
];

export const LEVEL_NAME_MAP: Record<CompetencyLevelNumber, string> = {
    1: "Dasar",
    2: "Berkembang",
    3: "Cakap",
    4: "Mahir",
    5: "Ahli & Strategis",
};

export const PROFICIENCY_SCALES: ProficiencyScaleItem[] = [
    {
        level: 1,
        code: "L1",
        title: "Dasar",
        description:
            "Memahami konsep & terminologi dasar; melaksanakan tugas rutin dengan arahan penuh.",
    },
    {
        level: 2,
        code: "L2",
        title: "Berkembang",
        description:
            "Menerapkan pengetahuan pada tugas rutin secara konsisten dengan supervisi minimal.",
    },
    {
        level: 3,
        code: "L3",
        title: "Cakap",
        description:
            "Bekerja mandiri pada situasi kompleks; menjadi teladan dan membimbing rekan kerja.",
    },
    {
        level: 4,
        code: "L4",
        title: "Mahir",
        description:
            "Menjadi rujukan ahli; mengoptimalkan proses dan menangani permasalahan lintas unit.",
    },
    {
        level: 5,
        code: "L5",
        title: "Ahli & Strategis",
        description:
            "Membentuk standar, kebijakan & strategi korporasi berdampak jangka panjang.",
    },
];

export const GRADE_SCALES: GradeScaleItem[] = [
    { grade: "Grade 7–8", title: "Staff Level 1–2" },
    { grade: "Grade 9–10", title: "Staff Level 3–4" },
    { grade: "Grade 11–12", title: "Senior Staff / Functional Specialist" },
    { grade: "Grade 13", title: "Ahli Pertama / First Expert / Supervisor" },
    { grade: "Grade 14", title: "Ahli Muda / Junior Expert / Sub-Manager" },
    { grade: "Grade 15–16", title: "Ahli Madya / Associate Expert / Kepala Unit" },
    { grade: "Grade 17", title: "Kepala Seksi / Senior Manager" },
    { grade: "Grade 18–19", title: "Kepala Departemen / VP" },
    { grade: "Grade 20", title: "Kepala Divisi" },
];

export const INITIAL_COMPETENCIES: CompetencyItem[] = [
    {
        id: "comp-1",
        code: "INT",
        name: "Amanah (Integritas)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 1,
        levelName: "Dasar",
        behavioralIndicator:
            "Memahami kode etik & nilai AKHLAK; menjalankan tugas sesuai aturan dengan pengingatan.",
        domesticTraining: "Induksi Kode Etik & Nilai AKHLAK",
        certification: "—",
    },
    {
        id: "comp-2",
        code: "INT",
        name: "Amanah (Integritas)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 2,
        levelName: "Berkembang",
        behavioralIndicator:
            "Konsisten menepati janji & tanggung jawab pada pekerjaan rutin; menjaga kerahasiaan data.",
        domesticTraining: "Anti-Gratifikasi & Benturan Kepentingan",
        certification: "Internal — Budaya AKHLAK",
    },
    {
        id: "comp-3",
        code: "INT",
        name: "Amanah (Integritas)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 3,
        levelName: "Cakap",
        behavioralIndicator:
            "Menjadi teladan integritas; mengambil keputusan sesuai etika meski dalam tekanan.",
        domesticTraining: "Etika Bisnis & Pengambilan Keputusan",
        certification: "Internal — Duta Integritas",
    },
    {
        id: "comp-4",
        code: "INT",
        name: "Amanah (Integritas)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 4,
        levelName: "Mahir",
        behavioralIndicator:
            "Menegakkan standar etika lintas unit; menangani pelanggaran dan konflik kepentingan secara objektif.",
        domesticTraining: "Tata Kelola & Kepatuhan Korporasi",
        certification: "Sertifikasi GRC / Compliance",
    },
    {
        id: "comp-5",
        code: "INT",
        name: "Amanah (Integritas)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 5,
        levelName: "Ahli & Strategis",
        behavioralIndicator:
            "Menjaga budaya integritas korporasi; membangun sistem pengendalian dan tata kelola berintegritas tinggi.",
        domesticTraining: "Executive Governance & Ethics Leadership",
        certification: "Certified Ethics & Compliance Executive",
    },
    {
        id: "comp-6",
        code: "KMP",
        name: "Kompeten (Pembelajaran)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 1,
        levelName: "Dasar",
        behavioralIndicator:
            "Menyadari kebutuhan pengembangan diri; mengikuti pelatihan dasar sesuai peran.",
        domesticTraining: "Onboarding & Dasar Produktivitas Kerja",
        certification: "—",
    },
    {
        id: "comp-7",
        code: "KMP",
        name: "Kompeten (Pembelajaran)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 2,
        levelName: "Berkembang",
        behavioralIndicator:
            "Meningkatkan kapabilitas teknis secara aktif dan berbagi pengetahuan di tim kerja.",
        domesticTraining: "Problem Solving & Continuous Improvement",
        certification: "Internal — Knowledge Sharing",
    },
    {
        id: "comp-8",
        code: "KMP",
        name: "Kompeten (Pembelajaran)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 3,
        levelName: "Cakap",
        behavioralIndicator:
            "Menguasai standar keahlian peran dan membimbing rekan kerja menyelesaikan masalah kompleks.",
        domesticTraining: "Coaching & Mentoring for Practitioners",
        certification: "BNSP — Metodologi Pelatihan",
    },
    {
        id: "comp-9",
        code: "KMP",
        name: "Kompeten (Pembelajaran)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 4,
        levelName: "Mahir",
        behavioralIndicator:
            "Merancang metode kerja baru berbasis praktik terbaik untuk meningkatkan kualitas output unit.",
        domesticTraining: "Lean Six Sigma Green Belt",
        certification: "Certified Lean Six Sigma",
    },
    {
        id: "comp-10",
        code: "KMP",
        name: "Kompeten (Pembelajaran)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 5,
        levelName: "Ahli & Strategis",
        behavioralIndicator:
            "Menetapkan standar kapabilitas strategis perusahaan dan membangun ekosistem pembelajaran berkelanjutan.",
        domesticTraining: "Strategic Capability & Innovation",
        certification: "—",
    },
    {
        id: "comp-11",
        code: "HRM",
        name: "Harmonis (Peduli & Kerjasama)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 1,
        levelName: "Dasar",
        behavioralIndicator:
            "Menghargai perbedaan latar belakang rekan kerja dan bersikap santun dalam berinteraksi.",
        domesticTraining: "Komunikasi Efektif di Tempat Kerja",
        certification: "—",
    },
    {
        id: "comp-12",
        code: "HRM",
        name: "Harmonis (Peduli & Kerjasama)",
        category: "Inti (AKHLAK)",
        jobFamily: "SEMUA KARYAWAN",
        level: 2,
        levelName: "Berkembang",
        behavioralIndicator:
            "Membangun hubungan kerja konstruktif dan aktif membantu rekan yang membutuhkan dukungan.",
        domesticTraining: "Team Collaboration & Empathy",
        certification: "—",
    },
    {
        id: "comp-13",
        code: "LDR",
        name: "Strategic Leadership",
        category: "Kepemimpinan",
        jobFamily: "SEMUA JABATAN STRUKTURAL",
        level: 4,
        levelName: "Mahir",
        behavioralIndicator:
            "Menerjemahkan visi korporasi menjadi peta jalan unit kerja dan menyelaraskan prioritas lintas fungsi.",
        domesticTraining: "Strategic Management & Execution",
        certification: "Certified Strategic Leader",
    },
    {
        id: "comp-14",
        code: "DIT",
        name: "Enterprise Architecture & Cloud",
        category: "Teknis",
        jobFamily: "Digital & IT",
        level: 3,
        levelName: "Cakap",
        behavioralIndicator:
            "Merancang integrasi layanan aplikasi internal dengan standar keamanan informasi dan keandalan tinggi.",
        domesticTraining: "Arsitektur Sistem & Keamanan Siber",
        certification: "TOGAF / Cloud Architect Associate",
    },
    {
        id: "comp-15",
        code: "SEC",
        name: "Security Printing Quality Control",
        category: "Teknis",
        jobFamily: "Production & Security Printing",
        level: 4,
        levelName: "Mahir",
        behavioralIndicator:
            "Mengevaluasi fitur sekuriti dokumen berharga dan mengendalikan deviasi mutu pada lini produksi.",
        domesticTraining: "Advanced Security Printing Inspection",
        certification: "LSP Peruri — Pengendali Mutu Cetak Sekuriti",
    },
];