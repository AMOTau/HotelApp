import superior_bedroom from "../assets/superior_bedroom.jpg";
import "./superiorRooms.css";
import { TiWiFi } from "react-icons/ti";
import { FaBowlFood } from "react-icons/fa6";
import { GiBathtub } from "react-icons/gi";
import { LiaSmokingSolid } from "react-icons/lia";
import logo from "../assets/logo.png";

export default function SuperiorRooms(){
    return(
        <div className="superior_rooms_container">
            <img src={logo} className="logo" />
            <h1>Superior Rooms</h1>
            <div className="superior1">
                <img src={superior_bedroom} className="image" />
                <div className="text1">
                <TiWiFi />Free WiFi<br/><br/>
                <FaBowlFood />Breakfast Included<br/><br/>
                <GiBathtub />Full en-suite bathroom<br/>
                </div>
                <div className="price1">
                    Price : R 1200
                </div>
            </div>
            <div className="superior2">
                <img src={superior_bedroom} className="image" />
                <div className="text2">
                <TiWiFi />Free WiFi<br/><br/>
                <FaBowlFood />Supper and Breakfast Included<br/><br/>
                <LiaSmokingSolid />Smoking Allowed<br/><br/>
                <GiBathtub />Full en-suite bathroom<br/>
                </div>
                <div className="price1">
                    Price : R 2000
                </div>
            </div>
            <div className="superior3">
                <img src={superior_bedroom} className="image" />
                <div className="text3">
                <TiWiFi />Free WiFi<br/><br/>
                <FaBowlFood />Breakfast Included<br/><br/>
                <GiBathtub />Full en-suite bathroom<br/>
                </div>
                <div className="price1">
                    Price : R 800
                </div>
            </div>
        </div>
    );
}