export type GapStatus = "Met" | "Gap" | "Coaching";
export type TnaPriority = "High" | "Medium" | "Low";

export interface CompetencyGapRow {
    id: string;
    competencyName: string;
    category: "Teknis" | "Perilaku" | "Sertifikasi";
    requiredLevel: number;
    currentLevel: number;
    gap: number; // currentLevel - requiredLevel (negatif = kurang)
    status: GapStatus;
    coachingTopic?: string;
}

export interface TnaRecommendationItem {
    id: string;
    courseName: string;
    provider: string;
    estimatedCostIdr: number;
    priority: TnaPriority;
    closesGap: string;
    addedToPlan?: boolean;
}

export interface JobFitCandidateProfile {
    id: string;
    np: string;
    name: string;
    currentUnit: string;
    currentGrade: number;
    targetPositionId: string;
    targetPositionName: string;
    deltaFromLastTraining: number;
    technicalScore: number; // 0-100
    behavioralScore: number; // 0-100
    certificationScore: number; // 0-100
    gapRows: CompetencyGapRow[];
    recommendations: TnaRecommendationItem[];
    lastSyncedAt?: string;
    lastSyncedScore?: number;
}

export interface TargetPositionOption {
    id: string;
    name: string;
    directorate: string;
    grade: number;
}

export interface PermataSyncSummary {
    employeeNp: string;
    employeeName: string;
    targetPosition: string;
    jobFitScore: number;
    readinessTier: "Siap" | "Hampir Siap" | "Perlu Pengembangan";
    sourceSystem: "ADELAIDE";
    targetSystem: "PERMATA";
    syncedAt: string;
}