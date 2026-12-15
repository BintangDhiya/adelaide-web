export type SystemRole = "Super Admin" | "Admin / HR" | "Karyawan / User";

export type UserAccountStatus = "Active" | "Inactive";

export interface SystemUserItem {
    id: string;
    name: string;
    position: string;
    np: string;
    role: SystemRole;
    status: UserAccountStatus;
}

export interface SystemUserFormValues {
    name: string;
    position: string;
    np: string;
    role: SystemRole;
    status: UserAccountStatus;
}

export interface RoleAccessSummaryItem {
    role: SystemRole;
    scope: string;
    userCount: string;
}