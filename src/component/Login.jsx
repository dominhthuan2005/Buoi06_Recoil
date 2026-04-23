import { useRecoilState } from "recoil"
import { userAtom } from "../Atom/userAtom"

export default function Login() {
  const [user, setUser] = useRecoilState(userAtom)

  const handleLogin = () => {
    setUser({
      name: "Hồ Văn Phúc"
    })
  }

  const handleLogout = () => {
    setUser(null)
  }

  return (
    <div>
      {!user ? (
        <button onClick={handleLogin}>Login</button>
      ) : (
        <button onClick={handleLogout}>Logout</button>
      )}
    </div>
  )
}