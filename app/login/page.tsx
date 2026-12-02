'use client';

import { signIn } from 'next-auth/react';
import { useSearchParams } from 'next/navigation';
import { AlertCircle, ShieldCheck } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import { Suspense } from 'react';

function LoginContent() {
    const searchParams = useSearchParams();
    const error = searchParams.get('error');

    return (
        <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
            <div className="max-w-md w-full space-y-8 p-8 bg-white/95 backdrop-blur rounded-2xl shadow-2xl">
                <div className="text-center">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-blue-100 mb-4">
                        <ShieldCheck className="w-8 h-8 text-blue-600" />
                    </div>
                    <h2 className="text-3xl font-bold text-gray-900">
                        Accès Restreint
                    </h2>
                    <p className="mt-2 text-sm text-gray-600">
                        Connectez-vous avec le compte GitHub du propriétaire
                        pour accéder au dashboard de gestion du CV.
                    </p>
                </div>

                {error && (
                    <div className="flex items-start gap-2 p-3 bg-red-50 border border-red-200 rounded-lg">
                        <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
                        <p className="text-sm text-red-600">
                            {error === 'AccessDenied'
                                ? "Ce compte GitHub n'est pas autorisé à accéder à cette application."
                                : 'Une erreur est survenue lors de la connexion. Réessayez.'}
                        </p>
                    </div>
                )}

                <button
                    onClick={() => signIn('github', { callbackUrl: '/dashboard' })}
                    className="w-full flex items-center justify-center gap-3 py-3 px-4 rounded-lg shadow-md text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                >
                    <FaGithub className="w-5 h-5" />
                    Se connecter avec GitHub
                </button>

                <p className="text-xs text-center text-gray-500">
                    Seul le compte propriétaire peut accéder au dashboard.
                </p>
            </div>
        </div>
    );
}

export default function LoginPage() {
    return (
        <Suspense
            fallback={
                <div className="min-h-screen flex items-center justify-center bg-slate-900">
                    <div className="animate-spin rounded-full h-10 w-10 border-4 border-white border-t-transparent" />
                </div>
            }
        >
            <LoginContent />
        </Suspense>
    );
}