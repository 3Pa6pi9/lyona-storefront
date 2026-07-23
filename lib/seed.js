import { db } from "./firebase";
import { doc, setDoc } from "firebase/firestore";

export async function seedProduct() {
  await setDoc(doc(db, "products", "steel_beam_001"), {
    name: "Structural Steel I-Beam",
    price: 1500,
    category: "Steel",
    isActive: true
  });
  console.log("Product added!");
}