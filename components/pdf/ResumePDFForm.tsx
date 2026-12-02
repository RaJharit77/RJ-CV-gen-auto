'use client';

import { useForm, useFieldArray } from 'react-hook-form';
import { updateResume } from '../../app/dashboard/actions';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ResumeData } from '@/types/resume';

type ResumeFormValues = {
    fr: ResumeData;
    en: ResumeData;
};

export default function ResumeForm({ initialData }: { initialData: { profileFr?: ResumeData | null; profileEn?: ResumeData | null } }) {
    const router = useRouter();
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [activeTab, setActiveTab] = useState<'fr' | 'en'>('fr');

    // On extrait les données FR et EN
    const frData = initialData.profileFr as ResumeData || {};
    const enData = initialData.profileEn as ResumeData || {};

    const { register, control, handleSubmit } = useForm<ResumeFormValues>({
        defaultValues: {
            fr: frData,
            en: enData,
        },
    });

    const { fields: expFr, append: appendExpFr, remove: removeExpFr } = useFieldArray({ control, name: 'fr.experiences' });
    const { fields: expEn, append: appendExpEn, remove: removeExpEn } = useFieldArray({ control, name: 'en.experiences' });

    const onSubmit = async (data: ResumeFormValues) => {
        setIsSubmitting(true);
        await updateResume({
            profileFr: data.fr,
            profileEn: data.en,
        });
        setIsSubmitting(false);
        router.refresh();
    };

    return (
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8 bg-white dark:bg-gray-800 p-6 rounded-xl shadow-md">
            {/* Onglets FR / EN */}
            <div className="flex space-x-4 border-b pb-4">
                <button type="button" onClick={() => setActiveTab('fr')} className={`px-4 py-2 rounded ${activeTab === 'fr' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Français</button>
                <button type="button" onClick={() => setActiveTab('en')} className={`px-4 py-2 rounded ${activeTab === 'en' ? 'bg-blue-600 text-white' : 'bg-gray-200'}`}>Anglais</button>
            </div>

            {/* SECTION FR */}
            <div className={activeTab === 'fr' ? 'block' : 'hidden'}>
                <h2 className="text-xl font-bold mb-4">Informations Personnelles (FR)</h2>
                <div className="grid grid-cols-2 gap-4">
                    <input {...register('fr.profile.name')} placeholder="Nom complet" className="p-2 border rounded" />
                    <input {...register('fr.profile.title')} placeholder="Titre (ex: Développeur Front-End)" className="p-2 border rounded" />
                    <input {...register('fr.profile.email')} placeholder="Email" className="p-2 border rounded" />
                    <input {...register('fr.profile.phone')} placeholder="Téléphone" className="p-2 border rounded" />
                    <input {...register('fr.profile.address')} placeholder="Adresse" className="p-2 border rounded col-span-2" />
                    <textarea {...register('fr.profile.summary')} placeholder="Résumé / Profil" className="p-2 border rounded col-span-2" rows={4} />
                </div>

                <h2 className="text-xl font-bold mt-8 mb-4">Expériences (FR)</h2>
                {expFr.map((field, index) => (
                    <div key={field.id} className="border p-4 rounded mb-4 space-y-2">
                        <input {...register(`fr.experiences.${index}.title`)} placeholder="Titre du poste" className="w-full p-2 border rounded" />
                        <input {...register(`fr.experiences.${index}.company`)} placeholder="Entreprise" className="w-full p-2 border rounded" />
                        <input {...register(`fr.experiences.${index}.period`)} placeholder="Période (ex: Juin 2026 - Sept 2026)" className="w-full p-2 border rounded" />
                        <textarea {...register(`fr.experiences.${index}.description.0`)} placeholder="Description" className="w-full p-2 border rounded" />
                        <button type="button" onClick={() => removeExpFr(index)} className="text-red-500 text-sm">Supprimer</button>
                    </div>
                ))}
                <button type="button" onClick={() => appendExpFr({ id: crypto.randomUUID(), title: '', company: '', period: '', description: [''] })} className="text-blue-600 text-sm font-semibold">+ Ajouter une expérience</button>
            </div>

            {/* SECTION EN (similaire à FR) */}
            <div className={activeTab === 'en' ? 'block' : 'hidden'}>
                <h2 className="text-xl font-bold mb-4">Personal Information (EN)</h2>
                <div className="grid grid-cols-2 gap-4">
                    <input {...register('en.profile.name')} placeholder="Full Name" className="p-2 border rounded" />
                    <input {...register('en.profile.title')} placeholder="Title (ex: Front-End Developer)" className="p-2 border rounded" />
                    <input {...register('en.profile.email')} placeholder="Email" className="p-2 border rounded" />
                    <input {...register('en.profile.phone')} placeholder="Phone" className="p-2 border rounded" />
                    <input {...register('en.profile.address')} placeholder="Address" className="p-2 border rounded col-span-2" />
                    <textarea {...register('en.profile.summary')} placeholder="Summary / Profile" className="p-2 border rounded col-span-2" rows={4} />
                </div>

                <h2 className="text-xl font-bold mt-8 mb-4">Experiences (EN)</h2>
                {expEn.map((field, index) => (
                    <div key={field.id} className="border p-4 rounded mb-4 space-y-2">
                        <input {...register(`en.experiences.${index}.title`)} placeholder="Job Title" className="w-full p-2 border rounded" />
                        <input {...register(`en.experiences.${index}.company`)} placeholder="Company" className="w-full p-2 border rounded" />
                        <input {...register(`en.experiences.${index}.period`)} placeholder="Period (ex: June 2026 - Sept 2026)" className="w-full p-2 border rounded" />
                        <textarea {...register(`en.experiences.${index}.description.0`)} placeholder="Description" className="w-full p-2 border rounded" />
                        <button type="button" onClick={() => removeExpEn(index)} className="text-red-500 text-sm">Remove</button>
                    </div>
                ))}
                <button type="button" onClick={() => appendExpEn({ id: crypto.randomUUID(), title: '', company: '', period: '', description: [''] })} className="text-blue-600 text-sm font-semibold">+ Add experience</button>
            </div>

            <div className="pt-4 border-t flex justify-end">
                <button type="submit" disabled={isSubmitting} className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 disabled:opacity-50">
                    {isSubmitting ? 'Sauvegarde...' : 'Sauvegarder les modifications'}
                </button>
            </div>
        </form>
    );
}