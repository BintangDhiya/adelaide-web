export type CompetencyCategory = "Inti (AKHLAK)" | "Kepemimpinan" | "Teknis";

export type CompetencyLevelNumber = 1 | 2 | 3 | 4 | 5;

export interface CompetencyItem {
    id: string;
    code: string;
    name: string;
    category: CompetencyCategory;
    jobFamily: string;
    level: CompetencyLevelNumber;
    levelName: string;
    behavioralIndicator: string;
    domesticTraining: string;
    certification: string;
}

export interface CompetencyFormValues {
    code: string;
    name: string;
    category: CompetencyCategory;
    jobFamily: string;
    level: CompetencyLevelNumber;
    levelName: string;
    behavioralIndicator: string;
    domesticTraining: string;
    certification: string;
}

export interface ProficiencyScaleItem {
    level: CompetencyLevelNumber;
    code: string;
    title: string;
    description: string;
}

export interface GradeScaleItem {
    grade: string;
    title: string;
}