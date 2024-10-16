import React, { useEffect, useState } from 'react';
import { db } from "../firebase/firebase";
import { getDoc, doc, collection, getDocs } from "firebase/firestore";
import { useAuth } from '../context/authContext';
import { useNavigate } from 'react-router-dom';
import './favorites.css';

export default function Favorites() {
  const { currentUser } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [favoriteRooms, setFavoriteRooms] = useState([]);
  const navigate = useNavigate();  // To handle navigation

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

      const roomTypes = ["superior", "double", "family", "single"];
      const rooms = await Promise.all(
        roomTypes.map(async (type) => {
          const collectionRef = collection(db, type);
          const querySnapshot = await getDocs(collectionRef);
          return querySnapshot.docs
            .filter(doc => favoriteIds.includes(doc.id))
            .map(doc => ({ id: doc.id, roomType: type, ...doc.data() }));
        })
      );

      const allRooms = rooms.flat();
      setFavoriteRooms(allRooms);
    }
  }

  const handleRoomClick = (roomId, roomType) => {
    navigate(`/room/${roomType}/${roomId}`);  // Navigate to the RoomDetails page with the roomId and roomType
  };

  return (
    <div className="favorites-container">
      <h1>Favorites</h1>
      <div className="favorites-list">
        {favoriteRooms.map((room) => (
          <div
            key={room.id}
            className="favorite-room"
            onClick={() => handleRoomClick(room.id, room.roomType)}  // Handle room click
          >
            <img src={room.main_image} alt={room.name} />
            <h2>{room.name}</h2>
          </div>
        ))}
      </div>
    </div>
  );
}
