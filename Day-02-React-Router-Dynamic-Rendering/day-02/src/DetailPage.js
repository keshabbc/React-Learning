import React from 'react';
import { useLocation } from 'react-router-dom';

export default function DetailPage() {
    const location = useLocation();
    const product = location.state

    return (
        <div>
            <img src={product.image} style={{height:"20%", width:"30%"}} />
                <h1>{product.name}</h1>
                <h3>Rs.{product.price}</h3>
                <p>{product.description}</p>
        </div>
    );
}
