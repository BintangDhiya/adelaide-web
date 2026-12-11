import { TalentSummaryDashboard } from "@/components/dashboard/talent-summary-dashboard";

export default function SuperAdminDashboardPage() {
    return (
        <TalentSummaryDashboard
            breadcrumbSection="Super Admin"
            pageTitle="Dashboard Super Admin"
            roleBadge="Kontrol sistem"
        />
    );
}