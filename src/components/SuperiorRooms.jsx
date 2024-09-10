import { db } from "../firebase/firebase";
import React, { useEffect, useState } from "react";
import { getDocs, collection } from "firebase/firestore";
import "./superiorRooms.css";


export default function SuperiorRooms() {
  const [userDoubleRooms, setUserDoubleRooms] = useState([]);
  async function fetchDataFromFireStore() {
    const querySnapshot = await getDocs(collection(db, "superior_suites"));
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
  return (
    <div className="superior_rooms_container">
      <h1>Superior Suites</h1>
      <div>
        {userDoubleRooms.map((double_room) => (
          <div key={double_room.id}>
            <h2>{double_room.name}</h2>
            <img src={double_room.main_image} alt={double_room.name} style={{ width: '20%', height: '30vh' }} />
            <p>{double_room.description}</p>
            <p>Price: ${double_room.price}</p>
            <p>Available: {double_room.available ? "Yes" : "No"}</p>
          </div>
        ))}
      </div>
    </div>
  );
}



