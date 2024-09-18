import "./about.css";
import logo from "../assets/logo.png";
import { IoArrowBackSharp } from "react-icons/io5";
import { Link } from "react-router-dom";

export default function About() {
  return (
    <div>
      <Link to="/" className="back_arrow"><IoArrowBackSharp /></Link> 
    <div className="aboutContainer">
      <h1>About Us</h1>
      <p>
        Welcome to Bliss Hotel, where luxury meets comfort in the heart of Pretoria. At Bliss, we are dedicated to providing an exceptional hospitality experience that combines elegance, convenience, and personalized service.
      </p>
      <h2>Our Mission</h2>
      <p>
        Our mission is to create a sanctuary where guests can unwind, rejuvenate, and enjoy the finer things in life. We strive to offer an unparalleled level of service and amenities that cater to both leisure and business travelers, ensuring every stay is a memorable one.
      </p>
      <h2>What We Offer</h2>
      <p>
        <b>Luxurious Accommodations</b><br/> Our rooms and suites are designed with your comfort in mind, featuring modern amenities and exquisite decor.<br/>
        <br />
        <b>Gourmet Dining</b><br/> Indulge in a culinary journey at our on-site restaurants, offering a variety of international and local cuisines.<br/>
        <br />
        <b>Wellness & Relaxation</b><br/> Rejuvenate at our spa, take a dip in the pool, or maintain your fitness routine at our state-of-the-art gym.<br/>
        <br />
        <b>Event Spaces</b><br/> Host your meetings, conferences, or special events in our versatile and well-equipped venues.<br/>
        <br />
        <b>Exceptional Service</b><br/> Our dedicated staff is committed to providing personalized service to meet your every need.<br/>
      </p>
      <h2>Our Values</h2>
      <p>
        <b>Excellence</b><br/> We are committed to maintaining the highest standards in hospitality, ensuring every detail is perfect.<br/>
        <br />
        <b>Customer Focus</b><br/> Your satisfaction is our priority. We go above and beyond to make your stay as comfortable and enjoyable as possible.<br/>
        <br />
        <b>Innovation</b><br/> We continuously seek new ways to enhance your experience, from cutting-edge technology to unique guest services.<br/>
        <br />
        <b>Integrity</b><br/> We operate with honesty and transparency, building trust with our guests and partners.<br/>
      </p>
      <h2>Join Us</h2>
      <p>
        Experience the epitome of luxury and comfort at Bliss Hotel. Whether you’re here for a relaxing getaway or a productive business trip, we promise to make your stay truly blissful.
      </p>
    </div>
    </div>
  );
}
