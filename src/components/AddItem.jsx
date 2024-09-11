import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { addItem } from "../redux/itemsSlice";
import "./addItem.css";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../utils/AuthContext"; 
import { Navigate } from "react-router-dom";
import { LuView } from "react-icons/lu";
import { Link } from "react-router-dom";

export default function AddItem() {
  const [itemName, setItemName] = useState("");
  const [itemNotes, setItemNotes] = useState("");
  const [itemBrand, setItemBrand] = useState("");
  const [itemCategory, setItemCategory] = useState("");
  const [itemQuantity, setItemQuantity] = useState(0);
  const [view, setView] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  
  const { currentUser } = useAuth();

  const handleAddItem = (e) => {
    e.preventDefault();

    if (!currentUser) {
      navigate("/forms");
      return;
    }

    const newItem = {
      id: Date.now().toString(),
      name: itemName,
      quantity: itemQuantity,
      notes: itemNotes,
      brand: itemBrand,
      category: itemCategory,
      userId: currentUser,
    };
    dispatch(addItem(newItem));
    setItemName("");
    setItemQuantity(0);
    setItemNotes("");
    setItemBrand("");
    setItemCategory("");
  };

  
  if (view) {
    return <Navigate to="/viewItems" />;
  }

  return (
    <div className="addContainer">
      <div className="addBehindContainer"> 
        <h1>Add To List</h1>
        <form onSubmit={handleAddItem}>
          <input
            type="text"
            placeholder="Item Name"
            value={itemName}
            onChange={(e) => setItemName(e.target.value)}
            className="inputFields"
            required
          />
          <br/>
          <br/>
          <input
            type="text"
            placeholder="Item Brand"
            value={itemBrand}
            onChange={(e) => setItemBrand(e.target.value)}
            className="inputFields"
            required
          />
          <br/>
          <br/>
          <input
            type="number"
            placeholder="Item Quantity"
            value={itemQuantity}
            onChange={(e) => setItemQuantity(e.target.value)}
            className="inputFields"
            required
          />
          <br/>
          <br/>
          <select
            name="categories"
            className="inputFields"
            value={itemCategory}
            onChange={(e) => setItemCategory(e.target.value)}
            required
          >
            <option value="" hidden>--Select a category--</option>
            <option value="Kitchen">Kitchen</option>
            <option value="Bathroom">Bathroom</option>
            <option value="Food">Food</option>
          </select>
          <br/>
          <br/>
          <textarea
            type="text"
            placeholder="Notes"
            value={itemNotes}
            onChange={(e) => setItemNotes(e.target.value)}
            className="inputFields"
          />
          <br/>
          <br/>
          <button type="submit" className="add_button">
            Add Item
          </button>
        </form>
      </div>
      <div className="behind">Let us help you to create and manage your shopping effectively<br/><br/><br/><br/><br/><br/><br/><br/>
    <Link className="view_link" to="/viewItems"><LuView/>View Items</Link>
    </div>
    </div>
  );
}
