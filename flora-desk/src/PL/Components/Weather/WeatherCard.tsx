
export default function WeatherCard() {
    return (
        <article aria-labelledby="weather-widget-title" className="lg:col-span-5 bg-linear-to-br to-green-500 via-green-800 from-green-950 text-white rounded-2xl p-5 sm:p-6 shadow-md flex flex-col justify-between relative overflow-hidden">
            <div className="pointer-events-none absolute -right-12 -top-12 w-48 h-48 rounded-full bg-forest-600/20 blur-2xl" aria-hidden="true"></div>

            <div className="relative z-10 space-y-3">
                <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="p-1.5 rounded-lg bg-white/10 text-emerald-300">
                            <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <path d="M17.5 19H9a7 7 0 1 1 6.71-9h1.79a4.5 4.5 0 1 1 0 9Z" />
                            </svg>
                        </span>
                        <h2 id="weather-widget-title" className="font-display font-bold text-base sm:text-lg tracking-tight">Météo de la Pépinière</h2>
                    </div>
                    <span className="text-[11px] font-medium uppercase tracking-wider text-emerald-200/80 bg-white/10 px-2.5 py-0.5 rounded-full">Open-Meteo Live</span>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-12 gap-2">
                    <div className="sm:col-span-5">
                        <label className="">Villes rapides du Maroc
                            <select
                                
                                className="w-full h-10 px-3 rounded-xl bg-white/10 border border-white/20 text-white text-sm font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400 transition [&>option]:text-stone-900"
                            >
                                <option value="Youssoufia">Choose city</option>
                                
                            </select>
                        </label>
                    </div>

                </div>
            </div>

            <div id="weather-content" aria-live="polite" className="relative z-10 mt-5 flex-1 flex flex-col justify-center">
                {/* <div id="weather-loading" className="py-6 flex flex-col items-center justify-center text-center gap-2.5">
                    <div className="w-8 h-8 border-3 border-emerald-300/30 border-t-emerald-300 rounded-full animate-spin" role="status" aria-label="Chargement de la météo"></div>
                    <p className="text-sm text-emerald-100/90">Récupération des données climatiques...</p>
                </div> */}

                <div className="hidden py-4 px-4 rounded-xl bg-rose-950/60 border border-rose-400/30 text-rose-100 space-y-2">
                    <div className="flex items-start gap-2.5">
                        <svg className="w-5 h-5 text-rose-300 shrink-0 mt-0.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" /><line x1="12" y1="8" x2="12" y2="12" /><line x1="12" y1="16" x2="12.01" y2="16" />
                        </svg>
                        <div>
                            <p className="font-semibold text-sm">Impossible de charger la météo</p>
                            <p id="weather-error-msg" className="text-xs text-rose-200/90 mt-0.5">Ville introuvable ou connexion réseau interrompue.</p>
                        </div>
                    </div>
                    <button
                        type="button"
                        id="btn-weather-retry"
                        className="text-xs font-semibold bg-white/15 hover:bg-white/25 px-3 py-1.5 rounded-lg transition"
                    >
                        Réessayer
                    </button>
                </div>

                <div  className="space-y-4">
                    <div className="flex items-center justify-between gap-4">
                        <div>
                            <div className="flex items-baseline gap-2">
                                <span  className="font-display font-bold text-xl sm:text-2xl text-white">Youssoufia</span>
                                <span  className="text-xs text-emerald-200/80 font-medium">Maroc</span>
                            </div>
                            <p  className="text-xs sm:text-sm text-emerald-100/90 mt-0.5">Ciel dégagé</p>
                        </div>

                        <div className="flex items-center gap-2.5">
                            <span  className="text-3xl sm:text-4xl" aria-hidden="true">☀️</span>
                            <span  className="font-display font-extrabold text-3xl sm:text-4xl tracking-tight">--°C</span>
                        </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2 pt-2 border-t border-white/15 text-xs">
                        <div className="bg-white/10 rounded-xl p-2.5">
                            <span className="text-emerald-200/75 block">Vent</span>
                            <span  className="font-bold text-sm text-white mt-0.5 block">-- km/h</span>
                        </div>
                        <div className="bg-white/10 rounded-xl p-2.5">
                            <span className="text-emerald-200/75 block">Précipitations</span>
                            <span  className="font-bold text-sm text-white mt-0.5 block">-- mm</span>
                        </div>
                        <div className="bg-white/10 rounded-xl p-2.5">
                            <span className="text-emerald-200/75 block">Humidité</span>
                            <span  className="font-bold text-sm text-white mt-0.5 block">-- %</span>
                        </div>
                    </div>

                    <div id="weather-advice-box" className="rounded-xl bg-emerald-500/20 border border-emerald-300/30 px-3.5 py-2.5 flex items-start gap-2.5">
                        <span className="text-base shrink-0 mt-0.5" aria-hidden="true">💧</span>
                        <p id="weather-advice" className="text-xs sm:text-[13px] leading-snug text-emerald-50 font-medium">
                            Conditions modérées : maintenir le programme d'arrosage habituel.
                        </p>
                    </div>
                </div>
            </div>
        </article>
    )
}
