
export default function AddEditPlantModal({isOpen, setIsOpen}:any) {
  if(!isOpen) return
  return (
    <div className="fixed top-0 left-0 w-full h-screen z-50 flex items-center justify-center bg-emerald-950/65 p-4 backdrop-blur-md transition-opacity duration-300 ">
      <section id="view-plant-form" className="relative h-[95vh]  w-full max-w-3xl space-y-6 rounded-2xl border border-emerald-500/20 bg-linear-to-br from-neutral-950/95 via-emerald-950/90 to-black/95 p-6 sm:p-8 text-white shadow-2xl shadow-emerald-950/60 ring-1 ring-white/10 backdrop-blur-2xl" aria-labelledby="form-page-heading">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span id="form-mode-badge" className="inline-block text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 mb-2">
              New Botanical Reference
            </span>
            <h2 id="form-page-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-botanical-text">Add New Plant to Inventory</h2>
            <p className="text-sm text-botanical-muted mt-1">Complete the botanical profile below. Fields marked with <span className="text-red-400">*</span> are required.</p>
          </div>
         
        </div>

        <form id="plant-crud-form" className="bg-botanical-surface border border-botanical-border rounded-2xl p-5 sm:p-8 space-y-6">
          <input type="hidden" id="plant-id-input" value="" />

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Common Name <span className="text-red-400" aria-hidden="true">*</span>

                <input id="plant-common-name" name="commonName" type="text" required placeholder="e.g., Monstera Deliciosa" aria-describedby="err-common-name" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text placeholder:text-botanical-muted/50 focus:border-emerald-400" />
                <p id="err-common-name" className="hidden text-xs text-red-400 mt-1.5" role="alert"></p>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Scientific Name <span className="text-xs text-botanical-muted font-normal">(Optional)</span>

                <input id="plant-scientific-name" name="scientificName" type="text" placeholder="e.g., Monstera deliciosa" aria-describedby="err-scientific-name" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm italic text-botanical-text placeholder:text-botanical-muted/50 placeholder:not-italic focus:border-emerald-400" />
                <p id="err-scientific-name" className="hidden text-xs text-red-400 mt-1.5" role="alert"></p>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Category <span className="text-red-400" aria-hidden="true">*</span>

                <select name="category" required aria-describedby="err-category" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text focus:border-emerald-400">
                  <option value="">-- Select Category --</option>
                  <option value="Indoor plants">Indoor plants</option>
                  <option value="Aromatic plants">Aromatic plants</option>
                  <option value="Fruit trees">Fruit trees</option>
                  <option value="Succulents">Succulents</option>
                </select>
              </label>
              <p className="hidden text-xs text-red-400 mt-1.5" role="alert"></p>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Light Exposure <span className="text-red-400" aria-hidden="true">*</span>

                <select id="plant-exposure" name="exposure" required aria-describedby="err-exposure" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text focus:border-emerald-400">
                  <option value="">-- Select Light Exposure --</option>
                  <option value="Full Sun">Full Sun</option>
                  <option value="Partial Shade">Partial Shade</option>
                  <option value="Bright Indirect">Bright Indirect</option>
                  <option value="Shade">Shade</option>
                </select>
              </label>
              <p id="err-exposure" className="hidden text-xs text-red-400 mt-1.5" role="alert"></p>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Stock Quantity <span className="text-red-400" aria-hidden="true">*</span>

                <input id="plant-quantity" name="quantity" type="number" min="0" step="1" required placeholder="e.g., 12" aria-describedby="err-quantity hint-quantity" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm font-mono text-botanical-text placeholder:text-botanical-muted/50 focus:border-emerald-400" />
              </label>
              <p id="hint-quantity" className="text-[11px] text-botanical-muted mt-1">Quantities &le; 5 automatically trigger a "Stock critique" alert.</p>
              <p id="err-quantity" className="hidden text-xs text-red-400 mt-1" role="alert"></p>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Unit Price (DH) <span className="text-red-400" aria-hidden="true">*</span>

                <div className="relative">
                  <input id="plant-price" name="unitPrice" type="number" min="0.5" step="0.5" required placeholder="e.g., 145.00" aria-describedby="err-price" className="w-full pl-4 pr-12 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm font-mono text-botanical-text placeholder:text-botanical-muted/50 focus:border-emerald-400" />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-botanical-muted">DH</span>
                </div>
              </label>
              <p id="err-price" className="hidden text-xs text-red-400 mt-1.5" role="alert"></p>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Last Watered Date

                <input id="plant-watered-date" name="lastWatered" type="date" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm font-mono text-botanical-text focus:border-emerald-400" />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Image URL <span className="text-xs text-botanical-muted font-normal">(Optional)</span>

                <input id="plant-image-url" name="imageUrl" type="url" placeholder="https://example.com/plant.jpg" aria-describedby="err-image-url" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text placeholder:text-botanical-muted/50 focus:border-emerald-400" />
              </label>
              <p id="err-image-url" className="hidden text-xs text-red-400 mt-1.5" role="alert"></p>
            </div>
          </div>

          <div className="pt-5 border-t border-botanical-border flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
            <button onClick={()=>{ setIsOpen(false)}}
            type="button" className="px-5 py-2.5 rounded-xl bg-botanical-elevated hover:bg-botanical-hover border border-botanical-border text-sm font-medium
              cursor-pointer active:scale-95 text-botanical-text transition-colors">
              Cancel
            </button>
            <button type="submit" id="form-submit-btn" className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-botanical-bg font-semibold text-sm transition-colors shadow-sm">
              Save Plant to Inventory
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
