
import React from "react";
import myImage from "./img/photo1.jpg";
import profileImage from "./img/photo2.jpg";

function Header() {
  return (
    <header className="header">


      <div className="logo">
        <img src={myImage} alt="Futsal Logo" />
        <h2>Futsal<span>Booking</span></h2>
      </div>


      <nav className="navbar">
        <a href="#home" className="active">Home</a>
        <a href="#courts">Courts</a>
        <a href="#tournaments">Tournaments</a>
        <a href="#contact">Contact Us</a>
        <a href="#about-us">About Us</a>
      </nav>

  
      <div className="profile">
        <img src={profileImage} alt="User Profile" />
      </div>

    </header>
  );
}

export default Header;
