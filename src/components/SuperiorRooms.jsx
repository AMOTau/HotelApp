import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { FaRegHeart, FaHeart } from "react-icons/fa";
import {
  collection,
  doc,
  onSnapshot,
  updateDoc,
  arrayUnion,
  arrayRemove,
} from "firebase/firestore";
import { auth, db } from "../firebase/firebase";
import { addFavoriteSuite, getFavorites } from "../firebase/auth";
import "./superiorRooms.css";
import NavBar from "./NavBar";
import { BsThreeDotsVertical } from "react-icons/bs";

export default function SuperiorRooms() {
  const [userDoubleRooms, setUserDoubleRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    minibar: false,
    smoking: false,
    breakfast: false,
    jacuzzi: false,
    tv: false,
    kingBed: false,
    privateBalcony: false,
    highSpeedWiFi: false,
    panoramicViews: false,
    spaciousLiving: false,
    luxuriousBathroom: false,
    espressoMachine: false,
    conciergeService: false,
    privateGarden: false,
    exclusiveLounge: false,
  });
  const [priceRange, setPriceRange] = useState({ min: 0, max: 10000 });
  const [sidebarOpen, setSidebarOpen] = useState(false);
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
          await updateDoc(userRef, {
            favorites: arrayRemove(roomId),
          });
          setFavorites(favorites.filter((id) => id !== roomId));
        } else {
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

  const handleFilterChange = (event) => {
    setFilters({
      ...filters,
      [event.target.name]: event.target.checked,
    });
  };

  const handlePriceChange = (event) => {
    setPriceRange({
      ...priceRange,
      [event.target.name]: event.target.value,
    });
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  const filteredRooms = userDoubleRooms.filter((room) => {
    const matchesSearch = room.description
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesPrice =
      room.price >= priceRange.min && room.price <= priceRange.max;

    const matchesMinibar =
      !filters.minibar || room.description.toLowerCase().includes("minibar");
    const matchesSmoking =
      !filters.smoking || room.description.toLowerCase().includes("smoking");
    const matchesBreakfast =
      !filters.breakfast ||
      room.description.toLowerCase().includes("breakfast");
    const matchesJacuzzi =
      !filters.jacuzzi || room.description.toLowerCase().includes("jacuzzi");
    const matchesTV =
      !filters.tv || room.description.toLowerCase().includes("tv");
    const matchesKingBed =
      !filters.kingBed ||
      room.description.toLowerCase().includes("king-sized bed");
    const matchesPrivateBalcony =
      !filters.privateBalcony ||
      room.description.toLowerCase().includes("private balcony");
    const matchesHighSpeedWiFi =
      !filters.highSpeedWiFi ||
      room.description.toLowerCase().includes("high-speed wi-fi");
    const matchesPanoramicViews =
      !filters.panoramicViews ||
      room.description.toLowerCase().includes("panoramic city views");
    const matchesSpaciousLiving =
      !filters.spaciousLiving ||
      room.description.toLowerCase().includes("spacious living area");
    const matchesLuxuriousBathroom =
      !filters.luxuriousBathroom ||
      room.description.toLowerCase().includes("luxurious bathroom");
    const matchesEspressoMachine =
      !filters.espressoMachine ||
      room.description.toLowerCase().includes("espresso machine");
    const matchesConciergeService =
      !filters.conciergeService ||
      room.description.toLowerCase().includes("personalized concierge service");
    const matchesPrivateGarden =
      !filters.privateGarden ||
      room.description.toLowerCase().includes("private garden terrace");
    const matchesExclusiveLounge =
      !filters.exclusiveLounge ||
      room.description.toLowerCase().includes("exclusive lounge");

    return (
      matchesSearch &&
      matchesPrice &&
      matchesMinibar &&
      matchesSmoking &&
      matchesBreakfast &&
      matchesJacuzzi &&
      matchesTV &&
      matchesKingBed &&
      matchesPrivateBalcony &&
      matchesHighSpeedWiFi &&
      matchesPanoramicViews &&
      matchesSpaciousLiving &&
      matchesLuxuriousBathroom &&
      matchesEspressoMachine &&
      matchesConciergeService &&
      matchesPrivateGarden &&
      matchesExclusiveLounge
    );
  });

  return (
    <div>
      <NavBar />
      <div className="superior_rooms_wrapper">
        <div className="three-dots-menu" onClick={toggleSidebar}>
          <BsThreeDotsVertical size={24} />
        </div>
        <div className={`overlay ${sidebarOpen ? "open" : ""}`} onClick={closeSidebar}></div>
        <div className={`filter_sidebar ${sidebarOpen ? "open" : ""}`}>
          <h3>Filter By:</h3>
          <h4>Kitchen</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="minibar"
                checked={filters.minibar}
                onChange={handleFilterChange}
              />
              Minibar
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="espressoMachine"
                checked={filters.espressoMachine}
                onChange={handleFilterChange}
              />
              Espresso Machine
            </label>
          </div>
          <h4>Bathroom</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="jacuzzi"
                checked={filters.jacuzzi}
                onChange={handleFilterChange}
              />
              Jacuzzi
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="luxuriousBathroom"
                checked={filters.luxuriousBathroom}
                onChange={handleFilterChange}
              />
              Luxurious Bathroom
            </label>
          </div>
          <h4>Outdoors</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="privateBalcony"
                checked={filters.privateBalcony}
                onChange={handleFilterChange}
              />
              Private Balcony
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="privateGarden"
                checked={filters.privateGarden}
                onChange={handleFilterChange}
              />
              Private Garden Terrace
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="exclusiveLounge"
                checked={filters.exclusiveLounge}
                onChange={handleFilterChange}
              />
              Exclusive Lounge
            </label>
          </div>
          <h4>Other</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="smoking"
                checked={filters.smoking}
                onChange={handleFilterChange}
              />
              Smoking
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="breakfast"
                checked={filters.breakfast}
                onChange={handleFilterChange}
              />
              Breakfast
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="tv"
                checked={filters.tv}
                onChange={handleFilterChange}
              />
              TV
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="kingBed"
                checked={filters.kingBed}
                onChange={handleFilterChange}
              />
              King-sized Bed
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="highSpeedWiFi"
                checked={filters.highSpeedWiFi}
                onChange={handleFilterChange}
              />
              High-speed Wi-Fi
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="panoramicViews"
                checked={filters.panoramicViews}
                onChange={handleFilterChange}
              />
              Panoramic City Views
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="spaciousLiving"
                checked={filters.spaciousLiving}
                onChange={handleFilterChange}
              />
              Spacious Living Area
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="luxuriousBathroom"
                checked={filters.luxuriousBathroom}
                onChange={handleFilterChange}
              />
              Luxurious Bathroom
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="espressoMachine"
                checked={filters.espressoMachine}
                onChange={handleFilterChange}
              />
              Espresso Machine
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="conciergeService"
                checked={filters.conciergeService}
                onChange={handleFilterChange}
              />
              Personalized Concierge Service
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="privateGarden"
                checked={filters.privateGarden}
                onChange={handleFilterChange}
              />
              Private Garden Terrace
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="exclusiveLounge"
                checked={filters.exclusiveLounge}
                onChange={handleFilterChange}
              />
              Exclusive Lounge
            </label>
          </div>

          <h4>Price Range</h4>
          <div>
            <label>
              Min Price:
              <input
                type="number"
                name="min"
                value={priceRange.min}
                onChange={handlePriceChange}
                min="0"
              />
            </label>
          </div>

          <div>
            <label>
              Max Price:
              <input
                type="number"
                name="max"
                value={priceRange.max}
                onChange={handlePriceChange}
                min="0"
              />
            </label>
          </div>
        </div>

        <div className="superior_rooms_container">
          <h1>Superior Suites</h1>
          <input
            type="text"
            placeholder="Search room description..."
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
    </div>
  );
}
