import React, { useEffect, useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { fetchItems, removeItem } from '../redux/itemsSlice';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Sidebar from './Sidebar';
import './viewItem.css';
import { useAuth } from '../utils/AuthContext';
import { ImBin } from "react-icons/im";
import { CiEdit } from "react-icons/ci";

export default function ViewItems() {
  const items = useSelector(state => state.items.items);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [localSearchQuery, setLocalSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('');
  const { currentUser } = useAuth();

  useEffect(() => {
    dispatch(fetchItems());
  }, [dispatch]);

  const handleRemoveItem = (id) => {
    dispatch(removeItem(id));
  };

  const handleEditItem = (item) => {
    navigate('/editItems', { state: { item } });
  };

  const handleSelectCategory = (category) => {
    setSelectedCategory(category === 'All' ? '' : category);
  };

  const handleViewDetails = (item) => {
    navigate('/itemDetails', { state: { item } });
  };

  const filteredItems = items.filter(item =>
    item.userId === currentUser && 
    item.name.toLowerCase().includes(localSearchQuery.toLowerCase()) &&
    (selectedCategory === '' || item.category === selectedCategory)
  );

  const categories = ['All', 'Kitchen', 'Bathroom', 'Food'];

  return (
    <div>
      <Navbar setSearchQuery={setLocalSearchQuery} />
      <div className="mainContent">
        <Sidebar categories={categories} onSelectCategory={handleSelectCategory} />
        <div className="itemsContent">
          <h1>Shopping List Items</h1>
          <ul className="itemsList">
            {filteredItems.map(item => (
              <li key={item.id} className="itemCard" onClick={() => handleViewDetails(item)}>
                <div className="itemDetail">
                  <h2>{item.name}</h2>
                </div>
                <div className="itemActions">
                  <ImBin  onClick={(e) => { e.stopPropagation(); handleRemoveItem(item.id); }} className="deleteButton"/>
                  <CiEdit  onClick={(e) => { e.stopPropagation(); handleEditItem(item); }} className="editButton"/>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
