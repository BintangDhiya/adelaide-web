import type { EmployeeJobFamilyData } from "@/types/employee-job-family";

export const EMPLOYEE_JOB_FAMILY_DATA: EmployeeJobFamilyData = {
    jobFamilyName: "Production",
    scopeDescription:
        "Ditentukan otomatis dari jabatan & unit kerja pada Direktori Karyawan — bukan input manual",
    autoAssignmentNote:
        "Bidang: Pengembangan desain produk, Proses produksi, Pengendalian kualitas produksi & bahan, Pemeliharaan sarana teknologi",
    competencySubtitle:
        "Dipakai sebagai referensi prioritas saat menyusun rekomendasi pelatihan & sertifikasi saya",
    competencies: [
        {
            id: "fc-customer-focus",
            competency: "Customer Focus",
            source: "Silabus Kompetensi Peruri 2021",
        },
        {
            id: "fc-concern-for-order",
            competency: "Concern for Order",
            source: "Silabus Kompetensi Peruri 2021",
        },
    ],
    footerNote:
        "Job Family ini otomatis mengikuti jabatan saya di Direktori Karyawan — jika saya mutasi/promosi, field ini akan menyesuaikan tanpa input manual.",
};