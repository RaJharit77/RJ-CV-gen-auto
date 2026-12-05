export interface ProfileData {
    name: string;
    title: string;
    email: string;
    phone: string;
    address: string;
    summary: string;
    linkedin: string;
    github: string;
    portfolio: string;
    photo?: string;
}

export interface ExperienceData {
    id: string;
    title: string;
    company: string;
    period: string;
    description: string[];
}

export interface EducationData {
    id: string;
    degree: string;
    school: string;
    year: string;
}

export interface LanguageData {
    id?: string;
    name: string;
    level: string;
}

/** Structure utilisée par le formulaire. */
export interface ResumeData {
    profile: ProfileData;
    experiences: ExperienceData[];
    education: EducationData[];
    skills: string[];
    languages: LanguageData[];
    interests: string[];
}

export interface ResumeFormValues {
    fr: ResumeData;
    en: ResumeData;
}

/** Structure correspondant aux champs du modèle Prisma Resume. */
export interface ResumeFormInitialData {
    profileFr?: ProfileData | null;
    experienceFr?: ExperienceData[] | null;
    educationFr?: EducationData[] | null;
    skillsFr?: string[] | null;
    languagesFr?: LanguageData[] | null;
    interestsFr?: string[] | null;

    profileEn?: ProfileData | null;
    experienceEn?: ExperienceData[] | null;
    educationEn?: EducationData[] | null;
    skillsEn?: string[] | null;
    languagesEn?: LanguageData[] | null;
    interestsEn?: string[] | null;
}

export const emptyProfile: ProfileData = {
    name: "",
    title: "",
    email: "",
    phone: "",
    address: "",
    summary: "",
    linkedin: "",
    github: "",
    portfolio: "",
};

export function createEmptyResume(): ResumeData {
    return {
        profile: { ...emptyProfile },
        experiences: [],
        education: [],
        skills: [],
        languages: [],
        interests: [],
    };
}

/**
 * Transforme les données aplaties de Prisma
 * en structure directement exploitable par React Hook Form.
 */
export function normalizeResume(
    initialData: ResumeFormInitialData,
    lang: "fr" | "en",
): ResumeData {
    const isFrench = lang === "fr";

    const profile = isFrench
        ? initialData.profileFr
        : initialData.profileEn;

    return {
        profile: {
            ...emptyProfile,
            ...(profile ?? {}),
        },

        experiences: [
            ...(isFrench
                ? initialData.experienceFr
                : initialData.experienceEn) ?? [],
        ],

        education: [
            ...(isFrench
                ? initialData.educationFr
                : initialData.educationEn) ?? [],
        ],

        skills: [
            ...(isFrench
                ? initialData.skillsFr
                : initialData.skillsEn) ?? [],
        ],

        languages: [
            ...(isFrench
                ? initialData.languagesFr
                : initialData.languagesEn) ?? [],
        ],

        interests: [
            ...(isFrench
                ? initialData.interestsFr
                : initialData.interestsEn) ?? [],
        ],
    };
}