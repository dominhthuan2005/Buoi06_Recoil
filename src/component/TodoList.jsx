import { useRecoilValue } from "recoil"
import { todoAtom } from "../atom/todoAtom"
import TodoItem from "./TodoItem"

export default function TodoList() {
  const todos = useRecoilValue(todoAtom)

  return (
    <div>
      {todos.map((todo) => (
        <TodoItem key={todo.id} todo={todo} />
      ))}
    </div>
  )
}