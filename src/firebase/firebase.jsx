import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore , doc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: import.meta.env.VITE_APP_API_KEY,
  authDomain: "hotel-app-16a2f.firebaseapp.com",
  projectId: "hotel-app-16a2f",
  storageBucket: "hotel-app-16a2f.appspot.com",
  messagingSenderId: "136068539805",
  appId: "1:136068539805:web:16e0e4a7287746a327bb74",
  measurementId: "G-GG42LCMH7D"
};

const app = initializeApp(firebaseConfig);
const auth = getAuth(app);
const db = getFirestore(app);

// const docRef = doc(db, "superior_suites", "UQPoO8dy5L66S59c7jeY");
// const docSnap = await getDoc(docRef);
// docSnap.data();

export { app, auth, db };
