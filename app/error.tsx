"use client"

import { useEffect } from "react"
import Link from "next/link"
import { useLanguage } from "@/data/context/LanguageContext"
import { translations } from "@/lib/translations"
import { Button } from "@/components/ui/button"

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string }
  reset: () => void
}) {
  const { language } = useLanguage()
  const t = translations[language]

  useEffect(() => {
    console.error(error)
  }, [error])

  return (
    <div className="flex h-screen flex-col items-center justify-center">
      <div className="text-center">
        <h1 className="text-9xl font-extrabold text-destructive">500</h1>
        <h2 className="mt-4 text-2xl font-bold">{t.somethingWentWrong}</h2>
        <p className="mt-2 text-muted-foreground">{t.errorOccurred}</p>
        <div className="mt-6 flex justify-center gap-4">
          <Button onClick={reset}>{t.tryAgain}</Button>
          <Button variant="outline" asChild>
            <Link href="/">{t.backToHome}</Link>
          </Button>
        </div>
      </div>
    </div>
  )
}
