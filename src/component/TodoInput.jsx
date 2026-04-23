import { useState } from "react"
import { useRecoilState } from "recoil"
import { todoAtom } from "../atom/todoAtom"
export default function TodoInput() {
  const [text, setText] = useState("")
  const [todos, setTodos] = useRecoilState(todoAtom)

  const addTodo = () => {
    if (!text.trim()) return

    setTodos([
      ...todos,
      {
        id: Date.now(),
        text,
        done: false
      }
    ])

    setText("")
  }

  return (
    <div>
      <input
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter todo"
      />
      <button onClick={addTodo}>Add</button>
    </div>
  )
}