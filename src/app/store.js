import { configureStore } from '@reduxjs/toolkit'
// import todoReducer from '@/feature/todo/slices/todoSlice'
import todoReducer from '../features/todo/slices/todoSlice'


export const store = configureStore({
  reducer: {
    todo: todoReducer,
  },
})