"use client"

import { useState } from "react"
import {
  DndContext,
  closestCorners,
  KeyboardSensor,
  PointerSensor,
  useSensor,
  useSensors,
  type DragEndEvent,
  type DragStartEvent,
  type DragOverEvent,
} from "@dnd-kit/core"
import { arrayMove, sortableKeyboardCoordinates } from "@dnd-kit/sortable"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { SortableColumn } from "./sortable-column"
import { SortableTask } from "./sortable-task"

interface Task {
  id: string
  title: string
  columnId: string
}

interface Column {
  id: string
  title: string
}

export function KanbanBoard() {
  const [columns, setColumns] = useState<Column[]>([
    { id: "planned", title: "Planned" },
    { id: "in-progress", title: "In Progress" },
    { id: "completed", title: "Completed" },
  ])

  const [tasks, setTasks] = useState<Task[]>([
    { id: "task-1", title: "Complete project setup", columnId: "planned" },
    { id: "task-2", title: "Design user interface", columnId: "in-progress" },
    { id: "task-3", title: "Implement authentication", columnId: "planned" },
    { id: "task-4", title: "Create database schema", columnId: "in-progress" },
    { id: "task-5", title: "Write documentation", columnId: "completed" },
    { id: "task-6", title: "Deploy to production", columnId: "planned" },
  ])

  const [activeId, setActiveId] = useState<string | null>(null)

  const sensors = useSensors(
    useSensor(PointerSensor),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  )

  function handleDragStart(event: DragStartEvent) {
    setActiveId(event.active.id as string)
  }

  function handleDragOver(event: DragOverEvent) {
    const { active, over } = event

    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    // Find the active task
    const activeTask = tasks.find((task) => task.id === activeId)

    // If we're not dragging a task or dragging over the same column, return
    if (!activeTask || activeTask.columnId === overId) return

    // Check if we're dragging over a column
    const isOverColumn = columns.some((col) => col.id === overId)

    if (isOverColumn) {
      setTasks((tasks) =>
        tasks.map((task) => {
          if (task.id === activeId) {
            return { ...task, columnId: overId }
          }
          return task
        }),
      )
    }
  }

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event

    if (!over) return

    const activeId = active.id as string
    const overId = over.id as string

    if (activeId === overId) return

    const activeTask = tasks.find((task) => task.id === activeId)

    if (!activeTask) return

    // Find the tasks in the same column as the active task
    const tasksInSameColumn = tasks.filter((task) => task.columnId === activeTask.columnId)

    // Find the index of the active and over tasks in the column
    const activeIndex = tasksInSameColumn.findIndex((task) => task.id === activeId)
    const overIndex = tasksInSameColumn.findIndex((task) => task.id === overId)

    if (activeIndex !== -1 && overIndex !== -1) {
      // Reorder tasks in the same column
      const newOrder = arrayMove(tasksInSameColumn, activeIndex, overIndex)

      // Update the tasks array with the new order
      setTasks((tasks) => {
        const newTasks = [...tasks]

        // Remove tasks from the same column
        const filteredTasks = newTasks.filter((task) => task.columnId !== activeTask.columnId)

        // Add the reordered tasks
        return [...filteredTasks, ...newOrder]
      })
    }

    setActiveId(null)
  }

  return (
    <DndContext
      sensors={sensors}
      collisionDetection={closestCorners}
      onDragStart={handleDragStart}
      onDragOver={handleDragOver}
      onDragEnd={handleDragEnd}
    >
      <div className="flex gap-4 overflow-x-auto p-4">
        {columns.map((column) => (
          <div key={column.id} className="flex-shrink-0 w-80">
            <Card>
              <CardHeader className="pb-2">
                <CardTitle>{column.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <SortableColumn id={column.id}>
                  {tasks
                    .filter((task) => task.columnId === column.id)
                    .map((task) => (
                      <SortableTask key={task.id} id={task.id} title={task.title} />
                    ))}
                </SortableColumn>
              </CardContent>
            </Card>
          </div>
        ))}
      </div>
    </DndContext>
  )
}
