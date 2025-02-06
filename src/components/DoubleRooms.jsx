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

export default function DoubleRooms() {
  const [userDoubleRooms, setUserDoubleRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    doubleBeds: false,
    cozySeating: false,
    enSuiteBathroom: false,
    flatScreenTV: false,
    breakfastBuffet: false,
    kingBed: false,
    privateBalcony: false,
    doubleVanity: false,
    romanticLighting: false,
    champagneChocolates: false,
    premiumLinens: false,
    workArea: false,
    luxuryToiletries: false,
    highSpeedInternet: false,
    executiveLounge: false,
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
    const unsubscribe = onSnapshot(collection(db, "double"), (snapshot) => {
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
        const roomRef = doc(db, "double", room.id);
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

    const matchesDoubleBeds =
      !filters.doubleBeds ||
      room.description.toLowerCase().includes("two double beds");
    const matchesCozySeating =
      !filters.cozySeating ||
      room.description.toLowerCase().includes("cozy seating area");
    const matchesEnSuiteBathroom =
      !filters.enSuiteBathroom ||
      room.description.toLowerCase().includes("en-suite bathroom");
    const matchesFlatScreenTV =
      !filters.flatScreenTV ||
      room.description.toLowerCase().includes("flat-screen tv");
    const matchesBreakfastBuffet =
      !filters.breakfastBuffet ||
      room.description.toLowerCase().includes("complimentary breakfast buffet");
    const matchesKingBed =
      !filters.kingBed ||
      room.description.toLowerCase().includes("king-sized bed");
    const matchesPrivateBalcony =
      !filters.privateBalcony ||
      room.description.toLowerCase().includes("private balcony");
    const matchesDoubleVanity =
      !filters.doubleVanity ||
      room.description.toLowerCase().includes("double vanity");
    const matchesRomanticLighting =
      !filters.romanticLighting ||
      room.description.toLowerCase().includes("romantic lighting");
    const matchesChampagneChocolates =
      !filters.champagneChocolates ||
      room.description
        .toLowerCase()
        .includes("complimentary champagne and chocolates");
    const matchesPremiumLinens =
      !filters.premiumLinens ||
      room.description.toLowerCase().includes("premium linens");
    const matchesWorkArea =
      !filters.workArea ||
      room.description.toLowerCase().includes("spacious work area");
    const matchesLuxuryToiletries =
      !filters.luxuryToiletries ||
      room.description.toLowerCase().includes("luxury toiletries");
    const matchesHighSpeedInternet =
      !filters.highSpeedInternet ||
      room.description.toLowerCase().includes("high-speed internet");
    const matchesExecutiveLounge =
      !filters.executiveLounge ||
      room.description.toLowerCase().includes("access to executive lounge");

    return (
      matchesSearch &&
      matchesPrice &&
      matchesDoubleBeds &&
      matchesCozySeating &&
      matchesEnSuiteBathroom &&
      matchesFlatScreenTV &&
      matchesBreakfastBuffet &&
      matchesKingBed &&
      matchesPrivateBalcony &&
      matchesDoubleVanity &&
      matchesRomanticLighting &&
      matchesChampagneChocolates &&
      matchesPremiumLinens &&
      matchesWorkArea &&
      matchesLuxuryToiletries &&
      matchesHighSpeedInternet &&
      matchesExecutiveLounge
    );
  });

  return (
    <div>
      <NavBar />
      <div className="superior_rooms_wrapper">
        <div className="three-dots-menu" onClick={toggleSidebar}>
          <BsThreeDotsVertical size={24} />
        </div>
        <div
          className={`overlay ${sidebarOpen ? "open" : ""}`}
          onClick={closeSidebar}
        ></div>
        <div className={`filter_sidebar ${sidebarOpen ? "open" : ""}`}>
          <h3>Filter By:</h3>
          <h4>Room Features</h4>
          <div>
            <label>
              <input
                type="checkbox"
                name="doubleBeds"
                checked={filters.doubleBeds}
                onChange={handleFilterChange}
              />
              Two Double Beds
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="cozySeating"
                checked={filters.cozySeating}
                onChange={handleFilterChange}
              />
              Cozy Seating Area
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="enSuiteBathroom"
                checked={filters.enSuiteBathroom}
                onChange={handleFilterChange}
              />
              En-suite Bathroom
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="flatScreenTV"
                checked={filters.flatScreenTV}
                onChange={handleFilterChange}
              />
              Flat-screen TV
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="breakfastBuffet"
                checked={filters.breakfastBuffet}
                onChange={handleFilterChange}
              />
              Complimentary Breakfast Buffet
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
                name="doubleVanity"
                checked={filters.doubleVanity}
                onChange={handleFilterChange}
              />
              Double Vanity
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="romanticLighting"
                checked={filters.romanticLighting}
                onChange={handleFilterChange}
              />
              Romantic Lighting
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="champagneChocolates"
                checked={filters.champagneChocolates}
                onChange={handleFilterChange}
              />
              Complimentary Champagne and Chocolates
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="premiumLinens"
                checked={filters.premiumLinens}
                onChange={handleFilterChange}
              />
              Premium Linens
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="workArea"
                checked={filters.workArea}
                onChange={handleFilterChange}
              />
              Spacious Work Area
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
          <div>
            <label>
              <input
                type="checkbox"
                name="executiveLounge"
                checked={filters.executiveLounge}
                onChange={handleFilterChange}
              />
              Access to Executive Lounge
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
          <h1>Double Suites</h1>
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
