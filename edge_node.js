const express = require('express');
const mongoose = require('mongoose');
const axios = require('axios');
const LogEntry = require('./models/logEntry');

const app = express();
app.use(express.json());

// update with your MongoDB Atlas connection string
const MONGO_URI = 'mongodb+srv://rajkumarrajendran197:oT2IvOX3UmMzcj96@cluster0.0vjc21h.mongodb.net';
mongoose.connect(MONGO_URI);

function shouldHVACSwitch(sensor) {
    // Decision logic:
    // - Too hot (>24°C) or too cold (<20°C), and people present (chairsUsed>0)
    if (sensor.chairsUsed > 0) {
        if (sensor.temperature > 24) return {mode: 'COOL', fanSpeed: 'HIGH'};
        if (sensor.temperature < 20) return {mode: 'HEAT', fanSpeed: 'HIGH'};
        if (sensor.humidity > 55) return {mode: 'DEHUMIDIFY', fanSpeed: 'MEDIUM'};
        return {mode: 'FAN', fanSpeed: 'LOW'};
    } else {
        return {mode: 'OFF', fanSpeed: 'OFF'};
    }
}

// Receives sensor data from Sensor Node(s)
app.post('/api/sensordata', async (req, res) => {
    const data = req.body;
    // Log sensor data
    await LogEntry.create({ time: new Date(), eventType: 'sensor', data });
    // Make decision
    const hvacCommand = shouldHVACSwitch(data);
    // Call HVAC node
    try {
        await axios.post('http://localhost:8000/api/setmode', hvacCommand);
        // Log HVAC command
        await LogEntry.create({
            time: new Date(),
            eventType: 'hvac_command',
            data: hvacCommand
        });
    } catch (err) {
        console.error('Failed to contact HVAC node');
    }
    res.sendStatus(200);
});

// Simple log viewer
app.get('/api/logs', async (req, res) => {
    const logs = await LogEntry.find().sort({time: -1}).limit(50);
    res.json(logs);
});

app.listen(4000, () => console.log('Edge node running on port 4000'));

