import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../context/authContext';
import { getFirestore, doc, updateDoc } from 'firebase/firestore';
import './editProfile.css'; // Import the CSS file

export default function EditProfile() {
  const { currentUser } = useAuth();
  const db = getFirestore();
  const navigate = useNavigate();
  
  const [name, setName] = useState(currentUser?.names || "");

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.names || "");
    }
  }, [currentUser]);

  const handleSaveProfile = async () => {
    try {
      const userDoc = doc(db, "users", currentUser.uid);
      await updateDoc(userDoc, { names: name });
      navigate('/bookingDetails', { state: { room } });
    } catch (error) {
      console.error("Error updating profile: ", error);
      alert("Failed to update profile.");
    }
  };

  return (
    <div className="editProfileContainer">
      <h1>Edit Profile</h1>
      <label>Names:</label>
      <input
        type="text"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button onClick={handleSaveProfile}>Save</button>
    </div>
  );
}
