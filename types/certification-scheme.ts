export interface CertificationSchemeItem {
    id: string;
    directorate: string;
    jobCode: string;
    positionName: string;
    grade: string;
    competencyScheme: string;
    kkniLevel: string;
    notes: string;
}

export interface CertificationSchemeFormValues {
    directorate: string;
    jobCode: string;
    positionName: string;
    grade: string;
    competencyScheme: string;
    kkniLevel: string;
    notes: string;
}

export interface EmployeeHistoryEntry {
    year: string;
    title: string;
}