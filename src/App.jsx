import { useRecoilValue } from "recoil"

import Login from "./component/Login"
import UserInfo from "./component/UserInfo"

import TodoInput from "./component/TodoInput"
import TodoList from "./component/TodoList"

function App() {
  const theme = useRecoilValue(themeAtom)

  return (
    <div className={theme === "dark" ? "app dark" : "app light"}>

    

      {/* Auth */}
      <Login />
      <UserInfo />

      <hr />

      {/* Todo */}
      <TodoInput />
      <TodoList />
    </div>
  )
}

export default App