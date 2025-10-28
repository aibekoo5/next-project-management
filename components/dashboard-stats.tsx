"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { useSelector } from "react-redux"
import type { RootState } from "@/store/store"
import { useLanguage } from "@/data/context/LanguageContext"
import { translations } from "@/lib/translations"

export function DashboardStats() {
  const { projects } = useSelector((state: RootState) => state.projects)
  const { tasks } = useSelector((state: RootState) => state.tasks)
  const { language } = useLanguage()
  const t = translations[language]

  // Calculate stats
  const totalProjects = projects.length
  const activeProjects = projects.filter((p) => p.status === "Active").length
  const completedProjects = projects.filter((p) => p.status === "Completed").length
  const totalTasks = tasks.length
  const completedTasks = tasks.filter((t) => t.status === "Completed" || t.status === "Done").length

  return (
    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
      <Card>
        <CardHeader className="pb-2">
          <CardDescription>{t.totalProjects}</CardDescription>
          <CardTitle className="text-3xl">{totalProjects}</CardTitle>
        </CardHeader>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription>{t.activeProjects}</CardDescription>
          <CardTitle className="text-3xl">{activeProjects}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-xs text-muted-foreground">
            {((activeProjects / totalProjects) * 100).toFixed(0)}% of total
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription>{t.completedProjects}</CardDescription>
          <CardTitle className="text-3xl">{completedProjects}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-xs text-muted-foreground">
            {((completedProjects / totalProjects) * 100).toFixed(0)}% of total
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader className="pb-2">
          <CardDescription>{t.taskCompletion}</CardDescription>
          <CardTitle className="text-3xl">{((completedTasks / totalTasks) * 100).toFixed(0)}%</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="text-xs text-muted-foreground">
            {completedTasks} of {totalTasks} tasks
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
