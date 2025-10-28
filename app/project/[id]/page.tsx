"use client"

import { useEffect, useReducer } from "react"
import { useParams } from "next/navigation"
import { useSelector } from "react-redux"
import { DragDropContext, Droppable, Draggable, type DropResult } from "@hello-pangea/dnd"
import { type RootState, useAppDispatch } from "@/store/store"
import { fetchTasks, moveTask, addTask } from "@/store/tasksSlice"
import { fetchProjects } from "@/store/projectsSlice"
import { fetchAssignments } from "@/store/assignmentsSlice"
import { useLanguage } from "@/data/context/LanguageContext"
import { translations } from "@/lib/translations"
import { Layout } from "@/components/layout"
import { ProjectTeam } from "@/components/project-team"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Loader2, Plus } from "lucide-react"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"

// Task form reducer
type FormState = {
  title: string
  status: string
}

type FormAction = { type: "SET_TITLE"; payload: string } | { type: "SET_STATUS"; payload: string } | { type: "RESET" }

const initialFormState: FormState = {
  title: "",
  status: "Planned",
}

function formReducer(state: FormState, action: FormAction): FormState {
  switch (action.type) {
    case "SET_TITLE":
      return { ...state, title: action.payload }
    case "SET_STATUS":
      return { ...state, status: action.payload }
    case "RESET":
      return initialFormState
    default:
      return state
  }
}

export default function ProjectDetailsPage() {
  const params = useParams()
  const projectId = Number(params.id)
  const dispatch = useAppDispatch()
  const { language } = useLanguage()
  const t = translations[language]

  const [formState, formDispatch] = useReducer(formReducer, initialFormState)

  const { projects, loading: projectsLoading } = useSelector((state: RootState) => state.projects)
  const { tasks, loading: tasksLoading } = useSelector((state: RootState) => state.tasks)
  const { loading: assignmentsLoading } = useSelector((state: RootState) => state.assignments)

  const project = projects.find((p) => p.id === projectId)
  const projectTasks = tasks.filter((task) => task.projectId === projectId)

  const statusColumns = ["Planned", "Active", "In Progress", "Ongoing", "Completed", "Done"]

  useEffect(() => {
    if (projects.length === 0) {
      dispatch(fetchProjects())
    }
    dispatch(fetchTasks())
    dispatch(fetchAssignments())
  }, [dispatch, projects.length])

  const handleDragEnd = (result: DropResult) => {
    const { destination, source, draggableId } = result

    // If dropped outside a droppable area
    if (!destination) return

    // If dropped in the same place
    if (destination.droppableId === source.droppableId && destination.index === source.index) return

    const taskId = Number(draggableId)
    const newStatus = destination.droppableId

    dispatch(moveTask({ taskId, newStatus }))
  }

  const handleAddTask = () => {
    if (formState.title.trim() === "") return

    dispatch(
      addTask({
        // Generate a temporary ID (would be handled by backend in real app)
        id: Date.now(),
        projectId,
        title: formState.title,
        status: formState.status,
      }),
    )

    formDispatch({ type: "RESET" })
  }

  if (projectsLoading || tasksLoading || assignmentsLoading) {
    return (
      <Layout>
        <div className="flex h-[calc(100vh-4rem)] items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </div>
      </Layout>
    )
  }

  if (!project) {
    return (
      <Layout>
        <div className="container py-6">
          <h1 className="text-2xl font-bold text-destructive">{t.projectNotFound}</h1>
        </div>
      </Layout>
    )
  }

  return (
    <Layout>
      <div className="container py-6">
        <div className="mb-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold">{project.name}</h1>
            <p className="text-muted-foreground">{project.description}</p>
            <div className="mt-2">
              <span className="rounded-full bg-muted px-2 py-1 text-xs font-medium">
                {t.status}: {project.status}
              </span>
            </div>
          </div>

          <Dialog>
            <DialogTrigger asChild>
              <Button>
                <Plus className="mr-2 h-4 w-4" />
                {t.addTask}
              </Button>
            </DialogTrigger>
            <DialogContent>
              <DialogHeader>
                <DialogTitle>{t.addNewTask}</DialogTitle>
                <DialogDescription>{t.enterTaskDetails}</DialogDescription>
              </DialogHeader>
              <div className="grid gap-4 py-4">
                <div className="grid gap-2">
                  <Label htmlFor="title">{t.taskTitle}</Label>
                  <Input
                    id="title"
                    value={formState.title}
                    onChange={(e) =>
                      formDispatch({
                        type: "SET_TITLE",
                        payload: e.target.value,
                      })
                    }
                  />
                </div>
                <div className="grid gap-2">
                  <Label htmlFor="status">{t.status}</Label>
                  <Select
                    value={formState.status}
                    onValueChange={(value) =>
                      formDispatch({
                        type: "SET_STATUS",
                        payload: value,
                      })
                    }
                  >
                    <SelectTrigger>
                      <SelectValue placeholder={t.selectStatus} />
                    </SelectTrigger>
                    <SelectContent>
                      {statusColumns.map((status) => (
                        <SelectItem key={status} value={status}>
                          {status}
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
              <DialogFooter>
                <Button onClick={handleAddTask}>{t.addTask}</Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>

        {/* Project Team Section */}
        <div className="mb-6">
          <ProjectTeam projectId={projectId} />
        </div>

        <h2 className="mb-4 text-2xl font-bold">{t.tasks || "Tasks"}</h2>
        <DragDropContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {statusColumns.map((status) => (
              <div key={status} className="flex flex-col">
                <h2 className="mb-2 border-b pb-2 text-lg font-semibold">{status}</h2>
                <Droppable droppableId={status}>
                  {(provided, snapshot) => (
                    <div
                      {...provided.droppableProps}
                      ref={provided.innerRef}
                      className={`flex flex-1 flex-col gap-2 rounded-lg border border-dashed p-2 ${
                        snapshot.isDraggingOver ? "bg-primary/10" : ""
                      }`}
                    >
                      {projectTasks
                        .filter((task) => task.status === status)
                        .map((task, index) => (
                          <Draggable key={task.id} draggableId={task.id.toString()} index={index}>
                            {(provided, snapshot) => (
                              <div
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                className={`${snapshot.isDragging ? "opacity-50" : ""}`}
                              >
                                <Card className="bg-card cursor-grab active:cursor-grabbing">
                                  <CardHeader className="p-3">
                                    <CardTitle className="text-base">{task.title}</CardTitle>
                                  </CardHeader>
                                </Card>
                              </div>
                            )}
                          </Draggable>
                        ))}
                      {provided.placeholder}
                      {projectTasks.filter((task) => task.status === status).length === 0 && (
                        <div className="flex h-20 items-center justify-center text-sm text-muted-foreground">
                          {t.noTasksInStatus}
                        </div>
                      )}
                    </div>
                  )}
                </Droppable>
              </div>
            ))}
          </div>
        </DragDropContext>
      </div>
    </Layout>
  )
}
