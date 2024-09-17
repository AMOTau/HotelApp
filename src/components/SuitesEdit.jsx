import React from 'react';
import family_room from "../assets/family_room.jpg";
import double_suite from "../assets/double_suite.jpg";
import superior_suite from "../assets/superior_bedroom.jpg";
import single_suite from "../assets/single_suite.jpg";
import "./suitesEdit.css";
import { IoStarSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png";
import NavBar from './NavBar';

export default function SuitesEdit() {
  return (
    <div>
      {/* <NavBar/> */}
    <div className="suitesContainer">
      
      <h1>Our Luxurious Suites</h1>
      <p className='paragraph'>
        Whether you're here for a romantic getaway, a family vacation, or a business trip, each suite is crafted to provide an unparalleled experience of luxury and relaxation.
      </p>
      <div className="rooms">
        <div className="room">
          <Link to="/familyEdit">
            <img src={family_room} className="images" alt="Deluxe Family Room" />
            <p className='roomText'>Deluxe Family Suite</p>
            <div className="stars">
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
            </div>
          </Link>
        </div>
        <div className="room">
          <Link to="/doubleEdit">
            <img src={double_suite} className="images" alt="Double Suite Room" />
            <p className='roomText'>Double Suite</p>
            <div className="stars">
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
            </div>
          </Link>
        </div>
        <div className="room">
          <Link to="/superiorEdit">
            <img src={superior_suite} className="images" alt="Superior Suite" />
            <p className='roomText'>Superior Suite</p>
            <div className="stars">
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
            </div>
          </Link>
        </div>
        <div className="room">
          <Link to="/singleEdit">
            <img src={single_suite} className="images" alt="Single Suite" />
            <p className='roomText'>Single Suite</p>
            <div className="stars">
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
              <IoStarSharp />
            </div>
          </Link>
        </div>
      </div>
    </div>
    </div>
  );
}
