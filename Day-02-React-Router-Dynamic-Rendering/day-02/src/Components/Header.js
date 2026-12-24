
import React from "react";
import logoImage from "../img/logo.png";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">


      <div className="logo">
        <img src={logoImage} alt="HimalayaMart Logo" />
      </div>


      <nav className="navbar">
        <Link to="/" className="active">Home</Link>
        <Link to="/products">Products</Link>
        <Link to="/deals">Deals</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;
