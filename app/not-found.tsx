"use client"

import Link from "next/link"
import { useLanguage } from "@/data/context/LanguageContext"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"

export default function NotFound() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-extrabold text-primary">404</h1>
        <h2 className="mt-4 text-2xl font-bold">{t.pageNotFound}</h2>
        <p className="mt-2 text-muted-foreground">{t.pageNotFoundDesc}</p>
        <Button asChild className="mt-6">
          <Link href="/">{t.backToHome}</Link>
        </Button>
      </div>
    </div>
  )
}
