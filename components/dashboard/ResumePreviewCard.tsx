import { Download, FileText, Languages, ArrowUpRight } from "lucide-react";

export function ResumePreviewCard({ lang }: { lang: "fr" | "en" }) {
    const isFr = lang === "fr";
    return (
        <article className="group rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all hover:-translate-y-1 hover:border-indigo-300 hover:shadow-xl dark:border-slate-800 dark:bg-slate-900">
            <div className="flex items-start justify-between">
                <div className={`flex h-12 w-12 items-center justify-center rounded-xl ${isFr ? "bg-indigo-50 text-indigo-600" : "bg-violet-50 text-violet-600"}`}>
                    {isFr ? <FileText className="h-6 w-6" /> : <Languages className="h-6 w-6" />}
                </div>
                <span className={`rounded-full px-3 py-1 text-xs font-semibold ${isFr ? "bg-indigo-50 text-indigo-700" : "bg-violet-50 text-violet-700"}`}>
                    {isFr ? "Version principale" : "International"}
                </span>
            </div>
            <div className="mt-5">
                <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                    {isFr ? "CV Français" : "English Resume"}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
                    {isFr ? "Curriculum Vitae · Français" : "Curriculum Vitae · English"}
                </p>
            </div>
            <div className="mt-5 flex items-center justify-between border-t border-slate-100 pt-4 dark:border-slate-800">
                <span className="text-xs font-medium text-slate-400">PDF · A4</span>
                <a
                    href={`/api/cv/pdf?lang=${lang}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={`inline-flex items-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold text-white transition-colors ${isFr ? "bg-indigo-600 hover:bg-indigo-700" : "bg-violet-600 hover:bg-violet-700"}`}
                >
                    <Download className="h-4 w-4" /> {isFr ? "Prévisualiser" : "Preview"}
                    <ArrowUpRight className="h-3.5 w-3.5" />
                </a>
            </div>
        </article>
    );
}