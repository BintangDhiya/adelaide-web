export type LearningPathStatus =
    | "Selesai"
    | "Berlangsung"
    | "Direkomendasikan";

export interface JobRequirementItem {
    label: string;
    value: string;
    tabular?: boolean;
}

export interface CompetencyProgressItem {
    id: string;
    label: string;
    score: number;
    tone: "emerald" | "indigo";
}

export interface LearningPathItem {
    id: string;
    title: string;
    status: LearningPathStatus;
}

export interface EmployeeJobProfileData {
    positionTitle: string;
    statusBadge: string;
    syncNotice: string;
    requirements: JobRequirementItem[];
    mainDuties: string;
    requiredHardSkills: string[];
    jobFitScore: number;
    criteriaMet: string;
    jobFitSummary: string;
    competencyBreakdown: CompetencyProgressItem[];
    learningPaths: LearningPathItem[];
}