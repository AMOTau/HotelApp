import React, { useEffect, useState } from "react";
import { db } from "../firebase/firebase";
import { getDoc, doc, collection, getDocs } from "firebase/firestore";
import { useAuth } from "../context/authContext";
import { useNavigate } from "react-router-dom";
import "./favorites.css";
import NavBar from "./Navbar";

export default function Favorites() {
  const { currentUser } = useAuth();
  const [favorites, setFavorites] = useState([]);
  const [favoriteRooms, setFavoriteRooms] = useState([]);
  const navigate = useNavigate();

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
            .filter((doc) => favoriteIds.includes(doc.id))
            .map((doc) => ({ id: doc.id, roomType: type, ...doc.data() }));
        })
      );

      const allRooms = rooms.flat();
      setFavoriteRooms(allRooms);
    }
  }

  return (
    <div>
      <NavBar />
      <div className="favorites-container">
        <h1>Favorites</h1>
        <div className="favorites-list">
          {favoriteRooms.map((room) => (
            <div key={room.id} className="favorite-room">
              <img src={room.main_image} alt={room.name} />
              <h2>{room.name}</h2>
              <h3>R {room.price}</h3>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
