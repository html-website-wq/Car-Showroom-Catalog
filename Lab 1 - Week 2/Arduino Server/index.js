// index.js

const express = require('express');
const cors = require('cors');
const { SerialPort } = require('serialport');

SerialPort.list().then(ports => {
    ports.forEach(port => {
        console.log(port.path);
    });
});


const { ReadlineParser } = require('@serialport/parser-readline');
const path = require('path');
const { useEffect } = require('react');

const app = express();
const PORT = 3001;

app.use(cors());

let latestData = {};

const port = new SerialPort({
    path: 'COM3',       // Change this to your actual port
    baudRate: 9600
});

const parser = port.pipe(new ReadlineParser({ delimiter: '\n'}));

parser.on('data', (line) => {
    try {
        const data = JSON.parse(line.trim());
        latestData = data;
        console.log("Data received:", data);
    } catch (e) {
        console.error("Invalid JSON:", line);
    }
});

// Simple API endpoint for React to fetch
app.get('/car-data', (req, res) => {
    res.json(latestData);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});


useEffect(() => {
    const interval = setInterval(() => {
        fetch('http://localhost:3001/car-data')
        .then(res => res.json())
        .then(data => setTelemetry(data));
    }, 1000);

    return () => clearInterval(interval);
}, []);