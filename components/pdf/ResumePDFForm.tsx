"use client";

import { useState, type ElementType, type ReactNode } from "react";
import {
    useForm,
    useFieldArray,
    Controller,
    type Control,
    type UseFormRegister,
} from "react-hook-form";
import { useRouter } from "next/navigation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { updateResume } from "@/app/dashboard/actions";
import {
    normalizeResume,
    type ResumeFormInitialData,
    type ResumeFormValues,
} from "@/types/resume";
import {
    UserRound,
    BriefcaseBusiness,
    GraduationCap,
    Code2,
    Languages,
    Heart,
    Plus,
    Trash2,
    Save,
    Globe,
    Mail,
    Phone,
    MapPin,
    ExternalLink,
    FileText,
    CheckCircle2,
    AlertCircle,
    Loader2,
    ChevronRight,
    CalendarDays,
    RotateCcw,
} from "lucide-react";

type Language = "fr" | "en";

type FeedbackStatus = "success" | "error" | null;

const translations = {
    fr: {
        profile: "Informations personnelles",
        profileDescription:
            "Présentez votre identité et vos coordonnées professionnelles.",
        experiences: "Expériences professionnelles",
        experienceDescription:
            "Présentez votre parcours et vos principales réalisations.",
        education: "Formation académique",
        educationDescription:
            "Ajoutez vos diplômes et votre parcours académique.",
        skills: "Compétences techniques",
        skillsDescription:
            "Présentez vos technologies et vos domaines d'expertise.",
        languages: "Langues",
        languagesDescription:
            "Indiquez les langues que vous maîtrisez.",
        interests: "Centres d'intérêt",
        interestsDescription:
            "Partagez vos centres d'intérêt et activités personnelles.",
        name: "Nom complet",
        title: "Titre professionnel",
        email: "Adresse e-mail",
        phone: "Numéro de téléphone",
        address: "Localisation",
        summary: "Profil professionnel",
        linkedin: "Profil LinkedIn",
        github: "Profil GitHub",
        portfolio: "Portfolio personnel",
        experienceTitle: "Intitulé du poste",
        company: "Entreprise / Organisation",
        period: "Période",
        description: "Missions et réalisations",
        degree: "Diplôme / Formation",
        school: "Établissement",
        year: "Année",
        languageName: "Langue",
        languageLevel: "Niveau",
        skillPlaceholder: "React, Next.js, TypeScript...",
        interestPlaceholder: "Technologie, musique, lecture...",
        addExperience: "Ajouter une expérience",
        addEducation: "Ajouter une formation",
        addLanguage: "Ajouter une langue",
        remove: "Supprimer",
        save: "Enregistrer les modifications",
        saving: "Enregistrement...",
        reset: "Réinitialiser",
        saved: "Vos modifications ont été enregistrées avec succès.",
        error: "Une erreur est survenue lors de la sauvegarde.",
        tab: "Éditeur de CV",
        subtitle: "Complétez et personnalisez votre curriculum vitae.",
        descriptionHint: "Écrivez une réalisation par ligne.",
        skillsHint: "Séparez chaque compétence par une virgule.",
        interestsHint:
            "Séparez chaque centre d'intérêt par une virgule.",
        empty: "Aucun élément ajouté pour le moment.",
        french: "Français",
        english: "Anglais",
        version: "Version française",
        unsaved: "Vous avez des modifications non enregistrées.",
        upToDate: "Toutes les modifications sont enregistrées.",
        sections: "Sections de votre CV",
        language: "Langue du document",
        document: "Document PDF A4",
        experience: "Expérience",
        formation: "Formation",
        cancel: "Annuler",
    },

    en: {
        profile: "Personal Information",
        profileDescription:
            "Present your professional identity and contact details.",
        experiences: "Professional Experience",
        experienceDescription:
            "Showcase your career and main achievements.",
        education: "Education",
        educationDescription:
            "Add your degrees and academic background.",
        skills: "Technical Skills",
        skillsDescription:
            "Present your technologies and areas of expertise.",
        languages: "Languages",
        languagesDescription:
            "List the languages you speak.",
        interests: "Interests",
        interestsDescription:
            "Share your interests and personal activities.",
        name: "Full name",
        title: "Professional title",
        email: "Email address",
        phone: "Phone number",
        address: "Location",
        summary: "Professional summary",
        linkedin: "LinkedIn profile",
        github: "GitHub profile",
        portfolio: "Personal portfolio",
        experienceTitle: "Job title",
        company: "Company / Organization",
        period: "Period",
        description: "Responsibilities and achievements",
        degree: "Degree / Qualification",
        school: "Institution",
        year: "Year",
        languageName: "Language",
        languageLevel: "Proficiency",
        skillPlaceholder: "React, Next.js, TypeScript...",
        interestPlaceholder: "Technology, music, reading...",
        addExperience: "Add experience",
        addEducation: "Add education",
        addLanguage: "Add language",
        remove: "Remove",
        save: "Save changes",
        saving: "Saving...",
        reset: "Reset",
        saved: "Your changes have been successfully saved.",
        error: "An error occurred while saving.",
        tab: "Resume Editor",
        subtitle: "Complete and customize your resume.",
        descriptionHint: "Write one achievement per line.",
        skillsHint: "Separate each skill with a comma.",
        interestsHint: "Separate each interest with a comma.",
        empty: "No items added yet.",
        french: "French",
        english: "English",
        version: "English version",
        unsaved: "You have unsaved changes.",
        upToDate: "All changes have been saved.",
        sections: "Resume sections",
        language: "Document language",
        document: "A4 PDF document",
        experience: "Experience",
        formation: "Education",
        cancel: "Cancel",
    },
} as const;

const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-blue-500 focus:ring-4 focus:ring-blue-500/10 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-600 dark:hover:border-slate-600";

const labelClass =
    "mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300";

const secondaryButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800";

const addButtonClass =
    "mt-5 inline-flex items-center gap-2 rounded-xl border border-dashed border-blue-300 px-4 py-3 text-xs font-semibold text-blue-600 transition-all hover:border-blue-500 hover:bg-blue-50 dark:border-blue-500/30 dark:text-blue-400 dark:hover:bg-blue-500/10";

interface FieldProps {
    label: string;
    icon?: ElementType;
    children: ReactNode;
}

function Field({ label, icon: Icon, children }: FieldProps) {
    return (
        <div className="min-w-0">
            <div className={labelClass}>
                {Icon && (
                    <Icon className="h-3.5 w-3.5 text-slate-400" />
                )}
                <span>{label}</span>
            </div>
            {children}
        </div>
    );
}

interface SectionHeadingProps {
    icon: ElementType;
    title: string;
    description: string;
    count?: number;
}

function SectionHeading({
    icon: Icon,
    title,
    description,
    count,
}: SectionHeadingProps) {
    return (
        <div className="mb-6 flex items-start justify-between gap-3">
            <div className="flex min-w-0 items-start gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-50 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                    <Icon className="h-5 w-5" />
                </div>

                <div className="min-w-0">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                        {title}
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-slate-500 dark:text-slate-400">
                        {description}
                    </p>
                </div>
            </div>

            {count !== undefined && (
                <span className="shrink-0 rounded-lg bg-slate-100 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:bg-slate-800 dark:text-slate-300">
                    {count}
                </span>
            )}
        </div>
    );
}

function EditorCard({ children }: { children: ReactNode }) {
    return (
        <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-colors sm:p-6 dark:border-slate-800 dark:bg-slate-900">
            {children}
        </section>
    );
}

function EmptyState({ text }: { text: string }) {
    return (
        <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 px-4 py-8 text-center dark:border-slate-700">
            <FileText className="mb-3 h-7 w-7 text-slate-300 dark:text-slate-600" />
            <p className="text-xs text-slate-400">{text}</p>
        </div>
    );
}

function ExperienceFields({
    lang,
    register,
    control,
}: {
    lang: Language;
    register: UseFormRegister<ResumeFormValues>;
    control: Control<ResumeFormValues>;
}) {
    const t = translations[lang];

    const name =
        lang === "fr" ? "fr.experiences" : "en.experiences";

    const { fields, append, remove } = useFieldArray({
        control,
        name,
        keyName: "fieldId",
    });

    return (
        <EditorCard>
            <SectionHeading
                icon={BriefcaseBusiness}
                title={t.experiences}
                description={t.experienceDescription}
                count={fields.length}
            />

            <div className="space-y-4">
                {fields.length === 0 && (
                    <EmptyState text={t.empty} />
                )}

                {fields.map((field, index) => (
                    <div
                        key={field.fieldId}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                                    {index + 1}
                                </span>
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                    {t.experience} {index + 1}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={() => remove(index)}
                                className="inline-flex items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-medium text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                                aria-label={`${t.remove} ${t.experience} ${index + 1}`}
                            >
                                <Trash2 className="h-3.5 w-3.5" />
                                <span className="hidden sm:inline">
                                    {t.remove}
                                </span>
                            </button>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label={t.experienceTitle}>
                                <input
                                    {...register(
                                        `${name}.${index}.title` as const
                                    )}
                                    className={inputClass}
                                    placeholder={t.experienceTitle}
                                />
                            </Field>

                            <Field label={t.company}>
                                <input
                                    {...register(
                                        `${name}.${index}.company` as const
                                    )}
                                    className={inputClass}
                                    placeholder={t.company}
                                />
                            </Field>

                            <div className="sm:col-span-2">
                                <Field
                                    label={t.period}
                                    icon={CalendarDays}
                                >
                                    <input
                                        {...register(
                                            `${name}.${index}.period` as const
                                        )}
                                        className={inputClass}
                                        placeholder="2025 – 2026"
                                    />
                                </Field>
                            </div>

                            <div className="sm:col-span-2">
                                <Field
                                    label={t.description}
                                    icon={FileText}
                                >
                                    <Controller
                                        control={control}
                                        name={`${name}.${index}.description` as const}
                                        render={({ field: controllerField }) => (
                                            <textarea
                                                value={(
                                                    controllerField.value ?? []
                                                ).join("\n")}
                                                onChange={(event) => {
                                                    controllerField.onChange(
                                                        event.target.value.split("\n")
                                                    );
                                                }}
                                                onBlur={controllerField.onBlur}
                                                rows={4}
                                                className={inputClass}
                                                placeholder={t.descriptionHint}
                                            />
                                        )}
                                    />

                                    <p className="mt-2 text-[11px] text-slate-400">
                                        {t.descriptionHint}
                                    </p>
                                </Field>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={() =>
                    append({
                        id: crypto.randomUUID(),
                        title: "",
                        company: "",
                        period: "",
                        description: [""],
                    })
                }
                className={addButtonClass}
            >
                <Plus className="h-4 w-4" />
                {t.addExperience}
            </button>
        </EditorCard>
    );
}

function EducationFields({
    lang,
    register,
    control,
}: {
    lang: Language;
    register: UseFormRegister<ResumeFormValues>;
    control: Control<ResumeFormValues>;
}) {
    const t = translations[lang];

    const name =
        lang === "fr" ? "fr.education" : "en.education";

    const { fields, append, remove } = useFieldArray({
        control,
        name,
        keyName: "fieldId",
    });

    return (
        <EditorCard>
            <SectionHeading
                icon={GraduationCap}
                title={t.education}
                description={t.educationDescription}
                count={fields.length}
            />

            <div className="space-y-4">
                {fields.length === 0 && (
                    <EmptyState text={t.empty} />
                )}

                {fields.map((field, index) => (
                    <div
                        key={field.fieldId}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-100 text-xs font-bold text-blue-700 dark:bg-blue-500/10 dark:text-blue-400">
                                    {index + 1}
                                </span>
                                <span className="text-xs font-bold text-slate-700 dark:text-slate-300">
                                    {t.formation} {index + 1}
                                </span>
                            </div>

                            <button
                                type="button"
                                onClick={() => remove(index)}
                                className="rounded-lg p-2 text-red-500 transition-colors hover:bg-red-50 dark:hover:bg-red-500/10"
                                aria-label={`${t.remove} ${t.formation} ${index + 1}`}
                            >
                                <Trash2 className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="grid gap-4 sm:grid-cols-2">
                            <Field label={t.degree}>
                                <input
                                    {...register(
                                        `${name}.${index}.degree` as const
                                    )}
                                    className={inputClass}
                                    placeholder={t.degree}
                                />
                            </Field>

                            <Field label={t.school}>
                                <input
                                    {...register(
                                        `${name}.${index}.school` as const
                                    )}
                                    className={inputClass}
                                    placeholder={t.school}
                                />
                            </Field>

                            <div className="sm:col-span-2">
                                <Field
                                    label={t.year}
                                    icon={CalendarDays}
                                >
                                    <input
                                        {...register(
                                            `${name}.${index}.year` as const
                                        )}
                                        className={inputClass}
                                        placeholder="2026"
                                    />
                                </Field>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={() =>
                    append({
                        id: crypto.randomUUID(),
                        degree: "",
                        school: "",
                        year: "",
                    })
                }
                className={addButtonClass}
            >
                <Plus className="h-4 w-4" />
                {t.addEducation}
            </button>
        </EditorCard>
    );
}

function LanguageFields({
    lang,
    control,
    register,
}: {
    lang: Language;
    control: Control<ResumeFormValues>;
    register: UseFormRegister<ResumeFormValues>;
}) {
    const t = translations[lang];

    const name =
        lang === "fr" ? "fr.languages" : "en.languages";

    const { fields, append, remove } = useFieldArray({
        control,
        name,
        keyName: "fieldId",
    });

    return (
        <EditorCard>
            <SectionHeading
                icon={Languages}
                title={t.languages}
                description={t.languagesDescription}
                count={fields.length}
            />

            <div className="space-y-3">
                {fields.length === 0 && (
                    <EmptyState text={t.empty} />
                )}

                {fields.map((field, index) => (
                    <div
                        key={field.fieldId}
                        className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50/70 p-4 sm:flex-row sm:items-end dark:border-slate-800 dark:bg-slate-950/50"
                    >
                        <div className="flex-1">
                            <Field label={t.languageName}>
                                <input
                                    {...register(
                                        `${name}.${index}.name` as const
                                    )}
                                    className={inputClass}
                                    placeholder={t.languageName}
                                />
                            </Field>
                        </div>

                        <div className="flex-1">
                            <Field label={t.languageLevel}>
                                <input
                                    {...register(
                                        `${name}.${index}.level` as const
                                    )}
                                    className={inputClass}
                                    placeholder={
                                        lang === "fr"
                                            ? "Courant, intermédiaire..."
                                            : "Fluent, intermediate..."
                                    }
                                />
                            </Field>
                        </div>

                        <button
                            type="button"
                            onClick={() => remove(index)}
                            className="flex h-11 w-11 shrink-0 items-center justify-center self-end rounded-xl border border-slate-200 text-red-500 transition-colors hover:border-red-200 hover:bg-red-50 dark:border-slate-700 dark:hover:border-red-900 dark:hover:bg-red-500/10"
                            aria-label={`${t.remove} ${field.name || t.languageName}`}
                        >
                            <Trash2 className="h-4 w-4" />
                        </button>
                    </div>
                ))}
            </div>

            <button
                type="button"
                onClick={() =>
                    append({
                        name: "",
                        level: "",
                    })
                }
                className={addButtonClass}
            >
                <Plus className="h-4 w-4" />
                {t.addLanguage}
            </button>
        </EditorCard>
    );
}

function SkillsFields({
    lang,
    control,
}: {
    lang: Language;
    control: Control<ResumeFormValues>;
}) {
    const t = translations[lang];

    return (
        <EditorCard>
            <SectionHeading
                icon={Code2}
                title={t.skills}
                description={t.skillsDescription}
            />

            <Field label={t.skills}>
                <Controller
                    control={control}
                    name={`${lang}.skills` as const}
                    render={({ field }) => (
                        <textarea
                            rows={3}
                            value={(field.value ?? []).join(", ")}
                            onChange={(event) => {
                                field.onChange(
                                    event.target.value
                                        .split(",")
                                        .map((item) => item.trim())
                                        .filter(Boolean)
                                );
                            }}
                            onBlur={field.onBlur}
                            className={inputClass}
                            placeholder={t.skillPlaceholder}
                        />
                    )}
                />

                <p className="mt-2 text-[11px] text-slate-400">
                    {t.skillsHint}
                </p>
            </Field>
        </EditorCard>
    );
}

function InterestsFields({
    lang,
    control,
}: {
    lang: Language;
    control: Control<ResumeFormValues>;
}) {
    const t = translations[lang];

    return (
        <EditorCard>
            <SectionHeading
                icon={Heart}
                title={t.interests}
                description={t.interestsDescription}
            />

            <Field label={t.interests}>
                <Controller
                    control={control}
                    name={`${lang}.interests` as const}
                    render={({ field }) => (
                        <textarea
                            rows={3}
                            value={(field.value ?? []).join(", ")}
                            onChange={(event) => {
                                field.onChange(
                                    event.target.value
                                        .split(",")
                                        .map((item) => item.trim())
                                        .filter(Boolean)
                                );
                            }}
                            onBlur={field.onBlur}
                            className={inputClass}
                            placeholder={t.interestPlaceholder}
                        />
                    )}
                />

                <p className="mt-2 text-[11px] text-slate-400">
                    {t.interestsHint}
                </p>
            </Field>
        </EditorCard>
    );
}

function ProfileFields({
    lang,
    register,
}: {
    lang: Language;
    register: UseFormRegister<ResumeFormValues>;
}) {
    const t = translations[lang];

    return (
        <EditorCard>
            <SectionHeading
                icon={UserRound}
                title={t.profile}
                description={t.profileDescription}
            />

            <div className="grid gap-5 sm:grid-cols-2">
                <Field label={t.name} icon={UserRound}>
                    <input
                        {...register(`${lang}.profile.name`)}
                        autoComplete="name"
                        className={inputClass}
                        placeholder="Rajoharitiana Raharison"
                    />
                </Field>

                <Field label={t.title}>
                    <input
                        {...register(`${lang}.profile.title`)}
                        className={inputClass}
                        placeholder={
                            lang === "fr"
                                ? "Développeur Front-end"
                                : "Front-end Developer"
                        }
                    />
                </Field>

                <Field label={t.email} icon={Mail}>
                    <input
                        type="email"
                        {...register(`${lang}.profile.email`)}
                        autoComplete="email"
                        className={inputClass}
                        placeholder="contact@example.com"
                    />
                </Field>

                <Field label={t.phone} icon={Phone}>
                    <input
                        type="tel"
                        {...register(`${lang}.profile.phone`)}
                        autoComplete="tel"
                        className={inputClass}
                        placeholder="+261 ..."
                    />
                </Field>

                <div className="sm:col-span-2">
                    <Field label={t.address} icon={MapPin}>
                        <input
                            {...register(`${lang}.profile.address`)}
                            autoComplete="address-level2"
                            className={inputClass}
                            placeholder="Antananarivo, Madagascar"
                        />
                    </Field>
                </div>

                <div className="sm:col-span-2">
                    <Field label={t.summary} icon={FileText}>
                        <textarea
                            {...register(`${lang}.profile.summary`)}
                            rows={5}
                            className={inputClass}
                            placeholder={
                                lang === "fr"
                                    ? "Présentez votre parcours, vos compétences et vos objectifs professionnels..."
                                    : "Describe your background, skills and professional goals..."
                            }
                        />
                    </Field>
                </div>

                <Field label={t.linkedin} icon={FaLinkedin}>
                    <input
                        type="url"
                        {...register(`${lang}.profile.linkedin`)}
                        className={inputClass}
                        placeholder="https://linkedin.com/in/..."
                    />
                </Field>

                <Field label={t.github} icon={FaGithub}>
                    <input
                        type="url"
                        {...register(`${lang}.profile.github`)}
                        className={inputClass}
                        placeholder="https://github.com/..."
                    />
                </Field>

                <div className="sm:col-span-2">
                    <Field label={t.portfolio} icon={ExternalLink}>
                        <input
                            type="url"
                            {...register(`${lang}.profile.portfolio`)}
                            className={inputClass}
                            placeholder="https://yourportfolio.com"
                        />
                    </Field>
                </div>
            </div>
        </EditorCard>
    );
}

export default function ResumeForm({
    initialData,
}: {
    initialData: ResumeFormInitialData;
}) {
    const router = useRouter();

    const [activeTab, setActiveTab] = useState<Language>("fr");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [status, setStatus] = useState<FeedbackStatus>(null);

    const {
        register,
        control,
        handleSubmit,
        reset,
        formState: { isDirty },
    } = useForm<ResumeFormValues>({
        defaultValues: {
            fr: normalizeResume(initialData, "fr"),
            en: normalizeResume(initialData, "en"),
        },
        shouldUnregister: false,
    });

    const t = translations[activeTab];

    const onSubmit = async (values: ResumeFormValues) => {
        setIsSubmitting(true);
        setStatus(null);

        try {
            await updateResume({
                profileFr: values.fr.profile,
                experienceFr: values.fr.experiences,
                educationFr: values.fr.education,
                skillsFr: values.fr.skills,
                languagesFr: values.fr.languages,
                interestsFr: values.fr.interests,

                profileEn: values.en.profile,
                experienceEn: values.en.experiences,
                educationEn: values.en.education,
                skillsEn: values.en.skills,
                languagesEn: values.en.languages,
                interestsEn: values.en.interests,
            });

            reset(values);
            setStatus("success");
            router.refresh();
        } catch (error) {
            console.error("Resume update error:", error);
            setStatus("error");
        } finally {
            setIsSubmitting(false);
        }
    };

    const resetForm = () => {
        reset();
        setStatus(null);
    };

    const changeLanguage = (lang: Language) => {
        setActiveTab(lang);
        setStatus(null);
    };

    return (
        <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
        >
            <div className="rounded-2xl border border-slate-200 bg-white p-2 shadow-sm dark:border-slate-800 dark:bg-slate-900">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div
                        className="flex gap-1"
                        role="tablist"
                        aria-label={t.language}
                    >
                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "fr"}
                            onClick={() => changeLanguage("fr")}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition-all sm:flex-none ${activeTab === "fr"
                                    ? "bg-blue-600 text-white shadow-md shadow-blue-600/20"
                                    : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                                }`}
                        >
                            <span>🇫🇷</span>
                            Français
                            {activeTab === "fr" && (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                        </button>

                        <button
                            type="button"
                            role="tab"
                            aria-selected={activeTab === "en"}
                            onClick={() => changeLanguage("en")}
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition-all sm:flex-none ${activeTab === "en"
                                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
                                    : "text-slate-500 hover:bg-slate-100 dark:text-slate-400 dark:hover:bg-slate-800"
                                }`}
                        >
                            <span>🇬🇧</span>
                            English
                            {activeTab === "en" && (
                                <CheckCircle2 className="h-3.5 w-3.5" />
                            )}
                        </button>
                    </div>

                    <div className="flex items-center gap-2 px-3 text-xs text-slate-400">
                        <Globe className="h-4 w-4" />
                        {t.version}
                    </div>
                </div>
            </div>

            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-blue-50 p-2 text-blue-600 dark:bg-blue-500/10 dark:text-blue-400">
                            <FileText className="h-4 w-4" />
                        </span>

                        <h3 className="text-base font-bold text-slate-900 dark:text-white">
                            {t.tab}
                        </h3>
                    </div>

                    <p className="mt-2 text-xs text-slate-500 dark:text-slate-400">
                        {t.subtitle}
                    </p>
                </div>

                <div className="flex items-center gap-2 self-start rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-500 dark:border-slate-800 dark:bg-slate-900 dark:text-slate-400">
                    <FileText className="h-4 w-4 text-blue-500" />
                    {activeTab.toUpperCase()} · A4
                </div>
            </div>

            <ProfileFields
                lang={activeTab}
                register={register}
            />

            <ExperienceFields
                key={`experience-${activeTab}`}
                lang={activeTab}
                register={register}
                control={control}
            />

            <EducationFields
                key={`education-${activeTab}`}
                lang={activeTab}
                register={register}
                control={control}
            />

            <SkillsFields
                lang={activeTab}
                control={control}
            />

            <LanguageFields
                key={`language-${activeTab}`}
                lang={activeTab}
                control={control}
                register={register}
            />

            <InterestsFields
                lang={activeTab}
                control={control}
            />

            {status && (
                <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-center gap-3 rounded-xl border p-4 ${status === "success"
                            ? "border-emerald-200 bg-emerald-50 text-emerald-700 dark:border-emerald-900/50 dark:bg-emerald-500/10 dark:text-emerald-400"
                            : "border-red-200 bg-red-50 text-red-700 dark:border-red-900/50 dark:bg-red-500/10 dark:text-red-400"
                        }`}
                >
                    {status === "success" ? (
                        <CheckCircle2 className="h-5 w-5 shrink-0" />
                    ) : (
                        <AlertCircle className="h-5 w-5 shrink-0" />
                    )}

                    <p className="text-xs font-medium">
                        {status === "success" ? t.saved : t.error}
                    </p>
                </div>
            )}

            <div className="sticky bottom-4 z-30 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95 sm:p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="hidden items-center gap-2 sm:flex">
                        <div
                            className={`h-2 w-2 rounded-full ${isDirty
                                    ? "bg-amber-400"
                                    : "bg-emerald-500"
                                }`}
                        />

                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {isDirty ? t.unsaved : t.upToDate}
                        </p>
                    </div>

                    <div className="flex gap-2 sm:ml-auto">
                        <button
                            type="button"
                            onClick={resetForm}
                            disabled={isSubmitting || !isDirty}
                            className={secondaryButtonClass}
                        >
                            <RotateCcw className="h-4 w-4" />
                            <span>{t.reset}</span>
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting || !isDirty}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-blue-600/20 transition-all hover:-translate-y-0.5 hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:flex-none"
                        >
                            {isSubmitting ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Save className="h-4 w-4" />
                            )}

                            <span>
                                {isSubmitting ? t.saving : t.save}
                            </span>

                            {!isSubmitting && (
                                <ChevronRight className="h-3.5 w-3.5" />
                            )}
                        </button>
                    </div>
                </div>

                <div className="mt-3 flex items-center gap-2 border-t border-slate-100 pt-3 sm:hidden dark:border-slate-800">
                    <div
                        className={`h-1.5 w-1.5 rounded-full ${isDirty
                                ? "bg-amber-400"
                                : "bg-emerald-500"
                            }`}
                    />

                    <p className="text-[10px] text-slate-400">
                        {isDirty ? t.unsaved : t.upToDate}
                    </p>
                </div>
            </div>
        </form>
    );
}