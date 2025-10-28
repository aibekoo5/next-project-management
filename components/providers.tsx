"use client"

import type React from "react"
import { ThemeProvider } from "@/data/context/ThemeContext"
import { AuthProvider } from "@/data/context/AuthContext"
import { LanguageProvider } from "@/data/context/LanguageContext"
import { Provider } from "react-redux"
import { store } from "@/store/store"

export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <Provider store={store}>
      <AuthProvider>
        <LanguageProvider>
          <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
            {children}
          </ThemeProvider>
        </LanguageProvider>
      </AuthProvider>
    </Provider>
  )
}
