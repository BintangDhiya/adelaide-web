import { EmployeeDirectoryView } from "@/components/employees/employee-directory-view";

export default function AdminEmployeeDirectoryPage() {
    return (
        <EmployeeDirectoryView
            screenLabel="SCREEN – ADMIN"
            roleBadgeClassName="bg-blue-50 text-blue-600"
            totalDirectoryCount={3069}
        />
    );
}