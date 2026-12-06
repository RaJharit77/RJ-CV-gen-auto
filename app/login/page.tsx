import { LoginContent } from "@/components/login/LoginContent";
import { LoginSkeleton } from "@/components/login/LoginSkeleton";
import { Suspense } from "react";

export default function LoginPage() {
    return (
        <Suspense fallback={<LoginSkeleton />}>
            <LoginContent />
        </Suspense>
    );
}