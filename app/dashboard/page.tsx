import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import ResumeForm from "@/components/pdf/ResumePDFForm";

import {
    ArrowUpRight,
    Download,
    FileText,
    Languages,
    LogOut,
    ShieldCheck,
    Sparkles,
    UserRound,
} from "lucide-react";
import type { ResumeFormInitialData } from "@/types/resume";

async function DashboardContent() {
    await connection();

    const session = await auth();

    if (!session?.user) {
        redirect("/login");
    }

    let resume = await prisma.resume.findFirst();

    if (!resume) {
        resume = await prisma.resume.create({
            data: {},
        });
    }

    const initialData = resume as unknown as ResumeFormInitialData;

    const userName =
        session.user.name?.trim().split(/\s+/)[0] || "Utilisateur";

    return (
        <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">

            {/* Welcome */}
            <section className="relative isolate overflow-hidden rounded-3xl bg-slate-950 px-6 py-8 shadow-xl sm:px-9 sm:py-10">

                <div className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-blue-600/20 blur-3xl" />

                <div className="absolute -bottom-40 left-1/3 -z-10 h-72 w-72 rounded-full bg-indigo-500/20 blur-3xl" />

                <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">

                    <div className="max-w-2xl space-y-4">

                        <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs font-medium text-blue-300">
                            <Sparkles className="h-3.5 w-3.5" />
                            Personal Resume Workspace
                        </div>

                        <div className="space-y-2">

                            <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                                Bonjour, {userName}.
                            </h1>

                            <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                                Gérez votre identité professionnelle,
                                actualisez vos expériences et créez
                                des CV professionnels prêts à être téléchargés.
                            </p>

                        </div>

                        <div className="flex flex-wrap items-center gap-3 pt-2">

                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                <ShieldCheck className="h-4 w-4 text-emerald-400" />
                                Espace sécurisé
                            </div>

                            <span className="h-1 w-1 rounded-full bg-slate-600" />

                            <div className="flex items-center gap-2 text-xs text-slate-400">
                                <FileText className="h-4 w-4 text-blue-400" />
                                Export PDF A4
                            </div>

                        </div>

                    </div>

                    <div className="flex shrink-0 items-center gap-4 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-sm">

                        <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-500/15 text-blue-400">
                            <FileText className="h-7 w-7" />
                        </div>

                        <div>
                            <p className="text-2xl font-bold text-white">
                                02
                            </p>

                            <p className="text-xs text-slate-400">
                                Versions disponibles
                            </p>

                            <p className="mt-1 text-xs font-medium text-emerald-400">
                                Français · English
                            </p>
                        </div>

                    </div>

                </div>
            </section>

            {/* Section heading */}
            <section className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">

                <div>

                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600">
                        Workspace
                    </p>

                    <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 dark:text-white">
                        Gestion de votre CV
                    </h2>

                    <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                        Deux versions linguistiques, une seule interface de gestion.
                    </p>

                </div>

            </section>

            {/* CV cards */}
            <section className="grid gap-5 md:grid-cols-2">

                {/* French CV */}
                <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-blue-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">

                    <div className="flex items-start justify-between">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                            <FileText className="h-6 w-6" />
                        </div>

                        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                            Version principale
                        </span>

                    </div>

                    <div className="mt-5">

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            CV Français
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Curriculum Vitae · Français
                        </p>

                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">

                        <span className="text-xs font-medium text-slate-400">
                            Format PDF · A4
                        </span>

                        <a
                            href="/api/cv/pdf?lang=fr"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-blue-700"
                        >
                            <Download className="h-4 w-4" />
                            Prévisualiser
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                    </div>

                </article>

                {/* English CV */}
                <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-lg dark:border-slate-800 dark:bg-slate-900">

                    <div className="flex items-start justify-between">

                        <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                            <Languages className="h-6 w-6" />
                        </div>

                        <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
                            International
                        </span>

                    </div>

                    <div className="mt-5">

                        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                            English Resume
                        </h3>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Curriculum Vitae · English
                        </p>

                    </div>

                    <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">

                        <span className="text-xs font-medium text-slate-400">
                            PDF format · A4
                        </span>

                        <a
                            href="/api/cv/pdf?lang=en"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-700"
                        >
                            <Download className="h-4 w-4" />
                            Preview
                            <ArrowUpRight className="h-3.5 w-3.5" />
                        </a>

                    </div>

                </article>

            </section>

            {/* Resume editor */}
            <section
                id="resume-editor"
                className="scroll-mt-24 space-y-5"
            >

                <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">

                    <div>

                        <h2 className="text-xl font-bold text-slate-900 dark:text-white">
                            Éditeur de contenu
                        </h2>

                        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
                            Modifiez les informations de vos deux CV.
                        </p>

                    </div>

                    <div className="inline-flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">

                        <UserRound className="h-4 w-4" />

                        Espace administrateur

                    </div>

                </div>

                <ResumeForm initialData={initialData} />

            </section>

            {/* Footer */}
            <footer className="border-t border-slate-200 py-5 text-center dark:border-slate-800">

                <p className="text-xs text-slate-400">
                    Resume Studio · Personal CV Management ·{" "}
                    {new Date().getFullYear()}
                </p>

            </footer>

        </main>
    );
}

/**
 * Dashboard loading skeleton
 */
function DashboardSkeleton() {
    return (
        <div className="mx-auto max-w-7xl animate-pulse space-y-6 px-4 py-8">

            <div className="h-52 rounded-3xl bg-slate-200 dark:bg-slate-800" />

            <div className="grid gap-5 md:grid-cols-2">

                <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800" />

                <div className="h-48 rounded-2xl bg-slate-200 dark:bg-slate-800" />

            </div>

            <div className="h-96 rounded-2xl bg-slate-200 dark:bg-slate-800" />

        </div>
    );
}

/**
 * Dashboard page
 */
export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-[#080F1D]">

            {/* Navigation */}
            <nav className="sticky top-0 z-50 border-b border-slate-200/80 bg-white/85 backdrop-blur-xl dark:border-slate-800 dark:bg-[#0B1220]/90">

                <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">

                    <a
                        href="/dashboard"
                        className="flex items-center gap-3"
                    >

                        <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/20">
                            <FileText className="h-5 w-5" />
                        </div>

                        <div>

                            <p className="text-sm font-bold tracking-tight text-slate-900 dark:text-white">
                                Resume Studio
                            </p>

                            <p className="text-[10px] font-medium tracking-wider text-slate-400">
                                ADMINISTRATION
                            </p>

                        </div>

                    </a>

                    <div className="flex items-center gap-3">

                        <span className="hidden text-xs font-medium text-slate-500 sm:block dark:text-slate-400">
                            Personal Workspace
                        </span>

                        <form
                            action={async () => {
                                "use server";

                                await signOut({
                                    redirectTo: "/login",
                                });
                            }}
                        >

                            <button
                                type="submit"
                                className="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 transition-colors hover:border-red-200 hover:bg-red-50 hover:text-red-600 dark:border-slate-700 dark:text-slate-300 dark:hover:border-red-900 dark:hover:bg-red-500/10 dark:hover:text-red-400"
                            >

                                <LogOut className="h-4 w-4" />

                                <span className="hidden sm:inline">
                                    Déconnexion
                                </span>

                            </button>

                        </form>

                    </div>

                </div>

            </nav>

            <Suspense fallback={<DashboardSkeleton />}>
                <DashboardContent />
            </Suspense>

        </div>
    );
}