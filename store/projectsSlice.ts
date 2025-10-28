"use client"

import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import projectsData from "@/data/projects.json"

export type Project = {
  id: number
  name: string
  description: string
  status: string
}

type ProjectsState = {
  projects: Project[]
  loading: boolean
  error: string | null
}

const initialState: ProjectsState = {
  projects: [],
  loading: false,
  error: null,
}

// Simulating API call with mock data
export const fetchProjects = createAsyncThunk("projects/fetchProjects", async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return projectsData
})

const projectsSlice = createSlice({
  name: "projects",
  initialState,
  reducers: {
    updateProject: (state, action: PayloadAction<Project>) => {
      const index = state.projects.findIndex((p) => p.id === action.payload.id)
      if (index !== -1) {
        state.projects[index] = action.payload
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchProjects.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchProjects.fulfilled, (state, action) => {
        state.loading = false
        state.projects = action.payload
      })
      .addCase(fetchProjects.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch projects"
      })
  },
})

export const { updateProject } = projectsSlice.actions
export default projectsSlice.reducer
