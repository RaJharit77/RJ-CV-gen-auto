import { auth } from "@/lib/auth"
import { NextResponse } from "next/server"

export default auth((req) => {
    const isLoggedIn = !!req.auth
    const { pathname } = req.nextUrl

    // 1. Racine : rediriger selon l'état d'authentification
    if (pathname === "/") {
        return NextResponse.redirect(
            new URL(isLoggedIn ? "/dashboard" : "/login", req.url)
        )
    }

    // 2. Protection du dashboard
    if (pathname.startsWith("/dashboard") && !isLoggedIn) {
        return NextResponse.redirect(new URL("/login", req.url))
    }

    // 3. Déjà connecté sur /login → dashboard
    if (pathname === "/login" && isLoggedIn) {
        return NextResponse.redirect(new URL("/dashboard", req.url))
    }

    return NextResponse.next()
})

export const config = {
    matcher: ["/", "/login", "/dashboard/:path*"],
}