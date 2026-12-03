
export default function FilterCard() {
    return (
        <section aria-labelledby="inventory-controls-heading" className="bg-white rounded-2xl p-4 sm:p-6 border border-stone-200/90 shadow-xs space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <div>
                    <h2 className="font-display font-bold text-lg sm:text-xl text-stone-900">
                        Catalogue &amp; Gestion des Stocks
                    </h2>
                    <p className="text-xs sm:text-sm text-stone-500">
                        Affichage de <strong id="filtered-count" className="text-stone-800">0</strong> référence(s) sur <span id="total-catalog-count">0</span>
                    </p>
                </div>

                <label className="inline-flex items-center gap-2.5 cursor-pointer select-none self-start sm:self-auto bg-stone-50 hover:bg-stone-100 border border-stone-200 px-3.5 py-2 rounded-xl transition">
                    <input
                        type="checkbox"
                        id="filter-critical-only"
                        className="w-4 h-4 rounded text-rose-600 border-stone-300 focus:ring-rose-500"
                    />
                    <span className="text-xs sm:text-sm font-semibold text-stone-700 flex items-center gap-1.5">
                        <span className="w-2 h-2 rounded-full bg-rose-500"></span>
                        Stock critique uniquement (≤ 5)
                    </span>
                </label>
            </div>

            <div className="flex justify-center gap-5 flex-wrap">
                <div className="grow min-w-20 relative">
                    <label className="">
                        <small>Rechercher une plante par nom </small>
                        <div className="flex items-center justify-center">
                            <svg className="w-4 h-4 text-stone-400 absolute left-3.5 pointer-events-none" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                                <circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                            <input
                                type="search"
                            
                                placeholder="Rechercher par nom ..."
                                className="w-full h-11 pl-10 pr-4 rounded-xl bg-sand-50 border border-stone-300 text-sm text-stone-900 placeholder-stone-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-forest-600 transition"
                            />
                        </div>

                    </label>
                </div>
                   <div className="md:col-span-5 flex items-center gap-2">
                    <label className="text-xs font-semibold text-stone-600 whitespace-nowrap flex flex-col">
                        <small>Filter par:</small>
                        <select
                            
                            className="w-full h-11 px-3.5 rounded-xl bg-sand-50 border border-stone-300 text-sm font-medium text-stone-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-forest-600 transition"
                        >
                            <option value="all">All</option>
                            <option value="Fréquent">Fréquent</option>
                            <option value="Faible">Faible</option>
                            <option value="Modéré">Modéré</option>
                        </select>
                    </label>
                </div>

                <div className="md:col-span-5 flex items-center gap-2">
                    <label className="text-xs font-semibold text-stone-600 whitespace-nowrap flex flex-col">
                        <small >Trier par :</small>
                        <select
                            
                            className="w-full h-11 px-3.5 rounded-xl bg-sand-50 border border-stone-300 text-sm font-medium text-stone-800 focus:bg-white focus:outline-none focus:ring-2 focus:ring-forest-600 focus:border-forest-600 transition"
                        >
                            <option value="name-asc">Nom (A → Z)</option>
                            <option value="name-desc">Nom (Z → A)</option>
                            <option value="price-asc">Prix unitaire (Croissant)</option>
                            <option value="price-desc">Prix unitaire (Décroissant)</option>
                            <option value="stock-asc">Quantité en stock (Croissant)</option>
                            <option value="stock-desc">Quantité en stock (Décroissant)</option>
                        </select>
                    </label>
                </div>
            </div>

            <div role="group" aria-label="Filtrer par catégorie de plante" className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
                <button type="button" className="focus:bg-green-700 focus:text-white cursor-pointer  active:scale-95 bg-stone-100 text-black px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold whitespace-nowrap transition active:bg-green-700 active:text-white shadow-xs">
                    Toutes
                </button>
                <button type="button"  className="focus:bg-green-700 focus:text-white cursor-pointer active:scale-95 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200">
                    Plante d'intérieur
                </button>
                <button type="button"  className="focus:bg-green-700 focus:text-white cursor-pointer active:scale-95 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200">
                    Aromatique
                </button>
                <button type="button"  className="focus:bg-green-700 focus:text-white cursor-pointer active:scale-95 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200">
                    Arbre fruitier
                </button>
                <button type="button"  className="focus:bg-green-700 focus:text-white cursor-pointer active:scale-95 px-3.5 py-2 rounded-xl text-xs sm:text-sm font-medium whitespace-nowrap transition bg-stone-100 text-stone-700 hover:bg-stone-200">
                    Succulente
                </button>
            </div>
        </section>
    )
}
