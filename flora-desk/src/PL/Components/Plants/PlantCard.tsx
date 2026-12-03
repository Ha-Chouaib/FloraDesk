export default function PlantCard() {
  return (
    <article className="group bg-white rounded-2xl border border-rose-300 ring-1 ring-rose-200/70 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden">
      
      <div className="relative aspect-16/10 bg-stone-100 overflow-hidden">
        <img
          src="https://images.unsplash.com/photo-1600857544200-b2f666a9a2ec?auto=format&fit=crop&w=600&q=80"
          alt="Photo de Monstera Deliciosa"
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />

        <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs text-stone-800 text-xs font-semibold shadow-xs">
          Plante d&apos;intérieur
        </span>

        <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold shadow-sm animate-pulse-soft">
          <svg
            className="w-3.5 h-3.5"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z" />
            <line x1="12" y1="9" x2="12" y2="13" />
            <line x1="12" y1="17" x2="12.01" y2="17" />
          </svg>
          Stock critique
        </span>
      </div>

      <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
        <div>
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-display font-bold text-base sm:text-lg text-stone-900 leading-snug">
                Monstera Deliciosa
              </h3>
              <p className="text-xs italic text-stone-500 mt-0.5">
                Monstera deliciosa
              </p>
            </div>
            <span className="font-display font-extrabold text-base sm:text-lg text-forest-900 whitespace-nowrap">
              29,90 €
            </span>
          </div>

          <div className="mt-3 flex items-center gap-1.5 text-xs text-stone-600">
            <svg
              className="w-4 h-4 text-amber-500 shrink-0"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2" />
              <path d="M12 20v2" />
              <path d="m4.93 4.93 1.41 1.41" />
              <path d="m17.66 17.66 1.41 1.41" />
              <path d="M2 12h2" />
              <path d="M20 12h2" />
              <path d="m6.34 17.66-1.41 1.41" />
              <path d="m19.07 4.93-1.41 1.41" />
            </svg>
            <span>Lumière indirecte vive</span>
          </div>
        </div>

        <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="text-xs font-medium text-stone-500">Stock :</span>
            <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-100 text-rose-800">
              2 unités
            </span>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              type="button"
              aria-label="Modifier Monstera Deliciosa"
              title="Modifier"
              className="p-2 rounded-xl text-stone-600 hover:text-forest-900 hover:bg-forest-50 transition focus:outline-none focus:ring-2 focus:ring-forest-600"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M17 3a2.85 2.83 0 1 1 4 4L7.5 20.5 2 22l1.5-5.5Z" />
                <path d="m15 5 4 4" />
              </svg>
            </button>

            <button
              type="button"
              aria-label="Supprimer Monstera Deliciosa"
              title="Supprimer"
              className="p-2 rounded-xl text-stone-600 hover:text-rose-700 hover:bg-rose-50 transition focus:outline-none focus:ring-2 focus:ring-rose-500"
            >
              <svg
                className="w-4 h-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M3 6h18" />
                <path d="M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6" />
                <path d="M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
