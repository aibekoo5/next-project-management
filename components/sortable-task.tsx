"use client"
import { useDraggable } from "@dnd-kit/core"
import { CSS } from "@dnd-kit/utilities"
import { Card, CardContent } from "@/components/ui/card"

interface SortableTaskProps {
  id: string
  title: string
}

export function SortableTask({ id, title }: SortableTaskProps) {
  const { attributes, listeners, setNodeRef, transform, isDragging } = useDraggable({
    id,
  })

  const style = {
    transform: CSS.Translate.toString(transform),
    opacity: isDragging ? 0.5 : 1,
  }

  return (
    <div ref={setNodeRef} style={style} {...attributes} {...listeners} className="mb-2">
      <Card className="cursor-grab active:cursor-grabbing">
        <CardContent className="p-3">
          <p>{title}</p>
        </CardContent>
      </Card>
    </div>
  )
}
