"use client"

import { FirebaseApp, initializeApp } from "firebase/app"
import { Auth, getAuth } from "firebase/auth"

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyDhcvrs_LlzhMCCyRXX7au5MwPEVY0LriA",
  authDomain: "testimagic-7a508.firebaseapp.com",
  projectId: "testimagic-7a508",
  storageBucket: "testimagic-7a508.firebasestorage.app",
  messagingSenderId: "219496230063",
  appId: "1:219496230063:web:162dc559d01e4ec789b85a",
  measurementId: "G-5LTPN70YTD",
}

// Initialize Firebase only in the browser
let app: FirebaseApp | undefined
let auth : Auth
let analytics

if (typeof window !== "undefined") {
  // Initialize Firebase
  app = initializeApp(firebaseConfig)
  auth = getAuth(app)

  // Initialize Analytics only in the browser
  const initAnalytics = async () => {
    try {
      const { getAnalytics } = await import("firebase/analytics")
      analytics = getAnalytics(app)
    } catch (error) {
      console.error("Analytics initialization error:", error)
    }
  }

  // Call the async function
  initAnalytics()
}

export { app, auth, analytics }
