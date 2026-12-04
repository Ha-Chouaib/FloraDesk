import { Link } from "react-router"
import AddEditPlantModal from "./Plants/AddEditPlantModal"
import { useState } from "react"


export default function Nabar() {

  const [isOpen, setIsOpen] = useState(false)
  return (

    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-stone-200 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 sm:h-20 flex items-center justify-between gap-4">
        <Link to="/" className="flex items-center gap-3 focus:outline-none focus-visible:ring-2 focus-visible:ring-forest-600 rounded-xl p-1">

          <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-xl bg-linear-to-br from-green-700 via-green-700  to-green-950 flex items-center justify-center text-white shadow-sm shrink-0">
            <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
              <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
            </svg>
          </div>
          <div>
            <span className="font-display font-extrabold text-xl sm:text-2xl tracking-tight text-forest-950 block leading-none">
              Flora<span className="text-forest-600">Desk</span>
            </span>
            <span className="text-xs text-stone-500 font-medium hidden sm:block mt-0.5">
              Pépinière &amp; Météo Agricole
            </span>
          </div>
        </Link>

        <nav aria-label="Actions principales" className="grow flex items-center justify-between sm:gap-3">
          <ul className="grow flex items-center justify-center gap-5 ">
            <li><Link to={"/"}> Dashboard</Link></li>
            <li><Link to={"/Plants"}>Plants</Link></li>
          </ul>
          <div className="flex gap-3">
            <button
              type="button"
              id="btn-export-csv"
              className="hidden md:inline-flex items-center gap-2 px-3.5 py-2.5 text-sm font-medium text-stone-700 bg-stone-100 hover:bg-stone-200 rounded-xl border-black/50 border cursor-pointer active:scale-95"
              title="Exporter l'inventaire en CSV"
            >
              <svg className="w-4 h-4 text-stone-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" /><polyline points="7 10 12 15 17 10" /><line x1="12" y1="15" x2="12" y2="3" />
              </svg>
              <span>CSV</span>
            </button>

            <button onClick={()=>{setIsOpen(true)}}
              type="button"
              className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-linear-to-br from-green-700 via-green-700  to-green-950 active:scale-95 rounded-xl shadow-sm cursor-pointer"
            >
              <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              <span>Nouvelle plante</span>
            </button>
          </div>

        </nav>
      </div>
      <AddEditPlantModal isOpen={isOpen} setIsOpen={setIsOpen} isUpdateMode={false} plantToUpdate={null}/>
    </header>

  )
}
