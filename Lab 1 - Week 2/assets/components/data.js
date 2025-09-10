
import React, {useState} from "react";
import './styles.css';

const cars = [
    {
        id: 1,
        name: "Porsche 959 Sport",
        type: "Sports",
        description: "The Porsche 959 S is a 959 Sport with larger turbochargers that increased power output to 515PS (379 kW; 508BHP) thus resulting in a top speed of 339 km/h (211 MPH). To save weight, air conditioning, central locking, electric window lift, rear seats and the leveling system for the chassis were omitted. Only 29 of these street units were built for the Porsche 959 Sport.",
        image: require("./images/Porsche 959 Sport.jpg"),
    },
    {
        id: 2,
        name: "Chevrolet Colorado ZR2",
        type: "Pickup truck",
        description: "The Chevrolet Colorado ZR2 offers the same amenities as its brother the Z71, but is heavily tailored towards off-road performance. The ZR2 model is available in 2 body configurations - crew cab with 5 ft bed or extended cab with 6 ft bed. Engine options are the 3.6 L LGZ V6 engine and the 2.8 L Duramax LWN turbodiesel engine.",
        image: require("./images/Chevrolet Colorado ZR2.jpg"),
    },
    {
        id: 3,
        name: "Bugatti Veyron 16.4 Super Sport",
        type: "Super sports",
        description: "The Bugatti Veyron 16.4 Super Sport is a faster, more powerful version of the Bugatti Veyron. Production was a limited run to 48 units. The Super Sport has been driven as fast as 431 km/h, making it the fastest production road car in the world at the time of its introduction, although it is electronically limited to 415 km/h (258 MPH) to protect the tires from disintegrating.",
        image: require("./images/Bugatti Veyron 16.4 Super Sport.jpg"),
    },
];

function MotherComponent() {
    const filteredCars = selectedType === "All"
    ? cars
    : cars.filter(car => car.type === selectedType);

    const handleFilterChange = (Event) => {
        setSelectedType(event.target.value);
    };

    return (
        <div className="showroom">

            {/* Navigation Bar */}
            <header className="navbar">
                <h2 className="logo">CarShow</h2>
                <nav>
                    <a href="#showroom">Showroom</a>
                    <a href="#filter">Filter</a>
                    <a href="#top" onClick={scrollToTop}>Top</a>
                </nav>
            </header>

            {/* Main Title */}
            <h1 className="main-title" id="showroom">Car Showroom Catalog</h1>

            {/* Filter Dropdown */}
            <div id="filter" style={{ marginBottom: '20px' }}>
                <label>Filter by type: </label>
                <select value={selectedType} onChange={handleFilterChange}>
                    <option value="All">All</option>
                    <option value="Sports">Sports</option>
                    <option value="Pickup truck">Pickup truck</option>
                    <option value="Super sports">Super sports</option>
                </select>
            </div>

            {/* Car List */}
            <div className="car-container">
                {filteredCars.map(car => (
                    <div className="car-card" key={car.id}>
                        <h2>{car.name}</h2>
                        <img src={car.image} alt={car.name} />
                        <p>{car.description}</p>
                    </div>
                ))}
            </div>

            {/* Back to Top button */}
            <button className="top-button" onClick={scrollToTop}>Back to Top</button>
        </div>
    );
}

export default MotherComponent;