import { Suspense } from "react";
import { connection } from "next/server";
import { redirect } from "next/navigation";
import { auth } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { DashboardHeader } from "@/components/dashboard/DashboardHeader";
import { WelcomeBanner } from "@/components/dashboard/WelcomeBanner";
import { ResumePreviewCard } from "@/components/dashboard/ResumePreviewCard";
import ResumeForm from "@/components/pdf/ResumePDFForm";

async function DashboardContent() {
    await connection();
    const session = await auth();
    if (!session?.user) redirect("/login");

    let resume = await prisma.resume.findFirst();
    if (!resume) resume = await prisma.resume.create({ data: {} });

    const userName = session.user.name?.trim().split(/\s+/)[0] || "Utilisateur";

    return (
        <main className="mx-auto w-full max-w-7xl space-y-8 px-4 py-8 sm:px-6 lg:px-8">
            <WelcomeBanner userName={userName} />
            <section className="grid gap-5 md:grid-cols-2">
                <ResumePreviewCard lang="fr" />
                <ResumePreviewCard lang="en" />
            </section>
            <section className="space-y-5">
                <h2 className="text-xl font-bold text-slate-900 dark:text-white">Éditeur de contenu</h2>
                <ResumeForm initialData={resume as unknown as Parameters<typeof ResumeForm>[0]["initialData"]} />
            </section>
        </main>
    );
}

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