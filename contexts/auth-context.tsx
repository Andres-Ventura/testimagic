"use client"

import type React from "react"

import { createContext, useContext, useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import type { User } from "firebase/auth"

// Define the auth context type
interface AuthContextType {
  user: User | null
  loading: boolean
  signInWithGoogle: () => Promise<void>
  signOut: () => Promise<void>
}

// Create the context with undefined as default
const AuthContext = createContext<AuthContextType | undefined>(undefined)

// Create a client-side only component
function ClientOnly({ children }: { children: React.ReactNode }) {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) {
    return null
  }

  return <>{children}</>
}

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null)
  const [loading, setLoading] = useState(true)
  const router = useRouter()

  // Firebase auth state listener
  useEffect(() => {
    // Only run in the browser
    if (typeof window === "undefined") return

    const initAuth = async () => {
      try {
        // Fix the import path - use relative path instead of alias
        const { auth } = await import("../lib/firebase.client")
        const { onAuthStateChanged } = await import("firebase/auth")

        return onAuthStateChanged(auth, (user) => {
          setUser(user)
          setLoading(false)
        })
      } catch (error) {
        console.error("Auth initialization error:", error)
        setLoading(false)
        return () => {}
      }
    }

    const unsubscribePromise = initAuth()

    return () => {
      unsubscribePromise.then((unsubscribe) => unsubscribe && unsubscribe())
    }
  }, [])

  // Sign in with Google
  const signInWithGoogle = async () => {
    if (typeof window === "undefined") return

    try {
      setLoading(true)
      // Fix the import path - use relative path instead of alias
      const { auth } = await import("../lib/firebase.client")
      const { GoogleAuthProvider, signInWithPopup } = await import("firebase/auth")

      const provider = new GoogleAuthProvider()
      const result = await signInWithPopup(auth, provider)
      setUser(result.user)
      router.push("/dashboard")
    } catch (error) {
      console.error("Error signing in with Google:", error)
    } finally {
      setLoading(false)
    }
  }

  // Sign out
  const signOut = async () => {
    if (typeof window === "undefined") return

    try {
      // Fix the import path - use relative path instead of alias
      const { auth } = await import("../lib/firebase.client")
      const { signOut: firebaseSignOut } = await import("firebase/auth")

      await firebaseSignOut(auth)
      setUser(null)
      router.push("/")
    } catch (error) {
      console.error("Error signing out:", error)
    }
  }

  // Wrap the provider in ClientOnly to ensure it only renders on the client
  return (
    <ClientOnly>
      <AuthContext.Provider value={{ user, loading, signInWithGoogle, signOut }}>{children}</AuthContext.Provider>
    </ClientOnly>
  )
}

export function useAuth() {
  const context = useContext(AuthContext)
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider")
  }
  return context
}
