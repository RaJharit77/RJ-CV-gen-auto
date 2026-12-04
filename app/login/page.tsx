"use client";

import { Suspense, useState } from "react";
import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import {
    ArrowRight,
    AlertCircle,
    CheckCircle2,
    FileText,
    ShieldCheck,
    Sparkles,
    LockKeyhole,
    Loader2,
} from "lucide-react";

function LoginContent() {
    const searchParams = useSearchParams();
    const error = searchParams.get("error");
    const [isLoading, setIsLoading] = useState(false);

    const errorMessage =
        error === "AccessDenied"
            ? "Ce compte GitHub n'est pas autorisé à accéder à cet espace."
            : error
                ? "Une erreur est survenue pendant la connexion. Veuillez réessayer."
                : null;

    const handleLogin = async () => {
        setIsLoading(true);

        try {
            await signIn("github", {
                callbackUrl: "/dashboard",
            });
        } catch (error) {
            console.error("GitHub authentication error:", error);
            setIsLoading(false);
        }
    };

    return (
        <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-slate-50 px-4 py-10 dark:bg-[#080F1D]">

            {/* Background decorations */}
            <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-blue-500/10 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-40 -right-40 h-96 w-96 rounded-full bg-indigo-500/10 blur-3xl" />

            <div className="relative grid w-full max-w-5xl overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-2xl shadow-slate-900/5 dark:border-slate-800 dark:bg-slate-950 lg:grid-cols-2">

                {/* Left presentation */}
                <section className="relative hidden min-h-[650px] flex-col justify-between overflow-hidden bg-[#0B1426] p-10 lg:flex xl:p-12">
                    <div className="absolute -right-28 -top-20 h-96 w-96 rounded-full bg-blue-600/20 blur-3xl" />
                    <div className="absolute -bottom-32 -left-20 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />

                    <div className="relative">
                        <div className="flex items-center gap-3">
                            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white shadow-lg shadow-blue-600/30">
                                <FileText className="h-6 w-6" />
                            </div>
                            <div>
                                <p className="text-base font-bold text-white">
                                    Resume Studio
                                </p>
                                <p className="text-[10px] font-medium tracking-[0.2em] text-slate-400">
                                    PERSONAL WORKSPACE
                                </p>
                            </div>
                        </div>

                        <div className="mt-24 space-y-5">
                            <div className="inline-flex items-center gap-2 rounded-full border border-blue-400/20 bg-blue-400/10 px-3 py-1.5 text-xs font-medium text-blue-300">
                                <Sparkles className="h-3.5 w-3.5" />
                                Professional identity management
                            </div>

                            <h1 className="max-w-md text-4xl font-bold leading-tight tracking-tight text-white xl:text-5xl">
                                Votre parcours.
                                <span className="block text-blue-400">
                                    Votre identité.
                                </span>
                                Votre avenir.
                            </h1>

                            <p className="max-w-sm text-sm leading-7 text-slate-400">
                                Un espace personnel pour concevoir, gérer et
                                exporter vos documents professionnels en
                                français et en anglais.
                            </p>
                        </div>

                        {/* Preview card */}
                        <div className="mt-12 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-xl">
                            <div className="flex items-center justify-between">
                                <div className="flex items-center gap-3">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-500/15 text-blue-400">
                                        <FileText className="h-5 w-5" />
                                    </div>
                                    <div>
                                        <p className="text-sm font-semibold text-white">
                                            Your Resume
                                        </p>
                                        <p className="text-xs text-slate-400">
                                            A4 Professional Document
                                        </p>
                                    </div>
                                </div>
                                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                            </div>

                            <div className="mt-5 grid grid-cols-2 gap-3">
                                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                                    <p className="text-lg font-bold text-white">FR</p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        Français
                                    </p>
                                </div>
                                <div className="rounded-xl border border-white/10 bg-white/5 p-3">
                                    <p className="text-lg font-bold text-white">EN</p>
                                    <p className="mt-1 text-xs text-slate-400">
                                        English
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative flex items-center justify-between text-xs text-slate-500">
                        <span>Resume Studio © {new Date().getFullYear()}</span>
                        <span>Private workspace</span>
                    </div>
                </section>

                {/* Right login */}
                <section className="flex min-h-[600px] flex-col justify-center p-7 sm:p-12 lg:p-10 xl:p-14">
                    <div className="mb-12 flex items-center gap-3 lg:hidden">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
                            <FileText className="h-5 w-5" />
                        </div>
                        <div>
                            <p className="font-bold text-slate-900 dark:text-white">
                                Resume Studio
                            </p>
                            <p className="text-[10px] tracking-widest text-slate-400">
                                PERSONAL WORKSPACE
                            </p>
                        </div>
                    </div>

                    <div className="mx-auto w-full max-w-sm">
                        <div className="mb-8">
                            <div className="mb-6 flex h-14 w-14 items-center justify-center rounded-2xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                                <LockKeyhole className="h-7 w-7" />
                            </div>

                            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-blue-600 dark:text-blue-400">
                                Espace sécurisé
                            </p>

                            <h2 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 dark:text-white">
                                Bienvenue.
                            </h2>

                            <p className="mt-3 text-sm leading-6 text-slate-500 dark:text-slate-400">
                                Connectez-vous pour accéder à votre tableau
                                de bord et gérer vos CV.
                            </p>
                        </div>

                        {errorMessage && (
                            <div
                                role="alert"
                                className="mb-6 flex gap-3 rounded-xl border border-red-200 bg-red-50 p-4 dark:border-red-900/50 dark:bg-red-500/10"
                            >
                                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-red-600 dark:text-red-400" />
                                <p className="text-sm leading-6 text-red-700 dark:text-red-300">
                                    {errorMessage}
                                </p>
                            </div>
                        )}

                        <div className="space-y-5">
                            <button
                                type="button"
                                onClick={handleLogin}
                                disabled={isLoading}
                                className="group flex w-full items-center justify-center gap-3 rounded-xl bg-slate-950 px-5 py-4 text-sm font-semibold text-white shadow-lg shadow-slate-900/10 transition-all hover:-translate-y-0.5 hover:bg-slate-800 hover:shadow-xl disabled:cursor-not-allowed disabled:opacity-60 dark:bg-white dark:text-slate-950 dark:hover:bg-slate-200"
                            >
                                {isLoading ? (
                                    <Loader2 className="h-5 w-5 animate-spin" />
                                ) : (
                                    <svg
                                        viewBox="0 0 24 24"
                                        className="h-5 w-5 fill-current"
                                        aria-hidden="true"
                                    >
                                        <path d="M12 .9a11.1 11.1 0 0 0-3.51 21.63c.55.1.76-.24.76-.54v-2.1c-3.1.68-3.76-1.32-3.76-1.32-.5-1.3-1.24-1.64-1.24-1.64-1.01-.69.08-.68.08-.68 1.12.08 1.7 1.15 1.7 1.15.99 1.69 2.6 1.2 3.23.92.1-.72.39-1.2.71-1.48-2.47-.28-5.07-1.24-5.07-5.5 0-1.21.43-2.2 1.14-2.98-.11-.28-.5-1.41.11-2.94 0 0 .93-.3 3.05 1.14a10.6 10.6 0 0 1 5.55 0c2.12-1.44 3.05-1.14 3.05-1.14.61 1.53.22 2.66.11 2.94.71.78 1.14 1.77 1.14 2.98 0 4.27-2.6 5.21-5.08 5.49.4.35.76 1.03.76 2.08v3.08c0 .3.2.65.77.54A11.1 11.1 0 0 0 12 .9Z" />
                                    </svg>
                                )}

                                {isLoading
                                    ? "Connexion en cours..."
                                    : "Continuer avec GitHub"}

                                {!isLoading && (
                                    <ArrowRight className="ml-auto h-4 w-4 transition-transform group-hover:translate-x-1" />
                                )}
                            </button>

                            <div className="flex items-center gap-3">
                                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                                <span className="text-[10px] font-medium uppercase tracking-widest text-slate-400">
                                    Accès privé
                                </span>
                                <div className="h-px flex-1 bg-slate-200 dark:bg-slate-800" />
                            </div>

                            <div className="space-y-3 rounded-xl border border-slate-200 bg-slate-50 p-4 dark:border-slate-800 dark:bg-slate-900/60">
                                <div className="flex items-center gap-2">
                                    <ShieldCheck className="h-4 w-4 text-emerald-500" />
                                    <p className="text-xs font-semibold text-slate-800 dark:text-slate-200">
                                        Authentification sécurisée
                                    </p>
                                </div>
                                <p className="text-xs leading-5 text-slate-500 dark:text-slate-400">
                                    Seul le compte GitHub autorisé par le
                                    propriétaire peut accéder à cet espace
                                    d'administration.
                                </p>
                            </div>
                        </div>

                        <div className="mt-10 flex items-center justify-center gap-2 text-xs text-slate-400">
                            <CheckCircle2 className="h-3.5 w-3.5 text-emerald-500" />
                            Secure authentication powered by GitHub
                        </div>
                    </div>
                </section>
            </div>
        </main>
    );
}

function LoginSkeleton() {
    return (
        <div className="flex min-h-screen items-center justify-center bg-slate-50 dark:bg-[#080F1D]">
            <div className="h-10 w-10 animate-spin rounded-full border-4 border-blue-600 border-t-transparent" />
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense fallback={<LoginSkeleton />}>
            <LoginContent />
        </Suspense>
    );
}