export { getFirebaseApp, isFirebaseConfigured } from "./config";
export { getFirebaseAuth, signIn, logOut, subscribeToAuth } from "./auth";
export {
  getDb,
  getRestaurantBySlug,
  getRestaurant,
  saveRestaurant,
  updateMenuItem,
} from "./firestore";
export { getFirebaseStorage, uploadImage } from "./storage";
