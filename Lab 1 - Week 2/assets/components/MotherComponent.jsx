import React from 'react';
import CarOne from './959Sport';
import CarTwo from './ColoradoZR2';
import CarThree from './VeyronSS';
import './styles.css';
import TelemetryDisplay from './TelemetryDisplay';

function MotherComponent() {
    const [selectedType, setSelectedType] = useState ("All");

    const filteredCars = selectedType === "All"
    ? cars
    : cars.filter(car => car.type === selectedType);

    const handleFilterChange = (event) => {
        setSelectedType(event.target.value);
    };

  return (
    <div className="showroom">
      <h1 className="main-title">Car Showroom Catalog</h1>

      <div style={{ marginBottom: '20px' }}>
        <label>Filter by type: </label>
        <select value={selectedType} onChange={handleFilterChange}>
            <option value="All">All</option>
            <option value="Sports">Sports</option>
            <option value="Pickup truck">Pickup truck</option>
            <option value="Super sports">Super sports</option>
        </select>
      </div>


      <div className="car-container">
        {filteredCars.map(car => (
            <div className="car-card" key={car.id}>
                <h2>{car.name}</h2>
                <img src={car.image} alt={car.name} />
                <p>{car.description}</p>
            </div>
        ))}
        </div>
        import { TelemetryDisplay } from './TelemetryDisplay';

        // Inside the return of <MotherComponent />
        <TelemetryDisplay />
    </div>
    );
}

export default MotherComponent;