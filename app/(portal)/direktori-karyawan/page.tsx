import { EmployeeDirectoryView } from "@/components/employees-directory/employee-directory-view";

export default function AdminEmployeeDirectoryPage() {
    return (
        <EmployeeDirectoryView
            breadcrumbSection="Admin"
            totalDirectoryCount={3069}
        />
    );
}