// TelemetryDisplay.jsx

import React, { useEffect, useState } from "react";
import './styles.css';

function TelemetryDisplay () {
    const [data, setData] = useState({ speed: 0, temperature: 0 });

    useEffect(() => {
        const interval = setInterval(() => {
            fetch('https://randomname.ngrok.io/car-data') // Replace with your real Ngrok URL
            .then((res) => res.json())
            .then((json) => setData(json))
            .catch((err) => console.error("Fetch error:", err));
        }, 1000);

        return () => clearInterval(interval);
    }, []);

    return (
        <div className="telemetry-box">
            <h2>Live Car Telemetry</h2>
            <p><strong>Speed:</strong> {data.speed} km/h</p>
            <p><strong>Temperature:</strong> {data.temperature} °C</p>
        </div>
    );
}

export default TelemetryDisplay;