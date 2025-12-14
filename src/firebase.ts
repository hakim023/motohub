import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore } from "firebase/firestore";
import { getStorage } from "firebase/storage";

const firebaseConfig = {
  apiKey: "AIzaSyD8Db7VARqaAlAclfnsV2a716imtlHEfXM",
  authDomain: "motohub-56cb0.firebaseapp.com",
  projectId: "motohub-56cb0",
  storageBucket: "motohub-56cb0.appspot.com", // ⭐ DÜZGÜN BUDUR
  messagingSenderId: "341972140666",
  appId: "1:341972140666:web:bf0302144baaf7f8cd71c3",
  measurementId: "G-50ZM3FZEJX"
};

const app = initializeApp(firebaseConfig);

export const auth = getAuth(app);
export const db = getFirestore(app);
export const storage = getStorage(app);
