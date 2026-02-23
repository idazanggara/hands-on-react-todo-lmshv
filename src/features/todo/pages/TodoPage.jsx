import React from 'react'
import TodoForm from '../components/TodoForm'
import TodoList from '../components/TodoList'
import { useTodo } from '../hooks/useTodo'
import Loading from '../../../shared/components/Loading'
import LoadingLottie from '../../../shared/components/LoadingLottie'


// import TodoForm from '@/feature/todo/components/TodoForm'
// import TodoList from '@/feature/todo/components/TodoList'
// import { useTodo } from '@/feature/todo/hooks/useTodo'
// import Loading from '@/shared/components/Loading'



const TodoPage = () => {
  const {
    todos,
    loading,
    error,
    addTodo,
    deleteTodo,
    toggleLocal
  } = useTodo()

  // if (loading) return <Loading />
  if (loading) return (<><Loading /><LoadingLottie /></>)
  if (error) return <div>{error}</div>

  return (
    <>
      <TodoForm addTodo={addTodo} />
      <TodoList
        todos={todos}
        deleteTodo={deleteTodo}
        toggleLocal={toggleLocal}
      />
    </>
  )
}

export default TodoPage
