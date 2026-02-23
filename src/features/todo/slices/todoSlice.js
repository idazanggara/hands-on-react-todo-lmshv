import { createSlice, createAsyncThunk } from '@reduxjs/toolkit'
// import { fetchTodosApi, addTodoApi, deleteTodoApi } from '../../../services/todoApi'
import { fetchTodosApi, addTodoApi, deleteTodoApi } from '@/services/todoApi'


export const fetchTodos = createAsyncThunk(
  'todos/fetchTodos!!!',
  async () => {
    const response = await fetchTodosApi()

    await new Promise((resolve) => setTimeout(resolve, 5000))

    return response.data
  })

export const addTodo = createAsyncThunk(
  'todos/addTodo',
  async (title) => {
    const response = await addTodoApi({ title, completed: false })
    return response.data
  })

export const deleteTodo = createAsyncThunk(
  'todos/deleteTodoAPAAN',
  async (id) => {
    await deleteTodoApi(id)
    return id
  })

const todoSlice = createSlice({
  name: 'todo',
  initialState: {
    todos: [],
    loading: false,
    error: null
  },
  reducers: {
    toggleLocal: (state, action) => {
      const todo = state.todos.find(todo => todo.id === action.payload)
      if (todo) {
        todo.completed = !todo.completed
      }
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchTodos.pending, (state) => {
        state.loading = true
        state.error = null
      })
      .addCase(fetchTodos.fulfilled, (state, action) => {
        state.loading = false
        state.todos = action.payload
      })
      .addCase(fetchTodos.rejected, (state, action) => {
        state.loading = false
        state.error = action.error.message
      })
      .addCase(addTodo.fulfilled, (state, action) => {
        state.todos.push(action.payload)
      })
      .addCase(deleteTodo.fulfilled, (state, action) => {
        state.todos = state.todos.filter(todo => todo.id !== action.payload)
      })
  }
})

export default todoSlice.reducer
export const { toggleLocal } = todoSlice.actions