"use client"

import type React from "react"

import { useState } from "react"
import { useRouter } from "next/navigation"
import { useAuth } from "@/data/context/AuthContext"
import { useLanguage } from "@/data/context/LanguageContext"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { useToast } from "@/components/ui/use-toast"
import { translations } from "@/lib/translations"
import usersData from "@/data/users.json"

export default function LoginPage() {
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const { login } = useAuth()
  const router = useRouter()
  const { toast } = useToast()
  const { language } = useLanguage()
  const t = translations[language]

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault()

    const user = usersData.find((user) => user.email === email)

    if (user) {
      login(user)
      toast({
        title: t.loginSuccess,
        description: t.welcomeBack.replace("{name}", user.name),
      })
      router.push("/dashboard")
    } else {
      toast({
        title: t.loginFailed,
        description: t.invalidCredentials,
        variant: "destructive",
      })
    }
  }

  return (
    <div className="flex h-screen items-center justify-center bg-background">
      <Card className="w-full max-w-md">
        <CardHeader>
          <CardTitle>{t.login}</CardTitle>
          <CardDescription>{t.enterCredentials}</CardDescription>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleLogin} className="space-y-4">
            <div className="space-y-2">
              <Label htmlFor="email">{t.email}</Label>
              <Input
                id="email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="example@example.kz"
                required
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">{t.password}</Label>
              <Input
                id="password"
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                required
              />
            </div>
            <Button type="submit" className="w-full">
              {t.login}
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex justify-between">
          <p className="text-sm text-muted-foreground">{t.demoHint}</p>
        </CardFooter>
      </Card>
    </div>
  )
}
