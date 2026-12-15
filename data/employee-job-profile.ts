import type { EmployeeJobProfileData } from "@/types/employee-job-profile";

export const EMPLOYEE_JOB_PROFILE_DATA: EmployeeJobProfileData = {
    positionTitle: "Kepala Divisi Teknik dan Jaminan Keandalan",
    statusBadge: "Wawancara Selesai",
    syncNotice:
        "Data biografis bersifat acuan, sedangkan Standar Jabatan, Hard Skill & Learning Path mengikuti pengaturan terbaru yang dikelola Admin.",
    requirements: [
        { label: "Kode Jabatan", value: "L000300", tabular: true },
        { label: "Grade", value: "19", tabular: true },
        { label: "Job Family", value: "Production" },
        {
            label: "Bidang Studi",
            value: "Teknik Kimia, Lingkungan, Mesin, Industri",
        },
        { label: "Pengalaman Minimal", value: "12 Tahun", tabular: true },
        { label: "Pendidikan Minimal", value: "S1" },
    ],
    mainDuties:
        "Memimpin penyusunan rencana kerja & anggaran Divisi Jaminan Keandalan; mengarahkan pemeliharaan teknik & pengendalian kualitas mesin produksi; mengesahkan surat terkait Jaminan Keandalan.",
    requiredHardSkills: [
        "Pemahaman kualitas & utilitas",
        "Monitoring & controlling mesin",
    ],
    jobFitScore: 94,
    criteriaMet: "10/11 kriteria",
    jobFitSummary:
        "Dihitung dari riwayat Pelatihan & Sertifikasi vs Learning Path posisi ini · masa kerja 34 thn 8 bln",
    competencyBreakdown: [
        {
            id: "comp-quality",
            label: "Pemahaman kualitas & utilitas",
            score: 96,
            tone: "emerald",
        },
        {
            id: "comp-leadership",
            label: "Leadership & people management",
            score: 78,
            tone: "indigo",
        },
    ],
    learningPaths: [
        {
            id: "lp-1",
            title: "Refresh Pelatihan Manajerial",
            status: "Selesai",
        },
        {
            id: "lp-2",
            title: "Pengembangan Mesin & ISO",
            status: "Berlangsung",
        },
        {
            id: "lp-3",
            title: "Team Building & People Management",
            status: "Direkomendasikan",
        },
    ],
};