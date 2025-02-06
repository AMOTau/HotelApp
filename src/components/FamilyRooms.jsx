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

export default function FamilyRooms() {
  const [userFamilyRooms, setUserFamilyRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const [currentUser, setCurrentUser] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [filters, setFilters] = useState({
    queenBeds: false,
    kidFriendly: false,
    spaciousLiving: false,
    kitchenette: false,
    breakfast: false,
    themedDecor: false,
    bunkBeds: false,
    interactiveEntertainment: false,
    miniKitchenette: false,
    complimentaryTickets: false,
    kingBed: false,
    twinBeds: false,
    largeLiving: false,
    twoBathrooms: false,
    kidsClub: false,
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
    const unsubscribe = onSnapshot(collection(db, "family"), (snapshot) => {
      const roomsData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));
      setUserFamilyRooms(roomsData);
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

  const filteredRooms = userFamilyRooms.filter((room) => {
    const matchesSearch = room.description
      .toLowerCase()
      .includes(searchQuery.toLowerCase());
    const matchesPrice =
      room.price >= priceRange.min && room.price <= priceRange.max;

    const matchesQueenBeds =
      !filters.queenBeds ||
      room.description.toLowerCase().includes("queen-sized beds");
    const matchesKidFriendly =
      !filters.kidFriendly ||
      room.description.toLowerCase().includes("kid-friendly decor");
    const matchesSpaciousLiving =
      !filters.spaciousLiving ||
      room.description.toLowerCase().includes("spacious living area");
    const matchesKitchenette =
      !filters.kitchenette ||
      room.description
        .toLowerCase()
        .includes("kitchenette with microwave and fridge");
    const matchesBreakfast =
      !filters.breakfast ||
      room.description
        .toLowerCase()
        .includes("complimentary breakfast for the whole family");
    const matchesThemedDecor =
      !filters.themedDecor ||
      room.description.toLowerCase().includes("themed decor");
    const matchesBunkBeds =
      !filters.bunkBeds ||
      room.description.toLowerCase().includes("bunk beds for kids");
    const matchesInteractiveEntertainment =
      !filters.interactiveEntertainment ||
      room.description
        .toLowerCase()
        .includes("interactive entertainment system");
    const matchesMiniKitchenette =
      !filters.miniKitchenette ||
      room.description.toLowerCase().includes("mini kitchenette with snacks");
    const matchesComplimentaryTickets =
      !filters.complimentaryTickets ||
      room.description
        .toLowerCase()
        .includes("complimentary tickets to nearby attractions");
    const matchesKingBed =
      !filters.kingBed ||
      room.description
        .toLowerCase()
        .includes("master bedroom with king-sized bed");
    const matchesTwinBeds =
      !filters.twinBeds ||
      room.description.toLowerCase().includes("second bedroom with twin beds");
    const matchesLargeLiving =
      !filters.largeLiving ||
      room.description.toLowerCase().includes("large living and dining area");
    const matchesTwoBathrooms =
      !filters.twoBathrooms ||
      room.description
        .toLowerCase()
        .includes("two bathrooms with luxury amenities");
    const matchesKidsClub =
      !filters.kidsClub ||
      room.description
        .toLowerCase()
        .includes("access to kids’ club and family activities");

    return (
      matchesSearch &&
      matchesPrice &&
      matchesQueenBeds &&
      matchesKidFriendly &&
      matchesSpaciousLiving &&
      matchesKitchenette &&
      matchesBreakfast &&
      matchesThemedDecor &&
      matchesBunkBeds &&
      matchesInteractiveEntertainment &&
      matchesMiniKitchenette &&
      matchesComplimentaryTickets &&
      matchesKingBed &&
      matchesTwinBeds &&
      matchesLargeLiving &&
      matchesTwoBathrooms &&
      matchesKidsClub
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
                name="queenBeds"
                checked={filters.queenBeds}
                onChange={handleFilterChange}
              />
              Two Connecting Rooms with Queen-sized Beds
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="kidFriendly"
                checked={filters.kidFriendly}
                onChange={handleFilterChange}
              />
              Kid-friendly Decor and Amenities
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
              Spacious Living Area with Board Games
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="kitchenette"
                checked={filters.kitchenette}
                onChange={handleFilterChange}
              />
              Kitchenette with Microwave and Fridge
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
              Complimentary Breakfast for the Whole Family
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="themedDecor"
                checked={filters.themedDecor}
                onChange={handleFilterChange}
              />
              Themed Decor (e.g., Jungle, Space)
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="bunkBeds"
                checked={filters.bunkBeds}
                onChange={handleFilterChange}
              />
              Bunk Beds for Kids
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="interactiveEntertainment"
                checked={filters.interactiveEntertainment}
                onChange={handleFilterChange}
              />
              Interactive Entertainment System
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="miniKitchenette"
                checked={filters.miniKitchenette}
                onChange={handleFilterChange}
              />
              Mini Kitchenette with Snacks
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="complimentaryTickets"
                checked={filters.complimentaryTickets}
                onChange={handleFilterChange}
              />
              Complimentary Tickets to Nearby Attractions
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
              Master Bedroom with King-sized Bed
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="twinBeds"
                checked={filters.twinBeds}
                onChange={handleFilterChange}
              />
              Second Bedroom with Twin Beds
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="largeLiving"
                checked={filters.largeLiving}
                onChange={handleFilterChange}
              />
              Large Living and Dining Area
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="twoBathrooms"
                checked={filters.twoBathrooms}
                onChange={handleFilterChange}
              />
              Two Bathrooms with Luxury Amenities
            </label>
          </div>
          <div>
            <label>
              <input
                type="checkbox"
                name="kidsClub"
                checked={filters.kidsClub}
                onChange={handleFilterChange}
              />
              Access to Kids’ Club and Family Activities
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
          <h1>Family Suites</h1>
          <input
            type="text"
            placeholder="Search room description..."
            value={searchQuery}
            onChange={handleSearch}
            className="search-bar"
          />
          <div>
            {filteredRooms.map((family_room, index) => (
              <div key={family_room.id} className={`superior${index + 1}`}>
                <div className="image">
                  <span onClick={() => handleFavorite(family_room.id)}>
                    {favorites.includes(family_room.id) ? (
                      <FaHeart color="pink" />
                    ) : (
                      <FaRegHeart />
                    )}
                  </span>
                  <img src={family_room.main_image} alt={family_room.name} />
                </div>
                <div className="suitesss">
                  <h2>{family_room.name}</h2>
                  {family_room.description.split("\n").map((line, index) => (
                    <p key={index}>{line}</p>
                  ))}

                  <div className="text-wrapper">
                    <p className="price">
                      R{family_room.price}
                      <br />
                      <span className="perNight">per night</span>
                    </p>
                    <p
                      className="available"
                      style={{ color: family_room.available ? "green" : "red" }}
                    >
                      {family_room.available ? "Available" : "Unavailable"}
                    </p>
                  </div>

                  <button
                    disabled={!family_room.available}
                    onClick={() => handleReserve(family_room)}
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
