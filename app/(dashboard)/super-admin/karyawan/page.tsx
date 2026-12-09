import { EmployeeDirectoryView } from "@/components/employees/employee-directory-view";

export default function SuperAdminEmployeeDirectoryPage() {
    return (
        <EmployeeDirectoryView
            screenLabel="SCREEN – SUPER ADMIN"
            roleBadgeClassName="bg-slate-900 text-white"
            totalDirectoryCount={3069}
        />
    );
}