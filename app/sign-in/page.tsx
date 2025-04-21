import SignInForm from "@/components/auth/sign-in-form"
import { Star } from "lucide-react"
import Link from "next/link"

export default function SignInPage({
  searchParams,
}: {
  searchParams: { [key: string]: string | string[] | undefined }
}) {
  // Check if the mode is signup
  const isSignUp = searchParams.mode === "signup"

  return (
    <div className="flex min-h-screen flex-col">
      <header className="border-b sticky top-0 bg-background z-10">
        <div className="container flex items-center py-4" style={{paddingLeft: "1rem"}}>
          <Link href="/" className="flex items-center gap-2">
            <Star className="h-6 w-6 text-yellow-500" />
            <span className="text-xl font-bold">TestiMagic</span>
          </Link>
        </div>
      </header>
      <main className="flex-1 flex items-center justify-center p-4 bg-slate-50">
        <div className="w-full max-w-md">
          <SignInForm isSignUp={isSignUp} />
        </div>
      </main>
    </div>
  )
}
