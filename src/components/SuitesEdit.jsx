import React from 'react';
import family_room from "../assets/family_room.jpg";
import double_suite from "../assets/double_suite.jpg";
import superior_suite from "../assets/superior_bedroom.jpg";
import single_suite from "../assets/single_suite.jpg";
import "./suites.css";
import { IoStarSharp } from "react-icons/io5";
import { Link } from 'react-router-dom';
import logo from "../assets/logo.png";

export default function SuitesEdit() {
  return (
    <div className="suitesContainer">
      <img src={logo} className="logo" />
      <h1>Our Luxurious Suites</h1>
      <p className='paragraph'>
        Whether you're here for a romantic getaway, a family vacation, or a business trip, each suite is crafted to provide an unparalleled experience of luxury and relaxation.
      </p>
      <div className="rooms">
        <div className="deluxe">
          <Link to="/familyEdit">
          <img src={family_room} className="images" alt="Deluxe Family Room" />
          </Link>
        </div>
        <div className="double">
        <Link to="/doubleEdit">
          <img src={double_suite} className="images" alt="Double Suite Room" />
        </Link>
        </div>
        <div className="single">
        <Link to="/superiorEdit">
          <img src={superior_suite} className="images" alt="Single Room" />
        </Link>
        </div>
        <div className="superior">
        <Link to="/singleEdit">
          <img src={single_suite} className="images" alt="Superior Room" />
        </Link>
        </div>
      </div>
      <div className='texts'>
      <p className='deluxeText'>Deluxe Family Suite</p>
      <p className='doubleText'>Double Suite</p>
      <p className='superiorText'>Superior Suite</p>
      <p className='singleText'>Single Suite</p>
      </div>
      <div className="stars1">
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
      </div>
      <div className="stars2">
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
      </div>
      <div className="stars3">
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
      </div>
      <div className="stars4">
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
        <IoStarSharp />
      </div>
    </div>
  );
}

