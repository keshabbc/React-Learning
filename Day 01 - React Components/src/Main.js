
import React from "react";
import futsalImage from "./img/futsall.jpg";
import Button from './Button';


function Main() {
  return (
    <main>
      <div className="banner">
              <img src={futsalImage} alt="Futsal banner"/>
            </div>

            <div className="banner-text">
              <p>Futsal Booking</p>
              <br></br>
              <p>Your Premier</p><br></br>
    <h1>Futsal Destination</h1>
    <br></br>
    <Button />
  </div>
    </main>
  );
}

export default Main;