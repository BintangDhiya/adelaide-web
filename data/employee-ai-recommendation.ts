import type { EmployeeAiRecommendationData } from "@/types/employee-ai-recommendation";

export const EMPLOYEE_AI_RECOMMENDATION_DATA: EmployeeAiRecommendationData = {
    title: "Rekomendasi Pengembangan Diri",
    disclaimer:
        "Rekomendasi ini dihasilkan otomatis berdasarkan Job Fit & riwayat pelatihan/sertifikasi Anda — sifatnya saran pengembangan diri, keputusan akhir program tetap melalui persetujuan Admin/atasan.",
    criteriaSummary:
        "Kesesuaian kompetensi terhadap standar jabatan · 8/11 kriteria terpenuhi",
    jobFitMetrics: [
        {
            id: "jf-perawatan",
            label: "Perawatan Mesin Cetak",
            score: 90,
            tone: "emerald",
        },
        {
            id: "jf-k3",
            label: "K3 Industri",
            score: 95,
            tone: "emerald",
        },
        {
            id: "jf-hidrolik",
            label: "Hidrolik & Pneumatik",
            score: 62,
            tone: "indigo",
        },
    ],
    highlightRecommendation: {
        prefix: "Selesaikan",
        programName: "Hidrolik & Pneumatik Lanjutan",
        suffix:
            "untuk menaikkan Job Fit Anda ke 82% dan mendekati syarat Kepala Unit Mesin.",
        profileCompleteness: 85,
    },
    history: [
        {
            id: "hist-1",
            date: "04 Agu 2026",
            summary: "Team Building & People Management",
            status: "Sudah Dilihat",
        },
        {
            id: "hist-2",
            date: "01 Agu 2026",
            summary: "Sertifikasi Ahli K3 Muda",
            status: "Terkirim",
        },
        {
            id: "hist-3",
            date: "29 Jul 2026",
            summary: "Pelatihan Business Acumen",
            status: "Sudah Dilihat",
        },
    ],
};