import { useRecoilValue } from "recoil"
import { userAtom } from "../Atom/userAtom"

export default function UserInfo() {
  const user = useRecoilValue(userAtom)

  return (
    <div>
      {user ? <h3>{user.name}</h3> : <h3>Chưa login</h3>}
    </div>
  )
}