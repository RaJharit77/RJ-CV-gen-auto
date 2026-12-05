"use client";

export function EditorTabs({
    active,
    onChange,
}: {
    active: "fr" | "en";
    onChange: (lang: "fr" | "en") => void;
}) {
    return (
        <div className="flex gap-1 rounded-2xl border border-slate-200 bg-white p-1.5 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <button
                onClick={() => onChange("fr")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition-all ${active === "fr"
                        ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                        : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                    }`}
            >
                🇫🇷 Français
            </button>
            <button
                onClick={() => onChange("en")}
                className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition-all ${active === "en"
                        ? "bg-violet-600 text-white shadow-md shadow-violet-600/20"
                        : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                    }`}
            >
                🇬🇧 English
            </button>
        </div>
    );
}