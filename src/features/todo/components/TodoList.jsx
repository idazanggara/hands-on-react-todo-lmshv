import TodoItem from './TodoItem'

const TodoList = ({ todos, deleteTodo, toggleLocal }) => {
  console.log("🚀 ~ TodoList ~ todos:", todos)


  return (
    <ol className="list-group">
      {todos.map(todo => (
        <TodoItem
          key={todo.id}
          todo={todo}
          deleteTodo={deleteTodo}
          toggleLocal={toggleLocal}
        />
      ))}
    </ol>
  )
}

export default TodoList
