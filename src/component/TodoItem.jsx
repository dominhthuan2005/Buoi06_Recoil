import { useState } from "react"
import { useRecoilState } from "recoil"
import { todoAtom } from "../atom/todoAtom.jsx"

export default function TodoItem({ todo }) {
  const [todos, setTodos] = useRecoilState(todoAtom)

  const [isEditing, setIsEditing] = useState(false)
  const [editText, setEditText] = useState(todo.text)

  
  const deleteTodo = () => {
    setTodos(todos.filter((t) => t.id !== todo.id))
  }

  const saveEdit = () => {
    if (!editText.trim()) return

    setTodos(
      todos.map((t) =>
        t.id === todo.id
          ? { ...t, text: editText }
          : t
      )
    )

    setIsEditing(false)
  }

  return (
    <div style={{ marginBottom: "8px" }}>
      {!isEditing ? (
        <>
          <span style={{ marginRight: "10px" }}>
            {todo.text}
          </span>

          <button onClick={() => setIsEditing(true)}>
            Sửa
          </button>

          <button onClick={deleteTodo}>
            Xóa
          </button>
        </>
      ) : (
        <>
          <input
            value={editText}
            onChange={(e) => setEditText(e.target.value)}
          />

          <button onClick={saveEdit}>
            LƯU
          </button>

          <button onClick={() => setIsEditing(false)}>
            Cancel
          </button>
        </>
      )}
    </div>
  )
}