"use client"

import Link from "next/link"
import { usePathname } from "next/navigation"
import { useLanguage } from "@/data/context/LanguageContext"
import { translations } from "@/lib/translations"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { ScrollArea } from "@/components/ui/scroll-area"
import { LayoutDashboard, Settings } from "lucide-react"

export function Sidebar() {
  const pathname = usePathname()
  const { language } = useLanguage()
  const t = translations[language]

  const routes = [
    {
      label: t.dashboard,
      icon: LayoutDashboard,
      href: "/dashboard",
      active: pathname === "/dashboard",
    },
    {
      label: t.settings,
      icon: Settings,
      href: "/settings",
      active: pathname === "/settings",
    },
  ]

  return (
    <div className="flex h-full w-64 flex-col border-r bg-card">
      <ScrollArea className="flex-1 px-3 py-4">
        <div className="space-y-1">
          {routes.map((route) => (
            <Button
              key={route.href}
              variant={route.active ? "secondary" : "ghost"}
              className={cn("w-full justify-start", route.active ? "bg-secondary" : "")}
              asChild
            >
              <Link href={route.href}>
                <route.icon className="mr-2 h-5 w-5" />
                {route.label}
              </Link>
            </Button>
          ))}
        </div>
      </ScrollArea>
    </div>
  )
}
