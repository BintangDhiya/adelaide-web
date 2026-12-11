import { TalentSummaryDashboard } from "@/components/dashboard/talent-summary-dashboard";

export default function AdminDashboardPage() {
    return (
        <TalentSummaryDashboard
            breadcrumbSection="Admin"
            pageTitle="Dashboard Admin"
            roleBadge="Akses penuh"
        />
    );
}