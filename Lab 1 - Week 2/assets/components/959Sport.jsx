import React from "react";
import './styles.css';
import carImage from './images/Porsche 959 Sport.jpg'; // Add image to images folder

function car() {
    return (
        <div className="car-card">
            <h2>Porsche 959 Sport</h2>
            <img src={carImage} alt="Porsche 959 Sport" />
            <p>The Porsche 959 with its electronically controlled AWD system was originally conceived as a Group B car. The road going version was created to satisfy homologation regulations, which required a minimum of 200 street legal units to be built. The road car became the world's fastest street-legal production car with a top speed of 197 MPH, and was hailed as the most technologically advanced sports car ever built. Instead of creating a custom engine from scratch, Porsche developed an existing engine, ending out with a twin-turbocharged six-cylinder Boxer engine with an air-cooled block, and water-cooled heads. The use of sequential twin turbochargers allowed for smooth seamless delivery of power across the engine RPM band, which contrasted to the sudden delivery of power found in other turbocharged engines of this period. Instead of using a tubular space frame, which would've saved weight, Porsche chose to use a steel monocoque, which reduced cost, and would be easier to translate to future models. The pursuit of lightness and aerodynamics was however, a big focus for the body, which was made from Kevlar and was a pioneering feature of the mid-80s. Its big front air dam and huge spoiler were created from time spent inside the wind tunnel and contributed to an impressive drag co-efficient of 0.31.</p>
        </div>
    );
}

export default 959;