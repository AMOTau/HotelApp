import React, { useState } from "react";
import { useDispatch } from "react-redux";
import { updateItem } from "../redux/itemsSlice";
import { useLocation, useNavigate } from "react-router-dom";
import "./editItem.css";
import { useAuth } from "../utils/AuthContext";
import { Link } from "react-router-dom";
import { IoMdArrowBack } from "react-icons/io";

export default function EditItem() {
  const location = useLocation();
  const navigate = useNavigate();
  const item = location.state?.item;
  const { currentUser } = useAuth();

  const [itemName, setItemName] = useState(item?.name || "");
  const [itemQuantity, setItemQuantity] = useState(item?.quantity || 0);
  const [itemNotes, setItemNotes] = useState(item?.notes || "");
  const [itemBrand, setItemBrand] = useState(item?.brand || "");
  const [itemCategory, setItemCategory] = useState(item?.category || "");
  const dispatch = useDispatch();

  const handleUpdateItem = () => {
    const updatedItem = {
      id: item.id,
      name: itemName,
      quantity: itemQuantity,
      notes: itemNotes,
      brand: itemBrand,
      category: itemCategory,
      userId: currentUser,
    };
    dispatch(updateItem(updatedItem));
    navigate("/viewItems");
  };

  return (
    <div className="editContainer">
      <Link to="/viewItems">
        <IoMdArrowBack className="back_arrow" />
      </Link>
      <h1>Edit Item</h1>
      <label>Name</label><br/>
      <input
        type="text"
        value={itemName}
        onChange={(e) => setItemName(e.target.value)}
        className="input_fields"
        required
      /><br/>
      <label>Brand</label><br/>
      <input
        type="text"
        value={itemBrand}
        onChange={(e) => setItemBrand(e.target.value)}
        className="input_fields"
        required
      />
      <br/>
      <label>Quantity</label><br/>
      <input
        type="number"
        value={itemQuantity}
        onChange={(e) => setItemQuantity(e.target.value)}
        className="input_fields"
        required
      /><br/>
      <label>Category</label><br/>
      <select
        name="categories"
        className="input_fields"
        value={itemCategory}
        onChange={(e) => setItemCategory(e.target.value)}
        required
      >
        <option value="Kitchen">Kitchen</option>
        <option value="Bathroom">Bathroom</option>
        <option value="Food">Food</option>
      </select><br/>
      <label>Notes</label><br/>
      <textarea
        type="text"
        placeholder="Notes"
        value={itemNotes}
        onChange={(e) => setItemNotes(e.target.value)}
        className="input_fields"
        required
      /><br/><br/>
      <button onClick={handleUpdateItem} className="update_button">
        Update
      </button>
    </div>
  );
}
