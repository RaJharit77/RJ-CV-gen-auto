import { Suspense } from "react";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { DashboardContent } from "@/components/dashboard/DashboardContent";

export default function DashboardPage() {
    return (
        <div className="min-h-screen bg-slate-50 dark:bg-slate-950">
            <DashboardHeader />
            <Suspense fallback={<div className="p-10 text-center text-slate-400">Chargement…</div>}>
                <DashboardContent />
            </Suspense>
        </div>
    );
}