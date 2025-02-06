import React, { useState, useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/authContext";
import { getFirestore, doc, updateDoc, getDoc } from "firebase/firestore";
import "./editProfile.css";
import NavBar from "./Navbar";
import { FaRegUserCircle } from "react-icons/fa";

export default function EditProfile() {
  const { currentUser, setCurrentUser } = useAuth();
  const db = getFirestore();
  const navigate = useNavigate();

  const [name, setName] = useState(currentUser?.names || "");
  const [phone, setPhone] = useState(currentUser?.phone || "");
  const [address, setAddress] = useState(currentUser?.address || "");

  useEffect(() => {
    if (currentUser) {
      setName(currentUser.names || "");
      setPhone(currentUser.phone || "");
      setAddress(currentUser.address || "");
    }
  }, [currentUser]);

  const handleSaveProfile = async () => {
    try {
      const userDoc = doc(db, "users", currentUser.uid);
      await updateDoc(userDoc, { names: name, phone, address });

      console.log("Profile updated successfully");

      const updatedUserSnap = await getDoc(userDoc);
      if (updatedUserSnap.exists()) {
        setCurrentUser({ uid: currentUser.uid, ...updatedUserSnap.data() });
      }

      navigate(-1);
    } catch (error) {
      console.error("Error updating profile: ", error);
    }
  };

  return (
    <div>
      <NavBar />
      <div className="editProfileContainer">
        <div className="iconWrapper">
          <FaRegUserCircle size={60} />
        </div>
        <h1>Edit Profile</h1>
        
        <label>Email:</label>
        <input type="email" value={currentUser?.email || ""} disabled />

        <label>Names:</label>
        <input type="text" value={name} onChange={(e) => setName(e.target.value)} />

        <label>Phone Number:</label>
        <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} />

        <label>Address:</label>
        <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} />

        <div className="buttonContainer">
          <button onClick={handleSaveProfile}>Save</button>
        </div>
      </div>
    </div>
  );
}
