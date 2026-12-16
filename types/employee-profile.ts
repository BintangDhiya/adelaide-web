export interface ProfileMetricCard {
    id: string;
    label: string;
    value: string;
    subtitle: string;
    tone: "indigo" | "emerald" | "amber";
}

export interface TrainingHistoryRow {
    id: string;
    title: string;
    year: string;
}

export interface AssignmentTimelineItem {
    id: string;
    period: string;
    roleTitle: string;
    unitSubtitle: string;
    isCurrent?: boolean;
    jobProfileHref?: string;
}

export interface EmployeeProfileData {
    name: string;
    initials: string;
    np: string;
    birthDate: string;
    workUnit: string;
    positionTitle: string;
    metrics: ProfileMetricCard[];
    syncNotice: string;
    jobFamily: string;
    educationLevel: string;
    institution: string;
    graduationYear: string;
    trainings: TrainingHistoryRow[];
    certifications: string[];
    assignments: AssignmentTimelineItem[];
}

export interface ProfileChangeRequestValues {
    fieldName: string;
    newValue: string;
    reason: string;
}

export interface SubmittedChangeRequest extends ProfileChangeRequestValues {
    id: string;
    submittedAt: string;
}