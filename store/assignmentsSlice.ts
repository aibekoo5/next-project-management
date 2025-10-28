"use client"

import { createSlice, createAsyncThunk, type PayloadAction } from "@reduxjs/toolkit"
import assignmentsData from "@/data/project-assignments.json"

export type Assignment = {
  id: number
  userId: number
  projectId: number
  role: string
}

type AssignmentsState = {
  assignments: Assignment[]
  loading: boolean
  error: string | null
}

const initialState: AssignmentsState = {
  assignments: [],
  loading: false,
  error: null,
}

// Simulating API call with mock data
export const fetchAssignments = createAsyncThunk("assignments/fetchAssignments", async () => {
  // Simulate network delay
  await new Promise((resolve) => setTimeout(resolve, 500))
  return assignmentsData
})

const assignmentsSlice = createSlice({
  name: "assignments",
  initialState,
  reducers: {
    addAssignment: (state, action: PayloadAction<Omit<Assignment, "id">>) => {
      const newId = Math.max(0, ...state.assignments.map((a) => a.id)) + 1
      state.assignments.push({
        id: newId,
        ...action.payload,
      })
    },
    removeAssignment: (state, action: PayloadAction<number>) => {
      state.assignments = state.assignments.filter((a) => a.id !== action.payload)
    },
    updateAssignment: (state, action: PayloadAction<Assignment>) => {
      const index = state.assignments.findIndex((a) => a.id === action.payload.id)
      if (index !== -1) {
        state.assignments[index] = action.payload
      }
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchAssignments.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchAssignments.fulfilled, (state, action) => {
        state.loading = false
        state.assignments = action.payload
      })
      .addCase(fetchAssignments.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch assignments"
      })
  },
})

export const { addAssignment, removeAssignment, updateAssignment } = assignmentsSlice.actions
export default assignmentsSlice.reducer
