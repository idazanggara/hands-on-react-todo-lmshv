import { useState } from "react"

const TodoForm = ({ addTodo }) => {
  const [title, setTitle] = useState("")
  const handleSubmit = (e) => {
    e.preventDefault()
    if (!title.trim()) return
    addTodo(title)
    setTitle("")
  }

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="input-group">
        <input
          className="form-control"
          placeholder="Add Todo..."
          value={title}
          onChange={e => setTitle(e.target.value)}
        />
        <button className="btn btn-primary">Add</button>
      </div>
    </form>
  )
}

export default TodoForm
