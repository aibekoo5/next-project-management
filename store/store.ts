"use client"

import { configureStore } from "@reduxjs/toolkit"
import { useDispatch } from "react-redux"
import projectsReducer from "./projectsSlice"
import tasksReducer from "./tasksSlice"
import assignmentsReducer from "./assignmentsSlice"

export const store = configureStore({
  reducer: {
    projects: projectsReducer,
    tasks: tasksReducer,
    assignments: assignmentsReducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      serializableCheck: false,
    }),
})

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch
export const useAppDispatch = () => useDispatch<AppDispatch>()
