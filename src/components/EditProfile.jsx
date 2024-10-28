import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { getFirestore, doc, updateDoc } from "firebase/firestore";
import "./editProfile.css";
import NavBar from "./Navbar";
import { FaRegUserCircle } from "react-icons/fa";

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
      navigate("/bookingDetails", { state: { room } });
    } catch (error) {
      console.error("Error updating profile: ", error);
    }
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <div>
      <NavBar />
      <div className="editProfileContainer">
        <div className="iconWrapper">
          <FaRegUserCircle size={60} />
        </div>
        <h1>Edit Profile</h1>
        <label>Names:</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <div className="buttonContainer">
          <button onClick={handleSaveProfile}>Save</button>
          <button onClick={handleBack}>Back</button>
        </div>
      </div>
    </div>
  );
}
