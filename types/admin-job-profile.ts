export type JobProfileStatus = "Lengkap" | "Belum diisi";

export type LearningPathItemStatus = "Wajib" | "Rekomendasi";

export interface LearningPathStep {
    id: string;
    title: string;
    subtitle: string;
    status: LearningPathItemStatus;
    kind: "done" | "progress" | "spark";
}

export interface AdminJobProfileRecord {
    id: string;
    name: string;
    np: string;
    position: string;
    directorate: string;
    grade: number;
    profileStatus: JobProfileStatus;
    learningPathSummary: string;
    jobCode: string;
    positionLevel: string;
    interviewStatus: string;
    hardSkills: string[];
    requiredCertifications: string[];
    learningSteps: LearningPathStep[];
}

export interface AddJobProfileFormValues {
    nameOrTitle: string;
    category: string;
    notes: string;
}

export interface LearningPathStepFormValues {
    title: string;
    subtitle: string;
    status: LearningPathItemStatus;
}

export interface EditStandardFormValues {
    jobCode: string;
    grade: string;
    positionLevel: string;
}