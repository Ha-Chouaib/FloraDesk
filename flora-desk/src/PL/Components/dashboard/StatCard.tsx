
export default function StatCard() {
  return (
    <div className="min-h-30 min-w-50 max-h-50  rounded-lg bg-linear-to-br from-[#0e1f0e98] via-[#ffffff6f] to-[#fdfdfd4a]  shadow-black/40 shadow-xl
                    flex justify-between items-center px-2">
        <figure className="bg-linear-to-r from-[#00000023]  to-[#ffffff] h-[30%] w-[30%] rounded-lg flex items-center justify-center">
            <svg xmlns="http://w3.org" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className="w-10 h-10">
                <path d="M7 20h10" />
                <path d="M10 20c5.5-2.5.8-6.4 3-10" />
                <path d="M9.5 9.4c1.1.8 1.8 2.2 2.3 3.7-2 .4-3.5.4-4.8-.3-1.2-.6-2.3-1.9-3-4.2 2.8-.5 4.4 0 5.5.8z" />
                <path d="M14.1 6a7 7 0 0 0-1.1 4c1.9-.1 3.3-.6 4.3-1.4 1-1 1.6-2.3 1.7-4.6-2.7.1-4 1-4.9 2z" />
            </svg>
        </figure>
        <div className="grow flex flex-col items-center justify-center gap-3">
            <small className="text-black/50 opacity-90 font-bold">Plant References</small>
            <strong className="text-[3vw] font-black">04</strong>
        </div>
    </div>
  )
}
