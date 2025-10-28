"use client"

import type React from "react"
import { useDroppable } from "@dnd-kit/core"

interface SortableColumnProps {
  id: string
  children: React.ReactNode
}

export function SortableColumn({ id, children }: SortableColumnProps) {
  const { setNodeRef, isOver } = useDroppable({
    id,
  })

  return (
    <div
      ref={setNodeRef}
      className={`min-h-[200px] rounded-md p-2 ${isOver ? "bg-primary/10" : "bg-secondary/50"} transition-colors`}
    >
      {children}
    </div>
  )
}
