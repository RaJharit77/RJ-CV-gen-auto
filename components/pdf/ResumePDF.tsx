import {
    Document,
    Page,
    Text,
    View,
    Link,
    Image as PDFImage,
    StyleSheet,
} from "@react-pdf/renderer";

import type { ResumeFormInitialData } from "@/types/resume";

interface ResumePDFProps {
    data: ResumeFormInitialData;
    lang: "fr" | "en";
}

const COLORS = {
    navy: "#0F172A",
    indigo: "#4F46E5",
    indigoLight: "#818CF8",
    accent: "#6366F1",
    text: "#1E293B",
    muted: "#64748B",
    light: "#F1F5F9",
    border: "#E2E8F0",
    white: "#FFFFFF",
    photoBorder: "#818CF8",
};

const styles = StyleSheet.create({
    page: {
        size: "A4",
        paddingTop: 32,
        paddingBottom: 48,
        paddingHorizontal: 32,
        fontFamily: "Helvetica",
        fontSize: 9,
        color: COLORS.text,
        backgroundColor: COLORS.white,
        lineHeight: 1.45,
    },

    header: {
        backgroundColor: COLORS.navy,
        borderLeftWidth: 5,
        borderLeftColor: COLORS.indigo,
        borderRadius: 6,
        paddingVertical: 16,
        paddingHorizontal: 16,
        marginBottom: 20,
    },

    headerContent: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
    },

    leftBlock: {
        flexDirection: "row",
        alignItems: "center",
        flex: 1,
        flexShrink: 1,        
        minWidth: 0,
        paddingRight: 12,
    },

    photo: {
        width: 64,
        height: 64,
        borderRadius: 32,
        borderWidth: 2,
        borderColor: COLORS.photoBorder,
        marginRight: 12,
        objectFit: "cover",
    },

    identity: {
        flex: 1,
        flexShrink: 1,      
        minWidth: 0,
    },

    eyebrow: {
        color: COLORS.indigoLight,
        fontSize: 7,
        fontWeight: "bold",
        letterSpacing: 2,
        marginBottom: 5,
        textTransform: "uppercase",
    },

    name: {
        color: COLORS.white,
        fontSize: 22,
        lineHeight: 1.15,
        fontWeight: "bold",
        marginBottom: 4,
        flexShrink: 1,
    },

    jobTitle: {
        color: COLORS.indigoLight,
        fontSize: 10,
        fontWeight: "bold",
        lineHeight: 1.35,
        flexShrink: 1,
    },

    contactColumn: {
        width: 168,
        flexShrink: 0,
        paddingTop: 2,
    },

    contactLine: {
        flexDirection: "row",
        marginBottom: 5,
        alignItems: "flex-start",
    },

    contactLabel: {
        width: 44,
        color: "#94A3B8",
        fontSize: 6.5,
        fontWeight: "bold",
        letterSpacing: 0.5,
        paddingTop: 1,
        flexShrink: 0,
    },

    contactValue: {
        flex: 1,
        flexShrink: 1,
        color: "#E2E8F0",
        fontSize: 7.5,
        textDecoration: "none",
        lineHeight: 1.4,
    },

    contactLink: {
        flex: 1,
        flexShrink: 1,
        color: COLORS.indigoLight,
        textDecoration: "none",
        fontSize: 7.5,
        lineHeight: 1.4,
    },

    section: {
        marginBottom: 14,
    },

    sectionHeading: {
        flexDirection: "row",
        alignItems: "center",
        marginBottom: 8,
        flexShrink: 0,
    },

    sectionMarker: {
        width: 3,
        height: 12,
        backgroundColor: COLORS.indigo,
        borderRadius: 2,
        marginRight: 8,
    },

    sectionTitle: {
        color: COLORS.navy,
        fontSize: 10,
        fontWeight: "bold",
        letterSpacing: 0.8,
        textTransform: "uppercase",
        flexShrink: 1,
    },

    sectionDescription: {
        color: COLORS.text,
        fontSize: 9,
        lineHeight: 1.6,
        textAlign: "justify",
    },

    entry: {
        marginBottom: 10,
        paddingLeft: 10,
        borderLeftWidth: 1,
        borderLeftColor: COLORS.border,
    },

    entryHeader: {
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "flex-start",
        marginBottom: 3,
        gap: 8,
    },

    entryTitle: {
        flex: 1,
        flexShrink: 1,
        minWidth: 0,
        color: COLORS.navy,
        fontSize: 9.5,
        fontWeight: "bold",
        lineHeight: 1.35,
    },

    entryPeriod: {
        flexShrink: 0,
        color: COLORS.indigo,
        fontSize: 8,
        fontWeight: "bold",
        textAlign: "right",
        maxWidth: 118,
    },

    entryCompany: {
        color: COLORS.indigo,
        fontSize: 8.5,
        fontWeight: "bold",
        marginBottom: 4,
    },

    bulletList: {
        marginTop: 2,
    },

    bullet: {
        flexDirection: "row",
        marginBottom: 3,
        paddingRight: 3,
    },

    bulletDot: {
        width: 10,
        flexShrink: 0,
        color: COLORS.indigo,
        fontSize: 9,
    },

    bulletText: {
        flex: 1,
        flexShrink: 1,
        color: COLORS.text,
        fontSize: 8.5,
        lineHeight: 1.45,
    },

    tagsContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
    },

    tag: {
        backgroundColor: COLORS.light,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: COLORS.border,
        color: COLORS.navy,
        paddingVertical: 4,
        paddingHorizontal: 8,
        marginRight: 5,
        marginBottom: 5,
        fontSize: 8,
        fontWeight: "bold",
        maxWidth: 170,
    },

    languageContainer: {
        flexDirection: "row",
        flexWrap: "wrap",
    },

    languageItem: {
        flexDirection: "row",
        alignItems: "center",
        marginRight: 18,
        marginBottom: 5,
    },

    languageDot: {
        width: 4,
        height: 4,
        borderRadius: 2,
        backgroundColor: COLORS.indigo,
        marginRight: 6,
        flexShrink: 0,
    },

    languageName: {
        color: COLORS.navy,
        fontWeight: "bold",
        fontSize: 8.5,
    },

    languageLevel: {
        color: COLORS.muted,
        fontSize: 8,
    },

    interestsText: {
        color: COLORS.text,
        fontSize: 8.5,
        lineHeight: 1.6,
    },

    footer: {
        position: "absolute",
        bottom: 20,
        left: 32,
        right: 32,
        paddingTop: 7,
        borderTopWidth: 1,
        borderTopColor: COLORS.border,
        flexDirection: "row",
        justifyContent: "space-between",
        alignItems: "center",
        color: COLORS.muted,
        fontSize: 7,
    },

    footerBrand: {
        color: COLORS.indigo,
        fontWeight: "bold",
    },
});

const TRANSLATIONS = {
    fr: {
        eyebrow: "CURRICULUM VITAE",
        profile: "Profil professionnel",
        experience: "Expériences professionnelles",
        education: "Formation académique",
        skills: "Compétences techniques",
        languages: "Langues",
        interests: "Centres d'intérêt",
        email: "EMAIL",
        phone: "TÉLÉPHONE",
        address: "LIEU",
        linkedin: "LINKEDIN",
        github: "GITHUB",
        portfolio: "PORTFOLIO",
        page: "Page",
        of: "sur",
        footer: "Document professionnel",
        emptyProfile: "Profil professionnel",
    },
    en: {
        eyebrow: "CURRICULUM VITAE",
        profile: "Professional Summary",
        experience: "Professional Experience",
        education: "Education",
        skills: "Technical Skills",
        languages: "Languages",
        interests: "Interests",
        email: "EMAIL",
        phone: "PHONE",
        address: "LOCATION",
        linkedin: "LINKEDIN",
        github: "GITHUB",
        portfolio: "PORTFOLIO",
        page: "Page",
        of: "of",
        footer: "Professional Document",
        emptyProfile: "Professional Profile",
    },
} as const;

function getSafeUrl(value?: string): string | null {
    if (!value?.trim()) return null;
    try {
        const url = new URL(value.trim());
        if (url.protocol !== "https:" && url.protocol !== "http:") return null;
        return url.toString();
    } catch {
        return null;
    }
}

function formatUrl(value?: string, maxLen = 24): string {
    const formatted = (value ?? "")
        .trim()
        .replace(/^https?:\/\/(www\.)?/i, "")
        .replace(/\/$/, "");

    if (formatted.length > maxLen) {
        return formatted.slice(0, maxLen - 1) + "…";
    }
    return formatted;
}

function truncateText(value: string | undefined, maxLen: number): string {
    if (!value) return "";
    const trimmed = value.trim();
    if (trimmed.length <= maxLen) return trimmed;

    if (trimmed.includes("@")) {
        const [local, domain] = trimmed.split("@");
        const available = maxLen - domain.length - 2; // -2 pour @ et …
        if (available >= 3) {
            return `${local.slice(0, available)}…@${domain}`;
        }
    }

    return trimmed.slice(0, maxLen - 1) + "…";
}

function getNameFontSize(name: string): number {
    const len = name.length;
    if (len > 40) return 15;
    if (len > 30) return 17;
    if (len > 24) return 19;
    if (len > 18) return 21;
    return 23;
}

function isValidImageSource(value?: string): value is string {
    if (!value) return false;
    if (value.startsWith("data:image/")) return true;
    return getSafeUrl(value) !== null;
}

function Section({
    title,
    children,
}: {
    title: string;
    children: React.ReactNode;
}) {
    return (
        <View style={styles.section}>
            <View style={styles.sectionHeading}>
                <View style={styles.sectionMarker} />
                <Text style={styles.sectionTitle}>{title}</Text>
            </View>
            {children}
        </View>
    );
}

export function ResumePDF({ data, lang }: ResumePDFProps) {
    const t = TRANSLATIONS[lang];

    const profile = lang === "fr" ? data.profileFr : data.profileEn;
    const experiences =
        (lang === "fr" ? data.experienceFr : data.experienceEn) ?? [];
    const education =
        (lang === "fr" ? data.educationFr : data.educationEn) ?? [];
    const skills = (lang === "fr" ? data.skillsFr : data.skillsEn) ?? [];
    const languages =
        (lang === "fr" ? data.languagesFr : data.languagesEn) ?? [];
    const interests =
        (lang === "fr" ? data.interestsFr : data.interestsEn) ?? [];

    const visibleExperiences = experiences.filter(
        (item) =>
            item.title?.trim() ||
            item.company?.trim() ||
            item.period?.toString().trim() ||
            item.description?.some((d) => d?.trim())
    );

    const visibleEducation = education.filter(
        (item) =>
            item.degree?.trim() ||
            item.school?.trim() ||
            item.year?.toString().trim()
    );

    const visibleSkills = skills.filter((s) => s?.trim());
    const visibleLanguages = languages.filter(
        (l) => l.name?.trim() || l.level?.trim()
    );
    const visibleInterests = interests.filter((i) => i?.trim());

    const linkedinUrl = getSafeUrl(profile?.linkedin);
    const githubUrl = getSafeUrl(profile?.github);
    const portfolioUrl = getSafeUrl(profile?.portfolio);

    const hasContacts = Boolean(
        profile?.email ||
        profile?.phone ||
        profile?.address ||
        profile?.linkedin ||
        profile?.github ||
        profile?.portfolio
    );

    const displayName = profile?.name?.trim() || "Your Name";
    const nameFontSize = getNameFontSize(displayName);

    const photoSrc = profile?.photo;

    return (
        <Document
            title={`${displayName} - CV (${lang.toUpperCase()})`}
            author={displayName}
            subject={profile?.title || t.emptyProfile}
            creator="Lumina CV"
            language={lang}
        >
            <Page size="A4" style={styles.page} wrap>
                <View style={styles.header} wrap={false}>
                    <View style={styles.headerContent}>
                        <View style={styles.leftBlock}>
                            {isValidImageSource(photoSrc) && (
                                <PDFImage
                                    src={photoSrc}
                                    style={styles.photo}
                                />
                            )}

                            <View style={styles.identity}>
                                <Text style={styles.eyebrow}>
                                    {t.eyebrow}
                                </Text>
                                <Text
                                    style={[
                                        styles.name,
                                        { fontSize: nameFontSize },
                                    ]}
                                >
                                    {displayName}
                                </Text>
                                {profile?.title && (
                                    <Text style={styles.jobTitle}>
                                        {profile.title}
                                    </Text>
                                )}
                            </View>
                        </View>

                        {hasContacts && (
                            <View style={styles.contactColumn}>
                                {profile?.email && (
                                    <View style={styles.contactLine}>
                                        <Text style={styles.contactLabel}>
                                            {t.email}
                                        </Text>
                                        <Text style={styles.contactValue}>
                                            {truncateText(profile.email, 26)}
                                        </Text>
                                    </View>
                                )}

                                {profile?.phone && (
                                    <View style={styles.contactLine}>
                                        <Text style={styles.contactLabel}>
                                            {t.phone}
                                        </Text>
                                        <Text style={styles.contactValue}>
                                            {profile.phone}
                                        </Text>
                                    </View>
                                )}

                                {profile?.address && (
                                    <View style={styles.contactLine}>
                                        <Text style={styles.contactLabel}>
                                            {t.address}
                                        </Text>
                                        <Text style={styles.contactValue}>
                                            {profile.address}
                                        </Text>
                                    </View>
                                )}

                                {profile?.linkedin && (
                                    <View style={styles.contactLine}>
                                        <Text style={styles.contactLabel}>
                                            {t.linkedin}
                                        </Text>
                                        {linkedinUrl ? (
                                            <Link
                                                src={linkedinUrl}
                                                style={styles.contactLink}
                                            >
                                                {formatUrl(profile.linkedin)}
                                            </Link>
                                        ) : (
                                            <Text style={styles.contactValue}>
                                                {formatUrl(profile.linkedin)}
                                            </Text>
                                        )}
                                    </View>
                                )}

                                {profile?.github && (
                                    <View style={styles.contactLine}>
                                        <Text style={styles.contactLabel}>
                                            {t.github}
                                        </Text>
                                        {githubUrl ? (
                                            <Link
                                                src={githubUrl}
                                                style={styles.contactLink}
                                            >
                                                {formatUrl(profile.github)}
                                            </Link>
                                        ) : (
                                            <Text style={styles.contactValue}>
                                                {formatUrl(profile.github)}
                                            </Text>
                                        )}
                                    </View>
                                )}

                                {profile?.portfolio && (
                                    <View style={styles.contactLine}>
                                        <Text style={styles.contactLabel}>
                                            {t.portfolio}
                                        </Text>
                                        {portfolioUrl ? (
                                            <Link
                                                src={portfolioUrl}
                                                style={styles.contactLink}
                                            >
                                                {formatUrl(profile.portfolio)}
                                            </Link>
                                        ) : (
                                            <Text style={styles.contactValue}>
                                                {formatUrl(profile.portfolio)}
                                            </Text>
                                        )}
                                    </View>
                                )}
                            </View>
                        )}
                    </View>
                </View>

                {profile?.summary?.trim() && (
                    <Section title={t.profile}>
                        <Text style={styles.sectionDescription}>
                            {profile.summary}
                        </Text>
                    </Section>
                )}

                {visibleExperiences.length > 0 && (
                    <Section title={t.experience}>
                        {visibleExperiences.map((item, index) => (
                            <View
                                key={item.id ?? `exp-${index}`}
                                style={styles.entry}
                                wrap={false}
                            >
                                <View style={styles.entryHeader}>
                                    <Text style={styles.entryTitle}>
                                        {item.title || ""}
                                    </Text>
                                    {item.period && (
                                        <Text style={styles.entryPeriod}>
                                            {item.period}
                                        </Text>
                                    )}
                                </View>

                                {item.company && (
                                    <Text style={styles.entryCompany}>
                                        {item.company}
                                    </Text>
                                )}

                                {item.description?.filter((d) => d?.trim())
                                    .length ? (
                                    <View style={styles.bulletList}>
                                        {item.description
                                            .filter((d) => d?.trim())
                                            .map((desc, i) => (
                                                <View
                                                    key={`${item.id ?? index}-${i}`}
                                                    style={styles.bullet}
                                                >
                                                    <Text
                                                        style={styles.bulletDot}
                                                    >
                                                        {"\u2022"}
                                                    </Text>
                                                    <Text
                                                        style={styles.bulletText}
                                                    >
                                                        {desc}
                                                    </Text>
                                                </View>
                                            ))}
                                    </View>
                                ) : null}
                            </View>
                        ))}
                    </Section>
                )}

                {visibleEducation.length > 0 && (
                    <Section title={t.education}>
                        {visibleEducation.map((item, index) => (
                            <View
                                key={item.id ?? `edu-${index}`}
                                style={styles.entry}
                                wrap={false}
                            >
                                <View style={styles.entryHeader}>
                                    <Text style={styles.entryTitle}>
                                        {item.degree || ""}
                                    </Text>
                                    {item.year && (
                                        <Text style={styles.entryPeriod}>
                                            {item.year}
                                        </Text>
                                    )}
                                </View>
                                {item.school && (
                                    <Text style={styles.entryCompany}>
                                        {item.school}
                                    </Text>
                                )}
                            </View>
                        ))}
                    </Section>
                )}

                {visibleSkills.length > 0 && (
                    <Section title={t.skills}>
                        <View style={styles.tagsContainer}>
                            {visibleSkills.map((skill, index) => (
                                <Text
                                    key={`${skill}-${index}`}
                                    style={styles.tag}
                                >
                                    {skill}
                                </Text>
                            ))}
                        </View>
                    </Section>
                )}

                {visibleLanguages.length > 0 && (
                    <Section title={t.languages}>
                        <View style={styles.languageContainer}>
                            {visibleLanguages.map((item, index) => (
                                <View
                                    key={item.id ?? `lang-${index}`}
                                    style={styles.languageItem}
                                    wrap={false}
                                >
                                    <View style={styles.languageDot} />
                                    <Text style={styles.languageName}>
                                        {item.name}
                                    </Text>
                                    {item.level && (
                                        <Text style={styles.languageLevel}>
                                            {" — "}
                                            {item.level}
                                        </Text>
                                    )}
                                </View>
                            ))}
                        </View>
                    </Section>
                )}

                {visibleInterests.length > 0 && (
                    <Section title={t.interests}>
                        <Text style={styles.interestsText}>
                            {visibleInterests.join("  •  ")}
                        </Text>
                    </Section>
                )}

                <View style={styles.footer} fixed>
                    <Text style={styles.footerBrand}>{displayName}</Text>
                    <Text>
                        Lumina CV · {t.footer} · {lang.toUpperCase()}
                    </Text>
                    <Text
                        render={({ pageNumber, totalPages }) =>
                            `${t.page} ${pageNumber} ${t.of} ${totalPages}`
                        }
                    />
                </View>
            </Page>
        </Document>
    );
}