import { NextResponse, type NextRequest } from "next/server";
import {
    DEFAULT_HOME_BY_ROLE,
    ROLE_COOKIE_NAME,
    isAuthorizedForPath,
    type UserRole,
} from "@/lib/rbac";

const PROTECTED_PREFIXES = [
    "/dashboard",
    "/struktur-organisasi",
    "/job-profile",
    "/direktori-karyawan",
    "/kompetensi",
    "/tna",
    "/sertifikasi",
    "/super-admin",
    "/employee",
    "/job-fit",
];

function parseRole(value?: string): UserRole | null {
    if (value === "ADMIN_HR" || value === "SUPER_ADMIN" || value === "EMPLOYEE") {
        return value;
    }
    return null;
}

export function proxy(request: NextRequest) {
    const { pathname } = request.nextUrl;
    const isProtected = PROTECTED_PREFIXES.some(
        (prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`)
    );

    if (!isProtected) {
        return NextResponse.next();
    }

    const role = parseRole(request.cookies.get(ROLE_COOKIE_NAME)?.value);

    // Jika belum memilih/login role, arahkan ke /login
    if (!role) {
        const loginUrl = new URL("/login", request.url);
        loginUrl.searchParams.set("redirectTo", pathname);
        return NextResponse.redirect(loginUrl);
    }

    // Jika role tidak berhak mengakses URL tujuan, redirect ke home role tersebut
    if (!isAuthorizedForPath(role, pathname)) {
        const homeUrl = new URL(DEFAULT_HOME_BY_ROLE[role], request.url);
        homeUrl.searchParams.set("denied", "1");
        return NextResponse.redirect(homeUrl);
    }

    return NextResponse.next();
}

export const config = {
    matcher: [
        "/dashboard/:path*",
        "/struktur-organisasi/:path*",
        "/job-profile/:path*",
        "/direktori-karyawan/:path*",
        "/kompetensi/:path*",
        "/tna/:path*",
        "/sertifikasi/:path*",
        "/super-admin/:path*",
        "/employee/:path*",
        "/job-fit",
    ],
};