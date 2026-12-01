import { Link } from "react-router"

Link
export default function Sidebar() {
  return (
    <div className="bg-red-500 h-[10vh] text-white flex justify-between items-center">
        <div>
            <h1>Logo</h1>
        </div>
        <ul className="grow flex items-center justify-center gap-5">
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/Plants">Plants</Link></li>
        </ul>
    </div>
  )
}
