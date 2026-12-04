import { useState } from "react";
import type { Plant } from "../../../Types/Plants.types";
import AddEditPlantModal from "./AddEditPlantModal";
import { usePlantContext } from "../../Context/PlantsContext";
import Swal from "sweetalert2";
export interface PlantCardProps {
    plant: Plant;

}



export default function PlantCard({ plant }: PlantCardProps) {

    const [isOpen, setIsOpen] = useState(false)
    const {deletePlant , error:errMsg} = usePlantContext();
   
async function _deletePlant() {
  const result = await Swal.fire({
    title: 'Are you sure?',
    text: 'This plant will be permanently deleted.',
    icon: 'warning',
    showCancelButton: true,
    confirmButtonColor: '#d33',
    cancelButtonColor: '#3085d6',
    confirmButtonText: 'Yes, delete it!',
  });

  if (!result.isConfirmed) return;

  Swal.fire({
    title: 'Deleting...',
    allowOutsideClick: false,
    didOpen: () => {
      Swal.showLoading();
    },
  });

  await deletePlant(plant.id);

  if (errMsg) {
    await Swal.fire({
      title: 'Delete Failed',
      text: errMsg,
      icon: 'error',
      confirmButtonText: 'OK',
    });
  } else {
    await Swal.fire({
      title: 'Deleted!',
      text: 'The plant has been deleted.',
      icon: 'success',
      timer: 2000,
      showConfirmButton: false,
    });
  }
}

    return (
        <article className="group bg-white min-w-63 rounded-2xl  ring-1 ring-black/30 shadow-xs hover:shadow-md transition-all duration-200 flex flex-col overflow-hidden">
            <AddEditPlantModal isOpen={isOpen} setIsOpen={setIsOpen} isUpdateMode={true} plantToUpdate={plant}/>
            <div className="relative aspect-16/10 bg-stone-100 overflow-hidden">
                <img
                    src={plant.image || "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80"}
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                />

                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-xs text-stone-800 text-xs font-semibold shadow-xs">
                    {plant.name}
                </span>
                {plant.quantity <= 5 && <span className="absolute top-3 right-3 inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-rose-600 text-white text-xs font-bold shadow-sm animate-pulse-soft">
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
                </span>}

            </div>

            <div className="p-4 sm:p-5 flex-1 flex flex-col justify-between space-y-4">
                <div>
                    <div className="flex items-start justify-between gap-2">
                        <div>
                            <h3 className="font-display font-bold text-base sm:text-lg text-stone-900 leading-snug">
                                {plant.scientificName}
                            </h3>
                            <p className="text-xs italic text-stone-500 mt-0.5">
                                {plant.watering}
                            </p>
                        </div>
                        <span className="font-display font-extrabold text-base sm:text-lg text-forest-900 whitespace-nowrap">
                            {plant.price} DH
                        </span>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5 text-xs text-stone-600">
                        <svg
                            xmlns="http://w3.org"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-5 w-5"
                        >
                            <rect width="7" height="7" x="3" y="3" rx="1" />
                            <rect width="7" height="7" x="14" y="3" rx="1" />
                            <rect width="7" height="7" x="14" y="14" rx="1" />
                            <rect width="7" height="7" x="3" y="14" rx="1" />
                        </svg>

                        <span>{plant.category}</span>
                    </div>
                </div>

                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                        <span className="text-xs font-medium text-stone-500">Stock :</span>
                        <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold bg-black text-white">
                            {plant.quantity} unités
                        </span>
                    </div>

                    <div className="flex items-center gap-1.5">
                        <button
                            onClick={_=>{setIsOpen(true)}}
                            type="button"
                            aria-label="Modifier Monstera Deliciosa"
                            title="Modifier"
                            className="p-2 rounded-xl text-stone-600 hover:text-green-800 hover:bg-green-600 transition focus:outline-none focus:ring-2 focus:ring-forest-600"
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

                        <button onClick={(_=>{ _deletePlant()})}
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
