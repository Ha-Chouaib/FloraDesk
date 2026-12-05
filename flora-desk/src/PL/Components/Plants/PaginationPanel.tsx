
export default function PaginationPanel({ currentPage, setCurrentPage, setPageSize, totalPages, totalItems }: any) {
    return (
        <div className="flex  justify-center items-center gap-1 ">
            <div className="flex flex-col bg-black text-white rounded-lg px-5 py-2">
                <small className="opacity-80 text-[9px]">Total records</small>
                <h3 className="text-center font-bold text-green-400">{totalItems || "0"}</h3>
            </div>

            <div className="bg-white w-fit px-5 rounded-lg shadow-xl h-10 flex justify-between items-center gap-5">
                <button onClick={_ => {
                    if (currentPage > 1)
                        setCurrentPage((currentPage - 1))
                }}
                    className=" rounded-lg px-2 py-1 bg-linear-to-br from-green-700 via-green-700  to-green-950 text-white cursor-pointer active:scale-95">Prev</button>
                <div className="flex gap-2 rounded-full bg-white/40">
                    <small>{currentPage || "1"}</small>
                    <small>/ {totalPages || "1"}</small>
                </div>
                <button onClick={_ => {
                    if (currentPage  < totalPages)
                        setCurrentPage((currentPage + 1))
                }}
                    className="rounded-lg px-2 py-1 bg-linear-to-br from-green-700 via-green-700  to-green-950 text-white cursor-pointer active:scale-95">Next</button>
            </div>

            <label className="flex flex-col bg-black text-white rounded-lg px-5 py-2">
                <small className="opacity-80 text-[9px]">Pick page size</small>
                <select onChange={(e) => { setPageSize(Number(e.currentTarget.value)) }}
                    className="bg-green-900 rounded-full cursor-pointer">
                    <option value="10">10</option>
                    <option value="20">20</option>
                    <option value="30">30</option>
                </select>
            </label>

        </div>

    )
}

