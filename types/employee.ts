export type EmployeeCategoryFilter =
    | "Semua Kategori Jabatan"
    | "Kepala Divisi"
    | "Kepala Departemen"
    | "Kepala Unit (Kaunit)"
    | "Kepala Seksi (Kasek)"
    | "Ahli Muda"
    | "Ahli Pertama"
    | "Staff";

export interface EmployeeDirectoryItem {
    id: string;
    name: string;
    np: string;
    position: string;
    unit: string;
    rankGrade: string;
    category: string;
}