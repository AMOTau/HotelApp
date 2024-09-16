import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { auth, db } from "./firebase";

// Create user with email and password
export const doCreateUserWithEmailAndPassword = async (email, password, names) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  await setDoc(doc(db, "users", user.uid), {
    names: names,
    email: user.email,
    createdAt: new Date(),
    favorites: [] // Initialize with an empty array for favorites
  });

  return userCredential;
};

// Sign in user with email and password
export const doSignInWithEmailAndPassword = async (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

// Sign out user
export const doSignOut = () => {
  return auth.signOut();
};

// Add a favorite suite to the current user's favorites
export const addFavoriteSuite = async (userId, suiteId) => {
  const userDoc = doc(db, "users", userId);
  
  // Add the suiteId to the user's favorites array
  await updateDoc(userDoc, {
    favorites: arrayUnion(suiteId)
  });
};

// Retrieve the list of favorite suites for a user
export const getFavorites = async (userId) => {
  const userDoc = await getDoc(doc(db, "users", userId));
  if (userDoc.exists()) {
    return userDoc.data().favorites || [];
  } else {
    return [];
  }
};

// Function to send email verification (optional, can be implemented later)
export const doSendEmailVerification = () => {
  // Implement this if needed
};
