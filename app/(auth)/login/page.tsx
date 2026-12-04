"use client";

import {useState} from "react";
import {useRouter} from "next/navigation";
import {Button} from "@/components/ui/button";
import {Input} from "@/components/ui/input";
import {Label} from "@/components/ui/label";
import {
    DEFAULT_HOME_BY_ROLE,
    ROLE_COOKIE_NAME,
    type UserRole,
} from "@/lib/rbac";
import Image from "next/image";

const ROLES: { id: UserRole; label: string }[] = [
    {id: "ADMIN_HR", label: "Admin / HR"},
    {id: "SUPER_ADMIN", label: "Super Admin"},
    {id: "EMPLOYEE", label: "Karyawan / User"},
];

export default function LoginPage() {
    const router = useRouter();
    const [selectedRole, setSelectedRole] = useState<UserRole>("EMPLOYEE");
    const [identifier, setIdentifier] = useState("");
    const [password, setPassword] = useState("");
    const [invalid, setInvalid] = useState(false);

    const handleLogin = (e: React.FormEvent) => {
        e.preventDefault();
        if (password === "" || identifier === "") {
            setInvalid(true)
        } else {
            // Simpan role aktif ke cookie untuk simulasi sesi & route guard
            document.cookie = `${ROLE_COOKIE_NAME}=${selectedRole}; path=/; max-age=86400; SameSite=Lax`;

            setPassword("");
            setIdentifier("");
            setInvalid(false);
            router.push(DEFAULT_HOME_BY_ROLE[selectedRole]);
            router.refresh();
        }
    };

    return (
        <div className="min-h-screen bg-wave-pattern flex flex-col items-center justify-center p-4">
            <div
                className="w-full max-w-[440px] bg-white rounded-3xl shadow-[0_10px_40px_-15px_rgba(30,41,59,0.08)] border border-slate-100 p-8 sm:p-10">
                <div className="flex flex-col items-center text-center mb-8">
                    <div className="bg-white border border-slate-100 shadow-sm rounded-2xl mb-5">
                        <span className="font-extrabold tracking-wider text-blue-900 text-sm">
                              <Image
                                  src="/logo.png"
                                  alt="Company Logo"
                                  width={140}
                                  height={40}
                                  style={{objectFit: 'contain'}}
                              />
                        </span>
                    </div>
                    <h1 className="text-2xl font-extrabold tracking-tight text-slate-900">
                        ADELAIDE
                    </h1>
                    <p className="text-xs text-slate-500 mt-1.5 leading-relaxed max-w-[260px]">
                        Sistem Manajemen Talenta & Pengembangan — Perum Peruri
                    </p>
                </div>

                <form onSubmit={handleLogin} className="space-y-5">
                    <div className="space-y-2">
                        <Label
                            htmlFor="identifier"
                            className="text-[11px] font-bold tracking-wider text-slate-600 uppercase"
                        >
                            NIP / Email
                        </Label>
                        <Input
                            id="identifier"
                            type="text"
                            placeholder="Masukkan NIP atau email"
                            value={identifier}
                            aria-invalid={identifier === "" ? invalid : false}
                            onChange={(e) => setIdentifier(e.target.value)}
                            className="h-11 rounded-xl bg-slate-50/70 border-slate-200 focus-visible:ring-indigo-500"
                        />
                    </div>

                    <div className="space-y-2">
                        <Label
                            htmlFor="password"
                            className="text-[11px] font-bold tracking-wider text-slate-600 uppercase"
                        >
                            Kata Sandi
                        </Label>
                        <Input
                            id="password"
                            type="password"
                            placeholder="••••••••"
                            value={password}
                            aria-invalid={password === "" ? invalid : false}
                            onChange={(e) => setPassword(e.target.value)}
                            className="h-11 rounded-xl bg-slate-50/70 border-slate-200 focus-visible:ring-indigo-500"
                        />
                    </div>

                    <div
                        className="grid grid-cols-3 gap-1 p-1.5 bg-slate-100/80 rounded-2xl border border-slate-200/60">
                        {ROLES.map((role) => {
                            const isActive = selectedRole === role.id;
                            return (
                                <button
                                    key={role.id}
                                    type="button"
                                    onClick={() => setSelectedRole(role.id)}
                                    className={`py-2.5 px-2 text-xs font-semibold rounded-xl transition-all leading-tight cursor-pointer ${
                                        isActive
                                            ? "bg-white text-blue-600 shadow-sm"
                                            : "text-slate-600 hover:text-slate-900"
                                    }`}
                                >
                                    {role.label}
                                </button>
                            );
                        })}
                    </div>

                    <Button
                        type="submit"
                        className="w-full h-11 rounded-xl bg-adelaide-gradient text-white font-semibold text-sm shadow-md shadow-indigo-500/20 cursor-pointer"
                    >
                        Masuk
                    </Button>
                </form>

                <div className="mt-6 text-center">
                    <button
                        type="button"
                        className="text-xs text-slate-400 hover:text-slate-600 transition-colors"
                    >
                        Lupa kata sandi? Hubungi Administrator HR
                    </button>
                </div>
            </div>

            <footer className="mt-8 text-xs text-slate-500">
                © 2026 Perum Peruri · Seluruh hak cipta dilindungi
            </footer>
        </div>
    );
}