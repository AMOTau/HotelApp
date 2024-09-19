import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc, getDoc, updateDoc, arrayUnion } from "firebase/firestore";
import { auth, db } from "./firebase";


export const doCreateUserWithEmailAndPassword = async (email, password, names) => {
  const userCredential = await createUserWithEmailAndPassword(auth, email, password);
  const user = userCredential.user;

  await setDoc(doc(db, "users", user.uid), {
    names: names,
    email: user.email,
    createdAt: new Date(),
    favorites: []
  });

  return userCredential;
};

export const doSignInWithEmailAndPassword = async (email, password) => {
  return signInWithEmailAndPassword(auth, email, password);
};

export const doSignOut = () => {
  return auth.signOut();
};

export const addFavoriteSuite = async (userId, suiteId) => {
  const userDoc = doc(db, "users", userId);
  

  await updateDoc(userDoc, {
    favorites: arrayUnion(suiteId)
  });
};

export const getFavorites = async (userId) => {
  const userDoc = await getDoc(doc(db, "users", userId));
  if (userDoc.exists()) {
    return userDoc.data().favorites || [];
  } else {
    return [];
  }
};

export const doSendEmailVerification = () => {

};
