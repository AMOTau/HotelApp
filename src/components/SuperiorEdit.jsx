import { db } from "../firebase/firebase";
import React, { useEffect, useState } from "react";
import { getDocs, collection } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./doubleEdit.css";
import { useDispatch, useSelector } from 'react-redux';
import { setBookingDetails } from '../redux/bookingSlice'; // Adjust the path as necessary
import NavBar from "./NavBar";

export default function DoubleEdit() {
  const [userDoubleRooms, setUserDoubleRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const { checkInDate, checkOutDate, visitors, nights } = useSelector((state) => state.booking);

  async function fetchDataFromFireStore() {
    const querySnapshot = await getDocs(collection(db, "superior"));
    const data = [];
    querySnapshot.forEach((doc) => {
      data.push({ id: doc.id, ...doc.data() });
    });
    return data;
  }

  useEffect(() => {
    async function fetchData() {
      const data = await fetchDataFromFireStore();
      setUserDoubleRooms(data);
    }
    fetchData();
  }, []);

  const handleReserve = (room) => {
    const bookingDetails = {
      suite: room.name,
      totalPrice: room.price * nights, 
      pricePerNight: room.price, 
      checkInDate,
      checkOutDate,
      visitors,
      nights,
    };
    dispatch(setBookingDetails(bookingDetails));
    navigate('/bookingDetails', { state: { room } }); 
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const filteredRooms = userDoubleRooms.filter((room) =>
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <NavBar/>
      <div className="double_rooms_container">
        <h1>Superior Suites</h1>
        <input
          type="text"
          placeholder="Search rooms..."
          value={searchQuery}
          onChange={handleSearch}
          className="search-bar"
        />
        <div className="rooms">
          {filteredRooms.map((double_room) => (
            <div key={double_room.id} className="room">
              <button disabled={!double_room.available} onClick={() => handleReserve(double_room)}>Reserve</button>
              <div className="image">
                <img src={double_room.main_image} alt={double_room.name} />
              </div>
              <div className="details">
                <h2>{double_room.name}</h2>
                <ul>
                  {double_room.description.split('\n').map((line, index) => (
                    <li key={index}>{line}</li>
                  ))}
                </ul>
                <p className="price">
                  R{double_room.price}
                  <br />
                  <span className="perNight">per night</span>
                </p>
                <p className={`availability ${double_room.available ? "available" : "unavailable"}`}>
                  {double_room.available ? "Available" : "Unavailable"}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
