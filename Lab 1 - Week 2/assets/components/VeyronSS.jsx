import React from "react";
import './styles.css';
import carImage from './images/Bugatti Veyron 16.4 Super Sport.jpg';

function VeyronSS() {
    return (
        <div className="car-card">
            <h2>Bugatti Veyron 16.4 Super Sport</h2>
            <img src={carImage} alt="Bugatti Veyron 16.4 Super Sport" />
            <p>Had a model been especially popular or highly successful in races, Ettore Bugatti's customers often pushed the master to tease out the engine a few horsepower more for their future car. The Super Sport is a consequent further development of the classic exclusive 1001BHP Bugatti Veyron 16.4 launched in 2005. The result is a car with a uniquely high performance of 1200BHP (882 kW), offering experienced drivers a whole new dimension of excitement, with a maximum torque of 1500 Newton metres, and a limited top speed of 415KM/H - to protect the tires! The body has been finetuned to improve aerodynamic efficiency and maintain perfect balance in every situation, while the new fibre structure of the all-carbon monocoque ensures maximum torsion rigidity, and passive safety at reduced weight. The skin is made entirely of carbon-fibre composites, and the new Bugatti Veyron 16.4 Super Sport is available in 100% clear-lacquered exposed carbon on request.</p>
        </div>
    );
}

export default VeyronSS;