import { createSlice, createAsyncThunk, PayloadAction } from "@reduxjs/toolkit"

export type Task = {
  id: number
  projectId: number
  title: string
  status: string
}

type TasksState = {
  tasks: Task[]
  loading: boolean
  error: string | null
}

const initialState: TasksState = {
  tasks: [],
  loading: false,
  error: null,
}

// ✅ Тасктарды алу
export const fetchTasks = createAsyncThunk("tasks/fetchTasks", async () => {
  // Бұл тек demo үшін – нақты API болса, оны осы жерге жазыңыз
  return [
    { id: 1, projectId: 1, title: "Sample Task 1", status: "Active" },
    { id: 2, projectId: 1, title: "Sample Task 2", status: "Planned" },
  ] as Task[]
})

// ✅ Таскты басқа статусқа көшіру
export const moveTask = createAsyncThunk(
  "tasks/moveTask",
  async ({ taskId, newStatus }: { taskId: number; newStatus: string }, { getState }) => {
    const state = getState() as { tasks: TasksState }
    const task = state.tasks.tasks.find((t) => t.id === taskId)
    if (!task) return null

    // Қажет болса, мұнда API-ге PATCH сұраныс жіберуге болады

    return { taskId, newStatus }
  }
)

// ✅ Жаңа таск қосу
export const addTask = createAsyncThunk(
  "tasks/addTask",
  async (task: Task) => {
    // Реал жағдайда мұнда API шақыру болар еді
    return task
  }
)

const tasksSlice = createSlice({
  name: "tasks",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchTasks.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTasks.fulfilled, (state, action: PayloadAction<Task[]>) => {
        state.loading = false
        state.tasks = action.payload
      })
      .addCase(fetchTasks.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message || "Failed to fetch tasks"
      })

      .addCase(moveTask.fulfilled, (state, action) => {
        const { taskId, newStatus } = action.payload || {}
        const task = state.tasks.find((t) => t.id === taskId)
        if (task && newStatus) {
          task.status = newStatus
        }
      })

      .addCase(addTask.fulfilled, (state, action: PayloadAction<Task>) => {
        state.tasks.push(action.payload)
      })
  },
})

export default tasksSlice.reducer
