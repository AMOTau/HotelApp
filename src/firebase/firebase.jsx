import { initializeApp } from "firebase/app";
import { getAuth } from "firebase/auth";
import { getFirestore , doc, getDoc } from "firebase/firestore";

const firebaseConfig = {
  apiKey: "AIzaSyBReN7Zkwf-hb-4-F9ALBdlJjRQQrQ4Iaw",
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

export { app, auth, db };
