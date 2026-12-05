// components/pdf/ResumePDFForm.tsx
"use client";

import {
    useState,
    useRef,
    type ElementType,
    type ReactNode,
} from "react";
import {
    useForm,
    useFieldArray,
    Controller,
    type Control,
    type UseFormRegister,
    type UseFormSetValue,
    type UseFormWatch,
} from "react-hook-form";
import { useRouter } from "next/navigation";
import { FaGithub, FaLinkedin } from "react-icons/fa";
import { updateResume, translateFromFrench } from "@/app/dashboard/actions";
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
    Upload,
    ImageIcon,
    X,
    Sparkles,
} from "lucide-react";
import Image from "next/image";

/* -------------------------------------------------------------------------- */
/*                                   TYPES                                    */
/* -------------------------------------------------------------------------- */

type Language = "fr" | "en";
type FeedbackStatus = "success" | "error" | null;

/* -------------------------------------------------------------------------- */
/*                               TRANSLATIONS                                 */
/* -------------------------------------------------------------------------- */

const translations = {
    fr: {
        profile: "Informations personnelles",
        profileDescription:
            "Présentez votre identité, votre photo et vos coordonnées.",
        experiences: "Expériences professionnelles",
        experienceDescription:
            "Présentez votre parcours et vos principales réalisations.",
        education: "Formation académique",
        educationDescription:
            "Ajoutez vos diplômes et votre parcours académique.",
        skills: "Compétences techniques",
        skillsDescription: "Présentez vos technologies et expertises.",
        languages: "Langues",
        languagesDescription: "Indiquez les langues que vous maîtrisez.",
        interests: "Centres d'intérêt",
        interestsDescription: "Partagez vos centres d'intérêt.",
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
        save: "Enregistrer",
        saving: "Enregistrement...",
        reset: "Réinitialiser",
        translate: "Traduire FR → EN",
        translating: "Traduction...",
        saved: "Modifications enregistrées avec succès.",
        error: "Une erreur est survenue.",
        tab: "Éditeur de CV",
        subtitle: "Complétez et personnalisez votre curriculum vitae.",
        descriptionHint: "Une réalisation par ligne.",
        skillsHint: "Séparez chaque compétence par une virgule.",
        interestsHint: "Séparez chaque centre d'intérêt par une virgule.",
        empty: "Aucun élément ajouté.",
        french: "Français",
        english: "Anglais",
        version: "Version française",
        versionEn: "Version anglaise",
        unsaved: "Modifications non enregistrées.",
        upToDate: "Toutes les modifications sont enregistrées.",
        language: "Langue du document",
        experience: "Expérience",
        formation: "Formation",
        photoTitle: "Photo de profil",
        photoLocal: "Depuis l'ordinateur",
        photoDrive: "Depuis Google Drive",
        photoRemove: "Retirer",
        photoHint: "Carré recommandé · Max 2 Mo · Apparaîtra dans le PDF.",
        drivePlaceholder: "https://drive.google.com/file/d/.../view",
        driveOk: "OK",
        driveError: "URL Google Drive invalide.",
        photoTypeError: "Veuillez sélectionner une image.",
        photoSizeError: "Image trop lourde (max 2 Mo).",
    },
    en: {
        profile: "Personal Information",
        profileDescription: "Present your identity, photo and contact details.",
        experiences: "Professional Experience",
        experienceDescription: "Showcase your career and main achievements.",
        education: "Education",
        educationDescription: "Add your degrees and academic background.",
        skills: "Technical Skills",
        skillsDescription: "Present your technologies and areas of expertise.",
        languages: "Languages",
        languagesDescription: "List the languages you speak.",
        interests: "Interests",
        interestsDescription: "Share your interests.",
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
        save: "Save",
        saving: "Saving...",
        reset: "Reset",
        translate: "Translate FR → EN",
        translating: "Translating...",
        saved: "Changes saved successfully.",
        error: "An error occurred.",
        tab: "Resume Editor",
        subtitle: "Complete and customize your resume.",
        descriptionHint: "One achievement per line.",
        skillsHint: "Separate each skill with a comma.",
        interestsHint: "Separate each interest with a comma.",
        empty: "No items added yet.",
        french: "French",
        english: "English",
        version: "English version",
        versionEn: "English version",
        unsaved: "You have unsaved changes.",
        upToDate: "All changes have been saved.",
        language: "Document language",
        experience: "Experience",
        formation: "Education",
        photoTitle: "Profile photo",
        photoLocal: "From your computer",
        photoDrive: "From Google Drive",
        photoRemove: "Remove",
        photoHint: "Square recommended · Max 2 MB · Will appear in the PDF.",
        drivePlaceholder: "https://drive.google.com/file/d/.../view",
        driveOk: "OK",
        driveError: "Invalid Google Drive URL.",
        photoTypeError: "Please select an image.",
        photoSizeError: "Image too large (max 2 MB).",
    },
} as const;

/* -------------------------------------------------------------------------- */
/*                              STYLE TOKENS                                  */
/* -------------------------------------------------------------------------- */

const inputClass =
    "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-indigo-500 focus:ring-4 focus:ring-indigo-500/10 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:bg-slate-950 dark:text-white dark:placeholder:text-slate-600 dark:hover:border-slate-600";

const labelClass =
    "mb-2 flex items-center gap-2 text-xs font-semibold text-slate-700 dark:text-slate-300";

const secondaryButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 px-4 py-3 text-xs font-semibold text-slate-600 transition-all hover:border-slate-300 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-50 dark:border-slate-700 dark:text-slate-300 dark:hover:bg-slate-800";

const addButtonClass =
    "mt-5 inline-flex items-center gap-2 rounded-xl border border-dashed border-indigo-300 px-4 py-3 text-xs font-semibold text-indigo-600 transition-all hover:border-indigo-500 hover:bg-indigo-50 dark:border-indigo-500/30 dark:text-indigo-400 dark:hover:bg-indigo-500/10";

/* -------------------------------------------------------------------------- */
/*                              HELPERS UI                                    */
/* -------------------------------------------------------------------------- */

interface FieldProps {
    label: string;
    icon?: ElementType;
    children: ReactNode;
}

function Field({ label, icon: Icon, children }: FieldProps) {
    return (
        <div className="min-w-0">
            <div className={labelClass}>
                {Icon && <Icon className="h-3.5 w-3.5 text-slate-400" />}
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
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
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

/* -------------------------------------------------------------------------- */
/*                            GOOGLE DRIVE URL                                */
/* -------------------------------------------------------------------------- */

function convertGoogleDriveUrl(url: string): string | null {
    const trimmed = url.trim();
    if (!trimmed) return null;

    const m1 = trimmed.match(/drive\.google\.com\/file\/d\/([a-zA-Z0-9_-]+)/);
    if (m1) return `https://lh3.googleusercontent.com/d/${m1[1]}`;

    const m2 = trimmed.match(
        /drive\.google\.com\/(?:open|uc)\?(?:[^&]*&)*id=([a-zA-Z0-9_-]+)/
    );
    if (m2) return `https://lh3.googleusercontent.com/d/${m2[1]}`;

    if (
        /^https:\/\/lh3\.googleusercontent\.com\/d\/[a-zA-Z0-9_-]+/.test(
            trimmed
        )
    ) {
        return trimmed;
    }

    return null;
}

/* -------------------------------------------------------------------------- */
/*                              PHOTO UPLOADER                                */
/* -------------------------------------------------------------------------- */

interface PhotoUploaderProps {
    value?: string;
    onChange: (value: string) => void;
    labels: {
        title: string;
        local: string;
        drive: string;
        remove: string;
        hint: string;
        placeholder: string;
        ok: string;
        error: string;
        typeError: string;
        sizeError: string;
    };
}

function PhotoUploader({ value, onChange, labels }: PhotoUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [driveMode, setDriveMode] = useState(false);
    const [driveUrl, setDriveUrl] = useState("");
    const [error, setError] = useState<string | null>(null);

    const handleLocalFile = (file: File) => {
        setError(null);
        if (!file.type.startsWith("image/")) {
            setError(labels.typeError);
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            setError(labels.sizeError);
            return;
        }
        const reader = new FileReader();
        reader.onload = () => onChange(reader.result as string);
        reader.onerror = () => setError(labels.error);
        reader.readAsDataURL(file);
    };

    const handleDriveUrl = () => {
        setError(null);
        const converted = convertGoogleDriveUrl(driveUrl);
        if (!converted) {
            setError(labels.error);
            return;
        }
        onChange(converted);
        setDriveUrl("");
        setDriveMode(false);
    };

    return (
        <div className="rounded-2xl border border-slate-200 bg-slate-50/50 p-4 dark:border-slate-800 dark:bg-slate-900/30">
            <div className={labelClass}>
                <ImageIcon className="h-3.5 w-3.5 text-slate-400" />
                <span>{labels.title}</span>
            </div>

            <div className="flex items-start gap-4">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-white dark:border-slate-700 dark:bg-slate-900">
                    {value ? (
                        <>
                            <Image
                                src={value}
                                alt="Preview"
                                className="h-full w-full object-cover"
                            />
                            <button
                                type="button"
                                onClick={() => onChange("")}
                                className="absolute right-0 top-0 rounded-bl-lg bg-red-500 p-0.5 text-white"
                                aria-label={labels.remove}
                            >
                                <X className="h-3 w-3" />
                            </button>
                        </>
                    ) : (
                        <ImageIcon className="h-8 w-8 text-slate-300 dark:text-slate-600" />
                    )}
                </div>

                <div className="flex-1 space-y-2">
                    <div className="flex flex-wrap gap-2">
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                            <Upload className="h-3.5 w-3.5" />
                            {labels.local}
                        </button>

                        <button
                            type="button"
                            onClick={() => setDriveMode((v) => !v)}
                            className="inline-flex items-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                        >
                            <ImageIcon className="h-3.5 w-3.5" />
                            {labels.drive}
                        </button>
                    </div>

                    {driveMode && (
                        <div className="flex gap-2">
                            <input
                                type="url"
                                value={driveUrl}
                                onChange={(e) => setDriveUrl(e.target.value)}
                                placeholder={labels.placeholder}
                                className="flex-1 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs dark:border-slate-700 dark:bg-slate-900"
                            />
                            <button
                                type="button"
                                onClick={handleDriveUrl}
                                className="rounded-lg bg-indigo-600 px-3 py-2 text-xs font-semibold text-white hover:bg-indigo-700"
                            >
                                {labels.ok}
                            </button>
                        </div>
                    )}

                    {error && <p className="text-xs text-red-500">{error}</p>}

                    <p className="text-[11px] text-slate-400">
                        {labels.hint}
                    </p>
                </div>
            </div>

            <input
                ref={inputRef}
                type="file"
                accept="image/*"
                onChange={(e) => {
                    const file = e.target.files?.[0];
                    if (file) handleLocalFile(file);
                    e.target.value = "";
                }}
                className="hidden"
            />
        </div>
    );
}

/* -------------------------------------------------------------------------- */
/*                              SECTION FIELDS                                */
/* -------------------------------------------------------------------------- */

function ProfileFields({
    lang,
    register,
    setValue,
    watch,
}: {
    lang: Language;
    register: UseFormRegister<ResumeFormValues>;
    setValue: UseFormSetValue<ResumeFormValues>;
    watch: UseFormWatch<ResumeFormValues>;
}) {
    const t = translations[lang];
    const photo = watch(`${lang}.profile.photo`);

    return (
        <EditorCard>
            <SectionHeading
                icon={UserRound}
                title={t.profile}
                description={t.profileDescription}
            />

            <div className="mb-6">
                <PhotoUploader
                    value={photo}
                    onChange={(dataUrl) =>
                        setValue(`${lang}.profile.photo`, dataUrl, {
                            shouldDirty: true,
                        })
                    }
                    labels={{
                        title: t.photoTitle,
                        local: t.photoLocal,
                        drive: t.photoDrive,
                        remove: t.photoRemove,
                        hint: t.photoHint,
                        placeholder: t.drivePlaceholder,
                        ok: t.driveOk,
                        error: t.driveError,
                        typeError: t.photoTypeError,
                        sizeError: t.photoSizeError,
                    }}
                />
            </div>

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
                                    ? "Présentez votre parcours, vos compétences et vos objectifs..."
                                    : "Describe your background, skills and goals..."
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
    const name = lang === "fr" ? "fr.experiences" : "en.experiences";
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
                {fields.length === 0 && <EmptyState text={t.empty} />}

                {fields.map((field, index) => (
                    <div
                        key={field.fieldId}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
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
                                <Field label={t.period} icon={CalendarDays}>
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
                                <Field label={t.description} icon={FileText}>
                                    <Controller
                                        control={control}
                                        name={`${name}.${index}.description` as const}
                                        render={({
                                            field: controllerField,
                                        }) => (
                                            <textarea
                                                value={(
                                                    controllerField.value ?? []
                                                ).join("\n")}
                                                onChange={(event) =>
                                                    controllerField.onChange(
                                                        event.target.value.split(
                                                            "\n"
                                                        )
                                                    )
                                                }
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
    const name = lang === "fr" ? "fr.education" : "en.education";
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
                {fields.length === 0 && <EmptyState text={t.empty} />}

                {fields.map((field, index) => (
                    <div
                        key={field.fieldId}
                        className="rounded-xl border border-slate-200 bg-slate-50/70 p-4 dark:border-slate-800 dark:bg-slate-950/50"
                    >
                        <div className="mb-5 flex items-center justify-between gap-3">
                            <div className="flex items-center gap-2">
                                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-100 text-xs font-bold text-indigo-700 dark:bg-indigo-500/10 dark:text-indigo-400">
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
                                <Field label={t.year} icon={CalendarDays}>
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
                            onChange={(event) =>
                                field.onChange(
                                    event.target.value
                                        .split(",")
                                        .map((item) => item.trim())
                                        .filter(Boolean)
                                )
                            }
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
    const name = lang === "fr" ? "fr.languages" : "en.languages";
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
                {fields.length === 0 && <EmptyState text={t.empty} />}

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
                            onChange={(event) =>
                                field.onChange(
                                    event.target.value
                                        .split(",")
                                        .map((item) => item.trim())
                                        .filter(Boolean)
                                )
                            }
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

/* -------------------------------------------------------------------------- */
/*                              MAIN COMPONENT                                */
/* -------------------------------------------------------------------------- */

export default function ResumeForm({
    initialData,
}: {
    initialData: ResumeFormInitialData;
}) {
    const router = useRouter();

    const [activeTab, setActiveTab] = useState<Language>("fr");
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [isTranslating, setIsTranslating] = useState(false);
    const [status, setStatus] = useState<FeedbackStatus>(null);

    const {
        register,
        control,
        handleSubmit,
        reset,
        setValue,
        getValues,
        watch,
        formState: { isDirty },
    } = useForm<ResumeFormValues>({
        defaultValues: {
            fr: normalizeResume(initialData, "fr"),
            en: normalizeResume(initialData, "en"),
        },
        shouldUnregister: false,
    });

    const t = translations[activeTab];
    const tGlobal = translations.fr; // pour les messages globaux

    /* ── Save ──────────────────────────────────────────────── */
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

    /* ── Translate FR → EN ─────────────────────────────────── */
    const handleTranslate = async () => {
        const confirmMessage =
            "Traduire automatiquement le contenu français vers l'anglais ? Le contenu anglais actuel sera remplacé.";
        if (!window.confirm(confirmMessage)) return;

        setIsTranslating(true);
        setStatus(null);

        try {
            // Auto-save si modifications en cours
            if (isDirty) {
                const values = getValues();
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
            }

            // Traduction via DeepL
            await translateFromFrench();

            setStatus("success");
            router.refresh();
        } catch (error) {
            console.error("Translation error:", error);
            setStatus("error");
        } finally {
            setIsTranslating(false);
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
            {/* ── Tabs + branding ───────────────────────────────── */}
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
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition-all sm:flex-none ${
                                activeTab === "fr"
                                    ? "bg-indigo-600 text-white shadow-md shadow-indigo-600/20"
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
                            className={`flex flex-1 items-center justify-center gap-2 rounded-xl px-5 py-3 text-xs font-semibold transition-all sm:flex-none ${
                                activeTab === "en"
                                    ? "bg-violet-600 text-white shadow-md shadow-violet-600/20"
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
                        {activeTab === "fr" ? t.version : t.versionEn}
                    </div>
                </div>
            </div>

            {/* ── Title header ──────────────────────────────────── */}
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
                <div>
                    <div className="flex items-center gap-2">
                        <span className="rounded-lg bg-indigo-50 p-2 text-indigo-600 dark:bg-indigo-500/10 dark:text-indigo-400">
                            <Sparkles className="h-4 w-4" />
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
                    <FileText className="h-4 w-4 text-indigo-500" />
                    {activeTab.toUpperCase()} · A4
                </div>
            </div>

            {/* ── Sections ──────────────────────────────────────── */}
            <ProfileFields
                lang={activeTab}
                register={register}
                setValue={setValue}
                watch={watch}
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
                key={`skills-${activeTab}`}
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
                key={`interests-${activeTab}`}
                lang={activeTab}
                control={control}
            />

            {/* ── Feedback ──────────────────────────────────────── */}
            {status && (
                <div
                    role="status"
                    aria-live="polite"
                    className={`flex items-center gap-3 rounded-xl border p-4 ${
                        status === "success"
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
                        {status === "success" ? tGlobal.saved : tGlobal.error}
                    </p>
                </div>
            )}

            {/* ── Action bar ────────────────────────────────────── */}
            <div className="sticky bottom-4 z-30 rounded-2xl border border-slate-200 bg-white/95 p-3 shadow-xl shadow-slate-900/10 backdrop-blur-xl dark:border-slate-700 dark:bg-slate-900/95 sm:p-4">
                <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                    <div className="hidden items-center gap-2 sm:flex">
                        <div
                            className={`h-2 w-2 rounded-full ${
                                isDirty ? "bg-amber-400" : "bg-emerald-500"
                            }`}
                        />
                        <p className="text-xs text-slate-500 dark:text-slate-400">
                            {isDirty ? tGlobal.unsaved : tGlobal.upToDate}
                        </p>
                    </div>

                    <div className="flex flex-wrap gap-2 sm:ml-auto">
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
                            type="button"
                            onClick={handleTranslate}
                            disabled={isTranslating || isSubmitting}
                            className="inline-flex items-center justify-center gap-2 rounded-xl border border-violet-200 bg-violet-50 px-4 py-3 text-xs font-semibold text-violet-700 transition-all hover:bg-violet-100 disabled:cursor-not-allowed disabled:opacity-50 dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300 dark:hover:bg-violet-500/20"
                            title="Traduire automatiquement le contenu FR vers EN (DeepL)"
                        >
                            {isTranslating ? (
                                <Loader2 className="h-4 w-4 animate-spin" />
                            ) : (
                                <Languages className="h-4 w-4" />
                            )}
                            <span className="hidden sm:inline">
                                {isTranslating ? t.translating : t.translate}
                            </span>
                        </button>

                        <button
                            type="submit"
                            disabled={isSubmitting || !isDirty}
                            className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-xs font-semibold text-white shadow-lg shadow-indigo-600/20 transition-all hover:-translate-y-0.5 hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:translate-y-0 sm:flex-none"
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
            </div>
        </form>
    );
}