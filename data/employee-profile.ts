import type { EmployeeProfileData } from "@/types/employee-profile";

export const EMPLOYEE_PROFILE_DATA: EmployeeProfileData = {
    name: "Rian Saputra",
    initials: "RS",
    np: "08812",
    birthDate: "14 Mei 1994",
    workUnit: "Unit Mesin A",
    positionTitle: "Teknisi Mekanikal",
    metrics: [
        {
            id: "pelatihan",
            label: "Pelatihan Diikuti",
            value: "9",
            subtitle: "3 tahun terakhir",
            tone: "indigo",
        },
        {
            id: "sertifikasi",
            label: "Sertifikasi Aktif",
            value: "2",
            subtitle: "Semua berlaku",
            tone: "emerald",
        },
        {
            id: "job-fit",
            label: "Job Fit Saat Ini",
            value: "82%",
            subtitle: "8/11 kriteria",
            tone: "indigo",
        },
        {
            id: "learning-path",
            label: "E-Learning Path",
            value: "3/5",
            subtitle: "Dikelola Admin",
            tone: "amber",
        },
    ],
    syncNotice:
        "Data Job Family, Training & Sertifikasi di bawah ini mengikuti pengaturan Admin — Anda dapat mengajukan perubahan data biografis.",
    jobFamily: "Production",
    educationLevel: "D3 Teknik Mesin",
    institution: "Politeknik Manufaktur",
    graduationYear: "2016",
    trainings: [
        { id: "tr-1", title: "K3 Industri Dasar", year: "2023" },
        { id: "tr-2", title: "Hidrolik & Pneumatik Lanjutan", year: "2024" },
        { id: "tr-3", title: "Perawatan Mesin Cetak", year: "2025" },
    ],
    certifications: [
        "Sertifikat Teknisi Mesin — BNSP",
        "Ahli K3 Umum",
    ],
    assignments: [
        {
            id: "asg-1",
            period: "2023 - Sekarang",
            roleTitle: "Teknisi Mekanikal",
            unitSubtitle: "Unit Teknisi Mekanikal · Seksi Mekanikal",
            isCurrent: true,
            jobProfileHref: "/employee/job-profile",
        },
        {
            id: "asg-2",
            period: "2019 - 2023",
            roleTitle: "Operator Mesin Junior",
            unitSubtitle: "Unit Mesin A · Dept. Percetakan",
            jobProfileHref: "/employee/job-profile",
        },
        {
            id: "asg-3",
            period: "2016 - 2019",
            roleTitle: "Trainee Teknik",
            unitSubtitle: "Program Pengembangan Teknisi",
        },
    ],
};