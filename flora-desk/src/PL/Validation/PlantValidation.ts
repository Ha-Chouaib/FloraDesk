const COMMON_NAME_REGEX = /^[a-zA-ZÀ-ÿ\s'-]{2,60}$/;
const SCIENTIFIC_NAME_REGEX = /^[A-Z][a-z]+(?:\s[a-z-]+)+(?:\s(?:var\.|subsp\.|f\.)\s[a-z-]+)?$/;
const CATEGORY_REGEX = /^(Aromatique|Plante d'intérieur|Arbre fruitier|Succulente)$/;
const EXPOSITION_REGEX = /^(Mi-ombre|Ombre|Lumière indirecte|Plein soleil)$/;
const QUANTITY_REGEX = /^(0|[1-9]\d*)$/;
const PRICE_REGEX = /^(?:0\.5|[1-9]\d*(?:\.(?:0|00|5|50))?)$/;
const WATERING_REGEX = /^(Fréquent|Faible|Modéré)$/;
const IMAGE_URL_REGEX = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&/=]*)$/;


export const ValidatePlant = {
    validateName: (value: string): string | null=> {
        if (!value) return "[invalid Name] Common name is required.";
        if (!COMMON_NAME_REGEX.test(value)) {
            return "[invalid Name] Must be 2–60 characters (letters, spaces, hyphens, or apostrophes only).";
        }
        return null;
    },
    validateScientificName: (value: string): string | null => {
        if (!value) return null;
        if (!SCIENTIFIC_NAME_REGEX.test(value)) {
            return "[invalid Scientific Name] Format must be Genus species (e.g., Monstera deliciosa).";
        }
        return null;
    },
    validateCategory: (value: string): string |null => {
        if (!value || !CATEGORY_REGEX.test(value)) {
            return "[Category required] Please select a valid category.";
        }
        return null;
    },
    validateExposition: (value: string): string |null => {
        if (!value || !EXPOSITION_REGEX.test(value)) {
            return "[Exposure required] Please select a valid light exposure.";
        }
        return null;
    },

    validateQuantity: (value: number): string | null => {
        if (Number.isNaN(value) || !QUANTITY_REGEX.test(String(value))) {
            return "[invalid Quentity] Quantity must be a whole number (0 or greater).";
        }
        return null;
    },
    validatePrice: (value: number): string | null=> {
        if (Number.isNaN(value) || value < 0.5 || !PRICE_REGEX.test(String(value))) {
            return "[Invalid Price] Price must be at least 0.5 DH (in 0.5 increments).";
        }
        return null;
    },
    validateWatering: (value: string): string | null => {
        if (!value || !WATERING_REGEX.test(value)) {
            return "[Watering State required] Please select a valid watering state.";
        }
        return null;
    },
    validateImage: (value: string): string | null => {
        if (!value) return null;
        if (!IMAGE_URL_REGEX.test(value)) {
            return "[Invalid Url] Please enter a valid URL starting with http:// or https://.";
        }
        return null;
    }
}
