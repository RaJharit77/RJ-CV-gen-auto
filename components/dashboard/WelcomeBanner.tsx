import { Sparkles, FileText, ShieldCheck } from "lucide-react";

export function WelcomeBanner({ userName }: { userName: string }) {
    return (
        <section className="relative isolate overflow-hidden rounded-3xl bg-linear-to-br from-slate-900 via-indigo-950 to-slate-900 px-6 py-8 shadow-2xl sm:px-9 sm:py-10">
            <div className="absolute -right-20 -top-32 -z-10 h-80 w-80 rounded-full bg-indigo-500/20 blur-3xl" />
            <div className="absolute -bottom-40 left-1/3 -z-10 h-72 w-72 rounded-full bg-violet-500/20 blur-3xl" />
            <div className="relative flex flex-col justify-between gap-8 lg:flex-row lg:items-center">
                <div className="max-w-2xl space-y-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/10 px-3 py-1.5 text-xs font-medium text-indigo-300">
                        <Sparkles className="h-3.5 w-3.5" /> Lumina Resume Workspace
                    </div>
                    <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
                        Bonjour, {userName}.
                    </h1>
                    <p className="max-w-xl text-sm leading-7 text-slate-400 sm:text-base">
                        Gérez votre identité professionnelle et générez des CV bilingues prêts à l&apos;emploi.
                    </p>
                    <div className="flex flex-wrap items-center gap-3 pt-2 text-xs text-slate-400">
                        <span className="flex items-center gap-2"><ShieldCheck className="h-4 w-4 text-emerald-400" /> Espace sécurisé</span>
                        <span className="h-1 w-1 rounded-full bg-slate-600" />
                        <span className="flex items-center gap-2"><FileText className="h-4 w-4 text-indigo-400" /> Export PDF A4</span>
                    </div>
                </div>
            </div>
        </section>
    );
}