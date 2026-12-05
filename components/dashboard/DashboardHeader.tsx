"use client";

import { signOut } from "next-auth/react";
import { LogOut, Sparkles } from "lucide-react";

export function DashboardHeader() {
    return (
        <header className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/80 backdrop-blur-xl dark:border-slate-800 dark:bg-slate-950/80">
            <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
                <a href="/dashboard" className="flex items-center gap-3">
                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-linear-to-br from-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/25">
                        <Sparkles className="h-5 w-5" />
                    </div>
                    <div>
                        <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                            Lumina CV
                        </p>
                        <p className="text-[10px] font-medium tracking-wider text-slate-400">
                            PERSONAL WORKSPACE
                        </p>
                    </div>
                </a>
                <button
                    onClick={() => signOut({ callbackUrl: "/login" })}
                    className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:text-slate-300"
                >
                    <LogOut className="h-4 w-4" />
                    <span className="hidden sm:inline">Déconnexion</span>
                </button>
            </div>
        </header>
    );
}