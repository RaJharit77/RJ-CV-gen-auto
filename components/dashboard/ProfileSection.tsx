"use client";

import { UseFormRegister, UseFormSetValue } from "react-hook-form";
import { PhotoUploader } from "@/components/dashboard/PhototUploader";
import { ResumeFormValues } from "@/types/resume";

interface Props {
    lang: "fr" | "en";
    register: UseFormRegister<ResumeFormValues>;
    setValue: UseFormSetValue<ResumeFormValues>;
    photo?: string;
}

export function ProfileSection({ lang, register, setValue, photo }: Props) {
    const isFr = lang === "fr";
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900">
            <h3 className="mb-5 text-sm font-bold text-slate-900 dark:text-white">
                {isFr ? "Informations personnelles" : "Personal Information"}
            </h3>

            <div className="mb-6">
                <PhotoUploader
                    value={photo}
                    onChange={(dataUrl) => setValue(`${lang}.profile.photo`, dataUrl)}
                />
            </div>

            <div className="grid gap-5 sm:grid-cols-2">
                <input {...register(`${lang}.profile.name`)} placeholder={isFr ? "Nom complet" : "Full name"} className="input" />
                <input {...register(`${lang}.profile.title`)} placeholder={isFr ? "Titre" : "Title"} className="input" />
                <input {...register(`${lang}.profile.email`)} placeholder="Email" className="input" />
                <input {...register(`${lang}.profile.phone`)} placeholder={isFr ? "Téléphone" : "Phone"} className="input" />
                <input {...register(`${lang}.profile.address`)} placeholder={isFr ? "Adresse" : "Address"} className="input sm:col-span-2" />
                <textarea {...register(`${lang}.profile.summary`)} rows={4} placeholder={isFr ? "Résumé" : "Summary"} className="input sm:col-span-2" />
                <input {...register(`${lang}.profile.linkedin`)} placeholder="LinkedIn URL" className="input" />
                <input {...register(`${lang}.profile.github`)} placeholder="GitHub URL" className="input" />
                <input {...register(`${lang}.profile.portfolio`)} placeholder="Portfolio URL" className="input sm:col-span-2" />
            </div>
        </section>
    );
}