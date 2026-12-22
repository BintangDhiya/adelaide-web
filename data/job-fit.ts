import type {
    JobFitCandidateProfile,
    PermataSyncSummary,
    TargetPositionOption,
} from "@/types/job-fit";

export const TARGET_POSITIONS: TargetPositionOption[] = [
    {
        id: "pos-kadiv-perencanaan",
        name: "Kepala Divisi Perencanaan",
        directorate: "Direktorat Perencanaan & Pengembangan",
        grade: 19,
    },
    {
        id: "pos-kadiv-sdm",
        name: "Kadiv SDM",
        directorate: "Direktorat SDM & Umum",
        grade: 19,
    },
    {
        id: "pos-kasek",
        name: "Kasek (Kepala Seksi Operasional)",
        directorate: "Direktorat Operasi",
        grade: 17,
    },
];

export const INITIAL_JOB_FIT_PROFILES: JobFitCandidateProfile[] = [
    {
        id: "cand-ardi-bayu",
        np: "07412",
        name: "Ardi Bayu",
        currentUnit: "Divisi Perencanaan Strategis",
        currentGrade: 18,
        targetPositionId: "pos-kadiv-perencanaan",
        targetPositionName: "Kepala Divisi Perencanaan",
        deltaFromLastTraining: 12,
        technicalScore: 82,
        behavioralScore: 74,
        certificationScore: 70,
        gapRows: [
            {
                id: "g-1",
                competencyName: "Strategic Planning",
                category: "Teknis",
                requiredLevel: 4,
                currentLevel: 4,
                gap: 0,
                status: "Met",
            },
            {
                id: "g-2",
                competencyName: "Operational Risk Management",
                category: "Teknis",
                requiredLevel: 4,
                currentLevel: 3,
                gap: -1,
                status: "Coaching",
                coachingTopic: "Kalibrasi Risk Appetite & Eskalasi Unit",
            },
            {
                id: "g-3",
                competencyName: "Business Analytics",
                category: "Teknis",
                requiredLevel: 4,
                currentLevel: 2,
                gap: -2,
                status: "Gap",
            },
            {
                id: "g-4",
                competencyName: "Leadership & Decision Making",
                category: "Perilaku",
                requiredLevel: 3,
                currentLevel: 3,
                gap: 0,
                status: "Met",
            },
            {
                id: "g-5",
                competencyName: "Sertifikasi Manajemen Risiko (CSCP / IRMAPA)",
                category: "Sertifikasi",
                requiredLevel: 4,
                currentLevel: 2,
                gap: -2,
                status: "Gap",
                coachingTopic: "Persiapan Studi Kasus Komite Risiko",
            },
        ],
        recommendations: [
            {
                id: "tna-1",
                courseName: "Certified Strategic Risk Management (CSCP)",
                provider: "PPM Manajemen",
                estimatedCostIdr: 12_500_000,
                priority: "High",
                closesGap: "Sertifikasi Manajemen Risiko",
            },
            {
                id: "tna-2",
                courseName: "Advanced Business Analytics & Data Strategy",
                provider: "Binus Executive Education",
                estimatedCostIdr: 8_500_000,
                priority: "Medium",
                closesGap: "Business Analytics",
            },
            {
                id: "tna-3",
                courseName: "Enterprise Operational Risk & Internal Control",
                provider: "Peruri Academy / IRMAPA",
                estimatedCostIdr: 7_200_000,
                priority: "High",
                closesGap: "Operational Risk Management",
            },
        ],
    },
    {
        id: "cand-nina-kusuma",
        np: "06891",
        name: "Nina Kusuma",
        currentUnit: "Divisi Pengembangan Talenta",
        currentGrade: 18,
        targetPositionId: "pos-kadiv-sdm",
        targetPositionName: "Kadiv SDM",
        deltaFromLastTraining: 8,
        technicalScore: 88,
        behavioralScore: 86,
        certificationScore: 80,
        gapRows: [
            {
                id: "g-n1",
                competencyName: "Talent & Succession Architecture",
                category: "Teknis",
                requiredLevel: 4,
                currentLevel: 4,
                gap: 0,
                status: "Met",
            },
            {
                id: "g-n2",
                competencyName: "Industrial Relations & Compliance",
                category: "Sertifikasi",
                requiredLevel: 4,
                currentLevel: 3,
                gap: -1,
                status: "Coaching",
                coachingTopic: "Negosiasi Perjanjian Kerja Bersama (PKB)",
            },
        ],
        recommendations: [
            {
                id: "tna-n1",
                courseName: "Executive HR Business Partner Certification",
                provider: "PPM Manajemen",
                estimatedCostIdr: 14_000_000,
                priority: "Medium",
                closesGap: "Industrial Relations & Compliance",
            },
        ],
    },
    {
        id: "cand-budi-santoso",
        np: "07920",
        name: "Budi Santoso",
        currentUnit: "Seksi Produksi & Cetak Sekuriti",
        currentGrade: 16,
        targetPositionId: "pos-kasek",
        targetPositionName: "Kasek (Kepala Seksi Operasional)",
        deltaFromLastTraining: 5,
        technicalScore: 76,
        behavioralScore: 72,
        certificationScore: 65,
        gapRows: [
            {
                id: "g-b1",
                competencyName: "Lean Manufacturing & 5S",
                category: "Teknis",
                requiredLevel: 3,
                currentLevel: 3,
                gap: 0,
                status: "Met",
            },
            {
                id: "g-b2",
                competencyName: "Sertifikasi Ahli K3 Umum",
                category: "Sertifikasi",
                requiredLevel: 3,
                currentLevel: 2,
                gap: -1,
                status: "Gap",
            },
        ],
        recommendations: [
            {
                id: "tna-b1",
                courseName: "Sertifikasi Ahli K3 Umum (Kemnaker)",
                provider: "LSP Peruri / Mitra",
                estimatedCostIdr: 6_500_000,
                priority: "High",
                closesGap: "Sertifikasi Ahli K3 Umum",
            },
        ],
    },
];

/**
 * Formula skor awal prototype (bisa disesuaikan dengan bobot final Bu Ananta & Dara):
 * 50% Teknis + 25% Perilaku + 25% Sertifikasi, dibulatkan.
 */
export function computeJobFitScore(profile: JobFitCandidateProfile): number {
    const raw =
        profile.technicalScore * 0.5 +
        profile.behavioralScore * 0.25 +
        profile.certificationScore * 0.25;
    return Math.round(raw);
}

export function buildPermataSummary(
    profile: JobFitCandidateProfile
): PermataSyncSummary {
    const score = computeJobFitScore(profile);
    const readinessTier: PermataSyncSummary["readinessTier"] =
        score >= 85
            ? "Siap"
            : score >= 75
                ? "Hampir Siap"
                : "Perlu Pengembangan";

    return {
        employeeNp: profile.np,
        employeeName: profile.name,
        targetPosition: profile.targetPositionName,
        jobFitScore: score,
        readinessTier,
        sourceSystem: "ADELAIDE",
        targetSystem: "PERMATA",
        syncedAt: new Date().toLocaleString("id-ID", {
            dateStyle: "medium",
            timeStyle: "short",
        }),
    };
}