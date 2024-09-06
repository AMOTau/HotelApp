// Import the functions you need from the SDKs you need
import { initializeApp } from "firebase/app";
import { getAnalytics } from "firebase/analytics";
import { getAuth } from "firebase/auth";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
// For Firebase JS SDK v7.20.0 and later, measurementId is optional
const firebaseConfig = {
  apiKey: "AIzaSyBReN7Zkwf-hb-4-F9ALBdlJjRQQrQ4Iaw",
  authDomain: "hotel-app-16a2f.firebaseapp.com",
  projectId: "hotel-app-16a2f",
  storageBucket: "hotel-app-16a2f.appspot.com",
  messagingSenderId: "136068539805",
  appId: "1:136068539805:web:16e0e4a7287746a327bb74",
  measurementId: "G-GG42LCMH7D"
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);
const analytics = getAnalytics(app);
const auth = getAuth(app)

export {app, auth};