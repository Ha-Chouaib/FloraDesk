const COMMON_NAME_REGEX = /^[a-zA-ZÀ-ÿ\s'-]{2,60}$/;
export const validateName = (value: string): string => {
  if (!value) return "Common name is required.";
  if (!COMMON_NAME_REGEX.test(value)) {
    return "Must be 2–60 characters (letters, spaces, hyphens, or apostrophes only).";
  }
  return "";
};

const SCIENTIFIC_NAME_REGEX = /^[A-Z][a-z]+(?:\s[a-z-]+)+(?:\s(?:var\.|subsp\.|f\.)\s[a-z-]+)?$/;
export const validateScientificName = (value: string): string => {
  if (!value) return "";
  if (!SCIENTIFIC_NAME_REGEX.test(value)) {
    return "Format must be Genus species (e.g., Monstera deliciosa).";
  }
  return "";
};

const CATEGORY_REGEX = /^(Aromatique|Plante d'intérieur|Arbre fruitier|Succulente)$/;
export const validateCategory = (value: string): string => {
  if (!value || !CATEGORY_REGEX.test(value)) {
    return "Please select a valid category.";
  }
  return "";
};

const EXPOSITION_REGEX = /^(Mi-ombre|Ombre|Lumière indirecte|Plein soleil)$/;
export const validateExposition = (value: string): string => {
  if (!value || !EXPOSITION_REGEX.test(value)) {
    return "Please select a valid light exposure.";
  }
  return "";
};

const QUANTITY_REGEX = /^(0|[1-9]\d*)$/;
export const validateQuantity = (value: number): string => {
  if (Number.isNaN(value) || !QUANTITY_REGEX.test(String(value))) {
    return "Quantity must be a whole number (0 or greater).";
  }
  return "";
};

const PRICE_REGEX = /^(?:0\.5|[1-9]\d*(?:\.(?:0|00|5|50))?)$/;
export const validatePrice = (value: number): string => {
  if (Number.isNaN(value) || value < 0.5 || !PRICE_REGEX.test(String(value))) {
    return "Price must be at least 0.5 DH (in 0.5 increments).";
  }
  return "";
};

const WATERING_REGEX = /^(Fréquent|Faible|Modéré)$/;
export const validateWatering = (value: string): string => {
  if (!value || !WATERING_REGEX.test(value)) {
    return "Please select a valid watering state.";
  }
  return "";
};

const IMAGE_URL_REGEX = /^https?:\/\/(?:www\.)?[-a-zA-Z0-9@:%._+~#=]{1,256}\.[a-zA-Z0-9()]{1,6}\b(?:[-a-zA-Z0-9()@:%_+.~#?&/=]*)$/;
export const validateImage = (value: string): string => {
  if (!value) return ""; 
  if (!IMAGE_URL_REGEX.test(value)) {
    return "Please enter a valid URL starting with http:// or https://.";
  }
  return "";
};
