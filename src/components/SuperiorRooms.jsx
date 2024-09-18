import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import { collection, doc, onSnapshot, updateDoc, arrayUnion, arrayRemove } from "firebase/firestore";
import { auth, db } from "../firebase/firebase";
import { addFavoriteSuite, getFavorites } from "../firebase/auth";
import "./superiorRooms.css";
import NavBar from "./NavBar";

export default function SuperiorRooms() {
  const [userDoubleRooms, setUserDoubleRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = auth.onAuthStateChanged((user) => {
      setCurrentUser(user);
      if (user) {
        loadFavorites(user.uid);
      }
    });

    return () => unsubscribe();
  }, []);

  async function loadFavorites(userId) {
    try {
      const userFavorites = await getFavorites(userId);
      setFavorites(userFavorites);
    } catch (error) {
      console.error("Error loading favorites:", error);
    }
  }

  useEffect(() => {
    const unsubscribe = onSnapshot(collection(db, "superior"), (snapshot) => {
      const roomsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUserDoubleRooms(roomsData);
    });

    return () => unsubscribe();
  }, []);

  async function handleFavorite(roomId) {
    if (currentUser) {
      try {
        const isFavorite = favorites.includes(roomId);
        const userRef = doc(db, "users", currentUser.uid);

        if (isFavorite) {
          // Remove from favorites
          await updateDoc(userRef, {
            favorites: arrayRemove(roomId),
          });
          setFavorites(favorites.filter(id => id !== roomId));
        } else {
          // Add to favorites
          await updateDoc(userRef, {
            favorites: arrayUnion(roomId),
          });
          setFavorites([...favorites, roomId]);
        }
      } catch (error) {
        console.error("Error updating favorites:", error);
      }
    } else {
      navigate("/signIn");
    }
  }

  const handleReserve = async (room) => {
    if (!currentUser) {
      navigate("/signIn", { state: { room } });
    } else {
      navigate("/bookingDetails", { state: { room } });

      try {
        const roomRef = doc(db, "superior", room.id);
        await updateDoc(roomRef, {
          available: false,
        });
      } catch (error) {
        console.error("Error updating room availability:", error);
      }
    }
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const filteredRooms = userDoubleRooms.filter((room) =>
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <NavBar />
      <div className="superior_rooms_container">
        <h1>Superior Suites</h1>
        <input
          type="text"
          placeholder="Search rooms..."
          value={searchQuery}
          onChange={handleSearch}
          className="search-bar"
        />
        <div>
          {filteredRooms.map((double_room, index) => (
            <div key={double_room.id} className={`superior${index + 1}`}>
              <div className="image">
                <span onClick={() => handleFavorite(double_room.id)}>
                  {favorites.includes(double_room.id) ? (
                    <FaHeart color="pink" />
                  ) : (
                    <FaRegHeart />
                  )}
                </span>
                <img src={double_room.main_image} alt={double_room.name} />
              </div>
              <div className="suitesss">
                <h2>{double_room.name}</h2>
                {double_room.description.split("\n").map((line, index) => (
                  <p key={index}>{line}</p>
                ))}

                <div className="text-wrapper">
                  <p className="price">
                    R{double_room.price}
                    <br />
                    <span className="perNight">per night</span>
                  </p>
                  <p
                    className="available"
                    style={{ color: double_room.available ? "green" : "red" }}
                  >
                    {double_room.available ? "Available" : "Unavailable"}
                  </p>
                </div>

                <button
                  disabled={!double_room.available}
                  onClick={() => handleReserve(double_room)}
                >
                  Reserve
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
