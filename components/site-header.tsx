"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Star } from "lucide-react"
import { useAuth } from "../contexts/auth-context"
import { useRouter } from "next/navigation"

export function SiteHeader() {
  const { user, signOut } = useAuth()
  const router = useRouter()
  // py-20 md:py-28 bg-gradient-to-b from-slate-50 to-white overflow-hidden relative flex items-center justify-center

  return (
    <header className="border-b sticky top-0 bg-background/80 backdrop-blur-md z-10">
      <div className="py-4 bg-gradient-to-b from-slate-50 to-white overflow-hidden relative flex items-center" style={{justifyContent: 'space-evenly'}}>
        <div className="flex items-center gap-2">
          <div className="relative">
            <div className="absolute -inset-1 rounded-full bg-gradient-to-r" />
            <div className="relative rounded-full bg-white p-1">
              <Star className="h-6 w-6 text-yellow-500" />
            </div>
          </div>
          <span className="text-xl font-bold">TestiMagic</span>
        </div>
        <nav className="hidden md:flex items-center gap-6">
          <Link href="#features" className="text-sm font-medium hover:text-primary transition-colors">
            Features
          </Link>
          <Link href="#try-it-now" className="text-sm font-medium hover:text-primary transition-colors">
            Try It Now
          </Link>
          <Link href="#how-it-works" className="text-sm font-medium hover:text-primary transition-colors">
            How It Works
          </Link>
          <Link href="#pricing" className="text-sm font-medium hover:text-primary transition-colors">
            Pricing
          </Link>
        </nav>
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <Button variant="outline" size="sm" onClick={() => router.push("/dashboard")}>
                Dashboard
              </Button>
              <Button size="sm" onClick={() => signOut()}>
                Sign out
              </Button>
            </>
          ) : (
            <>
              <Button variant="outline" size="sm" onClick={() => router.push("/sign-in")}>
                Log in
              </Button>
              <Button size="sm" onClick={() => router.push("/sign-in?mode=signup")}>
                Sign up
              </Button>
            </>
          )}
        </div>
      </div>
    </header>
  )
}
