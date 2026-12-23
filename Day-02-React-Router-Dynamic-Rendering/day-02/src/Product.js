import React from 'react';
import "./App.css";
import { Link } from "react-router-dom";

export default function Product() {

  let products = [
    {
      name: "ACS Magnetic Water Stand",
      price: "800",
      description: "Digestion, Constipation, Acidity & Gas trouble",
      image: "https://img.drz.lazcdn.com/static/np/p/7cb27cfb0e8d6aad39c95c8a35a4336d.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Universal Mobile Holder",
      price: "336",
      description: "360° Adjustable Rotation for Optimal Viewing – Enjoy a full 360-degree rotation for the perfect horizontal or vertical viewing angle.",
      image: "https://img.drz.lazcdn.com/static/np/p/ead560455a217deddfd39283d1b5c0c5.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Finger Sleeves",
      price: "30",
      description: "Sweat proof and non-slip. Washable design.",
      image: "https://img.drz.lazcdn.com/g/kf/S7be7c7ca1ffb4388aaca0ec2e30fd726F.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Straps for T800/S8/S9 Ultra Bands",
      price: "70",
      description: "Designed to provide a stylish and comfortable fit for your smartwatch.",
      image: "https://filebroker-cdn.lazada.sg/kf/S75d80d1a042545f7a993fb96a1cfaed0G.png"
    },
    {
      name: "Premium Super Soft Carpet Dari/Rug",
      price: "1,299",
      description: "Design/Pattern May Vary",
      image: "https://img.drz.lazcdn.com/static/np/p/7d4e6d613b78f2d88335f44eb2175de7.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Bakers Creation Maxichoco White Compound",
      price: "425",
      description: "Baking Chocolate Blocks / Chocolate Compound",
      image: "https://img.drz.lazcdn.com/static/np/p/776af22ac93f84eb60a18f5d4ea32074.png_400x400q80.png_.avif"
    },
    {
      name: "Magnetic Hand Palm Acupuncture Ball",
      price: "749",
      description: "Pain Relief Massager Acupressure Health Care (2 Pc)",
      image: "https://img.drz.lazcdn.com/static/np/p/daf22a1d8493b2776622361be57d636c.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Beardo Godfather Eau De Parfum",
      price: "1,025",
      description: "Premium and Long Lasting Perfume",
      image: "https://img.drz.lazcdn.com/g/kf/S0f4c91e3040e49c7af22149e746d6ad6q.png_400x400q80.png_.avif"
    },
    {
      name: "Unisex Winter Fleece Tactical Cap",
      price: "99",
      description: "Full Face & Neck Warmer Mask, 3-in-1 Windproof Thermal Hat",
      image: "https://img.drz.lazcdn.com/g/kf/S0f4c91e3040e49c7af22149e746d6ad6q.png_400x400q80.png_.avif"
    },
    {
      name: "3 Pcs Open Foldable Steel Frame Storage Box",
      price: "1,166",
      description: "Clothes Wardrobe Organizer and Living Box Storage",
      image: "https://img.drz.lazcdn.com/g/kf/Sa9b5ec2d2d844854bac1f9ce53e54705i.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "ACS Magnetic Water Stand",
      price: "800",
      description: "Digestion, Constipation, Acidity & Gas trouble",
      image: "https://img.drz.lazcdn.com/static/np/p/7cb27cfb0e8d6aad39c95c8a35a4336d.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Universal Mobile Holder",
      price: "336",
      description: "360° Adjustable Rotation for Optimal Viewing – Enjoy a full 360-degree rotation for the perfect horizontal or vertical viewing angle.",
      image: "https://img.drz.lazcdn.com/static/np/p/ead560455a217deddfd39283d1b5c0c5.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Finger Sleeves",
      price: "30",
      description: "Sweat proof and non-slip. Washable design.",
      image: "https://img.drz.lazcdn.com/g/kf/S7be7c7ca1ffb4388aaca0ec2e30fd726F.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Straps for T800/S8/S9 Ultra Bands",
      price: "70",
      description: "Designed to provide a stylish and comfortable fit for your smartwatch.",
      image: "https://filebroker-cdn.lazada.sg/kf/S75d80d1a042545f7a993fb96a1cfaed0G.png"
    },
    {
      name: "Premium Super Soft Carpet Dari/Rug",
      price: "1,299",
      description: "Design/Pattern May Vary",
      image: "https://img.drz.lazcdn.com/static/np/p/7d4e6d613b78f2d88335f44eb2175de7.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Bakers Creation Maxichoco White Compound",
      price: "425",
      description: "Baking Chocolate Blocks / Chocolate Compound",
      image: "https://img.drz.lazcdn.com/static/np/p/776af22ac93f84eb60a18f5d4ea32074.png_400x400q80.png_.avif"
    },
    {
      name: "Magnetic Hand Palm Acupuncture Ball",
      price: "749",
      description: "Pain Relief Massager Acupressure Health Care (2 Pc)",
      image: "https://img.drz.lazcdn.com/static/np/p/daf22a1d8493b2776622361be57d636c.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Beardo Godfather Eau De Parfum",
      price: "1,025",
      description: "Premium and Long Lasting Perfume",
      image: "https://img.drz.lazcdn.com/g/kf/S0f4c91e3040e49c7af22149e746d6ad6q.png_400x400q80.png_.avif"
    },
    {
      name: "Unisex Winter Fleece Tactical Cap",
      price: "99",
      description: "Full Face & Neck Warmer Mask, 3-in-1 Windproof Thermal Hat",
      image: "https://img.drz.lazcdn.com/g/kf/S0f4c91e3040e49c7af22149e746d6ad6q.png_400x400q80.png_.avif"
    },
    {
      name: "3 Pcs Open Foldable Steel Frame Storage Box",
      price: "1,166",
      description: "Clothes Wardrobe Organizer and Living Box Storage",
      image: "https://img.drz.lazcdn.com/g/kf/Sa9b5ec2d2d844854bac1f9ce53e54705i.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "ACS Magnetic Water Stand",
      price: "800",
      description: "Digestion, Constipation, Acidity & Gas trouble",
      image: "https://img.drz.lazcdn.com/static/np/p/7cb27cfb0e8d6aad39c95c8a35a4336d.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Universal Mobile Holder",
      price: "336",
      description: "360° Adjustable Rotation for Optimal Viewing – Enjoy a full 360-degree rotation for the perfect horizontal or vertical viewing angle.",
      image: "https://img.drz.lazcdn.com/static/np/p/ead560455a217deddfd39283d1b5c0c5.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Finger Sleeves",
      price: "30",
      description: "Sweat proof and non-slip. Washable design.",
      image: "https://img.drz.lazcdn.com/g/kf/S7be7c7ca1ffb4388aaca0ec2e30fd726F.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Straps for T800/S8/S9 Ultra Bands",
      price: "70",
      description: "Designed to provide a stylish and comfortable fit for your smartwatch.",
      image: "https://filebroker-cdn.lazada.sg/kf/S75d80d1a042545f7a993fb96a1cfaed0G.png"
    },
    {
      name: "Premium Super Soft Carpet Dari/Rug",
      price: "1,299",
      description: "Design/Pattern May Vary",
      image: "https://img.drz.lazcdn.com/static/np/p/7d4e6d613b78f2d88335f44eb2175de7.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Bakers Creation Maxichoco White Compound",
      price: "425",
      description: "Baking Chocolate Blocks / Chocolate Compound",
      image: "https://img.drz.lazcdn.com/static/np/p/776af22ac93f84eb60a18f5d4ea32074.png_400x400q80.png_.avif"
    },
    {
      name: "Magnetic Hand Palm Acupuncture Ball",
      price: "749",
      description: "Pain Relief Massager Acupressure Health Care (2 Pc)",
      image: "https://img.drz.lazcdn.com/static/np/p/daf22a1d8493b2776622361be57d636c.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Beardo Godfather Eau De Parfum",
      price: "1,025",
      description: "Premium and Long Lasting Perfume",
      image: "https://img.drz.lazcdn.com/g/kf/S0f4c91e3040e49c7af22149e746d6ad6q.png_400x400q80.png_.avif"
    },
    {
      name: "Unisex Winter Fleece Tactical Cap",
      price: "99",
      description: "Full Face & Neck Warmer Mask, 3-in-1 Windproof Thermal Hat",
      image: "https://img.drz.lazcdn.com/g/kf/S0f4c91e3040e49c7af22149e746d6ad6q.png_400x400q80.png_.avif"
    },
    {
      name: "3 Pcs Open Foldable Steel Frame Storage Box",
      price: "1,166",
      description: "Clothes Wardrobe Organizer and Living Box Storage",
      image: "https://img.drz.lazcdn.com/g/kf/Sa9b5ec2d2d844854bac1f9ce53e54705i.jpg_400x400q80.jpg_.avif"
    },
    {
      name: "Countable Hand Grip Strength Training Gripper",
      price: "192",
      description: "Hand Exercise and Strength Training Equipment",
      image: "https://img.drz.lazcdn.com/static/np/p/4aafbd332c99c34117106e1680e79bf9.jpg_400x400q80.jpg_.avif"
    }
  ];

  return (
    <div className="product-container">
      {products.map((product) => (
        <div className="box">

          <img
            src={product.image}
            className="product-image"
          />

          <h1 className="product-name">
            {product.name}
          </h1>
          
          
          <h3 className="product-price">
            <del>
                Rs. {Math.round(Number(product.price.replace(",", ",")) * 1.1)}
            </del>
            <br></br>
            Rs. {product.price}  
          </h3>
          
          <p className="product-description">
            {product.description}
          </p>

          <Link to='/detail-page' state={product} >View Detial</Link>
        </div>
      ))}
    </div>
  );
}