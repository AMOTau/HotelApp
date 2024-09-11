import { db } from "../firebase/firebase";
import React, { useEffect, useState } from "react";
import { getDocs, collection } from "firebase/firestore";
import "./superiorRooms.css";

export default function SuperiorRooms() {
  const [userDoubleRooms, setUserDoubleRooms] = useState([]);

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

  return (
    <div className="superior_rooms_container">
      <h1>Superior Suites</h1>
      <div>
        {userDoubleRooms.map((double_room, index) => (
          <div key={double_room.id} className="superior1">
            <div className="image">
              <img src={double_room.main_image} alt={double_room.name} />
            </div>
            <div className="suitesss">
              {/* <h2>{double_room.name}</h2> */}
              {/* <ul> */}
                {double_room.description.split('\n').map((line, index) => (
                  <p key={index}>{line}</p>
                ))}
              {/* </ul> */}
              <p className="price">
                R{double_room.price}
                <br />
                <span className="perNight">per night</span>
                <button disabled={!double_room.available}>Reserve</button>
              </p>
              <p className="available">{double_room.available ? "Available" : "Unavailable"}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
