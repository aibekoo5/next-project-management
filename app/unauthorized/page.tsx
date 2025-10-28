"use client"

import Link from "next/link"
import { useLanguage } from "@/data/context/LanguageContext"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"
import { ShieldAlert } from "lucide-react"

export default function Unauthorized() {
  const { language } = useLanguage()
  const t = translations[language]

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <div className="text-center">
        <ShieldAlert className="mx-auto h-24 w-24 text-destructive" />
        <h1 className="mt-4 text-2xl font-bold">{t.unauthorized}</h1>
        <p className="mt-2 text-muted-foreground">{t.unauthorizedDesc}</p>
        <Button asChild className="mt-6">
          <Link href="/login">{t.backToLogin}</Link>
        </Button>
      </div>
    </div>
  )
}
