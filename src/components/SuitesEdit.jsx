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
    <div className="suitesContainer">
      
      <h1>Our Luxurious Suites</h1>
      <p className='paragraph'>
        Whether you're here for a romantic getaway, a family vacation, or a business trip, each suite is crafted to provide an unparalleled experience of luxury and relaxation.
      </p>
      <div className="suiteses">
          <div className="sui deluxe">
            <Link to="/familyEdit">
              <img src={family_room} className="images" alt="Deluxe Family Room" />
            </Link>
            <p className='roomText'>Deluxe Family Suite<span>Spacious and perfect for families, offering extra comfort.</span></p>
          </div>
          <div className="sui double">
            <Link to="/doubleEdit">
              <img src={double_suite} className="images" alt="Double Suite Room" />
            </Link>
            <p className='roomText'>Double Suite<span> Ideal for couples, featuring elegant decor and a cozy ambiance.</span></p>
          </div>
          <div className="sui single">
            <Link to="/superiorEdit">
              <img src={superior_suite} className="images" alt="Single Room" />
            </Link>
            <p className='roomText'>Superior Suite<span>A luxurious option with premium furnishings and stunning views.</span></p>
          </div>
          <div className="sui superior">
            <Link to="/singleEdit">
              <img src={single_suite} className="images" alt="Superior Room" />
            </Link>
            <p className='roomText'>Single Suite<span> Compact yet comfortable, designed for solo travelers seeking tranquility.</span></p>
          </div>
        </div>
    </div>
    </div>
  );
}
