import { auth, signOut } from "@/lib/auth"
import { prisma } from "@/lib/prisma"
import { redirect } from "next/navigation"
import ResumeForm from "@/components/pdf/ResumePDFForm"
import { LogOut, Download } from "lucide-react"

export default async function DashboardPage() {
  const session = await auth()
  if (!session) redirect("/login")

  let resume = await prisma.resume.findFirst()
  if (!resume) {
    resume = await prisma.resume.create({ data: {} } as never)
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow sticky top-0 z-50">
        <div className="container mx-auto px-4 py-3 flex items-center justify-between">
          <h1 className="text-lg font-semibold text-gray-900">
            Dashboard — Gestion du CV
          </h1>
          <div className="flex items-center gap-4">
            <span className="text-sm text-gray-600 hidden sm:inline">
              {session.user?.email}
            </span>
            <form
              action={async () => {
                "use server"
                await signOut({ redirectTo: "/login" })
              }}
            >
              <button
                type="submit"
                className="flex items-center gap-2 px-3 py-1.5 text-sm text-white bg-red-600 rounded-lg hover:bg-red-700 transition-colors"
              >
                <LogOut className="w-4 h-4" />
                Déconnexion
              </button>
            </form>
          </div>
        </div>
      </nav>

      <div className="container mx-auto px-4 pt-6">
        <div className="flex flex-wrap gap-3 mb-6">
          <a
            href="/api/cv/pdf?lang=fr"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
          >
            <Download className="w-4 h-4" />
            Prévisualiser CV FR
          </a>
          <a
            href="/api/cv/pdf?lang=en"
            target="_blank"
            className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
          >
            <Download className="w-4 h-4" />
            Prévisualiser CV EN
          </a>
        </div>

        <ResumeForm
          initialData={resume as Parameters<typeof ResumeForm>[0]["initialData"]}
        />
      </div>
    </div>
  )
}