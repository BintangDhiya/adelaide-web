import { EmployeeDirectoryView } from "@/components/employees/employee-directory-view";

export default function SuperAdminEmployeeDirectoryPage() {
    return (
        <EmployeeDirectoryView
            breadcrumbSection="Super Admin"
            totalDirectoryCount={3069}
        />
    );
}