"use client"

import { useMemo, useState } from "react"
import { useRouter } from "next/navigation"
import { useSelector } from "react-redux"
import { useLanguage } from "@/data/context/LanguageContext"
import { type RootState, useAppDispatch } from "@/store/store"
import { fetchProjects } from "@/store/projectsSlice"
import { translations } from "@/lib/translations"
import { useAuth } from "@/data/context/AuthContext"
import { useEffect } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Layout } from "@/components/layout"
import { Loader2 } from "lucide-react"

export default function DashboardPage() {
  const router = useRouter()
  const dispatch = useAppDispatch()
  const { user } = useAuth()
  const { language } = useLanguage()
  const t = translations[language]

  const [searchTerm, setSearchTerm] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")

  const { projects, loading, error } = useSelector((state: RootState) => state.projects)

  useEffect(() => {
    dispatch(fetchProjects())
  }, [dispatch])

  // Using useMemo to optimize filtered projects
  const filteredProjects = useMemo(() => {
    return projects.filter((project) => {
      const matchesSearch =
        project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        project.description.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesStatus = statusFilter === "all" || project.status === statusFilter
      return matchesSearch && matchesStatus
    })
  }, [projects, searchTerm, statusFilter])

  const handleProjectClick = (id: number) => {
    router.push(`/project/${id}`)
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Active":
        return "bg-green-500"
      case "Ongoing":
        return "bg-blue-500"
      case "Planned":
        return "bg-yellow-500"
      case "Completed":
        return "bg-gray-500"
      default:
        return "bg-gray-500"
    }
  }

  if (loading) {
    return (
      <Layout>
        <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    )
  }

  if (error) {
    return (
      <Layout>
        <div className="flex h-[calc(100vh-4rem)] flex-col items-center justify-center gap-4">
          <h2 className="text-2xl font-bold text-destructive">{t.errorLoading}</h2>
          <p>{error}</p>
          <Button onClick={() => dispatch(fetchProjects())}>{t.tryAgain}</Button>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="container py-6">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">{t.dashboard}</h1>
            <p className="text-muted-foreground">{t.welcomeMessage.replace("{name}", user?.name || "")}</p>
          </div>
          <div className="flex w-full flex-col gap-2 md:w-auto md:flex-row">
            <Input
              placeholder={t.searchProjects}
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="md:w-64"
            />
          </div>
        </div>

        <Tabs defaultValue="all" onValueChange={setStatusFilter}>
          <TabsList className="mb-4">
            <TabsTrigger value="all">{t.all}</TabsTrigger>
            <TabsTrigger value="Active">{t.active}</TabsTrigger>
            <TabsTrigger value="Ongoing">{t.ongoing}</TabsTrigger>
            <TabsTrigger value="Planned">{t.planned}</TabsTrigger>
            <TabsTrigger value="Completed">{t.completed}</TabsTrigger>
          </TabsList>

          <TabsContent value="all" className="mt-0">
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
              {filteredProjects.map((project) => (
                <Card
                  key={project.id}
                  className="cursor-pointer transition-all hover:shadow-md"
                  onClick={() => handleProjectClick(project.id)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex justify-between">
                      <CardTitle className="text-xl">{project.name}</CardTitle>
                      <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
                    </div>
                    <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground">{t.clickToViewDetails}</p>
                  </CardContent>
                </Card>
              ))}
            </div>

            {filteredProjects.length === 0 && (
              <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed">
                <p className="text-muted-foreground">{t.noProjectsFound}</p>
              </div>
            )}
          </TabsContent>

          {["Active", "Ongoing", "Planned", "Completed"].map((status) => (
            <TabsContent key={status} value={status} className="mt-0">
              <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                {filteredProjects.map((project) => (
                  <Card
                    key={project.id}
                    className="cursor-pointer transition-all hover:shadow-md"
                    onClick={() => handleProjectClick(project.id)}
                  >
                    <CardHeader className="pb-2">
                      <div className="flex justify-between">
                        <CardTitle className="text-xl">{project.name}</CardTitle>
                        <Badge className={getStatusColor(project.status)}>{project.status}</Badge>
                      </div>
                      <CardDescription className="line-clamp-2">{project.description}</CardDescription>
                    </CardHeader>
                    <CardContent>
                      <p className="text-sm text-muted-foreground">{t.clickToViewDetails}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {filteredProjects.length === 0 && (
                <div className="flex h-40 flex-col items-center justify-center rounded-lg border border-dashed">
                  <p className="text-muted-foreground">{t.noProjectsFound}</p>
                </div>
              )}
            </TabsContent>
          ))}
        </Tabs>
      </div>
    </Layout>
  )
}
