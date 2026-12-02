import { Document, Page, Text, View, StyleSheet } from '@react-pdf/renderer';

const styles = StyleSheet.create({
    page: { padding: 40, fontSize: 10, fontFamily: 'Helvetica' },
    section: { marginBottom: 15 },
    header: { fontSize: 18, fontWeight: 'bold', marginBottom: 5 },
    subHeader: { fontSize: 12, fontWeight: 'bold', marginBottom: 3 },
    text: { marginBottom: 2 },
    row: { flexDirection: 'row', justifyContent: 'space-between' },
});

interface ResumeProfile {
    name?: string;
    title?: string;
    email?: string;
    phone?: string;
    address?: string;
    summary?: string;
}

interface ResumeExperience {
    title?: string;
    period?: string;
    company?: string;
    description?: string;
}

interface ResumeEducation {
    degree?: string;
    school?: string;
    year?: string | number;
}

interface ResumeData {
    profileFr?: ResumeProfile;
    profileEn?: ResumeProfile;
    experienceFr?: ResumeExperience[];
    experienceEn?: ResumeExperience[];
    educationFr?: ResumeEducation[];
    educationEn?: ResumeEducation[];
    skillsFr?: string[];
    skillsEn?: string[];
}

interface ResumePDFProps {
    data: ResumeData;
    lang: 'fr' | 'en';
}

export const ResumePDF = ({ data, lang }: ResumePDFProps) => {
    const t = {
        fr: {
            experience: 'Expériences Professionnelles',
            education: 'Formation',
            skills: 'Compétences',
            profile: 'Profil',
        },
        en: {
            experience: 'Professional Experience',
            education: 'Education',
            skills: 'Skills',
            profile: 'Profile',
        },
    }[lang];

    // Extraire les données selon la langue
    const profile = lang === 'fr' ? data.profileFr : data.profileEn;
    const experiences = lang === 'fr' ? data.experienceFr : data.experienceEn;
    const education = lang === 'fr' ? data.educationFr : data.educationEn;
    const skills = lang === 'fr' ? data.skillsFr : data.skillsEn;

    return (
        <Document>
            <Page size="A4" style={styles.page}>
                {/* En-tête */}
                <View style={styles.section}>
                    <Text style={styles.header}>{profile?.name || 'Nom'}</Text>
                    <Text>{profile?.title || 'Titre'}</Text>
                    <Text>{profile?.email} | {profile?.phone} | {profile?.address}</Text>
                </View>

                {/* Profil */}
                {profile?.summary && (
                    <View style={styles.section}>
                        <Text style={styles.subHeader}>{t.profile}</Text>
                        <Text>{profile.summary}</Text>
                    </View>
                )}

                {/* Expériences */}
                <View style={styles.section}>
                    <Text style={styles.subHeader}>{t.experience}</Text>
                    {experiences?.map((exp, index) => (
                        <View key={index} style={{ marginBottom: 8 }}>
                            <View style={styles.row}>
                                <Text style={{ fontWeight: 'bold' }}>{exp.title}</Text>
                                <Text>{exp.period}</Text>
                            </View>
                            <Text>{exp.company}</Text>
                            <Text>{exp.description}</Text>
                        </View>
                    ))}
                </View>

                {/* Formation */}
                <View style={styles.section}>
                    <Text style={styles.subHeader}>{t.education}</Text>
                    {education?.map((edu, index) => (
                        <View key={index} style={{ marginBottom: 5 }}>
                            <Text style={{ fontWeight: 'bold' }}>{edu.degree}</Text>
                            <Text>{edu.school} - {edu.year}</Text>
                        </View>
                    ))}
                </View>

                {/* Compétences */}
                <View style={styles.section}>
                    <Text style={styles.subHeader}>{t.skills}</Text>
                    <Text>{skills?.join(', ')}</Text>
                </View>
            </Page>
        </Document>
    );
};