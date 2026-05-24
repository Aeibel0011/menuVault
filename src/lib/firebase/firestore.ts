import {
  getFirestore,
  collection,
  doc,
  getDoc,
  getDocs,
  setDoc,
  updateDoc,
  query,
  where,
  type DocumentData,
} from "firebase/firestore";
import { getFirebaseApp } from "./config";
import type { Restaurant } from "@/types";

export function getDb() {
  const app = getFirebaseApp();
  if (!app) return null;
  return getFirestore(app);
}

const RESTAURANTS = "restaurants";

export async function getRestaurantBySlug(
  slug: string
): Promise<Restaurant | null> {
  const db = getDb();
  if (!db) return null;

  const q = query(collection(db, RESTAURANTS), where("slug", "==", slug));
  const snapshot = await getDocs(q);
  if (snapshot.empty) return null;
  return snapshot.docs[0].data() as Restaurant;
}

export async function getRestaurant(id: string): Promise<Restaurant | null> {
  const db = getDb();
  if (!db) return null;
  const snap = await getDoc(doc(db, RESTAURANTS, id));
  if (!snap.exists()) return null;
  return snap.data() as Restaurant;
}

export async function saveRestaurant(restaurant: Restaurant) {
  const db = getDb();
  if (!db) throw new Error("Firebase not configured");
  await setDoc(doc(db, RESTAURANTS, restaurant.id), restaurant);
}

export async function updateMenuItem(
  restaurantId: string,
  itemId: string,
  data: Partial<DocumentData>
) {
  const db = getDb();
  if (!db) throw new Error("Firebase not configured");
  const ref = doc(db, RESTAURANTS, restaurantId);
  const snap = await getDoc(ref);
  if (!snap.exists()) return;
  const restaurant = snap.data() as Restaurant;
  const items = restaurant.items.map((item) =>
    item.id === itemId ? { ...item, ...data } : item
  );
  await updateDoc(ref, { items });
}
