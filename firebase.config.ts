import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { initializeFirestore } from "firebase/firestore"; 
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyAWBxmTYRFhvGXIpE5ZpPBG4EpTEehM7Cg",
  authDomain: "expo-firebase-72aa0.firebaseapp.com",
  projectId: "expo-firebase-72aa0",
  storageBucket: "expo-firebase-72aa0.appspot.com",
  messagingSenderId: "605991291984",
  appId: "1:605991291984:web:3f651d567520051cda9555"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);

// 👇 instead of getFirestore(app), do this:
export const db = initializeFirestore(app, {
  experimentalForceLongPolling: true,
});

// keep storage same
export const storage = getStorage(app);
