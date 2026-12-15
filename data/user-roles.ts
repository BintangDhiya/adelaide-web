import type {
    RoleAccessSummaryItem,
    SystemRole,
    SystemUserItem,
    UserAccountStatus,
} from "@/types/user-role";

export const SYSTEM_ROLE_OPTIONS: SystemRole[] = [
    "Super Admin",
    "Admin / HR",
    "Karyawan / User",
];

export const USER_STATUS_OPTIONS: UserAccountStatus[] = ["Active", "Inactive"];

export const ROLE_ACCESS_SUMMARY: RoleAccessSummaryItem[] = [
    {
        role: "Super Admin",
        scope: "Akses penuh — termasuk kelola pengguna, peran, dan konfigurasi sistem",
        userCount: "2",
    },
    {
        role: "Admin / HR",
        scope:
            "Kelola Job Profile, Direktori Karyawan, Direktori Kompetensi, TNA, Skema Sertifikasi",
        userCount: "14",
    },
    {
        role: "Karyawan / User",
        scope:
            "Lihat profil, Job Profile, Job Family, dan rekomendasi pengembangan diri sendiri",
        userCount: "3.069",
    },
];

export const INITIAL_SYSTEM_USERS: SystemUserItem[] = [
    {
        id: "usr-1",
        name: "Ade Hidayat",
        position: "Senior HR Talent Specialist",
        np: "7810",
        role: "Admin / HR",
        status: "Active",
    },
    {
        id: "usr-2",
        name: "Dara Fitriani",
        position: "Lead Enterprise System Administrator",
        np: "7902",
        role: "Super Admin",
        status: "Active",
    },
    {
        id: "usr-3",
        name: "Ahmad Kurniawan",
        position: "Analyst Pengembangan SDM",
        np: "6094",
        role: "Karyawan / User",
        status: "Active",
    },
    {
        id: "usr-4",
        name: "Rian Saputra",
        position: "Teknisi Mekanikal",
        np: "08812",
        role: "Karyawan / User",
        status: "Active",
    },
    {
        id: "usr-5",
        name: "Dewi Puspita",
        position: "Analis Kompetensi & Pembelajaran",
        np: "7419",
        role: "Admin / HR",
        status: "Active",
    },
    {
        id: "usr-6",
        name: "Budi Santoso",
        position: "Koordinator Operasional Cetak",
        np: "6512",
        role: "Karyawan / User",
        status: "Inactive",
    },
];