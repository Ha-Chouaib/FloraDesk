import { useEffect, useState } from "react";
import type { PlantCategory, WateringStatus, Exposition, Plant } from "../../../Types/Plants.types";
import { ValidatePlant } from "../../Validation/PlantValidation";
import { usePlantContext } from "../../Context/PlantsContext";
import Swal from 'sweetalert2';

export default function AddEditPlantModal({ isOpen, setIsOpen, isUpdateMode, plantToUpdate }: any) {

  const { addNew, updatePlant, error: errorMsg } = usePlantContext();

  const [id, setId] = useState<string>('');
  const [name, setName] = useState<string>('');
  const [scientificName, setScientificName] = useState<string>('');
  const [category, setCategory] = useState<PlantCategory>('' as PlantCategory);
  const [exposition, setExposition] = useState<Exposition>('' as Exposition);
  const [watering, setWatering] = useState<WateringStatus>('Fréquent');
  const [quantity, setQuantity] = useState<number>(0);
  const [price, setPrice] = useState<number>(0);
  const [Image, setImage] = useState<string>('');

  useEffect(() => {
    if (isUpdateMode) {
      setId(plantToUpdate.id);
      setName(plantToUpdate.name)
      setScientificName(plantToUpdate.scientificName);
      setCategory(plantToUpdate.category);
      setExposition(plantToUpdate.exposition);
      setWatering(plantToUpdate.watering);
      setQuantity(plantToUpdate.quantity);
      setPrice(plantToUpdate.price);
      setImage(plantToUpdate.image);
    }
  }, [isUpdateMode])

  const newPlant: Plant = {
    id: '',
    name: '',
    scientificName: '',
    category: '' as PlantCategory,
    exposition: '',
    watering: 'Fréquent' as WateringStatus,
    quantity: 0,
    price: 0,
    image: '',
  };

  function collectData() {
    newPlant.id = id;
    newPlant.name = name.trim();
    newPlant.scientificName = scientificName.trim();
    newPlant.category = category;
    newPlant.exposition = exposition;
    newPlant.watering = watering;
    newPlant.quantity = quantity;
    newPlant.price = price;
    newPlant.image = Image.trim();
  }
  function validateAll(): string | null {
    return ValidatePlant.validateName(newPlant.name) ?? ValidatePlant.validateScientificName(newPlant.scientificName) ??
      ValidatePlant.validateCategory(newPlant.category) ?? ValidatePlant.validateExposition(newPlant.exposition) ??
      ValidatePlant.validateWatering(newPlant.watering) ?? ValidatePlant.validateQuantity(newPlant.quantity) ??
      ValidatePlant.validatePrice(newPlant.price) ?? ValidatePlant.validateImage(newPlant.image);

  }

  async function save() {
    collectData();
    const validationError = validateAll();
    if (validationError) {
      await Swal.fire({
        title: 'Validation Error',
        text: validationError,
        icon: 'warning',
        confirmButtonText: 'OK',
      });
      return;
    }

    const result = await Swal.fire({
      title: 'Are you sure?',
      text: isUpdateMode
        ? 'Do you want to update this plant?'
        : 'Do you want to add this new plant?',
      icon: 'question',
      showCancelButton: true,
      confirmButtonColor: '#3085d6',
      cancelButtonColor: '#d33',
      confirmButtonText: isUpdateMode ? 'Yes, update it!' : 'Yes, add it!',
    });

    if (!result.isConfirmed) return;

    Swal.fire({
      title: isUpdateMode ? 'Updating...' : 'Adding...',
      allowOutsideClick: false,
      didOpen: () => {
        Swal.showLoading();
      },
    });

    if (isUpdateMode) {
      await updatePlant(newPlant.id, newPlant);
    } else {
      await addNew(newPlant);
    }

    if (errorMsg) {
      await Swal.fire({
        title: 'Operation Failed',
        text: errorMsg,
        icon: 'error',
        confirmButtonText: 'OK',
      });
    } else {
      await Swal.fire({
        title: 'Success!',
        text: isUpdateMode
          ? 'Plant updated successfully.'
          : 'Plant added successfully.',
        icon: 'success',
        timer: 2000,
        showConfirmButton: false,
      });
      setIsOpen(false);
    }
  }
  
  if (!isOpen) return
  return (
    <div className="fixed top-0 left-0 w-full h-screen z-50 flex items-center justify-center bg-emerald-950/65 p-4 backdrop-blur-md transition-opacity duration-300 ">
      <section id="view-plant-form" className="relative h-[95vh]  w-full max-w-3xl space-y-6 rounded-2xl border border-emerald-500/20 bg-linear-to-br from-neutral-950/95 via-emerald-950/90 to-black/95 p-6 sm:p-8 text-white shadow-2xl shadow-emerald-950/60 ring-1 ring-white/10 backdrop-blur-2xl" aria-labelledby="form-page-heading">
        <div className="flex items-center justify-between gap-4">
          <div>
            <span id="form-mode-badge" className="inline-block text-xs font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-emerald-500/15 text-emerald-400 border border-emerald-500/30 mb-2">
              New Botanical Reference
            </span>
            <h2 id="form-page-heading" className="text-2xl sm:text-3xl font-bold tracking-tight text-botanical-text">{isUpdateMode ? "Edit Plant" : "Add New Plant to Inventory"}</h2>
            <p className="text-sm text-botanical-muted mt-1">Complete the botanical profile below. Fields marked with <span className="text-red-400">*</span> are required.</p>
          </div>

        </div>

        <form onSubmit={(e) => { e.preventDefault() }} className="bg-botanical-surface border border-botanical-border rounded-2xl p-5 sm:p-8 space-y-6">


          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Common Name <span className="text-red-400" aria-hidden="true">*</span>

                <input value={name} onChange={(e) => { setName(e.currentTarget.value.trim()) }}
                  name="commonName" type="text" required placeholder="e.g., Monstera Deliciosa" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text placeholder:text-botanical-muted/50 focus:border-emerald-400" />

              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Scientific Name <span className="text-xs text-botanical-muted font-normal">(Optional)</span>

                <input value={scientificName} onChange={(e) => { setScientificName(e.currentTarget.value.trim()) }}
                  name="scientificName" type="text" placeholder="e.g., Monstera deliciosa" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm italic text-botanical-text placeholder:text-botanical-muted/50 placeholder:not-italic focus:border-emerald-400" />
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Category <span className="text-red-400" aria-hidden="true">*</span>

                <select value={category} onChange={(e) => { setCategory(e.currentTarget.value.trim() as PlantCategory) }}
                  name="category" required className="w-full bg-black px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text focus:border-emerald-400">
                  <option value="">-- Select Category --</option>
                  <option value="Aromatique">Aromatique</option>
                  <option value="Plante d'intérieur">Plante d'intérieur</option>
                  <option value="Arbre fruitier">Arbre fruitier</option>
                  <option value="Succulente">Succulente</option>
                </select>
              </label>
              <p className="hidden text-xs text-red-400 mt-1.5" role="alert"></p>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Light Exposure <span className="text-red-400" aria-hidden="true">*</span>

                <select value={exposition} onChange={(e) => { setExposition(e.currentTarget.value.trim() as Exposition) }}
                  name="exposition" required className="w-full bg-black px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text focus:border-emerald-400">
                  <option value="">-- Select Light Exposure --</option>
                  <option value="Mi-ombre">Mi-ombre</option>
                  <option value="Ombre">Ombre</option>
                  <option value="Lumière indirecte">Lumière indirecte</option>
                  <option value="Plein soleil">Plein soleil</option>
                </select>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Stock Quantity <span className="text-red-400" aria-hidden="true">*</span>

                <input value={quantity} onChange={(e) => { setQuantity(Number(e.currentTarget.value)) }}
                  name="quantity" type="number" min="0" step="1" required placeholder="e.g., 12" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm font-mono text-botanical-text placeholder:text-botanical-muted/50 focus:border-emerald-400" />
              </label>
              <p id="hint-quantity" className="text-[11px] text-botanical-muted mt-1">Quantities &le; 5 automatically trigger a "Stock critique" alert.</p>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Unit Price (DH) <span className="text-red-400" aria-hidden="true">*</span>

                <div className="relative">
                  <input value={price} onChange={(e) => { setPrice(Number(e.currentTarget.value)) }}
                    name="unitPrice" type="number" min="0.5" step="0.5" required placeholder="e.g., 145.00" className="w-full pl-4 pr-12 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm font-mono text-botanical-text placeholder:text-botanical-muted/50 focus:border-emerald-400" />
                  <span className="absolute right-3.5 top-1/2 -translate-y-1/2 text-xs font-mono text-botanical-muted">DH</span>
                </div>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Watering State

                <select value={watering} onChange={(e) => { setWatering(e.currentTarget.value.trim() as WateringStatus) }}
                  name="watering" required className="w-full px-4 bg-black py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text focus:border-emerald-400">
                  <option value="Fréquent">Fréquent</option>
                  <option value="Faible">Faible</option>
                  <option value="Modéré">Modéré</option>
                </select>
              </label>
            </div>

            <div>
              <label className="block text-sm font-medium text-botanical-text mb-1.5">
                Image URL <span className="text-xs text-botanical-muted font-normal">(Optional)</span>

                <input value={Image} onChange={(e) => { setImage(e.currentTarget.value.trim()) }}
                  name="imageUrl" type="url" placeholder="https://example.com/plant.jpg" className="w-full px-4 py-2.5 rounded-xl bg-botanical-elevated border border-botanical-border text-sm text-botanical-text placeholder:text-botanical-muted/50 focus:border-emerald-400" />
              </label>
            </div>
          </div>

          <div className="pt-5 border-t border-botanical-border flex flex-col-reverse sm:flex-row sm:items-center justify-end gap-3">
            <button onClick={() => { setIsOpen(false) }}
              type="button" className="px-5 py-2.5 rounded-xl bg-botanical-elevated hover:bg-botanical-hover border border-botanical-border text-sm font-medium
              cursor-pointer active:scale-95 text-botanical-text transition-colors">
              Cancel
            </button>
            <button onClick={() => { save() }}
              type="button" className="px-6 py-2.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-botanical-bg font-semibold text-sm transition-colors shadow-sm">
              Save Plant to Inventory
            </button>
          </div>
        </form>
      </section>
    </div>
  )
}
