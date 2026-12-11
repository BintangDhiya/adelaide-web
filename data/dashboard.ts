// data/dashboard.ts
import type {
    ActivityFeedItem,
    JobGradeItem,
    KpiSummaryItem,
    PeriodKey,
} from "@/types/dashboard";

export const PERIOD_OPTIONS: { value: PeriodKey; label: string }[] = [
    { value: "juli-2026", label: "Juli 2026" },
    { value: "juni-2026", label: "Juni 2026" },
    { value: "mei-2026", label: "Mei 2026" },
];

export const KPI_SUMMARY_ITEMS: KpiSummaryItem[] = [
    {
        id: "total-pegawai",
        label: "Total Pegawai",
        value: "3.069",
        trendText: "Tersinkron dari HRIS",
        tone: "positive",
    },
    {
        id: "total-posisi",
        label: "Total Posisi Jabatan",
        value: "312",
        trendText: "+4 posisi baru",
        tone: "positive",
    },
    {
        id: "rata-job-fit",
        label: "Rata-rata Job Fit",
        value: "78%",
        trendText: "+3% dari kuartal lalu",
        tone: "positive",
    },
    {
        id: "sertifikasi-kadaluarsa",
        label: "Sertifikasi Akan Kedaluwarsa",
        value: "23",
        trendText: "Perlu tindak lanjut",
        tone: "warning",
    },
];

export const JOB_GRADE_ITEMS: JobGradeItem[] = [
    { grade: "Grade 3–4", count: 210, max: 650 },
    { grade: "Grade 5–6", count: 402, max: 650 },
    { grade: "Grade 7–8", count: 518, max: 650 },
    { grade: "Grade 9+", count: 154, max: 650 },
];

export const RECENT_ACTIVITY_ITEMS: ActivityFeedItem[] = [
    {
        id: "act-1",
        highlight: "Rian Saputra",
        suffix: "menyelesaikan sertifikasi K3 Umum",
        timestamp: "2 jam lalu",
    },
    {
        id: "act-2",
        prefix: "Job Profile",
        highlight: "Teknisi Mekanikal",
        suffix: "diperbarui",
        timestamp: "Kemarin, 15:20",
    },
    {
        id: "act-3",
        highlight: "Dewi Puspita",
        suffix: "dipromosikan ke Grade 6",
        timestamp: "2 hari lalu",
    },
    {
        id: "act-4",
        prefix: "Rekomendasi learning path diperbarui untuk",
        highlight: "12 pegawai",
        timestamp: "3 hari lalu",
    },
];