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

export default function SingleRooms() {
  const [userDoubleRooms, setUserDoubleRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    memoryFoamMattress: false,
    ergonomicChair: false,
    walkInShower: false,
    streamingServices: false,
    bottledWaterCoffee: false,
    premiumBedding: false,
    workDeskSupplies: false,
    highSpeedInternet: false,
    luxuryToiletries: false,
    businessCenterAccess: false,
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
    const unsubscribe = onSnapshot(collection(db, "single"), (snapshot) => {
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
        const roomRef = doc(db, "single", room.id);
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

    const matchesMemoryFoamMattress =
      !filters.memoryFoamMattress ||
      room.description.toLowerCase().includes("memory foam mattress");
    const matchesErgonomicChair =
      !filters.ergonomicChair ||
      room.description.toLowerCase().includes("ergonomic chair");
    const matchesWalkInShower =
      !filters.walkInShower ||
      room.description.toLowerCase().includes("walk-in shower");
    const matchesStreamingServices =
      !filters.streamingServices ||
      room.description.toLowerCase().includes("streaming services");
    const matchesBottledWaterCoffee =
      !filters.bottledWaterCoffee ||
      room.description.toLowerCase().includes("bottled water and coffee");
    const matchesPremiumBedding =
      !filters.premiumBedding ||
      room.description.toLowerCase().includes("premium bedding");
    const matchesWorkDeskSupplies =
      !filters.workDeskSupplies ||
      room.description.toLowerCase().includes("work desk with office supplies");
    const matchesHighSpeedInternet =
      !filters.highSpeedInternet ||
      room.description.toLowerCase().includes("high-speed internet");
    const matchesLuxuryToiletries =
      !filters.luxuryToiletries ||
      room.description.toLowerCase().includes("luxury toiletries");
    const matchesBusinessCenterAccess =
      !filters.businessCenterAccess ||
      room.description.toLowerCase().includes("access to business center");

    return (
      matchesSearch &&
      matchesPrice &&
      matchesMemoryFoamMattress &&
      matchesErgonomicChair &&
      matchesWalkInShower &&
      matchesStreamingServices &&
      matchesBottledWaterCoffee &&
      matchesPremiumBedding &&
      matchesWorkDeskSupplies &&
      matchesHighSpeedInternet &&
      matchesLuxuryToiletries &&
      matchesBusinessCenterAccess
    );
  });

  return (
    <div>
      <NavBar />
      <div className="superior_rooms_wrapper">
        <div className="hamburger" onClick={toggleSidebar}>
          <div></div>
          <div></div>
          <div></div>
        </div>
        <div className={`overlay ${sidebarOpen ? "open" : ""}`} onClick={closeSidebar}></div>
        <div className={`filter_sidebar ${sidebarOpen ? "open" : ""}`}>
          <h3>Filter By:</h3>
          <h4>Bedroom</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="memoryFoamMattress"
                checked={filters.memoryFoamMattress}
                onChange={handleFilterChange}
              />
              Memory Foam Mattress
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="premiumBedding"
                checked={filters.premiumBedding}
                onChange={handleFilterChange}
              />
              Premium Bedding
            </label>
          </div>
          <h4>Workspace</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="ergonomicChair"
                checked={filters.ergonomicChair}
                onChange={handleFilterChange}
              />
              Ergonomic Chair
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="workDeskSupplies"
                checked={filters.workDeskSupplies}
                onChange={handleFilterChange}
              />
              Work Desk with Office Supplies
            </label>
          </div>
          <h4>Bathroom</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="walkInShower"
                checked={filters.walkInShower}
                onChange={handleFilterChange}
              />
              Walk-in Shower
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="luxuryToiletries"
                checked={filters.luxuryToiletries}
                onChange={handleFilterChange}
              />
              Luxury Toiletries
            </label>
          </div>
          <h4>Entertainment</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="streamingServices"
                checked={filters.streamingServices}
                onChange={handleFilterChange}
              />
              Streaming Services
            </label>
          </div>
          <h4>Complimentary</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="bottledWaterCoffee"
                checked={filters.bottledWaterCoffee}
                onChange={handleFilterChange}
                />
                Bottled Water and Coffee
              </label>
            </div>
            <h4>Internet</h4>
            <div>
              <label>
                <input
                  type="checkbox"
                  name="highSpeedInternet"
                  checked={filters.highSpeedInternet}
                  onChange={handleFilterChange}
                />
                High-speed Internet
              </label>
            </div>
            <h4>Business</h4>
            <div>
              <label>
                <input
                  type="checkbox"
                  name="businessCenterAccess"
                  checked={filters.businessCenterAccess}
                  onChange={handleFilterChange}
                />
                Access to Business Center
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
            <h1>Single Suites</h1>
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
  