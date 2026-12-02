import NextAuth from "next-auth";
import GitHub from "next-auth/providers/github";

const ALLOWED_EMAIL = process.env.ALLOWED_GITHUB_EMAIL;

export const { handlers, auth, signIn, signOut } = NextAuth({
    providers: [
        GitHub({
            clientId: process.env.GITHUB_ID!,
            clientSecret: process.env.GITHUB_SECRET!,
            authorization: {
                params: {
                    scope: "read:user user:email",
                },
            },
        }),
    ],

    callbacks: {
        async signIn({ user }) {
            return user.email === ALLOWED_EMAIL;
        },

        async session({ session, token }) {
            if (token.sub) {
                session.user.id = token.sub;
            }

            return session;
        },
    },

    pages: {
        signIn: "/login",
    },

    session: {
        strategy: "jwt",
    },
});
