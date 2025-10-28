"use client"

import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"

export function TestComponents() {
  return (
    <div className="p-4 space-y-4">
      <h2 className="text-xl font-bold">Component Test</h2>

      <div>
        <p>Button Component:</p>
        <Button>Test Button</Button>
      </div>

      <div>
        <p>Input Component:</p>
        <Input placeholder="Test input" />
      </div>

      <div>
        <p>Badge Component:</p>
        <Badge>Test Badge</Badge>
      </div>
    </div>
  )
}
