"use client"

import { useState } from "react"
import { useSelector } from "react-redux"
import { type RootState, useAppDispatch } from "@/store/store"
import { addAssignment, removeAssignment } from "@/store/assignmentsSlice"
import { useLanguage } from "@/data/context/LanguageContext"
import { translations } from "@/lib/translations"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { UserPlus, X } from "lucide-react"

interface ProjectTeamProps {
  projectId: number
}

export function ProjectTeam({ projectId }: ProjectTeamProps) {
  const dispatch = useAppDispatch()
  const { language } = useLanguage()
  const t = translations[language]
  const [selectedUserId, setSelectedUserId] = useState<string>("")
  const [role, setRole] = useState<string>("")
  const [dialogOpen, setDialogOpen] = useState(false)

  const { assignments } = useSelector((state: RootState) => state.assignments)
  const users = useSelector((state: RootState) => {
    // This is a workaround since we don't have a users slice
    // In a real app, you would have a users slice and use that
    return require("@/data/users.json")
  })

  // Get assignments for this project
  const projectAssignments = assignments.filter((a) => a.projectId === projectId)

  // Get users assigned to this project
  const assignedUsers = projectAssignments.map((assignment) => {
    const user = users.find((u: any) => u.id === assignment.userId)
    return {
      ...user,
      assignmentId: assignment.id,
      role: assignment.role,
    }
  })

  // Get users not assigned to this project
  const unassignedUsers = users.filter((user: any) => !projectAssignments.some((a) => a.userId === user.id))

  const handleAddMember = () => {
    if (!selectedUserId || !role) return

    dispatch(
      addAssignment({
        userId: Number.parseInt(selectedUserId),
        projectId,
        role,
      }),
    )

    // Reset form and close dialog
    setSelectedUserId("")
    setRole("")
    setDialogOpen(false)
  }

  const handleRemoveMember = (assignmentId: number) => {
    dispatch(removeAssignment(assignmentId))
  }

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <CardTitle>{t.teamMembers || "Team Members"}</CardTitle>
        <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
          <DialogTrigger asChild>
            <Button size="sm" variant="outline">
              <UserPlus className="mr-2 h-4 w-4" />
              {t.addMember || "Add Member"}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.addTeamMember || "Add Team Member"}</DialogTitle>
              <DialogDescription>{t.addTeamMemberDesc || "Add a team member to this project."}</DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid gap-2">
                <Label htmlFor="user">{t.user || "User"}</Label>
                <Select value={selectedUserId} onValueChange={setSelectedUserId}>
                  <SelectTrigger>
                    <SelectValue placeholder={t.selectUser || "Select user"} />
                  </SelectTrigger>
                  <SelectContent>
                    {unassignedUsers.map((user: any) => (
                      <SelectItem key={user.id} value={user.id.toString()}>
                        {user.name}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="grid gap-2">
                <Label htmlFor="role">{t.role || "Role"}</Label>
                <Input
                  id="role"
                  value={role}
                  onChange={(e) => setRole(e.target.value)}
                  placeholder={t.enterRole || "Enter role (e.g. Developer)"}
                />
              </div>
            </div>
            <DialogFooter>
              <Button onClick={handleAddMember}>{t.addMember || "Add Member"}</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardHeader>
      <CardContent>
        {assignedUsers.length === 0 ? (
          <div className="flex h-20 items-center justify-center text-sm text-muted-foreground">
            {t.noTeamMembers || "No team members assigned to this project"}
          </div>
        ) : (
          <div className="space-y-3">
            {assignedUsers.map((user: any) => (
              <div key={user.id} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <Avatar className="h-8 w-8">
                    <AvatarImage src={`https://api.dicebear.com/7.x/initials/svg?seed=${user.name}`} />
                    <AvatarFallback>{user.name.substring(0, 2)}</AvatarFallback>
                  </Avatar>
                  <div>
                    <p className="text-sm font-medium">{user.name}</p>
                    <p className="text-xs text-muted-foreground">{user.role}</p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 text-muted-foreground hover:text-destructive"
                  onClick={() => handleRemoveMember(user.assignmentId)}
                >
                  <X className="h-4 w-4" />
                  <span className="sr-only">{t.remove || "Remove"}</span>
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  )
}
