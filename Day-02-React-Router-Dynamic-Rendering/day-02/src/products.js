
import React from 'react'

export default function Product() {
    // Object
    let products =[
        {
        "name":"ACS Magnetic Water Stand",
        "price":"Rs. 800",
        "description": "igestion, Constipation, Acidity & Gas trouble",
        "image":"https://img.drz.lazcdn.com/static/np/p/7cb27cfb0e8d6aad39c95c8a35a4336d.jpg_400x400q80.jpg_.avif"
    },
        {
        "name":" Universal Mobile Holder ",
        "price":"Rs.336",
        "description": " 360° Adjustable Rotation for Optimal Viewing – Enjoy a full 360-degree rotation for the perfect horizontal or vertical viewing angle. Whether you need GPS navigation, hands-free calling, or music control, this adjustable phone mount provides effortless accessibility for a safer and more convenient ride.",
        "image":"https://img.drz.lazcdn.com/static/np/p/ead560455a217deddfd39283d1b5c0c5.jpg_400x400q80.jpg_.avif"
    },
        {
        "name":"Finger Sleeves",
        "price":"Rs. 30 Rs. 150-80%",
        "description": "sweat proof and non-slip.Washable design , Warranty applicable for this product",
        "image":"https://img.drz.lazcdn.com/g/kf/S7be7c7ca1ffb4388aaca0ec2e30fd726F.jpg_400x400q80.jpg_.avif"
    },
        {
        "name":" Straps for T800/s8/s9 Ultra Bands",
        "price":"Rs.70",
        "description": "The Smartwatch Straps For T800/S8/S9 Ultra Bands are designed to provide a stylish and comfortable fit for your smartwatch. ",
        "image":"https://filebroker-cdn.lazada.sg/kf/S75d80d1a042545f7a993fb96a1cfaed0G.png"
    },
        {
        "name":"Premium Super Soft Carpet Dari/Rug (7 feet by 4.75 feet)",
        "price":"Rs. 1,299",
        "description": "Design/Pattern May Vary",
        "image":"https://img.drz.lazcdn.com/static/np/p/7d4e6d613b78f2d88335f44eb2175de7.jpg_400x400q80.jpg_.avif"
    },
        {
        "name":"Bakers Creation Maxichoco White Compound W33 (500gm)",
        "price":"Rs. 425",
        "description": "Baking Chocolate Blocks / Chocolate Compound",
        "image":"https://img.drz.lazcdn.com/static/np/p/776af22ac93f84eb60a18f5d4ea32074.png_400x400q80.png_.avif"
    },
        {
        "name":"Magnetic Hand Palm Acupuncture Ball",
        "price":"Rs. 749",
        "description": "Pain Relief Massager Acupressure Health Care (2 Pc)",
        "image":"https://img.drz.lazcdn.com/static/np/p/daf22a1d8493b2776622361be57d636c.jpg_400x400q80.jpg_.avif"
    },
        {
        "name":"Beardo Godfather Eau De Parfum For Men 100ml",
        "price":"Rs. 1,025",
        "description": "Premium and Long Lasting Perfume",
        "image":"https://img.drz.lazcdn.com/g/kf/S0f4c91e3040e49c7af22149e746d6ad6q.png_400x400q80.png_.avif"
    },
        {
        "name":"Unisex Winter Fleece Tactical Cap",
        "price":"Rs. 99",
        "description": "Full Face & Neck Warmer Mask, 3-in-1 Windproof Thermal Hat",
        "image":"https://img.drz.lazcdn.com/g/kf/S0f4c91e3040e49c7af22149e746d6ad6q.png_400x400q80.png_.avif"
    },
        {
        "name":"3 Pcs Open Foldable Steel Frame Storage Box",
        "price":"Rs. 1,166",
        "description": "Clothes Wardrobe Organizer and Living Box Storage",
        "image":"https://img.drz.lazcdn.com/g/kf/Sa9b5ec2d2d844854bac1f9ce53e54705i.jpg_400x400q80.jpg_.avif"
    },
        {
        "name":"Countable Hand Grip Strength Training Gripper",
        "price":"Rs. 192",
        "description": "Hand Exercise and Strength Training Equipment",
        "image":"https://img.drz.lazcdn.com/static/np/p/4aafbd332c99c34117106e1680e79bf9.jpg_400x400q80.jpg_.avif"
    },

]
  return (
    <div style={{display:"flex", justifyContent:"space-evenly"}}>
        {products.map((product) => (
            <div
            style={{height:"700px", width:"300px", border:"2px solid black"}}
            >
                <img src={product.image} style={{height:"30%", width:"90%"}} />
                <h1 style={{fontSize:"20px",textDecoration:"bold"}}>{product.name}</h1>
                <h3>{product.price}</h3>
                <p>{product.description}</p>
            </div>
        ))}
    </div>
  );
}
