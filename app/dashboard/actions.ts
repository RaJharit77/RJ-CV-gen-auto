"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";
import { auth } from "@/lib/auth";

export async function updateResume(data: Record<string, unknown>) {
    const session = await auth();

    if (!session) {
        throw new Error("Non autorisé");
    }

    // Rechercher le CV existant
    const existing = await prisma.resume.findFirst();

    if (existing) {
        // Mettre à jour le CV
        await prisma.resume.update({
            where: { id: existing.id },
            data: data
        });
    } else {
        // Créer un nouveau CV
        await prisma.resume.create({
            data: data
        });
    }

    revalidatePath("/dashboard");
}
