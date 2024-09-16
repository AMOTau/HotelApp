import React, { useEffect, useState } from 'react';
import { db, auth } from "../firebase/firebase";
import { getDoc, doc, collection, getDocs } from "firebase/firestore";
import { useAuth } from '../context/authContext';
import './favorites.css';

export default function Favorites() {
  const { currentUser } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [favoriteRooms, setFavoriteRooms] = useState([]);

  useEffect(() => {
    if (currentUser) {
      fetchFavorites(currentUser.uid);
    }
  }, [currentUser]);

  async function fetchFavorites(userId) {
    const userDoc = await getDoc(doc(db, "users", userId));
    if (userDoc.exists()) {
      const favoriteIds = userDoc.data().favorites || [];
      setFavorites(favoriteIds);

      // Fetch rooms from all suite types
      const roomTypes = ["superior", "double", "family", "single"];
      const rooms = await Promise.all(
        roomTypes.map(async (type) => {
          const collectionRef = collection(db, type);
          const querySnapshot = await getDocs(collectionRef);
          return querySnapshot.docs
            .filter(doc => favoriteIds.includes(doc.id))
            .map(doc => ({ id: doc.id, ...doc.data() }));
        })
      );

      // Flatten the array of rooms
      const allRooms = rooms.flat();
      setFavoriteRooms(allRooms);
    }
  }

  return (
    <div className="favorites-container">
      <h1>Favorites</h1>
      <div className="favorites-list">
        {favoriteRooms.map((room) => (
          <div key={room.id} className="favorite-room">
            <img src={room.main_image} alt={room.name} />
            <h2>{room.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
