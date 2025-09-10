import React from "react";
import './styles.css';
import carImage from './images/Chevrolet Colorado ZR2.jpg';

function Colorado() {
    return (
        <div className="car-card">
            <h2>Chevrolet Colorado ZR2</h2>
            <img src={carImage} alt="Chevrolet Colorado ZR2" />
            <p>Equipped with full skid plates and rocker protection, 33-inch MT tires and capability that's hard to beat, the Chevrolet Colorado ZR2 is a versatile mid-size performance truck built to keep up with those who go out and get after it - no matter what terrain it drives on.</p>
        </div>
    );
}

export default Colorado;