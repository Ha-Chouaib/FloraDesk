
export default function PaginationPanel() {
    return (
        <div className="flex justify-center items-center">
            <div className="bg-white w-fit px-5 rounded-lg shadow-xl h-10 flex justify-between items-center gap-5">
                <button className=" rounded-lg px-2 py-1 bg-linear-to-br from-green-700 via-green-700  to-green-950 text-white cursor-pointer active:scale-95">Prev</button>
                <div className="flex gap-2 rounded-full bg-white/40">
                    <small>1</small>
                    <small>/ 1</small>
                </div>
                <button className="rounded-lg px-2 py-1 bg-linear-to-br from-green-700 via-green-700  to-green-950 text-white cursor-pointer active:scale-95">Next</button>
            </div>
        </div>

    )
}

