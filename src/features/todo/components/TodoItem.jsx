
const TodoItem = ({ todo, deleteTodo, toggleLocal }) => {
  return (
    <li className="list-group-item d-flex justify-content-between align-items-center">
      <span
        style={{
          textDecoration: todo.completed ? 'line-through' : 'none',
          cursor: 'pointer'
        }}
        onClick={() => toggleLocal(todo.id)}
      >
        {todo.title}
      </span>

      <button
        className="btn btn-outline-danger btn-sm"
        onClick={() => deleteTodo(todo.id)}
      >
        Delete
      </button>
    </li >
  )
}

export default TodoItem
