import { initializeApp, getApps, getApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage"; // <-- Added storage import

const firebaseConfig = {
  apiKey: "YOUR_API_KEY",
  authDomain: "YOUR_PROJECT_ID.firebaseapp.com",
  projectId: "YOUR_PROJECT_ID",
  storageBucket: "YOUR_PROJECT_ID.appspot.com",
  messagingSenderId: "YOUR_MESSAGING_ID",
  appId: "YOUR_APP_ID"
};

// Prevent initializing Firebase multiple times during hot reloads
const app = !getApps().length ? initializeApp(firebaseConfig) : getApp();

// Export both Firestore and Storage
export const db = getFirestore(app);
export const storage = getStorage(app); // <-- Added storage export