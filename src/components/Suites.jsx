import React from 'react';
import family_room from "../assets/family_room.jpg";
import double_suite from "../assets/double_suite.jpg";
import superior_suite from "../assets/superior_bedroom.jpg";
import single_suite from "../assets/single_suite.jpg";
import "./suites.css";
import { IoStarSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import NavBar from './NavBar';

export default function Suites() {
  return (
    <div>
      <NavBar/>
      <div className="suitesContainer">
        <h1>Our Luxurious Suites</h1>
        <p className='paragraph'>
          Whether you're here for a romantic getaway, a family vacation, or a business trip, each suite is crafted to provide an unparalleled experience of luxury and relaxation.
        </p>
        <div className="suiteses">
          <div className="sui deluxe">
            <Link to="/familyRooms">
              <img src={family_room} className="images" alt="Deluxe Family Room" />
            </Link>
            <p className='roomText'>Deluxe Family Suite</p>
            <div className="stars">
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
            </div>
          </div>
          <div className="sui double">
            <Link to="/doubleRooms">
              <img src={double_suite} className="images" alt="Double Suite Room" />
            </Link>
            <p className='roomText'>Double Suite</p>
            <div className="stars">
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
            </div>
          </div>
          <div className="sui single">
            <Link to="/superiorRooms">
              <img src={superior_suite} className="images" alt="Single Room" />
            </Link>
            <p className='roomText'>Superior Suite</p>
            <div className="stars">
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
            </div>
          </div>
          <div className="sui superior">
            <Link to="/singleRooms">
              <img src={single_suite} className="images" alt="Superior Room" />
            </Link>
            <p className='roomText'>Single Suite</p>
            <div className="stars">
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
