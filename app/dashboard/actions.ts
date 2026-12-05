"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";
import { translateResumeToEnglish } from "@/lib/translate";

export async function updateResume(data: Record<string, unknown>) {
    const session = await auth();
    if (!session) throw new Error("Non autorisé");

    const existing = await prisma.resume.findFirst();
    if (existing) {
        await prisma.resume.update({ where: { id: existing.id }, data });
    } else {
        await prisma.resume.create({ data });
    }
    revalidatePath("/dashboard");
}

export async function translateFromFrench() {
    const session = await auth();
    if (!session) throw new Error("Non autorisé");

    const resume = await prisma.resume.findFirst();
    if (!resume) throw new Error("Aucun CV trouvé");

    const fr = {
        profile: resume.profileFr as any,
        experiences: (resume.experienceFr as any[]) ?? [],
        education: (resume.educationFr as any[]) ?? [],
        skills: (resume.skillsFr as string[]) ?? [],
        languages: (resume.languagesFr as any[]) ?? [],
        interests: (resume.interestsFr as string[]) ?? [],
    };

    const en = await translateResumeToEnglish(fr);

    // On ne remplace que les champs textuels, on garde les IDs et les photos
    const enMerged = {
        profile: { ...(resume.profileEn as any), ...en.profile },
        experiences: (resume.experienceEn as any[])?.map((exp, i) => ({
            ...exp,
            description: en.experiences[i]?.description ?? exp.description,
        })) ?? [],
        education: (resume.educationEn as any[])?.map((edu, i) => ({
            ...edu,
            degree: en.education[i]?.degree ?? edu.degree,
        })) ?? [],
        skills: en.skills,
        languages: (resume.languagesEn as any[])?.map((l, i) => ({
            ...l,
            name: en.languages[i]?.name ?? l.name,
            level: en.languages[i]?.level ?? l.level,
        })) ?? [],
        interests: en.interests,
    };

    await prisma.resume.update({
        where: { id: resume.id },
        data: {
            profileEn: enMerged.profile,
            experienceEn: enMerged.experiences,
            educationEn: enMerged.education,
            skillsEn: enMerged.skills,
            languagesEn: enMerged.languages,
            interestsEn: enMerged.interests,
        },
    });

    revalidatePath("/dashboard");
}