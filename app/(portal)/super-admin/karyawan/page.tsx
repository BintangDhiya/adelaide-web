import { EmployeeDirectoryView } from "@/components/employees-directory/employee-directory-view";

export default function SuperAdminEmployeeDirectoryPage() {
    return (
        <EmployeeDirectoryView
            breadcrumbSection="Super Admin"
            totalDirectoryCount={3069}
        />
    );
}