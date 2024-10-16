import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { db } from '../firebase/firebase';
import { getDoc, doc } from 'firebase/firestore';
import './roomDetails.css';

export default function RoomDetails() {
  const { roomId, roomType } = useParams();  // Getting roomId and roomType from URL params
  const [roomDetails, setRoomDetails] = useState(null);

  useEffect(() => {
    console.log("Room ID:", roomId);
    console.log("Room Type:", roomType);
    async function fetchRoomDetails() {
      if (roomId && roomType) {
        const roomDoc = await getDoc(doc(db, roomType, roomId));
        if (roomDoc.exists()) {
          setRoomDetails(roomDoc.data());
        } else {
          console.error('Room not found');
        }
      }
    }

    fetchRoomDetails();
  }, [roomId, roomType]);

  if (!roomDetails) {
    return <div>Loading...</div>;
  }

  return (
    <div className="room-details-container">
      <h1>{roomDetails.name}</h1>
      <img src={roomDetails.main_image} alt={roomDetails.name} />
      <p>{roomDetails.description}</p>
      <p>Price: ${roomDetails.price}</p>
      <p>Capacity: {roomDetails.capacity} people</p>
      <p>Amenities: {roomDetails.amenities.join(', ')}</p>
    </div>
  );
}
