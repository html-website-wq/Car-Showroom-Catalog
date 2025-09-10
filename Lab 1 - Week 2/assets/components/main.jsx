import React from "react";
import ReactDOM from 'react-dom/client';
import MotherComponent from "./MotherComponent";
import './styles.css';

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <MotherComponent />
    </React.StrictMode>
);