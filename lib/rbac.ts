export type UserRole = "ADMIN_HR" | "SUPER_ADMIN" | "EMPLOYEE";

export const ROLE_COOKIE_NAME = "adelaide_role";

export const DEFAULT_HOME_BY_ROLE: Record<UserRole, string> = {
    ADMIN_HR: "/dashboard",
    SUPER_ADMIN: "/super-admin/dashboard",
    EMPLOYEE: "/employee/dashboard",
};

const ADMIN_HR_ROUTES = [
    "/dashboard",
    "/struktur-organisasi",
    "/job-profile",
    "/direktori-karyawan",
    "/kompetensi",
    "/tna",
    "/sertifikasi",
    "/job-fit",
];

const SUPER_ADMIN_ROUTES = ["/super-admin"];
const EMPLOYEE_ROUTES = ["/employee"];

export function isAuthorizedForPath(role: UserRole, pathname: string): boolean {
    if (role === "EMPLOYEE") {
        return EMPLOYEE_ROUTES.some((prefix) => pathname.startsWith(prefix));
    }

    if (role === "SUPER_ADMIN") {
        return SUPER_ADMIN_ROUTES.some((prefix) => pathname.startsWith(prefix));
    }

    if (role === "ADMIN_HR") {
        return ADMIN_HR_ROUTES.some(
            (route) => pathname === route || pathname.startsWith(`${route}/`)
        );
    }

    return false;
}