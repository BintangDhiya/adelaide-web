export interface FunctionalCompetencyItem {
    id: string;
    competency: string;
    source: string;
}

export interface EmployeeJobFamilyData {
    jobFamilyName: string;
    scopeDescription: string;
    autoAssignmentNote: string;
    competencySubtitle: string;
    competencies: FunctionalCompetencyItem[];
    footerNote: string;
}