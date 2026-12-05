
export default function PaginationPanel({ goPrev, goNext, setPageSize, totalRecords }: any) {
    return (
        <div className="flex  justify-center items-center gap-1 ">
            <div className="flex flex-col bg-black text-white rounded-lg px-5 py-2">
                <small className="opacity-80 text-[9px]">Total records</small>
                <h3 className="text-center font-bold text-green-400">120</h3>
            </div>

            <div className="bg-white w-fit px-5 rounded-lg shadow-xl h-10 flex justify-between items-center gap-5">
                <button className=" rounded-lg px-2 py-1 bg-linear-to-br from-green-700 via-green-700  to-green-950 text-white cursor-pointer active:scale-95">Prev</button>
                <div className="flex gap-2 rounded-full bg-white/40">
                    <small>1</small>
                    <small>/ 1</small>
                </div>
                <button className="rounded-lg px-2 py-1 bg-linear-to-br from-green-700 via-green-700  to-green-950 text-white cursor-pointer active:scale-95">Next</button>
            </div>

            <label className="flex flex-col bg-black text-white rounded-lg px-5 py-2">
                <small className="opacity-80 text-[9px]">Pick page size</small>
                <select className="bg-green-900 rounded-full cursor-pointer">
                    <option value="5">05</option>
                    <option value="10">10</option>
                    <option value="20">20</option>
                </select>
            </label>

        </div>

    )
}

