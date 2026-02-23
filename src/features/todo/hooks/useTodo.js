import { useDispatch, useSelector } from 'react-redux'
import { useEffect } from 'react'
import { fetchTodos, addTodo, deleteTodo, toggleLocal } from '../slices/todoSlice'

// import { fetchTodos, addTodo, deleteTodo, toggleLocal } from '@/feature/todo/slices/todoSlice'

export const useTodo = () => {
  const dispatch = useDispatch()
  const { todos, loading, error } = useSelector(state => state.todo)

  useEffect(() => {
    dispatch(fetchTodos())
  }, [dispatch])

  return {
    todos,
    loading,
    error,
    addTodo: (title) => dispatch(addTodo(title)),
    deleteTodo: (id) => dispatch(deleteTodo(id)),
    toggleLocal: (id) => dispatch(toggleLocal(id))
  }
}


//! function addTodo(title){
//!   dispatch(addTodo(title))
//! }

// addTodo("isi title")