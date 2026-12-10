// app/(dashboard)/direktori-karyawan/page.tsx
import { EmployeeDirectoryView } from "@/components/employees/employee-directory-view";

export default function AdminEmployeeDirectoryPage() {
    return (
        <EmployeeDirectoryView
            breadcrumbSection="Admin"
            totalDirectoryCount={3069}
        />
    );
}