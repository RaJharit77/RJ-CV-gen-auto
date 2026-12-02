export interface ProfileData {
    name: string;
    title: string;
    email: string;
    phone: string;
    address: string;
    summary: string;
    linkedin?: string;
    github?: string;
    portfolio?: string;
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

export interface ResumeData {
    profile: ProfileData;
    experiences: ExperienceData[];
    education: EducationData[];
    skills: string[];
    languages: { name: string; level: string }[];
    interests: string[];
}