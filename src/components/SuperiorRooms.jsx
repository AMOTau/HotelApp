import { db } from "../firebase/firebase";
import React, { useEffect, useState } from "react";
import { getDocs, collection } from "firebase/firestore";
import { useNavigate } from "react-router-dom";
import "./superiorRooms.css";

export default function SuperiorRooms() {
  const [userDoubleRooms, setUserDoubleRooms] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");
  const navigate = useNavigate();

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
    navigate('/signIn', { state: { room } });
  };

  const handleSearch = (event) => {
    setSearchQuery(event.target.value);
  };

  const filteredRooms = userDoubleRooms.filter((room) =>
    room.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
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
            <button disabled={!double_room.available} onClick={() => handleReserve(double_room)}>Reserve</button>
            <div className="image">
              <img src={double_room.main_image} alt={double_room.name} />
            </div>
            <div className="suitesss">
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
              <p className="available">{double_room.available ? "Available" : "Unavailable"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
