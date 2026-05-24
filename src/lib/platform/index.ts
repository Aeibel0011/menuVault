export { generateId, slugify, isSlugUnique } from "./ids";
export {
  loadPlatformState,
  savePlatformState,
  clearPlatformState,
  PLATFORM_STORAGE_KEY,
} from "./storage";
export {
  createRestaurantFromForm,
  updateRestaurantFromForm,
  restaurantToFormInput,
  computePlatformStats,
} from "./restaurant-crud";
export {
  createMenuItemFromForm,
  updateMenuItemFromForm,
  menuItemToFormInput,
  upsertMenuItem,
  removeMenuItem,
  patchMenuItem,
  replaceRestaurant,
  normalizeRestaurantItems,
} from "./menu-crud";
