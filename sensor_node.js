const axios = require('axios');

function generateSensorData() {
    const temp = Math.floor(Math.random() * 10) + 18;   // 18–27°C
    const humidity = Math.floor(Math.random() * 30) + 30; // 30–60%
    const chairsUsed = Math.floor(Math.random() * 21); // 0–20 used
    return {
        room: 'SeminarRoom101',
        time: new Date(),
        temperature: temp,
        humidity: humidity,
        chairsUsed
    };
}

async function sendSensorData() {
    const data = generateSensorData();
    try {
        await axios.post('http://localhost:4000/api/sensordata', data);
        console.log('Sent:', data);
    } catch (err) {
        console.error('Edge node not reachable', err.message);
    }
}

// Send data every 10 seconds
setInterval(sendSensorData, 10000);


