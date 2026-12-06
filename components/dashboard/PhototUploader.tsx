"use client";

import { useRef, useState } from "react";
import { Upload, ImageIcon, X, Loader2 } from "lucide-react";
import Image from "next/image";
import { openGoogleDrivePicker } from "@/lib/google-drive";

interface PhotoUploaderProps {
    value?: string;
    onChange: (dataUrl: string) => void;
}

export function PhotoUploader({ value, onChange }: PhotoUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [isLoadingDrive, setIsLoadingDrive] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const handleFile = (file: File) => {
        setError(null);
        if (!file.type.startsWith("image/")) {
            setError("Veuillez sélectionner une image.");
            return;
        }
        if (file.size > 2 * 1024 * 1024) {
            setError("Image trop lourde (max 2 Mo).");
            return;
        }
        const reader = new FileReader();
        reader.onload = () => onChange(reader.result as string);
        reader.onerror = () => setError("Impossible de lire l'image.");
        reader.readAsDataURL(file);
    };

    const handleLocal = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
        e.target.value = "";
    };

    const handleDrive = async () => {
        setError(null);
        setIsLoadingDrive(true);
        try {
            const url = await openGoogleDrivePicker();
            if (url) onChange(url);
        } catch (err) {
            console.error(err);
            setError(
                err instanceof Error
                    ? err.message
                    : "Impossible d'ouvrir Google Drive."
            );
        } finally {
            setIsLoadingDrive(false);
        }
    };

    const clear = () => {
        onChange("");
        setError(null);
    };

    return (
        <div className="flex flex-col gap-2">
            <div className="flex flex-col items-start gap-3 sm:flex-row sm:items-center sm:gap-4">
                <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100 sm:h-20 sm:w-20 dark:border-slate-700 dark:bg-slate-800">
                    {value ? (
                        <Image
                            src={value}
                            alt="Photo de profil"
                            fill
                            unoptimized
                            sizes="80px"
                            className="object-cover"
                        />
                    ) : (
                        <ImageIcon className="absolute inset-0 m-auto h-6 w-6 text-slate-400 sm:h-8 sm:w-8" />
                    )}
                    {value && (
                        <button
                            type="button"
                            onClick={clear}
                            className="absolute right-0 top-0 rounded-bl-lg bg-red-500 p-0.5 text-white hover:bg-red-600"
                            aria-label="Retirer la photo"
                        >
                            <X className="h-3 w-3" />
                        </button>
                    )}
                </div>

                <div className="flex w-full flex-col gap-2 sm:w-auto">
                    <button
                        type="button"
                        onClick={() => inputRef.current?.click()}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                        <Upload className="h-3.5 w-3.5" /> Depuis l&apos;ordinateur
                    </button>

                    <button
                        type="button"
                        onClick={handleDrive}
                        disabled={isLoadingDrive}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 disabled:cursor-not-allowed disabled:opacity-60 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-300 dark:hover:bg-slate-800"
                    >
                        {isLoadingDrive ? (
                            <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : (
                            <ImageIcon className="h-3.5 w-3.5" />
                        )}
                        {isLoadingDrive ? "Ouverture…" : "Depuis Google Drive"}
                    </button>

                    <input
                        ref={inputRef}
                        type="file"
                        accept="image/*"
                        onChange={handleLocal}
                        className="hidden"
                    />
                </div>
            </div>

            {error && <p className="text-xs text-red-500">{error}</p>}
        </div>
    );
}