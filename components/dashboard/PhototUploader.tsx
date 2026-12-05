"use client";

import { useRef, useState } from "react";
import { Upload, ImageIcon, X } from "lucide-react";
import { openGoogleDrivePicker } from "@/lib/google-drive";
import Image from "next/image";

interface PhotoUploaderProps {
    value?: string;
    onChange: (dataUrl: string) => void;
}

export function PhotoUploader({ value, onChange }: PhotoUploaderProps) {
    const inputRef = useRef<HTMLInputElement>(null);
    const [preview, setPreview] = useState(value ?? "");

    const handleFile = (file: File) => {
        const reader = new FileReader();
        reader.onload = () => {
            const dataUrl = reader.result as string;
            setPreview(dataUrl);
            onChange(dataUrl);
        };
        reader.readAsDataURL(file);
    };

    const handleLocal = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) handleFile(file);
    };

    const handleDrive = async () => {
        const url = await openGoogleDrivePicker();
        if (url) {
            setPreview(url);
            onChange(url);
        }
    };

    return (
        <div className="flex items-center gap-4">
            <div className="relative h-20 w-20 overflow-hidden rounded-2xl border-2 border-dashed border-slate-300 bg-slate-100 dark:border-slate-700 dark:bg-slate-800">
                {preview ? (
                    <Image src={preview} alt="Photo de profil" className="h-full w-full object-cover" />
                ) : (
                    <ImageIcon className="absolute inset-0 m-auto h-8 w-8 text-slate-400" />
                )}
                {preview && (
                    <button
                        type="button"
                        onClick={() => { setPreview(""); onChange(""); }}
                        className="absolute right-0 top-0 rounded-bl-lg bg-red-500 p-0.5 text-white"
                    >
                        <X className="h-3 w-3" />
                    </button>
                )}
            </div>

            <div className="flex flex-col gap-2">
                <button
                    type="button"
                    onClick={() => inputRef.current?.click()}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                    <Upload className="h-3.5 w-3.5" /> Depuis l&apos;ordinateur
                </button>
                <button
                    type="button"
                    onClick={handleDrive}
                    className="inline-flex items-center gap-2 rounded-lg border border-slate-200 px-3 py-2 text-xs font-semibold text-slate-600 hover:bg-slate-50 dark:border-slate-700 dark:text-slate-300"
                >
                    <ImageIcon className="h-3.5 w-3.5" /> Depuis Google Drive
                </button>
                <input ref={inputRef} type="file" accept="image/*" onChange={handleLocal} className="hidden" />
            </div>
        </div>
    );
}