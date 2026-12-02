import { Link } from "react-router"

Link
export default function Sidebar() {
  return (
    <div className="bg-[#aeceae] h-[10vh] flex justify-between items-center py-5">
        <div>
            <h1 className="text-lg font-bold tracking-tight text-botanical-text block leading-none">FloraDesk</h1>
        </div>
        <ul className="grow flex items-center justify-center gap-5">
            <li><Link to="/">Dashboard</Link></li>
            <li><Link to="/Plants">Plants</Link></li>
        </ul>
    </div>
  )
}
